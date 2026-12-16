/**
 * Carga compartida del árbol (data/nodos.json) y utilidades comunes (window.SpiderDatos).
 * Las rutas se resuelven respecto a la raíz del sitio, calculada a partir de la URL de este mismo
 * script, así que funciona igual desde index.html que desde temas/<id>.html y bajo el subdirectorio
 * de GitHub Pages (/tech-trainer/). Siempre rutas relativas, nunca "/data/...".
 */
(function () {
  const RAIZ = new URL('../', document.currentScript.src);

  // Progreso en la cuenta Kopi (assets/cuenta.js, fichero común a todas las webs de estudio). Tech Trainer y
  // AI Trainer comparten site y claves (AI Trainer nació separando el área de IA). El progreso de AWS Trainer se
  // lee de la cuenta en solo lectura (ajenas).
  window.KOPI_SITIO = {
    site: 'tech-spider',                // {site} de la API (STUDY_SITES en kopi-media-admin); id histórico, no cambiar
    nombre: 'Tech Trainer',
    claves: {
      progreso: 'spider.progreso',
      autoevaluacion: 'spider.autoevaluacion',
      leidas: 'spider.leidas',
      evaluaciones: 'spider.evaluaciones',
      simulacros: 'spider.simulacros',
      cola: 'spider.cola',
    },
    ajenas: { 'apuntes-aws.progreso': { site: 'aws-cert-study', clave: 'progreso' } },
    clavesAntiguas: ['spider.sincronizacion', 'spider.leidasPorCuestionario'],
    eventoSincronizado: 'spider:sincronizado',
  };
  const DE_LA_CUENTA = new Set(Object.values(window.KOPI_SITIO.claves));
  const cuenta = () => window.KopiCuenta;

  let cache = null;

  function url(ruta) {
    return new URL(ruta, RAIZ).href;
  }

  async function json(ruta) {
    const res = await fetch(url(ruta), { cache: 'no-cache' });
    if (!res.ok) throw new Error(`${ruta}: HTTP ${res.status}`);
    return res.json();
  }

  /**
   * Árbol completo. "hijos" de cada nodo: primero los propios (en el orden de nodos.json) y
   * después los accesos (nodos que viven en otra rama y aparecen también aquí, ver PLAN.md 4.2).
   */
  function cargar() {
    if (!cache) {
      // Se espera también al progreso de la cuenta Kopi: así, después de cargar(), leer() ya lo tiene.
      const listo = cuenta() ? cuenta().listo : Promise.resolve();
      cache = Promise.all([json('data/nodos.json'), listo]).then(([nodos]) => {
        const porId = new Map(nodos.map((n) => [n.id, n]));
        const propios = new Map();
        const accesos = new Map();
        for (const n of nodos) {
          if (n.padre) agregar(propios, n.padre, n);
          for (const p of n.accesos || []) agregar(accesos, p, n);
        }
        const hijos = new Map(nodos.map((n) => [n.id, [
          ...(propios.get(n.id) || []).map((nodo) => ({ nodo, acceso: false })),
          ...(accesos.get(n.id) || []).map((nodo) => ({ nodo, acceso: true })),
        ]]));
        const raiz = nodos.find((n) => n.tipo === 'raiz');
        const areas = nodos.filter((n) => n.tipo === 'area');
        return { nodos, porId, hijos, raiz, areas };
      });
    }
    return cache;
  }

  function agregar(mapa, clave, valor) {
    if (!mapa.has(clave)) mapa.set(clave, []);
    mapa.get(clave).push(valor);
  }

  /** Temas de una rama (sin repetir los que aparecen como acceso), incluido el propio nodo si es tema. */
  function temasDe(datos, id) {
    const vistos = new Set();
    const pila = [id];
    const temas = [];
    while (pila.length) {
      const actual = pila.pop();
      if (vistos.has(actual)) continue;
      vistos.add(actual);
      const nodo = datos.porId.get(actual);
      if (nodo && nodo.tipo === 'tema') temas.push(nodo);
      for (const h of datos.hijos.get(actual) || []) if (!h.acceso) pila.push(h.nodo.id);
    }
    return temas;
  }

  function esc(texto) {
    return String(texto ?? '').replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
    }[c]));
  }

  /** Nombre visible: el español si lo hay, con el original atenuado: "Gestión de datos (Data Management)". */
  function nombreHtml(nodo) {
    if (!nodo.nombreEs || nodo.nombreEs === nodo.nombre) return esc(nodo.nombre);
    return `${esc(nodo.nombreEs)} <span class="nombre-en">(${esc(nodo.nombre)})</span>`;
  }

  function nombreTexto(nodo) {
    return nodo.nombreEs || nodo.nombre;
  }

  /** Icono propio del área, pintado con su color como máscara CSS (decorativo: el nombre va al lado). */
  function iconoArea(area, clase = 'icono-area') {
    if (!area) return '';
    const estilo = `--c:${area.color};--icono:url('${url(`assets/iconos/areas/${area.id}.svg`)}')`;
    return `<span class="${clase}" style="${esc(estilo)}" aria-hidden="true"></span>`;
  }

  /**
   * Almacenamiento local (ver aviso legal, privacidad). Todas las claves empiezan por "spider." y
   * cualquier fallo (navegación privada, almacenamiento bloqueado) se trata como "sin datos": la
   * web funciona igual, solo que no recuerda nada.
   */
  const CLAVES = {
    progreso: 'spider.progreso',
    autoevaluacion: 'spider.autoevaluacion',
    evaluaciones: 'spider.evaluaciones',
    simulacros: 'spider.simulacros',
    vista: 'spider.vista',
    lectura: 'spider.lectura',
    leidas: 'spider.leidas',
    cola: 'spider.cola',
  };

  function leer(nombre, porDefecto = {}) {
    if (DE_LA_CUENTA.has(CLAVES[nombre])) return (cuenta() && cuenta().leer(CLAVES[nombre])) ?? porDefecto;
    try {
      const valor = JSON.parse(localStorage.getItem(CLAVES[nombre]) || 'null');
      return valor ?? porDefecto;
    } catch {
      return porDefecto;
    }
  }

  function guardar(nombre, valor) {
    if (DE_LA_CUENTA.has(CLAVES[nombre])) {
      // Progreso: va a la cuenta Kopi (si no hay sesión aprobada, no se guarda nada).
      const ok = Boolean(cuenta() && cuenta().escribir(CLAVES[nombre], valor ?? null));
      if (ok) document.dispatchEvent(new CustomEvent('spider:guardado', { detail: nombre }));
      return ok;
    }
    try {
      if (valor === undefined || valor === null) localStorage.removeItem(CLAVES[nombre]);
      else localStorage.setItem(CLAVES[nombre], JSON.stringify(valor));
      return true;
    } catch {
      return false;
    }
  }

  function formatoFecha(iso) {
    const [a, m, d] = iso.split('-');
    return `${d}/${m}/${a}`;
  }

  /** Progreso de las preguntas: { "<tema>": { aciertos, fallos?, total, finalizado } } (spider.progreso). */
  function leerProgreso() {
    return leer('progreso');
  }

  function guardarProgreso(idTema, entrada) {
    const todo = leerProgreso();
    if (entrada) todo[idTema] = entrada;
    else delete todo[idTema];
    return guardar('progreso', Object.keys(todo).length ? todo : null);
  }

  /**
   * Ficha de un nodo: temas/<id>.html si está publicada; si no, la ficha genérica
   * tema.html?id=<id> ("Próximamente", con su frase, lo que contiene y sus relacionados).
   * Los externos (AWS) van a su guía en AWS Trainer.
   */
  function urlFicha(nodo) {
    if (nodo.externo) return url(nodo.externo.url);
    if (nodo.tipo === 'raiz') return url('index.html');
    const base = prefijoSitio(nodo);
    return nodo.estado === 'publicado' ? url(`${base}temas/${nodo.id}.html`) : url(`${base}tema.html?id=${encodeURIComponent(nodo.id)}`);
  }

  /**
   * Webs hermanas (mismo origen, mismas claves spider.* y mismo formato de fichas y preguntas): un nodo
   * con "sitio" vive en otra de ellas. Tech Trainer tiene así el área de IA, que vive en AI Trainer, y
   * AI Trainer los temas de Tech Trainer con los que se relaciona. Su ficha y sus preguntas se piden allí.
   */
  const SITIOS = { 'tech-trainer': '../tech-trainer/', 'ai-trainer': '../ai-trainer/' };
  const NOMBRES_SITIO = { 'tech-trainer': 'Tech Trainer', 'ai-trainer': 'AI Trainer' };
  function prefijoSitio(nodo) {
    return (nodo && nodo.sitio && SITIOS[nodo.sitio]) || '';
  }
  function nombreSitio(nodo) {
    return (nodo && nodo.sitio && NOMBRES_SITIO[nodo.sitio]) || '';
  }

  /**
   * Fichas leídas (spider.leidas): { "<id>": "AAAA-MM-DD" }, la fecha en que se marcó. Solo cuentan
   * las fichas escritas (publicadas y no externas). Si la ficha se revisó después ("revisado"
   * posterior a esa fecha), queda "actualizada desde que la leíste".
   */
  function tieneFicha(nodo) {
    return Boolean(nodo) && nodo.tipo !== 'raiz' && !nodo.externo && nodo.estado === 'publicado';
  }

  /** null si no está leída; si lo está, { fecha, actualizada }. */
  function lecturaDe(nodo, leidas = leer('leidas')) {
    const fecha = tieneFicha(nodo) ? leidas[nodo.id] : null;
    if (!fecha) return null;
    return { fecha, actualizada: Boolean(nodo.revisado && nodo.revisado > fecha) };
  }

  /** Marca (fecha de hoy) o desmarca una ficha como leída. */
  function marcarLeida(id, leida) {
    const leidas = leer('leidas');
    if (leida) leidas[id] = hoy(); else delete leidas[id];
    return guardar('leidas', Object.keys(leidas).length ? leidas : null);
  }

  /**
   * Cola de estudio (spider.cola): { "<id>": "<fecha y hora ISO en que se añadió>" }. Se muestra en
   * cola.html de la primera añadida a la última. Un objeto (y no una lista) para que la primera
   * sincronización con la cuenta Kopi una lo de los dos lados sin perder nada (assets/cuenta.js).
   */
  function leerCola() {
    const cola = leer('cola');
    return cola && typeof cola === 'object' && !Array.isArray(cola) ? cola : {};
  }

  /** Ids de la cola en orden: primero el que lleva más tiempo. */
  function ordenCola(cola = leerCola()) {
    return Object.keys(cola).sort((a, b) => String(cola[a]).localeCompare(String(cola[b])) || a.localeCompare(b));
  }

  /** Posición (1, 2…) de una ficha en la cola, o 0 si no está. */
  function posicionEnCola(id, cola = leerCola()) {
    return ordenCola(cola).indexOf(id) + 1;
  }

  /** Añade una ficha al final de la cola (si no estaba) o la quita. */
  function ponerEnCola(id, si) {
    const cola = leerCola();
    if (si && !cola[id]) cola[id] = new Date().toISOString();
    else if (!si) delete cola[id];
    return guardar('cola', Object.keys(cola).length ? cola : null);
  }

  /**
   * Una sola vez por navegador: los cuestionarios aprobados al 100 % antes de que existiera esta
   * regla marcan su ficha como leída, con la fecha en que se aprobaron. Después ya no se repite,
   * para respetar a quien desmarque una ficha (la regla nueva la aplica SpiderPreguntas.registrar).
   */
  const CLAVE_MIGRACION_LEIDAS = 'spider.leidasPorCuestionario';
  function leidasPorCuestionario() {
    try {
      if (localStorage.getItem(CLAVE_MIGRACION_LEIDAS)) return;
      const leidas = leer('leidas');
      let cambios = 0;
      for (const [id, p] of Object.entries(leerProgreso())) {
        if (p && p.finalizado && !leidas[id]) { leidas[id] = p.finalizado; cambios++; }
      }
      if (cambios) guardar('leidas', leidas);
      localStorage.setItem(CLAVE_MIGRACION_LEIDAS, '1');
    } catch {
      // sin localStorage: no hay nada que migrar
    }
  }

  /**
   * Progreso de AWS Trainer (aws-trainer), en solo lectura: las dos webs comparten origen y, por
   * tanto, localStorage (docs/PLAN.md 5.6). Formato de aquella web: { "<servicio>": { aciertos: [ids],
   * fallos?, total, finalizado? } }; un servicio está superado ("finalizado") cuando se han acertado
   * todas sus preguntas. Aquí nunca se escribe.
   */
  const CLAVE_PROGRESO_AWS = 'apuntes-aws.progreso';
  function leerProgresoAws() {
    const v = cuenta() ? cuenta().leer(CLAVE_PROGRESO_AWS) : null;
    return v && typeof v === 'object' ? v : {};
  }

  /** Se puede evaluar y guardar progreso: sesión Kopi aprobada y progreso cargado. */
  const puede = () => Boolean(cuenta() && cuenta().puede());
  /** Aviso (HTML) que sustituye a una evaluación sin cuenta. */
  const avisoCuenta = (que) => (cuenta() ? cuenta().aviso(que) : '');

  /** Estado en AWS Trainer de un nodo externo: null si no se ha empezado; si no, { aciertos, total, finalizado, parte }. */
  function progresoAws(nodo, progreso = leerProgresoAws()) {
    const id = nodo && nodo.externo && nodo.externo.id;
    const p = id ? progreso[id] : null;
    if (!p || !p.total) return null;
    const aciertos = Math.min(p.total, new Set(p.aciertos || []).size);
    if (!aciertos && !(p.fallos || []).length && !p.finalizado) return null;
    return { aciertos, total: p.total, finalizado: p.finalizado || null, parte: p.finalizado ? 1 : aciertos / p.total };
  }

  /** Fecha local de hoy en AAAA-MM-DD. */
  function hoy() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  /** Glosario de siglas y conceptos (data/glosario.json), compartido por siglas.js y glosario.js. */
  let glosario = null;
  function cargarGlosario() {
    if (!glosario) glosario = json('data/glosario.json');
    return glosario;
  }

  window.SpiderDatos = {
    url, json, cargar, temasDe, esc, nombreHtml, nombreTexto, iconoArea, leer, guardar, formatoFecha,
    leerProgreso, guardarProgreso, leerProgresoAws, progresoAws, urlFicha, prefijoSitio, nombreSitio, cargarGlosario, tieneFicha, lecturaDe, marcarLeida, hoy,
    leerCola, ordenCola, posicionEnCola, ponerEnCola, puede, avisoCuenta,
    claves: CLAVES,
  };
})();
