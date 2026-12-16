/**
 * Cuenta Kopi y progreso de estudio (window.KopiCuenta; alias window.SpiderCuenta). FICHERO COMÚN: es idéntico en
 * todas las webs de estudio de arquitechthor.github.io (aws-trainer, tech-trainer, ai-trainer, english-trainer,
 * italian-trainer y las que vengan). No se edita en una sola: se cambia igual en todas.
 *
 * El progreso y las evaluaciones EXIGEN la cuenta Kopi (decisión del 2026-12-16): sin sesión (o con la cuenta
 * pendiente de aprobación) se puede leer todo, pero no evaluarse ni guardar nada. El progreso vive en la cuenta:
 * al abrir la página se carga en memoria (GET /study/{site}/progress) y cada cambio se guarda allí (PUT, agrupando
 * los cambios seguidos). No se guarda en el navegador; lo que hubiera de antes en localStorage se borra.
 *
 * Cada web declara ANTES de cargar este fichero (en su datos.js o config.js):
 *   window.KOPI_SITIO = {
 *     site: 'tech-spider',            // {site} de la API (STUDY_SITES de las Lambdas kopi-study en kopi-media-admin)
 *     nombre: 'Tech Trainer',
 *     claves: { progreso: 'spider.progreso', ... },   // nombre en la API -> clave con la que la web lo pide
 *     ajenas: { 'apuntes-aws.progreso': { site: 'aws-cert-study', clave: 'progreso' } },   // opcional, solo lectura
 *     eventoSincronizado: 'spider:sincronizado',      // se lanza cuando llegan datos de la cuenta (repintar)
 *   };
 * La web lee y escribe con KopiCuenta.leer(clave) / escribir(clave, valor) (clave = la de "claves" o "ajenas"),
 * comprueba KopiCuenta.puede() antes de evaluar y espera KopiCuenta.listo antes de pintar el progreso.
 *
 * Login: página de login gestionada de Cognito con Authorization Code + PKCE (sin librerías: fetch y
 * crypto.subtle); la contraseña nunca pasa por esta web; la vuelta es cuenta.html. App Client "kopi-study-client":
 * sus tokens solo valen en /study/* (authorizer propio). Ver kopi-media-admin,
 * documentation/arquitectura/multi-tenant-y-seguridad.md. La sesión (kopi.estudio.sesion) se comparte entre webs.
 */
