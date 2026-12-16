/**
 * cuenta.html: vuelta del inicio de sesión de Kopi (cambia el código por los tokens) y gestión de la cuenta
 * (estado, recargar, salir, borrar el progreso de esta web). La lógica está en assets/cuenta.js (KopiCuenta);
 * aquí solo se pinta. FICHERO COMÚN: idéntico en todas las webs de estudio.
 */
(async function () {
  const C = window.KopiCuenta;
  const $ = (id) => document.getElementById(id);
  const estadoEl = $('cuenta-estado');
  const btn = { entrar: $('btn-entrar'), sincronizar: $('btn-sincronizar'), salir: $('btn-salir'), borrar: $('btn-borrar') };
  let confirmandoBorrado = false;

  const TEXTOS = {
    cargando: 'Cargando tu progreso…',
    guardando: 'Guardando…',
    'al-dia': 'Tu progreso está guardado en tu cuenta Kopi.',
  };

  function pintar(i = C.info()) {
    if (!i.activa) {
      estadoEl.textContent = 'La conexión con la cuenta Kopi no está disponible ahora mismo.';
      for (const b of Object.values(btn)) b.hidden = true;
      return;
    }
    const base = i.conectado
      ? `Has entrado como ${i.email || 'usuario de Kopi'}. ${i.detalle || TEXTOS[i.estado] || ''}`
      : `${i.detalle ? `${i.detalle} ` : ''}No has entrado. Puedes leer todo el contenido; para evaluarte y guardar tu progreso, entra con tu cuenta Kopi.`;
    estadoEl.textContent = base.trim();
    estadoEl.classList.toggle('callout-warn', i.estado === 'error' || i.estado === 'pendiente');
    btn.entrar.hidden = i.conectado;
    btn.sincronizar.hidden = !i.conectado;
    btn.salir.hidden = !i.conectado;
    btn.borrar.hidden = !i.conectado || i.estado === 'pendiente';
    btn.sincronizar.disabled = i.estado === 'cargando';
  }

  if (!C) return;
  C.alCambiar(pintar);
  pintar();

  const inicio = new URL('index.html', location.href).href;
  btn.entrar.addEventListener('click', () => C.entrar(document.referrer && new URL(document.referrer).origin === location.origin ? document.referrer : inicio));
  btn.sincronizar.addEventListener('click', () => C.cargar());
  btn.salir.addEventListener('click', () => C.salir());
  btn.borrar.addEventListener('click', async () => {
    // Dos pasos, sin diálogos del navegador: el primer clic pide confirmación.
    if (!confirmandoBorrado) {
      confirmandoBorrado = true;
      btn.borrar.textContent = 'Pulsa otra vez para borrar tu progreso de esta web';
      setTimeout(() => { confirmandoBorrado = false; btn.borrar.textContent = 'Borrar mi progreso de esta web'; }, 6000);
      return;
    }
    confirmandoBorrado = false;
    btn.borrar.textContent = 'Borrar mi progreso de esta web';
    await C.borrarRemoto();
  });

  const volver = await C.completarEntrada();
  // Login completado: de vuelta a la página desde la que se entró.
  if (volver && C.info().conectado && new URL(volver, location.href).origin === location.origin) {
    location.replace(volver);
    return;
  }
  if (volver) {
    const enlace = $('cuenta-volver');
    enlace.querySelector('a').href = volver;
    enlace.hidden = false;
  }
})();