(function () {
  const SITIO = window.KOPI_SITIO;
  if (!SITIO) { console.error('cuenta.js: falta window.KOPI_SITIO'); return; }

  const CONFIG = {
    dominio: 'https://login.kopitools.link',   // login unificado de Kopi (login gestionado de Cognito con la marca de Kopi)
    clientId: '4fmvo9933fn16s18d0snjqm22q',   // App Client público kopi-study-client (PKCE, sin secreto)
    api: 'https://api.kopitools.link',
  };
  const ACTIVA = Boolean(CONFIG.dominio && CONFIG.clientId);
  const CLAVE_SESION = 'kopi.estudio.sesion';
  const CLAVE_PKCE = 'kopi.estudio.pkce';
  const RAIZ = new URL('../', document.currentScript.src);
  const VUELTA = new URL('cuenta.html', RAIZ).href;
  const NOMBRE_DE = new Map(Object.entries(SITIO.claves).map(([nombre, clave]) => [clave, nombre]));
  const AJENAS = SITIO.ajenas || {};

  let estado = 'fuera';    // fuera | cargando | al-dia | guardando | pendiente | error
  let detalle = '';
  let cargado = false;     // el progreso de la cuenta está en memoria
  let memoria = {};        // nombre -> { v, t }
  let ajenas = {};         // clave ajena -> valor
  const pendientes = new Set();
  let temporizador = null;
  const oyentes = new Set();

  const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ── Almacenamiento del navegador: solo sesión y PKCE (todo en try/catch) ── */

  function leerJson(almacen, clave) {
    try { return JSON.parse(almacen.getItem(clave) || 'null'); } catch { return null; }
  }
  function escribirJson(almacen, clave, valor) {
    try {
      if (valor === null || valor === undefined) almacen.removeItem(clave);
      else almacen.setItem(clave, JSON.stringify(valor));
      return true;
    } catch { return false; }
  }
  const sesion = () => leerJson(localStorage, CLAVE_SESION);

  // El progreso que hubiera en el navegador (antes de exigir la cuenta) se descarta.
  try {
    for (const clave of [...Object.values(SITIO.claves), ...(SITIO.clavesAntiguas || [])]) localStorage.removeItem(clave);
  } catch { /* sin almacenamiento: nada que borrar */ }

  function cambiarEstado(nuevo, texto = '') {
    estado = nuevo;
    detalle = texto;
    for (const fn of oyentes) { try { fn(info()); } catch { /* un oyente roto no para el resto */ } }
  }

  function info() {
    const s = sesion();
    return { activa: ACTIVA, conectado: Boolean(s), email: s?.email || '', estado, detalle, puede: puede() };
  }

  /** Se puede evaluar y guardar: hay sesión, la cuenta está aprobada y su progreso cargado. */
  function puede() {
    return ACTIVA && Boolean(sesion()) && cargado && estado !== 'pendiente';
  }

  /* ── PKCE y tokens ─────────────────────────────────────────────── */

  function base64url(bytes) {
    let bin = '';
    for (const b of new Uint8Array(bytes)) bin += String.fromCharCode(b);
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  const aleatorio = (n) => base64url(crypto.getRandomValues(new Uint8Array(n)));

  function cargaJwt(jwt) {
    try {
      const parte = jwt.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
      return JSON.parse(decodeURIComponent(escape(atob(parte))));
    } catch { return {}; }
  }

  async function entrar(volverA = location.href) {
    if (!ACTIVA) return;
    const verificador = aleatorio(48);
    const reto = base64url(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verificador)));
    const estadoOauth = aleatorio(16);
    if (!escribirJson(sessionStorage, CLAVE_PKCE, { verificador, estado: estadoOauth, volver: volverA })) {
      cambiarEstado('error', 'Tu navegador no deja guardar datos de esta web, así que no se puede iniciar sesión.');
      return;
    }
    const q = new URLSearchParams({
      response_type: 'code', client_id: CONFIG.clientId, redirect_uri: VUELTA, scope: 'openid email',
      state: estadoOauth, code_challenge: reto, code_challenge_method: 'S256', lang: 'es',
    });
    location.assign(`${CONFIG.dominio}/oauth2/authorize?${q}`);
  }

  async function pedirTokens(parametros) {
    const res = await fetch(`${CONFIG.dominio}/oauth2/token`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ client_id: CONFIG.clientId, ...parametros }),
    });
    const cuerpo = await res.json().catch(() => ({}));
    if (!res.ok) {
      const err = new Error(cuerpo.error || `HTTP ${res.status}`);
      err.codigo = cuerpo.error;
      throw err;
    }
    return cuerpo;
  }

  function guardarTokens(t, anterior = {}) {
    const id = cargaJwt(t.id_token || '');
    const nueva = {
      access: t.access_token,
      refresh: t.refresh_token || anterior.refresh,
      expira: Date.now() + (t.expires_in || 3600) * 1000,
      email: id.email || anterior.email || '',
      sub: id.sub || anterior.sub || cargaJwt(t.access_token).sub,
    };
    escribirJson(localStorage, CLAVE_SESION, nueva);
    return nueva;
  }

  /** En cuenta.html, a la vuelta del login: cambia el código por los tokens. Devuelve la URL a la que volver. */
  async function completarEntrada() {
    const q = new URLSearchParams(location.search);
    if (!q.has('code') && !q.has('error')) return null;
    const pkce = leerJson(sessionStorage, CLAVE_PKCE);
    escribirJson(sessionStorage, CLAVE_PKCE, null);
    history.replaceState(null, '', location.pathname);
    if (q.has('error')) {
      cambiarEstado('error', 'No se completó el inicio de sesión.');
      return pkce?.volver || null;
    }
    if (!pkce || pkce.estado !== q.get('state')) {
      cambiarEstado('error', 'El inicio de sesión no se pudo verificar. Vuelve a intentarlo.');
      return null;
    }
    try {
      guardarTokens(await pedirTokens({
        grant_type: 'authorization_code', code: q.get('code'), redirect_uri: VUELTA, code_verifier: pkce.verificador,
      }));
    } catch {
      cambiarEstado('error', 'No se pudo completar el inicio de sesión. Vuelve a intentarlo.');
      return pkce.volver || null;
    }
    await cargar();
    return pkce.volver || null;
  }

  async function tokenValido(forzar = false) {
    const s = sesion();
    if (!s) return null;
    if (!forzar && s.access && s.expira - Date.now() > 60_000) return s.access;
    try {
      return guardarTokens(await pedirTokens({ grant_type: 'refresh_token', refresh_token: s.refresh }), s).access;
    } catch (err) {
      if (err.codigo === 'invalid_grant') {
        escribirJson(localStorage, CLAVE_SESION, null);
        cargado = false;
        memoria = {};
        cambiarEstado('fuera', 'La sesión ha caducado. Vuelve a entrar.');
      }
      return null;
    }
  }

  async function llamarApi(metodo, site, cuerpo, { keepalive = false } = {}) {
    for (let intento = 0; intento < 2; intento++) {
      const token = await tokenValido(intento > 0);
      if (!token) return { ok: false, status: 401 };
      let res;
      try {
        res = await fetch(`${CONFIG.api}/study/${site}/progress`, {
          method: metodo,
          headers: { Authorization: `Bearer ${token}`, ...(cuerpo ? { 'Content-Type': 'application/json' } : {}) },
          body: cuerpo ? JSON.stringify(cuerpo) : undefined,
          keepalive,
        });
      } catch {
        return { ok: false, status: 0 };   // sin red o bloqueado
      }
      if (res.status === 401 && intento === 0) continue;
      const datos = res.status === 204 ? {} : await res.json().catch(() => ({}));
      return { ok: res.ok, status: res.status, datos };
    }
    return { ok: false, status: 401 };
  }

  function errorApi(r, guardando = false) {
    if (r.status === 403) {
      cargado = false;
      cambiarEstado('pendiente', 'Tu cuenta Kopi está pendiente de aprobación: podrás evaluarte cuando el administrador la apruebe.');
    } else if (r.status === 401 && !sesion()) {
      cambiarEstado('fuera', detalle);
    } else {
      cambiarEstado('error', guardando
        ? 'No se pudo guardar en tu cuenta Kopi. Se reintentará en cuanto haya conexión; no cierres la página todavía.'
        : 'No se pudo conectar con Kopi. Prueba a recargar la página.');
    }
  }

  /* ── Carga y guardado ──────────────────────────────────────────── */

  /** Trae de la cuenta el progreso de esta web (y el de solo lectura de otras). */
  async function cargar() {
    if (!ACTIVA || !sesion()) { cargado = false; cambiarEstado('fuera', detalle); return info(); }
    cambiarEstado('cargando');
    const r = await llamarApi('GET', SITIO.site);
    if (!r.ok) { errorApi(r); return info(); }
    const remoto = r.datos.datos || {};
    // Lo que aún no se ha guardado gana a lo que llega (se subirá enseguida).
    for (const nombre of pendientes) if (memoria[nombre]) remoto[nombre] = memoria[nombre];
    memoria = remoto;
    const sites = [...new Set(Object.values(AJENAS).map((a) => a.site))];
    const otros = await Promise.all(sites.map((s) => llamarApi('GET', s)));
    ajenas = {};
    for (const [clave, a] of Object.entries(AJENAS)) {
      const o = otros[sites.indexOf(a.site)];
      ajenas[clave] = o && o.ok ? ((o.datos.datos || {})[a.clave] || {}).v ?? null : null;
    }
    cargado = true;
    cambiarEstado(pendientes.size ? 'guardando' : 'al-dia');
    document.dispatchEvent(new CustomEvent(SITIO.eventoSincronizado || 'kopi:sincronizado'));
    if (pendientes.size) programar();
    return info();
  }

  /** Valor de una clave de progreso (o de una ajena, de solo lectura); null si no hay o no se puede. */
  function leer(clave) {
    if (!cargado) return null;
    if (clave in AJENAS) return ajenas[clave] ?? null;
    const nombre = NOMBRE_DE.get(clave);
    return nombre && memoria[nombre] ? memoria[nombre].v ?? null : null;
  }

  /** Guarda un valor de progreso en la cuenta. Devuelve false si no se puede (sin sesión o sin aprobar). */
  function escribir(clave, valor) {
    const nombre = NOMBRE_DE.get(clave);
    if (!nombre || !puede()) return false;
    memoria[nombre] = { v: valor ?? null, t: Date.now() };
    pendientes.add(nombre);
    if (estado !== 'error') cambiarEstado('guardando');
    programar();
    return true;
  }

  function programar() {
    clearTimeout(temporizador);
    temporizador = setTimeout(() => subir(), 800);
  }

  async function subir({ keepalive = false } = {}) {
    clearTimeout(temporizador);
    temporizador = null;
    if (!pendientes.size || !puede()) return;
    const enviar = {};
    for (const nombre of pendientes) enviar[nombre] = memoria[nombre];
    const enviados = [...pendientes];
    pendientes.clear();
    const r = await llamarApi('PUT', SITIO.site, { datos: enviar }, { keepalive });
    if (!r.ok) {
      for (const n of enviados) pendientes.add(n);
      errorApi(r, true);
      if (r.status !== 403) temporizador = setTimeout(() => subir(), 15000);
      return;
    }
    // El servidor devuelve el documento fusionado: si otro dispositivo guardó algo más nuevo, se adopta.
    const fusion = r.datos.datos || {};
    let cambios = false;
    for (const [nombre, e] of Object.entries(fusion)) {
      if (pendientes.has(nombre)) continue;
      if (!memoria[nombre] || e.t > memoria[nombre].t) { memoria[nombre] = e; cambios = true; }
    }
    cambiarEstado(pendientes.size ? 'guardando' : 'al-dia');
    if (cambios) document.dispatchEvent(new CustomEvent(SITIO.eventoSincronizado || 'kopi:sincronizado'));
  }

  // Al cerrar la página con cambios sin subir, se suben ya; al volver a la pestaña, se trae lo de otros dispositivos.
  window.addEventListener('pagehide', () => { if (pendientes.size) subir({ keepalive: true }); });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && sesion() && !['cargando', 'guardando'].includes(estado)) cargar();
  });

  /* ── Salir y borrar ────────────────────────────────────────────── */

  async function salir() {
    const s = sesion();
    if (pendientes.size) await subir();
    escribirJson(localStorage, CLAVE_SESION, null);
    if (s?.refresh) {
      fetch(`${CONFIG.dominio}/oauth2/revoke`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ token: s.refresh, client_id: CONFIG.clientId }),
        keepalive: true,
      }).catch(() => {});
    }
    location.assign(`${CONFIG.dominio}/logout?${new URLSearchParams({ client_id: CONFIG.clientId, logout_uri: VUELTA })}`);
  }

  /** Borra el progreso de esta web en la cuenta Kopi. */
  async function borrarRemoto() {
    const r = await llamarApi('DELETE', SITIO.site);
    if (!r.ok) { errorApi(r); return false; }
    memoria = {};
    pendientes.clear();
    cambiarEstado('al-dia', 'Progreso borrado de tu cuenta Kopi.');
    document.dispatchEvent(new CustomEvent(SITIO.eventoSincronizado || 'kopi:sincronizado'));
    return true;
  }

  /* ── Avisos para la web ────────────────────────────────────────── */

  /** HTML del aviso que sustituye a una evaluación cuando no se puede evaluar. `que`: «evaluarte», «guardar tu cola»… */
  function aviso(que = 'evaluarte y guardar tu progreso') {
    const i = info();
    if (!i.activa) return '<div class="kopi-aviso"><p>La cuenta Kopi no está disponible ahora mismo.</p></div>';
    if (i.conectado && i.estado === 'pendiente') {
      return `<div class="kopi-aviso"><p><strong>Tu cuenta Kopi está pendiente de aprobación.</strong> Cuando el administrador la apruebe podrás ${esc(que)}.</p></div>`;
    }
    if (i.conectado && (i.estado === 'cargando' || i.estado === 'fuera')) {
      return '<div class="kopi-aviso"><p>Cargando tu progreso de Kopi…</p></div>';
    }
    if (i.conectado && i.estado === 'error') {
      return `<div class="kopi-aviso"><p>${esc(i.detalle)}</p><p><button type="button" class="btn btn-secondary btn-secundario btn-sm" data-kopi-reintentar>Reintentar</button></p></div>`;
    }
    return `<div class="kopi-aviso">
        <p><strong>Para ${esc(que)} necesitas tu cuenta Kopi.</strong> El contenido es libre; el progreso y las
          evaluaciones se guardan en tu cuenta, así lo tienes en cualquier dispositivo.</p>
        <p><button type="button" class="btn btn-primary btn-primario btn-sm" data-kopi-entrar>Entrar con Kopi</button>
          <a class="kopi-aviso-mas" href="${esc(VUELTA)}">Qué se guarda</a></p>
      </div>`;
  }

  // Botones de los avisos (delegación: los avisos se pintan en cualquier momento).
  document.addEventListener('click', (ev) => {
    if (ev.target.closest('[data-kopi-entrar]')) entrar(location.href);
    else if (ev.target.closest('[data-kopi-reintentar]')) cargar();
  });

  /* ── Enlace en el menú (antes de "Arquitechthor") ───────────────── */

  function pintarMenu() {
    const links = document.querySelector('.nav-links');
    if (!links || !ACTIVA) return;
    let a = links.querySelector('a[data-cuenta-menu]');
    if (!a) {
      a = document.createElement('a');
      a.href = VUELTA;
      a.dataset.cuentaMenu = '';
      if (document.querySelector('[data-cuenta]')) a.setAttribute('aria-current', 'page');
      // Si el menú tiene un submenú marcado con data-cuenta-destino (p. ej. "Mi estudio" en aws-trainer), el
      // enlace va al final de ese submenú; si no, antes de "Arquitechthor".
      const destino = links.querySelector('[data-cuenta-destino]');
      const ultimo = links.lastElementChild;
      if (destino) {
        destino.appendChild(a);
        if (a.hasAttribute('aria-current')) destino.closest('.nav-menu')?.querySelector('.nav-menu-btn')?.classList.add('is-actual');
      } else if (ultimo && ultimo.tagName === 'A' && /arquitechthor/i.test(ultimo.textContent)) links.insertBefore(a, ultimo);
      else links.appendChild(a);
    }
    const i = info();
    a.textContent = i.conectado ? 'Mi cuenta' : 'Entrar';
    a.title = i.conectado ? `Cuenta Kopi${i.email ? ` (${i.email})` : ''}` : 'Entra con tu cuenta Kopi para evaluarte y guardar tu progreso';
  }

  /** Aviso en la portada (#cuenta-resumen), si la página lo tiene. */
  function pintarResumen() {
    const el = document.getElementById('cuenta-resumen');
    if (!el || !ACTIVA) return;
    el.hidden = false;
    const i = info();
    el.innerHTML = i.conectado
      ? (i.estado === 'pendiente'
        ? `Tu cuenta Kopi está pendiente de aprobación: podrás evaluarte cuando el administrador la apruebe. <a href="${esc(VUELTA)}">Mi cuenta</a>`
        : `Tu progreso se guarda en tu cuenta Kopi (${esc(i.email)}). <a href="${esc(VUELTA)}">Mi cuenta</a>`)
      : `Puedes leerlo todo sin cuenta. Para evaluarte y guardar tu progreso, <button type="button" class="btn-texto" data-kopi-entrar>entra con tu cuenta Kopi</button>.`;
  }

  const api = {
    activa: ACTIVA, info, puede, leer, escribir, cargar, sincronizar: cargar, entrar, completarEntrada, salir, borrarRemoto,
    aviso, listo: null,
    alCambiar(fn) { oyentes.add(fn); return () => oyentes.delete(fn); },
  };
  window.KopiCuenta = api;
  window.SpiderCuenta = api;   // nombre histórico (pagina-cuenta.js y webs antiguas)

  const pintar = () => { pintarResumen(); pintarMenu(); };
  oyentes.add(pintar);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', pintar);
  else pintar();
  // En cuenta.html la carga la lanza la propia página (tras completar el login).
  api.listo = (ACTIVA && sesion() && !new URLSearchParams(location.search).has('code')) ? cargar() : Promise.resolve(info());
})();
