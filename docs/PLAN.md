# Plan de trabajo: Tech Trainer (`tech-trainer`)

Web pública y estática para estudiar el mapa de tecnologías de un *Software Engineer*
(`docs/tecnologias.md`), inspirada en `aws-trainer`. Se publica con GitHub Pages en
`https://arquitechthor.github.io/tech-trainer/`.

Este fichero sirve para **retomar el trabajo en cualquier momento**: antes de empezar una sesión
lee "Estado actual"; al terminar, marca las tareas hechas, actualiza "Próximo paso" y añade una
línea al "Registro de sesiones".

---

## Estado actual

- **Los significados de «bean» (2026-12-03, petición del usuario):** desambiguación completa del término. Fichas
  nuevas `javabeans` (convención de Java SE), `cdi` (estándar de Jakarta EE, con ámbitos, productores,
  cualificadores, interceptores, eventos, CDI Lite/Full, ArC de Quarkus y tabla de equivalencias con Spring), `ejb`
  (tipos, historia y por qué nació Spring) y `jmx` (MBeans y MXBeans). Tabla con los seis significados en
  `spring-core` (`#bean-desambiguacion`) y concepto «Bean» en el glosario, enlazados desde cada ficha; secciones
  nuevas «¿Y en Quarkus o Jakarta EE?» (Spring Core) y «Los beans en Quarkus» (Quarkus). 32 preguntas nuevas.
  Probadas en Chrome sin ventana y a 375 px. Pendiente de revisión del usuario.
- **Classpath, reflexión y beans (2026-12-03, petición del usuario):** tres fichas para entender la frase «Spring Boot
  arranca, escanea el classpath, lee anotaciones por reflexión y monta los beans en tiempo de ejecución». Temas nuevos
  bajo Java `classpath` («Classpath y carga de clases») y `reflection` («Reflexión y anotaciones»), y ficha de
  `spring-core` centrada en el contenedor IoC y los beans, con la frase recorrida paso a paso. 9 preguntas por tema
  (27), «Caso real: Kopi Chess» en las tres (Failsafe y `BOOT-INF`, caché AOT con JAR desempaquetados,
  `-parameters`, ADR-002, `UseCaseConfiguration`, `@Primary`, `SmartLifecycle`). Fuentes comprobadas el 03/12/2026.
  Probadas en Chrome sin ventana y a 375 px. Pendiente de revisión del usuario.
- **Diez fichas nuevas (2026-11-27, petición del usuario), sin probar en el navegador:** Quarkus (tema nuevo del
  área Backend), LangChain4j, Structured Outputs, Tool Calling, Evals, Rate Limits/Retries/Fallbacks, WireMock,
  Kubernetes, Apache Kafka y Git, elegidas por su uso diario en un backend Java con IA. 8 preguntas originales por
  tema (80 en total), con las opciones barajadas y la correcta como opción más larga solo en 19 de las 69 de
  respuesta única. «Caso real: Kopi Chess» en WireMock (`FakeKopi`) y Git (PR, Conventional Commits, git-cliff).
  Fuentes comprobadas el 27/11/2026. Validador en verde.
- **Cola de estudio (2026-11-27, petición del usuario), sin probar en el navegador:** botón «＋ Añadir a la
  cola» en la cabecera de cada ficha escrita (`tema.js`; ya en la cola dice su posición y pulsarlo la quita),
  enlace «Cola» en el menú y página `cola.html` (`assets/cola.js`, noindex) con las fichas de la primera añadida a
  la última, la fecha de cada una, si ya está leída y "Quitar". Clave `spider.cola` (`{ id: fecha ISO }`),
  sincronizada con la cuenta Kopi. Igual en aws-trainer (`apuntes-aws.cola`, en Mi estudio › Cola).
- **Idiomas: inglés e italiano (2026-11-16, petición del usuario), solo planificado:** el español sigue
  siendo el idioma por defecto. Plan completo en [`docs/PLAN-IDIOMAS.md`](PLAN-IDIOMAS.md): traducción
  de interfaz, árbol, glosario, fichas y preguntas, y voces por idioma (lectura y audios de Kopi).
  Pendiente de que el usuario resuelva sus decisiones I1–I7.
- **AWS completo en el mapa y progreso de AWS Trainer (2026-11-11, decisión del usuario), publicado:**
  la rama AWS tiene ya los **177 servicios** de aws-trainer como nodos `externo`, agrupados en sus
  **19 categorías oficiales** y generados con `python scripts/importar_aws.py` desde
  `aws-trainer/data/servicios.json` y `categorias.json`. El mapa lee en solo lectura
  `apuntes-aws.progreso` (✓ en los superados, insignia en el panel y "Superados en AWS Trainer" en las
  ramas), y en el radar AWS cuenta como **un solo tema** del área Nube. aws-trainer tiene a su vez su
  propia telaraña de AWS en Mi progreso. Ver 5.6 y 4.2.1. Pendiente de que el usuario lo pruebe en
  producción. Queda fuera, por ahora, que la cuenta Kopi de Spider traiga el progreso de AWS en un
  dispositivo donde aún no se ha abierto aws-trainer.
- **Fase 1 completa (2026-11-02):** `data/nodos.json` generado (355 nodos: 13 áreas, 64 bloques,
  277 temas; 12 accesos; 21 externos a aws-trainer), iconos de las áreas y validador en verde
  (`python scripts/revisar_arbol.py`). Desde ahora **`data/nodos.json` es la fuente de verdad**.
- El 2026-11-02 el usuario aceptó D2, D3, D5 y D7, decidió que la vista **Telaraña sea la
  predeterminada** y que AWS solo se **enlaza**.
- **Decisiones cerradas (2026-11-02):** nombre **Tech Trainer** (D1), cada tema existe una sola vez
  (D4) y área 12 sin test **salvo Scrum**, que será detallado, evaluable y con certificación (D6).
  Licencia cambiada a CC BY-SA 4.0 (tarea 0.3).
- **Pendiente de datos del usuario:** sus propuestas de temáticas para fases posteriores (ver
  "Propuestas del usuario" en la Fase 8).
- **Fase 2 completa (2026-11-02)** salvo el enlace desde las otras tres webs (tarea 2.6, aplazada):
  web publicada en GitHub Pages con portada provisional (las 13 áreas como tarjetas), aviso legal,
  logo y favicons propios, `datos.js` y `CLAUDE.md` del repo.
- **Fase 3 en curso (2026-11-02):** telaraña **publicada** (commit `adf8322`): `arbol.js`,
  `telarana.js` y `mapa.js` con recentrado, migas, URL e historial, teclado, panel de detalle y
  autoevaluación (tareas 3.1–3.4), revisada por el usuario. Portada: cabecera y mapa (Telaraña o
  Cajas); las tarjetas de áreas se retiraron el 2026-11-03.
- **3.5 publicada (2026-11-03):** buscador, "Color por" área/mi nivel y filtros.
- **3.6 publicada (2026-11-03):** vista Cajas y conmutador "Telaraña | Cajas", pendiente de que el
  usuario la pruebe en producción.
- **Piloto de IA (2026-11-03), pendiente de revisión del usuario:** regla "todo nodo tiene ficha",
  fichas publicadas del área IA y de 6 temas (IA, ML, DL, IA generativa, LLMs, agentes) con 71
  preguntas, glosario de siglas y conceptos con tooltip y enlace, evaluación por tema y por rama.
  Ampliado a petición del usuario (para sus pruebas) con parámetros, arquitectura, datos
  estructurados, regresión, sesgo, varianza, NLP y Transformer. **Duda abierta:** "Estructura" se
  cubrió en dos sentidos (arquitectura del modelo y datos estructurados); confirmar con el usuario si
  se refería a otra cosa (p. ej. salidas estructuradas de un LLM). El usuario está haciendo pruebas
  con esos conceptos: recoger su feedback antes de seguir.
- **Piloto de IA revisado por el usuario (2026-11-05):** lo da por bueno.
- **Fase 3 completa (2026-11-05):** 3.8 radar "Mi telaraña", 3.7 responsive y accesibilidad y 3.9
  vista general, en ese orden (decisión del usuario). **Revisada por el usuario en producción
  (2026-11-19):** radar, vista General y móvil, todo bien y usable.
- **Próximo paso (2026-11-19):** contenido con el criterio nuevo (decisión "Orden del contenido" en
  la sección 2): temas sueltos y relevantes de distintas áreas, sacados de los proyectos personales
  (Kopi Chess, Kopi, Prompt Quest), en lugar de completar una rama entera. Ejemplos del usuario:
  lambdas de Java 8, Spring AI (ya publicada), caché en Java 25 (solo ejemplos: el usuario pide que
  Claude priorice lo más relevante de los proyectos, **sobre todo Kopi Chess**). Cola propuesta en la
  Fase 7 ("Cola desde Kopi Chess"); se empieza por la 1. Antes de cada tema, comprobar si cabe en un
  nodo existente o si hace falta uno nuevo (registrarlo en 4.2.1). El repaso de términos sin explicar ya no es una tarea aparte: la regla
  "cada ficha se entiende sola" se aplica siempre, al escribir o tocar cualquier ficha.
- **Tarea 2.6 casi cerrada (2026-11-03):**
  enlaces publicados en `kopi-web`, `aws-trainer`, `arquitechthor.github.io` y
  `kopi-chess`; falta `kopi-docs/politicas.md`, que no está versionado y vive en otro ordenador: se
  actualiza cuando se trabaje allí (política "Mismo menú y pie": añadir Tech Trainer a la lista).
- **Fichas leídas (2026-11-04):** "Marcar como leída" en cada ficha escrita, sugerencia al llegar al
  final del texto o al terminar "Escuchar", ✓/↻ en la Telaraña, las Cajas, "Qué contiene" y
  "Relacionados", filtro Estado → "Mi lectura" (leídas, sin leer, actualizadas) y "Fichas leídas
  X de Y" por rama en el panel. Pendiente de que el usuario lo pruebe en producción.
- **Lectura en voz alta (2026-11-04):** botón "Escuchar" en las fichas (Fase 8), pendiente de que el usuario
  lo pruebe en producción.
- **Tema nuevo (2026-11-06):** Reasoning Models bajo LLMs, con ficha publicada y 9 preguntas, y
  concepto "Sistema 1 y Sistema 2" en el glosario. Pendiente de revisión del usuario.
- **Cuenta Kopi (2026-11-06), decisión del usuario:** el progreso se puede guardar también en la
  cuenta Kopi (4.5.1, tareas 5.7 y 5.8), en Tech Trainer **y en aws-trainer** (hecho el mismo día a
  petición del usuario). Exportar/Importar, descartado. Código terminado y subido en los tres repos;
  **falta la parte de AWS y la prueba real**, que se hacen desde otro ordenador (en el de trabajo no
  hay AWS CLI). Pasos exactos en "Cuenta Kopi: cómo terminarlo" justo debajo.
- **Cuenta Kopi (2026-11-07):** pasos 1, 2, 3 y 6 hechos. Bootstrap ejecutado: el User Pool ya tenía
  dominio (`https://eu-south-2yunp5zgur.auth.eu-south-2.amazoncognito.com`, gestionado v2), que se
  reutiliza; Client ID `4fmvo9933fn16s18d0snjqm22q`; authorizer `ecbe7l`. Comprobado sin login: el
  authorize redirige al login (y rechaza URLs de vuelta ajenas), `/study/*` sin token da 401, el
  preflight CORS desde `arquitechthor.github.io` pasa, las tres rutas `/study/*` usan solo el
  authorizer nuevo y ninguna otra ruta lo usa (aislamiento por audiencia). Privacidad y eliminación
  de cuenta de `kopi-web` actualizadas. **Falta:** pasos 4–5 con login real (local y producción) y
  la comprobación de seguridad con token real (`GET /notes` → 401); después marcar 5.7 y 5.8.

- **Spring AI (2026-11-07), petición del usuario:** ficha de Spring AI (versión 2.x, con 10 preguntas)
  y presentaciones de Ecosistema Java, Integración de IA, Spring Framework y Backend. Primer bloque de
  código en una ficha: `styles.css` gana `.doc pre` (scroll dentro del bloque). Pendiente de revisión
  del usuario.

- **Terraform (2026-11-07), petición del usuario:** ruta completa hasta Terraform: ficha de Terraform
  (1.x, con 10 preguntas) y presentaciones de Infraestructura como código y del área DevOps. Pendiente
  de revisión del usuario.

#### Cuenta Kopi: cómo terminarlo (lista para retomar en otro ordenador)

Repos (en el otro ordenador las rutas pueden cambiar): `tech-trainer`, `aws-trainer` y
`kopi/kopi-media-admin`. Estado al subirlo (2026-11-06): commits con el código en los tres; en
`kopi-media-admin` el push hizo fallar el job de Lambdas del CI para `kopi-getStudyProgress`,
`kopi-saveStudyProgress` y `kopi-deleteStudyProgress`, porque aún no existen (el CI solo actualiza
funciones existentes): **es lo esperado** y lo arregla el paso 2 (que sube su código al crearlas).

1. `git pull` en los tres repos.
2. Con AWS CLI v2 reciente y credenciales de admin de la cuenta de Kopi (`aws sts get-caller-identity`
   debe dar la cuenta 050022126439), desde `kopi-media-admin`:
   `powershell -ExecutionPolicy Bypass -File documentation\scriptsootstrap-study-progress.ps1`.
   Es idempotente. Si el prefijo `kopi-login` del dominio de Cognito está cogido por otra cuenta,
   cambia `$domainPrefix` en el script y repite. Si el User Pool está en el plan Lite, el script usa la
   interfaz clásica de login (en inglés) en vez de la gestionada v2; vale igual.
3. Al final imprime **Dominio de login** y **Client ID**. Ponlos en `CONFIG.dominio` y
   `CONFIG.clientId` de `assets/cuenta.js` en **los dos** repos de webs (Tech Trainer y aws-trainer) y
   en `kopi-media-admin/config/cognito-values.txt`. En Tech Trainer ejecuta después
   `python scripts/versionar.py` y `python scripts/revisar_arbol.py`.
4. Prueba en local: `python -m http.server 8765` en cada repo (de uno en uno; el puerto 8765 está
   registrado como URL de vuelta y en el CORS) y abre `http://localhost:8765/cuenta.html`:
   - «Entrar con Kopi» → página de login de Kopi → vuelve y queda «al día».
   - Responde una pregunta (o marca un nivel) y comprueba en DynamoDB (`kopi_study_progress`) que
     aparece el ítem `ownerId` + `site`.
   - En otro navegador, entra con la misma cuenta: se une lo local con lo remoto.
   - Una cuenta sin aprobar (sin grupo) ve «pendiente de aprobación» (403).
   - Salir y «Borrar mi progreso de Kopi».
   - **Seguridad (obligatorio):** con el access token de la sesión (`kopi.estudio.sesion` en
     `localStorage`), `GET https://api.kopitools.link/notes` debe dar **401**: el token de las webs de
     estudio no puede leer nada más de Kopi. Y la app Angular (`app.kopitools.link`) debe seguir
     funcionando como siempre.
5. Commit y push de los tres repos. Repite la prueba en producción
   (`https://arquitechthor.github.io/tech-trainer/cuenta.html` y
   `https://arquitechthor.github.io/aws-trainer/cuenta.html`); entrar en una debe valer en la otra.
6. Pendiente aparte: mencionar el progreso de Tech Trainer y AWS Trainer en la política de privacidad de
   Kopi Tools (`kopi-web/legal/privacidad.html`).
7. Marca 5.7 y 5.8 aquí y actualiza "Estado actual" de este PLAN y del de aws-trainer.
- **Java moderno (2026-11-19), primer tema de la cola de Kopi Chess:** ficha `temas/modern-java.html`
  (de Java 8 a 25, una sección por novedad, caso real de Kopi Chess y caché AOT medida) con 14
  preguntas sin Kopi Chess. Sin probar en navegador en local (no se permitió levantar el servidor):
  comprobar en producción.
- **Concurrencia (2026-11-19), segundo tema de la cola:** ficha `temas/concurrency.html` con 13
  preguntas sin Kopi Chess. Sin probar en navegador en local: comprobar en producción. Siguiente: la 3
  de la cola (`testcontainers`).
- **Temas de AIF-C01 para AWS Trainer (2026-11-20, pedido por el usuario):** primer paso del plan conjunto
  con aws-trainer (su `PLAN.md`, "AIF-C01, conceptos en Tech Trainer"). Publicadas 8 fichas del área IA
  con 83 preguntas, todas con `"certificaciones": ["AIF-C01"]` y `"dominio"` (nombres en español de
  `aws-trainer/data/certificaciones.json`): `tokens-context-window`, `prompt-engineering`,
  `hallucinations`, `rag`, `fine-tuning`, `model-selection` y dos nodos nuevos, `model-evaluation-metrics`
  (bajo `artificial-intelligence`) y `responsible-ai` (bajo `ai-security-governance`). Contenido
  alineado con la guía del examen v1.2 (29/10/2026). Casos reales de Prompt Quest y Kopi (no hay IA en Kopi
  Chess). Sin probar en navegador (no se permitió levantar el servidor): comprobar en producción.
  **Paso 3 hecho el mismo día:** 63 preguntas de las fichas de IA ya publicadas etiquetadas con AIF-C01 y su
  dominio (IA, ML, DL, IA generativa, LLMs, agentes, razonamiento y muestreo; se dejan fuera Spring AI, IA
  simbólica, la definición de la OCDE y los detalles internos de las redes). Tech Trainer tiene 146 preguntas
  de AIF-C01: IA y ML 30, IA generativa 39, aplicaciones 55, IA responsable 13, seguridad 9.
  **Paso 4 hecho el mismo día:** el simulacro de AIF-C01 de aws-trainer lee en solo lectura estas
  preguntas desde los temas que lista su `data/spider.json`. **Si se etiqueta con AIF-C01 un tema nuevo,
  hay que añadirlo a ese fichero.** **Paso 5 hecho el mismo día:** aws-trainer tiene la página
  "Conceptos › AIF-C01" (`conceptos-aif-c01.html`), que enlaza a estas fichas con su nombre, frase y número de
  preguntas: **si se publica, renombra o etiqueta un tema de IA para AIF-C01, ejecutar allí
  `python scripts/generar_conceptos.py --escribir`.** Plan conjunto de AIF-C01 completo.
  Después volvió la cola de Kopi Chess: la 3 (`testcontainers`) se publicó el mismo día.
- **Modelo C4 (2026-11-20, pedido por el usuario):** nodo nuevo `c4-model` (tema directo del área de
  arquitectura, con acceso desde `collaboration`) con ficha y 11 preguntas; caso real: Kopi Chess traducido
  a los cuatro niveles. Sin probar en navegador: comprobar en producción.
- **Testcontainers (2026-11-20), tercer tema de la cola de Kopi Chess:** ficha `temas/testcontainers.html`
  con 11 preguntas sin Kopi Chess; primera ficha publicada del área Testing. Sin probar en navegador:
  comprobar en producción. **Siguiente:** la 4 de la cola (`strategy-pattern`, `decorator-pattern`,
  `adapter-pattern`).
- **Última actualización:** 2026-11-20 (temas de AIF-C01, modelo C4 y Testcontainers)

---

## 1. Objetivo

1. **Ver el conjunto de un vistazo:** la portada es un **mapa interactivo** del árbol de
   tecnologías (13 áreas → 56 bloques → ~295 temas) en forma de **telaraña** (vista
   predeterminada: anillos concéntricos alrededor del nodo enfocado) y, como alternativa, de
   **cajas dentro de cajas**, con zoom por niveles, búsqueda y el progreso pintado encima. Tiene
   que entenderse sin instrucciones.
2. **Estudiar cada tema:** una guía por tema (apuntes propios en español, enlaces a fuentes).
3. **Evaluarse por tema y por rama:** preguntas originales por tema; se puede evaluar un tema, un
   bloque o un área entera (las preguntas de todos sus descendientes).
4. **Certificaciones temáticas (futuro):** Java OCP, Spring Professional, CKAD, Terraform, etc.,
   como "lentes" sobre el mismo mapa (qué temas entran y con qué peso) y con simulacro propio.
5. **Mismo estilo y reglas que `aws-trainer`:** HTML/CSS/JS sin build, GitHub Pages, menú y pie
   comunes, todo en español, progreso solo en el navegador.

### Lo que el árbol nos dice (análisis de `docs/tecnologias.md`)

| Dato | Valor |
|---|---|
| Nodos | 364 (tras la ampliación del área 13 del 2026-11-02; antes 322): 1 raíz, 13 áreas, 56 bloques, 227 temas de nivel 3 y 68 subtemas de nivel 4 |
| Hojas | 276 (antes 245) |
| Profundidad | variable: la mayoría termina en el nivel 3, pero hay ramas de 4 (Java, Spring Data, Resilience Patterns, AWS, Domain Knowledge) y una de 2 (TypeScript, sin hijos) |
| Duplicados exactos | `SOLID`, `Code Reviews`, `Spring Security` aparecen en dos sitios |
| Duplicados con otro nombre | `Object-Oriented Programming (OOP)` / `Object-Oriented Programming`; `HTTP Fundamentals` / `HTTP / HTTPS`; `Amazon SQS` / `SQS`; `Amazon EventBridge` / `EventBridge`; `AWS Cognito` / `Cognito`; `AWS CloudFormation` / `CloudFormation`; `DynamoDB (Key-Value / Document)` / `DynamoDB`; `Spring Data JPA` ≈ `Jakarta Persistence (JPA)` (relacionados, no iguales) |
| Solapamiento con `aws-trainer` | toda la rama "Amazon Web Services" (19 servicios) y los servicios sueltos de otras ramas (SQS, EventBridge, Cognito, CloudFormation, CDK, DynamoDB) ya tienen guía y preguntas allí |
| Nodos no técnicos | área 12 (Comunicación, Liderazgo, Idiomas, Dominios de negocio): se evalúan mal con test; ver D6. **Scrum es la excepción**: detallado, evaluable y con certificación |

Consecuencias para el diseño:
- El modelo de datos tiene que admitir **un tema en varios sitios del mapa** (un nodo, un sitio
  "principal" y "accesos" en los demás) para no duplicar guías, preguntas ni progreso.
- El mapa no puede asumir profundidad fija: la navegación es recursiva.
- Los nodos de AWS son **enlaces** a `aws-trainer`, no guías nuevas ni preguntas (decisión
  del usuario; ver 5.6).

---

## 2. Decisiones tomadas

| Tema | Decisión |
|---|---|
| Stack | HTML/CSS/JS puro, sin framework, sin build, sin `package.json`, igual que `aws-trainer` y `kopi-web`. Las librerías, si hacen falta, en copia local en `assets/vendor/` (sin CDN ni peticiones a terceros), como jsPDF en `aws-trainer`. |
| Hosting | GitHub Pages desde `main` / raíz, con `.nojekyll`. Sin workflow: cada push a `main` despliega. Sin PRs (política "Desarrollo directo a main"). |
| Rutas | Siempre **relativas** (la web vive bajo `/tech-trainer/`). Un `assets/datos.js` resuelve las rutas desde su propio `<script src>`, como `AwsDatos`. |
| Estilo | Paleta y componentes de `aws-trainer/styles.css` (que a su vez vienen de `kopi-web`), **copiados**: los repos son independientes. Tema oscuro como el resto de webs. |
| Idioma | Interfaz y apuntes en **español**. Los nombres de tecnologías se quedan como los usa su proyecto (Spring Boot, Kubernetes); los nombres de áreas y bloques llevan traducción con el original como referencia: "Diseño de software (*Software Design Principles*)". |
| Fuente de verdad | `data/nodos.json` (lista plana). `docs/tecnologias.md` queda como origen histórico; tras la importación inicial se edita el JSON, no el `.md`. |
| Progreso | En el navegador (`localStorage`, prefijo `spider.`) y, **opcionalmente, en la cuenta Kopi** del usuario (decisión del usuario, 2026-11-06, ver 4.5.1): el código público no es un problema mientras no se filtren datos privados de Kopi. Sin cuenta la web funciona igual. Si funciona, la misma estrategia (opción A, login gestionado de Cognito con PKCE) se lleva a aws-trainer. Descartado "Exportar / Importar" (JSON). |
| Preguntas | **Mismo formato y mismo componente** que `aws-trainer` (`preguntas.js`: `unica`, `multiple`, `ordenar`, `emparejar`, `dificil`), con campos añadidos (ver 4.3). Siempre **originales**: nunca preguntas reales de exámenes (NDA de Oracle, Broadcom, CNCF, HashiCorp…). |
| Contenido | Sin copiar documentación: se resume con palabras propias y se enlaza la fuente. Lo literal, corto y en `<blockquote>` con `<cite>`. |
| Logos | **Sin logos de terceros** (Java, Spring, Docker… son marcas con normas propias). Cada área tiene un color y un icono propio sencillo en SVG; los temas se identifican por nombre. |
| AWS | **Decidido por el usuario (2026-11-02):** los temas de AWS viven en su web dedicada (`aws-trainer`) y aquí solo se **enlazan**: ni apuntes ni preguntas propias, y no se evalúan en esta web. **Ampliado el 2026-11-11:** todos sus servicios están en el mapa y su progreso de allí se muestra aquí en solo lectura (ver 5.6). Descartados marcar un "4" de autoevaluación al aprobar allí, quitar AWS de Spider y fusionar las dos webs. |
| Vista predeterminada | **Decidido por el usuario (2026-11-02):** la **Telaraña** es la vista por defecto (es la temática del proyecto); las Cajas quedan como vista alternativa. |
| Licencia | **CC BY-SA 4.0** (D2, aceptada el 2026-11-02), igual que `aws-trainer`; sustituye a la GPL-3.0 inicial. |
| Pie común | Enlace en `.footer-sitios` de las cuatro webs: "Kopi Tools · AWS Trainer · Tech Trainer · Kopi Chess · Prompt Quest · Sobre mí", y actualizar `kopi-docs/politicas.md`, `kopi/CLAUDE.md` (tabla de proyectos) y la web personal (D3, aceptada el 2026-11-02). |
| Orden del contenido | **Decidido por el usuario (2026-11-19):** no se avanza por ramas (toda la profundidad de Java, luego Spring…) sino con **temas sueltos y relevantes de distintas áreas** (p. ej. lambdas de Java 8, Spring AI, caché en Java 25), **priorizando lo que se pueda sacar de los proyectos personales** (Kopi Chess, Kopi, Prompt Quest), con ejemplos reales como en SOLID o arquitectura limpia. Sustituye a la cola por rutas de la Fase 7. |
| Contenido inicial | **Java y Spring son los temas fundacionales** del proyecto (D5, aceptada el 2026-11-02): ruta Java → Testing con Java → Spring → JPA/Hibernate, todos con `prioridad: 1`. |
| Nombre | **Tech Trainer** (D1, elegido por el usuario el 2026-11-02 entre varias propuestas en inglés con *Spider*). Es el nombre visible (título, marca del menú, pie común); el repo sigue siendo `tech-trainer`. |
| Un tema, un sitio | **Cada tema existe una sola vez** (D4, aceptada el 2026-11-02): los duplicados del árbol, con el mismo nombre o con otro, se fusionan en un nodo con su ubicación principal y "accesos ↗" en las demás (tabla 4.2). |
| Temas no técnicos | Área 12 con apuntes breves y **solo autoevaluación** (`evaluable: false`) (D6, aceptada el 2026-11-02), **excepto Scrum**: guía detallada (roles, eventos, artefactos, compromisos, valores, escalado), preguntas como cualquier tema técnico y **certificación temática** propia (p. ej. Professional Scrum Master I de Scrum.org; por verificar al llegar a la Fase 6). Kanban y Jira quedan con autoevaluación salvo que el usuario diga otra cosa. |
| Ampliación del área 13 | **Aprobada por el usuario (2026-11-02)** con los ajustes propuestos y ya aplicada en `docs/tecnologias.md`: el área pasa a llamarse **AI Engineering** ("Ingeniería de IA") con 5 bloques (Artificial Intelligence, AI-Assisted Software Engineering, AI Integration, AI in Production (LLMOps), AI Security & Governance). Detalle en "Cambios al árbol". |
| Certificaciones | Primero Oracle Java SE 21 Developer Professional (1Z0-830) y la de Spring de Broadcom/VMware; después CKAD y HashiCorp Terraform Associate (D7, aceptada el 2026-11-02). Códigos y temarios **por verificar** con las guías oficiales al llegar a la Fase 6. |

## 3. Decisiones pendientes (las resuelve el usuario)

| # | Pregunta | Propuesta |
|---|---|---|
| — | Ninguna abierta desde el 2026-11-02. Las nuevas se añaden aquí con el siguiente número (D8…). | — |

---

## 4. Modelo de datos

### 4.1 Estructura de ficheros

```
tech-trainer/
├── index.html                # portada = mapa interactivo (telaraña / cajas) + panel de detalle
├── tema.html                 # página genérica de un nodo (?id=): resumen de un bloque o "Próximamente"
├── evaluacion.html           # test de un tema, bloque o área (?id=&n=10) y repaso de falladas (?repaso=1)
├── certificaciones.html      # lista de certificaciones temáticas (Fase 6)
├── simulacro.html            # simulacro de una certificación (?cert=) (Fase 6)
├── progreso.html             # mi progreso: radar por área, temas dominados, falladas (noindex)
├── aviso-legal.html
├── sitemap.xml               # generado con scripts/generar_sitemap.py
├── temas/<id>.html           # una página por tema publicado (copiada de la plantilla)
├── plantillas/tema.html
├── data/
│   ├── nodos.json            # árbol completo, lista plana: ÚNICA fuente de verdad
│   ├── certificaciones.json  # certificaciones temáticas (Fase 6)
│   ├── glosario.json         # siglas (tooltip y enlace a su ficha) y conceptos sin ficha propia
│   └── preguntas/<id>.json   # preguntas por tema
├── assets/
│   ├── datos.js              # cargador común (window.SpiderDatos): rutas, árbol, progreso
│   ├── arbol.js              # utilidades del árbol: hijos, ancestros, hojas, búsqueda, agregados
│   ├── mapa.js               # controlador de la portada: estado en la URL, migas, panel, autoevaluación
│   ├── telarana.js           # vista "Telaraña" (predeterminada): solo dibuja el SVG
│   ├── cajas.js              # vista "Cajas" (alternativa, tarea 3.6)
│   ├── general.js            # "Vista general": árbol radial completo (pantallas anchas, tarea 3.9)
│   ├── radar.js              # radar "Mi telaraña" (nivel y tests por área) en SVG propio (tarea 3.8)
│   ├── preguntas.js          # copiado de aws-trainer (window.SpiderPreguntas)
│   ├── quiz.js               # test al final de cada guía
│   ├── evaluacion.js         # test por rama y repaso
│   ├── simulacro.js          # Fase 6
│   ├── progreso.js
│   ├── siglas.js             # tooltips de siglas (se copia en la Fase 4, con siglas.json)
│   ├── lectura.js            # "Escuchar": lectura en voz alta de una ficha (Web Speech API)
│   ├── nav.js                # menú móvil y aria-current (mismo bloque que en las otras webs)
│   ├── logo.svg              # logo propio (+ favicon-32.png y apple-touch-icon.png, generados de él)
│   └── iconos/areas/<id>.svg # iconos propios de las 13 áreas
├── scripts/
│   ├── importar_arbol.py     # tecnologias.md → nodos.json (hecho; solo con --forzar lo rehace)
│   ├── revisar_arbol.py      # validador del árbol (ver 4.4)
│   ├── revisar_preguntas.py  # validador de preguntas
│   ├── revisar_texto.py      # siglas con tooltip y enlaces entre temas (adaptado de aws-trainer)
│   └── generar_sitemap.py
├── docs/
│   ├── tecnologias.md        # árbol original
│   └── PLAN.md               # este fichero
├── styles.css
├── CLAUDE.md                 # reglas del proyecto y flujo "rellenar un tema"
├── README.md
├── LICENSE
└── .nojekyll
```

### 4.2 `data/nodos.json`

Lista plana en el **orden de presentación**; el árbol se monta en el navegador a partir de
`padre`. Plana porque es más fácil de editar, de validar y de diferenciar en git que un JSON
anidado de 5 niveles.

Ejemplos reales (un área, un tema con acceso y un tema externo):

```json
{ "id": "fundamentals", "nombre": "Software Engineering Fundamentals",
  "nombreEs": "Fundamentos de ingeniería de software", "tipo": "area", "padre": "software-engineer",
  "area": "fundamentals", "color": "#5e8eed",
  "frase": "Lenguaje, principios de diseño, patrones, algoritmos y herramientas del día a día." }

{ "id": "oop", "nombre": "Object-Oriented Programming", "tipo": "tema",
  "padre": "programming-paradigms", "area": "fundamentals", "accesos": ["java"],
  "estado": "pendiente", "evaluable": true, "prioridad": 1, "alias": ["OOP", "POO"] }

{ "id": "sqs", "nombre": "SQS", "tipo": "tema", "padre": "aws-messaging", "area": "cloud",
  "accesos": ["messaging-event-streaming"], "estado": "pendiente", "evaluable": false,
  "prioridad": 2, "alias": ["Amazon SQS"],
  "externo": { "sitio": "aws-trainer", "id": "sqs", "url": "../aws-trainer/servicios/sqs.html" } }
```

Los campos opcionales **se omiten** cuando están vacíos o tienen su valor por defecto (`accesos`,
`alias`, `relacionados`, `externo`, `volatil`, `nombreEs`, `frase` en temas sin publicar,
`revisado`, `certificaciones`). El validador rechaza campos desconocidos.

| Campo | Uso |
|---|---|
| `id` | kebab-case, único, estable (es la URL y la clave del progreso; **nunca se renombra** tras publicar). En inglés, derivado del nombre; los de AWS coinciden con los de aws-trainer. |
| `tipo` | `raiz`, `area`, `bloque` o `tema`. **`bloque`** = nodo que agrupa, con **ficha de presentación** pero sin preguntas propias (se evalúa su rama, ver 5.2): los hijos directos de un área y algunos de nivel 3 (las 7 categorías de AWS, Java Ecosystem de IA y Domain Knowledge); se muestra con `tema.html?id=`. **`tema`** = nodo con guía propia, tenga hijos o no (Java, Spring Data, LLMs…); TypeScript es un tema colgado directamente del área. Solo los temas llevan `evaluable` y `prioridad`; `estado`, `revisado` y `volatil` los llevan los temas y, cuando se publica su ficha, también áreas y bloques. |
| `padre` | ubicación principal en el mapa. |
| `accesos` | otros padres donde el nodo aparece como **acceso** (borde discontinuo y ↗, lleva al nodo real). Resuelve los duplicados sin copiar progreso ni preguntas: `solid` vive en "Principios de diseño" y tiene acceso en "Principios de arquitectura". En el padre del acceso se pinta **después de sus hijos propios**. |
| `area` | área de nivel 1; redundante con `padre` pero ahorra recorridos y el validador la comprueba. |
| `nombreCorto` | solo en áreas, obligatorio, como mucho 14 caracteres (Fundamentos, Testing, Backend, APIs, Datos, Arquitectura, Seguridad, DevOps, Nube, Observabilidad, Frontend, Profesional, IA): lo usa la telaraña en móvil, donde los 13 nombres completos no caben alrededor del centro. |
| `color` | solo en áreas (`#rrggbb`): 13 tonos repartidos por el círculo cromático con la misma luminosidad (HSL, L 65 %, S 80 %), legibles sobre el fondo oscuro. El icono está en `assets/iconos/areas/<id>.svg` (trazo `currentColor`, para usar como máscara CSS o en línea). |
| `frase` | 60–90 caracteres, qué es en una frase, sin repetir palabras de 4 letras o más del `nombre` ni el id (mismo criterio que `revisar_frases.py` de aws-trainer). **Obligatoria en áreas y en sus hijos directos** (ya escritas); en el resto de temas, al publicarlos. Se ve en el mapa al pasar el ratón y en el panel de detalle. |
| `estado` | `pendiente` (página "Próximamente") o `publicado` (existe `temas/<id>.html`). |
| `evaluable` | `false` para nodos sin test (área 12 salvo Scrum, y los `externo` de AWS): solo autoevaluación. |
| `externo` | `{ "sitio": "aws-trainer", "id": "s3", "url": "../aws-trainer/servicios/s3.html" }` para los temas cuya guía vive en otra web (los de AWS). Un nodo `externo` es siempre `evaluable: false` y no tiene `temas/<id>.html` ni preguntas aquí. |
| `relacionados` | enlaces "ver también" en la guía y líneas finas en la vista telaraña. |
| `certificaciones` | atajo de lectura; la verdad está en `certificaciones.json` (el validador comprueba que coinciden). |
| `prioridad` | 1–3, para ordenar la cola de contenido y ofrecer el filtro "Lo esencial". |
| `revisado` | fecha (`AAAA-MM-DD`) de la última revisión de la guía contra sus fuentes; obligatoria al publicar. La guía la muestra como "Revisado el …". |
| `volatil` | `true` en temas que cambian rápido (toda el área 13, EU AI Act, GDPR, versiones de Java/Spring): el validador avisa si `revisado` tiene más de 6 meses. |
| `audio` | `true` en un tema publicado cuya ficha tiene un resumen en audio servido desde Kopi (`<figure class="audio-recurso" data-kopi="<id del recurso>">` antes de "Qué es" y `assets/audio-kopi.js`, copiado de aws-trainer). El panel del mapa muestra "🎧 Resumen en audio en su ficha" y el filtro Estado tiene "Con resumen en audio" (que incluye los servicios de AWS con `externo.audio`). El validador comprueba la ficha. |

**Normalización en la importación (D4, aceptada: cada tema existe una sola vez):**

| Original | Resultado |
|---|---|
| `SOLID` (en Design Principles y en Architectural Principles) | un nodo `solid` bajo Design Principles + acceso en Architectural Principles |
| `Code Reviews` (Code Quality y Collaboration) | `code-reviews` bajo Code Quality + acceso en Collaboration |
| `Spring Security` (Spring Framework e IAM) | `spring-security` bajo Spring Framework + acceso en Identity & Access Management |
| `Object-Oriented Programming (OOP)` (Java) y `Object-Oriented Programming` (Paradigms) | un nodo `oop` bajo Programming Paradigms + acceso en Java |
| `HTTP Fundamentals` (Java Backend) y `HTTP / HTTPS` (Protocols) | `http` bajo Communication Protocols + acceso en Java Backend |
| `Amazon SQS`, `Amazon EventBridge` (Messaging) y `SQS`, `EventBridge` (AWS) | nodo bajo AWS › Messaging, acceso en Messaging & Event Streaming; `externo` a aws-trainer |
| `AWS Cognito` (IAM), `AWS CloudFormation` (IaC), `DynamoDB (Key-Value / Document)` (NoSQL) | igual: nodo en la rama AWS + accesos |
| `TypeScript` (bloque sin hijos) | `tipo: tema` colgado directamente del área Frontend |
| `Software Engineer` (raíz) | `raiz` (`software-engineer`), es el centro de la telaraña |
| `1. Fundamentos de Ingeniería de Software` y `Programación` (los únicos en español en el `.md`) | `nombre` en inglés como el resto ("Software Engineering Fundamentals", "Programming") y el español en `nombreEs` |
| `AWS CDK` (IaC) | también es `externo` a aws-trainer (servicio `cdk`) |
| `Amazon Web Services (AWS)` | bloque `aws` con `externo` a la portada de aws-trainer |
| `Spring AI` (AI Engineering › AI Integration › Java Ecosystem) | vive ahí + acceso en Spring Framework |
| `GDPR` (7. Security › Compliance & Privacy) | vive ahí + acceso en AI Security & Governance (se muestra "GDPR (RGPD)") |

Los nombres de los niveles 1 y 2 reciben traducción (`nombreEs`) y se muestran así:
"Arquitectura y sistemas distribuidos (*Software Architecture & Distributed Systems*)".

### 4.2.1 Cambios al árbol (registro)

- **2026-12-16:** el área `ai` (62 nodos) pasa a vivir en AI Trainer (`../ai-trainer`); aquí se importa con `scripts/importar_ai.py` y cada nodo lleva `"sitio": "ai-trainer"`. Los cambios a la IA se documentan ahora en `../ai-trainer/CLAUDE.md`.

Cambios hechos sobre `docs/tecnologias.md` antes de la importación. Tras la Fase 1 los cambios se
hacen en `data/nodos.json` y se anotan aquí igualmente.

**2026-11-02: `nombreCorto` en las 13 áreas** (Fase 3, para la telaraña en móvil), añadido
directamente en `data/nodos.json` (el importador ya no se usa; con `--forzar` se perdería).

**2026-11-02: ampliación del área 13** (propuesta del usuario, ajustada y aprobada):
- "Emerging Technologies" → **AI Engineering**; dos bloques nuevos: **AI in Production (LLMOps)**
  y **AI Security & Governance**.
- La propuesta "LLM Fundamentals" no se crea: sus hijos cuelgan de **Large Language Models (LLMs)**
  (era el mismo tema en dos nodos hermanos).
- Fusiones para que cada nodo dé para una guía: Tokens + Context Window → **Tokens & Context
  Window**; Temperature → **Sampling Parameters (Temperature, Top-p)**; Regression Testing for
  Prompts → dentro de **Evals & Golden Datasets**; Cost per Request + Latency → **Cost & Latency**
  (medir en producción; la elección queda en Model Selection).
- **Comparativas como sección de guía**, no como nodo: "RAG vs Fine-Tuning" (en las guías de RAG y
  de Fine-Tuning) y "Vibe Coding vs Agentic Engineering" (en Agentic Development). "Inference vs
  Training" sí es nodo (concepto base).
- Nuevo nodo **Fine-Tuning** (la comparación con RAG necesitaba que existiera).
- `Code Generation` (original) se integra en **AI Coding Assistants**; Spec-Driven Development,
  Project Context Files y Skills & Subagents cuelgan de **Agentic Development**.
- `MCP › Tools, Resources and Prompts` se integra en la guía de **Model Context Protocol (MCP)**;
  `pgvector` se queda como hijo de Vector Databases (tecnología concreta, deja sitio a otras).
- Nombre neutral: **Project Context Files (CLAUDE.md, AGENTS.md…)**.
- **GDPR** sale de IA: vive en un bloque nuevo del área 7, **Compliance & Privacy** (por ahora
  con un solo hijo; ahí irían otros marcos como ISO 27001 si se añaden), con acceso desde AI
  Security & Governance. **Spring AI** vive en Java Ecosystem con acceso en Spring Framework.
- Relacionados (hilos en la telaraña, no duplicados): Tracing & Observability ↔ OpenTelemetry y
  Distributed Tracing; Rate Limits, Retries & Fallbacks ↔ Resilience Patterns; OWASP Top 10 for LLM
  Applications ↔ OWASP Top 10; pgvector ↔ PostgreSQL; Embeddings ↔ Semantic & Hybrid Search;
  Least Privilege for Agents ↔ Authorization; Prompt Caching ↔ Caching.
- Resultado: 364 nodos (antes 322), 276 hojas. Ningún nodo pasa de 9 hijos ni ningún área de 6
  bloques, así que la telaraña de dos anillos no cambia.

**2026-11-03: piloto de IA** (pedido por el usuario, con la regla "todo nodo tiene ficha"):
- `artificial-intelligence` pasa de **bloque a tema** (tiene conocimiento propio: qué es la IA y
  cómo encajan IA, ML, DL e IA generativa), con alias IA y AI.
- Nuevos temas **Machine Learning** (`machine-learning`, "Aprendizaje automático") y **Deep
  Learning** (`deep-learning`, "Aprendizaje profundo") como **hermanos** de Generative AI bajo
  Inteligencia artificial, no anidados (IA › ML › DL › IA generativa › LLMs enterraría LLMs cinco
  niveles abajo; la jerarquía la explica la ficha de IA). Criterio aprobado por el usuario.
- `nombreEs` nuevos: Generative AI → "IA generativa", AI Agents → "Agentes de IA".
- Publicadas las fichas del área `ai` (presentación) y de 6 temas (IA, ML, DL, IA generativa, LLMs,
  Agentes de IA), con 57 preguntas. Resultado: 357 nodos (63 bloques, 280 temas).

**2026-11-06: modelos de razonamiento** (pregunta del usuario por los *System One Models*):
- Nuevo tema **Reasoning Models** (`reasoning-models`, "Modelos de razonamiento"), hermano de Model
  Selection bajo Large Language Models (LLMs), pendiente de ficha: analogía Sistema 1 / Sistema 2,
  cómputo en inferencia (*test-time compute*), presupuesto de razonamiento y cuándo compensan.
- Concepto **Sistema 1 y Sistema 2** (`sistema-1-sistema-2`) en el glosario, con tema
  `reasoning-models`. Resultado: 358 nodos (63 bloques, 281 temas).
- Ficha de **Reasoning Models** publicada el mismo día (Sistema 1 / Sistema 2, cómo funcionan,
  conceptos clave, cuándo compensa, errores frecuentes) con 9 preguntas.

**2026-11-07: Spring AI y sus ancestros** (petición del usuario):
- Publicadas la ficha de **Spring AI** (10 preguntas) y las presentaciones de sus ancestros por las dos
  ramas: Ecosistema Java (`ai-java-ecosystem`, con frase nueva), Integración de IA, Spring Framework y
  el área Backend (la raíz es el mapa y el área IA ya estaba). Los dos bloques de IA llevan `volatil`.
- `relacionados` de Spring AI: LangChain4j, MCP Java SDK, Tool Calling, RAG y Structured Outputs (se
  añadió `spring-ai` en cada uno para que sean recíprocos). Sin nodos nuevos: 358 nodos.
- Glosario: siglas JVM, SDK, ETL, HTTP, REST, IoC, DI, AOP, MVC, ORM, JPA, JDBC y SQL (con `enlace`
  donde hay nodo).

**2026-11-11: todos los servicios de AWS** (decisión del usuario, ver 5.6), con
`scripts/importar_aws.py`:
- La rama `aws` pasa de 7 bloques y 19 servicios a las **19 categorías de aws-trainer** y sus
  **177 servicios** (`externo`, `evaluable: false`). Bloques que conservan el id: `aws-compute`
  (Computación), `aws-storage` (Almacenamiento), `aws-databases` (Base de datos), `aws-networking`
  (Redes y entrega de contenido), `aws-messaging` (Integración de aplicaciones), `aws-security`
  (Seguridad, identidad y cumplimiento) y `aws-operations` (Administración y gobernanza). Nuevos:
  `aws-analytics`, `aws-business-applications`, `aws-cloud-financial-management`, `aws-containers`,
  `aws-customer-enablement`, `aws-developer-tools`, `aws-end-user-computing`, `aws-frontend-web-mobile`,
  `aws-iot`, `aws-machine-learning`, `aws-media-services` y `aws-migration-and-transfer`.
- ECS y EKS pasan de Computación a Contenedores, como en aws-trainer. `cdk` sigue en `iac` con un
  acceso nuevo en `aws-operations`.
- Los 20 servicios que ya estaban pasan a `prioridad: 1`; todos los servicios llevan la frase de
  aws-trainer y el nombre largo en `alias`. Nueva frase del bloque `aws`. 527 nodos, 13 accesos.

**2026-11-07: Terraform y sus ancestros** (petición del usuario):
- Publicadas la ficha de **Terraform** (10 preguntas, con frase nueva) y las presentaciones de
  Infraestructura como código (`iac`) y del área DevOps.
- `relacionados` de Terraform: CloudFormation, GitHub Actions, Secrets Management y Configuration
  Management (recíprocos). Sin nodos nuevos: 358 nodos.
- Glosario: siglas AWS, IaC, HCL, CDK, CI/CD, CLI, DNS, URL, YAML, SRE, DORA, BSL y MPL.

**2026-11-17: un nodo por patrón GoF** (petición del usuario: cada patrón de diseño con su ficha):
- Los 23 patrones del libro de Gamma, Helm, Johnson y Vlissides cuelgan como temas (pendientes) de su
  familia, que sigue siendo tema: Creational Patterns (Abstract Factory, Builder, Factory Method,
  Prototype, Singleton), Structural Patterns (Adapter, Bridge, Composite, Decorator, Facade, Flyweight,
  Proxy) y Behavioral Patterns (Chain of Responsibility, Command, Interpreter, Iterator, Mediator,
  Memento, Observer, State, Strategy, Template Method, Visitor; 11 hijos, la telaraña lo aguanta).
- Ids `<nombre>-pattern` (evita choques como `proxy` o `state`); nombre solo en inglés, sin `nombreEs`
  (el usuario prefiere los términos originales de los patrones). `prioridad` 2 en los de uso diario y 3
  en Abstract Factory, Prototype, Bridge, Flyweight, Interpreter, Mediator, Memento y Visitor.
- `strategy-pattern` y `decorator-pattern` relacionados con `solid` (recíproco). 550 nodos.

**2026-11-19: Java moderno publicado** (primer tema de la "Cola desde Kopi Chess"):
- `modern-java`: nombre «Modern Java (8-21+)» → «Modern Java (8-25)», `nombreEs` «Java moderno», alias
  (Java 17/21/25, Records, Sealed classes, Pattern matching…). Relacionados recíprocos con
  `streams-lambdas`, `concurrency`, `functional-programming`, `oop` y `solid`. Sin nodos nuevos: 550.

**2026-11-19: Concurrencia publicada** (segundo de la cola): `concurrency` con `nombreEs` «Concurrencia y
multihilo», alias y relacionados recíprocos con `reactive-programming`, `spring-webflux` e
`isolation-levels` (además de `modern-java`). Sin nodos nuevos.

**2026-11-20: temas de AIF-C01 publicados** (plan conjunto con aws-trainer):
- Publicados con `nombreEs`, frase, alias y `revisado`: `tokens-context-window` («Tokens y ventana de
  contexto»), `prompt-engineering` («Ingeniería de prompts»), `hallucinations` («Alucinaciones»), `rag`
  («Generación aumentada por recuperación»), `fine-tuning` («Ajuste fino») y `model-selection` («Selección de
  modelo»).
- Nodos nuevos: `model-evaluation-metrics` («Model Evaluation Metrics», tema bajo `artificial-intelligence`,
  tras `fine-tuning`: métricas de clasificación, regresión, IA generativa y negocio; `evals` sigue siendo la
  práctica de LLMOps) y `responsible-ai` («Responsible AI», tema bajo `ai-security-governance`, tras
  `guardrails`). 552 nodos.
- Relacionados recíprocos nuevos: métricas ↔ `evals`, `model-selection`, `rag`; IA responsable ↔
  `guardrails`, `eu-ai-act`, `hallucinations`; `hallucinations` ↔ `rag`; `prompt-engineering` ↔
  `prompt-injection`, `system-prompt`; `tokens-context-window` ↔ `prompt-caching`; `model-selection` ↔
  `reasoning-models`, `llm-cost-latency`; `rag` ↔ `embeddings`.

**2026-11-20: Modelo C4** (pedido por el usuario): nodo nuevo `c4-model` («C4 Model», `nombreEs` «Modelo C4»),
tema directo del área `architecture` (delante de `architectural-styles`), con acceso desde `collaboration`
(junto a `technical-documentation`), `prioridad` 1, relacionados recíprocos con `hexagonal-architecture` y
`technical-documentation`. 553 nodos.

**2026-11-20: Testcontainers publicado** (tercero de la cola de Kopi Chess): `testcontainers` con frase, alias y
relacionados recíprocos con `integration-testing` y `docker`. Sin nodos nuevos.

**2026-11-26: Aprendizaje automático: tema y categoría de AWS** (el usuario confundía las dos fichas): el bloque
`aws-machine-learning` pasa de «Machine learning» (el nombre de aws-trainer, sin traducir) a `nombreEs`
«Aprendizaje automático», como los demás bloques; `importar_aws.py` lo conserva con `NOMBRE_ES_BLOQUE`, sin tocar
aws-trainer. Relacionados recíprocos `machine-learning` ↔ `aws-machine-learning` y, por coherencia,
`containers` ↔ `aws-containers`. Sin nodos nuevos.

**2026-11-27: Quarkus y nueve fichas para el día a día de backend con IA** (petición del usuario): nodo nuevo
`quarkus` (tema directo del área `backend`, detrás del bloque `spring-framework`, `prioridad` 2). Publicadas con
frase, alias y relacionados las fichas de `quarkus`, `langchain4j`, `structured-outputs`, `tool-calling`, `evals`,
`rate-limits-retries-fallbacks`, `wiremock`, `kubernetes`, `kafka` y `git`. Relacionados recíprocos nuevos:
`spring-boot`, `dependency-injection` ↔ `quarkus`; `structured-outputs` ↔ `evals`; `evals`, `llm-cost-latency` ↔
`rate-limits-retries-fallbacks`; `integration-testing`, `test-doubles`, `contract-testing`, `testcontainers` ↔
`wiremock`; `docker`, `helm`, `kustomize` ↔ `kubernetes`; `rabbitmq`, `outbox-pattern`, `idempotency` ↔ `kafka`;
`code-reviews`, `github-actions` ↔ `git`. Siglas nuevas en el glosario: CDI, PR (enlace a `git`), IP, GPG, SSH.
554 nodos.

**2026-12-03: classpath, reflexión y beans** (petición del usuario): nodos nuevos `classpath` («Classpath & Class
Loading», `nombreEs` «Classpath y carga de clases») y `reflection` («Reflection & Annotations», `nombreEs` «Reflexión y
anotaciones»), temas bajo `java` delante de `jvm-memory`, `prioridad` 1. Publicada `spring-core` (sin nodo nuevo para
los beans: son el núcleo de Spring Core; alias «Beans», «Contenedor IoC»…). Relacionados recíprocos nuevos:
`classpath` ↔ `reflection`, `jvm-memory`, `maven`, `spring-boot`, `spring-core`; `reflection` ↔ `spring-core`,
`modern-java`, `dependency-injection`; `spring-core` ↔ `spring-boot`, `spring-context`. Siglas nuevas: IDE, CSV, BOM,
ZIP. 556 nodos.

**2026-12-03: los significados de «bean»** (petición del usuario): nodos nuevos `javabeans` («JavaBeans», tras
`reflection`, `prioridad` 2) y `jmx` («JMX (Java Management Extensions)», tras `javabeans`, `prioridad` 3) bajo `java`;
`cdi` («CDI (Contexts and Dependency Injection)», tras `dependency-injection`, `prioridad` 1) y `ejb` («Enterprise
JavaBeans (EJB)», tras `cdi`, `prioridad` 3) bajo `java-backend`. No se crea nodo de Jakarta EE: es un concepto del
glosario (`jakarta-ee`), como «Bean» (`bean`, la desambiguación) y «POJO» (`pojo`). Relacionados recíprocos:
`spring-core` ↔ los cuatro; `javabeans` ↔ `cdi`, `ejb`, `jmx`, `reflection`, `modern-java`, `jpa`; `cdi` ↔ `quarkus`,
`dependency-injection`, `ejb`, `transaction-management`; `ejb` ↔ `transaction-management`; `jmx` ↔ `jvm-memory`,
`jvm-profiling`, `metrics`, `prometheus`. Siglas nuevas: EJB, JMX, EE, J2EE, SE, JSF, JSP, JSR, JMS, RMI, WAR, EAR, XML,
POJO; CDI enlaza a su ficha. 560 nodos.

### 4.3 Preguntas: `data/preguntas/<id>.json`

Formato de `aws-trainer` sin cambios en lo común, para copiar `preguntas.js` tal cual:

```json
{
  "id": "spring-boot-001",
  "tipo": "unica",
  "nivel": 2,
  "certificaciones": ["spring-professional"],
  "dominio": "Spring Boot",
  "enunciado": "…",
  "opciones": ["…", "…", "…", "…"],
  "correctas": [1],
  "explicacion": "Por qué la correcta lo es y por qué las demás no.",
  "codigo": "@SpringBootApplication\npublic class App { … }",
  "fuentes": ["https://docs.spring.io/…"]
}
```

Diferencias con `aws-trainer`:
- `certificaciones` y `dominio` son **opcionales** (la mayoría de temas no tiene certificación).
- `nivel` 1–3 (básico, intermedio, avanzado) en lugar de solo `dificil`; `dificil: true` se
  mantiene como alias de `nivel: 3` para la etiqueta ⚠.
- `codigo` (opcional): bloque de código monoespaciado bajo el enunciado, imprescindible en Java,
  SQL, Bash o YAML. Se resalta con CSS mínimo (sin librería), con `white-space: pre` y scroll
  horizontal **dentro** del bloque (nunca de la página en móvil).
- Mínimo **5 preguntas** por tema publicado y evaluable; objetivo 8–15 en los temas con prioridad 1.
- Si una pregunta toca dos temas, va en el fichero del tema principal con `"temas": ["jpa",
  "transaction-management"]` para que cuente en los dos al evaluar ramas.
- **La longitud no delata la respuesta** (decidido por el usuario, 2026-11-05; solo para preguntas
  nuevas, las existentes no se tocan): las opciones de una pregunta tienen longitud y nivel de
  detalle parecidos. La correcta no es sistemáticamente la más larga ni la más matizada; los
  distractores son igual de concretos y plausibles, y en el conjunto de un tema la opción más larga
  es la correcta solo en una parte de las preguntas, no en casi todas.

### 4.4 Validador `scripts/revisar_arbol.py`

Desde el 2026-11-05 también comprueba que cada página enlace sus .js y su .css con la huella
actual (`python scripts/versionar.py` la pone; ver `CLAUDE.md`).
Hecho en la Fase 1. Se ejecuta con `python scripts/revisar_arbol.py` tras **cualquier** cambio en
`data/nodos.json`, en `temas/` o en `data/preguntas/`.

Falla (código ≠ 0) si: hay ids repetidos o con mayúsculas/espacios; campos desconocidos; no hay
exactamente una raíz; un `padre` o `acceso` no existe (o el acceso está en su propio padre); hay
ciclos; `area` no coincide con el ancestro de nivel 1; un área no tiene color `#rrggbb` o icono;
un área o bloque no tiene hijos; falta la `frase` de un área o de un hijo directo de un área; una
`frase` sale de 60–90 caracteres o repite palabras del nombre; un relacionado no existe o no es
recíproco; un `externo` apunta a un id que no existe en `aws-trainer/data/servicios.json` (si el
repo hermano está en `../`), es evaluable o tiene guía o preguntas aquí; un nodo `publicado` no
tiene `temas/<id>.html`, `frase` o `revisado`, o al revés (página sin publicar); un tema evaluable
publicado tiene menos de 5 preguntas; hay páginas o ficheros de preguntas que no corresponden a
ningún nodo. **Avisa** (sin fallar) si un tema `volatil` lleva más de 6 meses sin revisar.
Imprime un resumen por área: bloques, temas, evaluables, publicados y preguntas.

### 4.5 Progreso en `localStorage`

| Clave | Contenido |
|---|---|
| `spider.progreso` | por tema: `{ aciertos: [ids], fallos: [ids], ultimo: "2026-11-02" }` (mismo esquema que `apuntes-aws.progreso`, para reutilizar `preguntas.js`) |
| `spider.autoevaluacion` | por nodo: 0–4 ("no lo conozco", "me suena", "lo he usado", "lo domino", "podría enseñarlo") |
| `spider.evaluaciones` | historial de tests por rama (id, fecha, nota, nº preguntas) |
| `spider.simulacros` | historial de simulacros (Fase 6) |
| `spider.vista` | preferencias: vista (cajas/telaraña), color por (área/progreso/autoevaluación), filtros |
| `spider.lectura` | lectura en voz alta: `{ velocidad, voz }` (voiceURI elegido) |
| `spider.sincronizacion` | cuenta Kopi: `{ cuenta: sub, t: { clave: epoch ms del último cambio } }` (4.5.1) |
| `kopi.estudio.sesion` | sesión de la cuenta Kopi, compartida con las webs de estudio del mismo origen: `{ access, refresh, expira, email, sub }` |
| `spider.leidas` | fichas marcadas como leídas: `{ "<id>": "AAAA-MM-DD" }` (solo fichas escritas; si `revisado` es posterior, "actualizada desde que la leíste") |

**Estado derivado de un tema** (nunca guardado en JSON): *Sin empezar* → *En curso* (alguna
respondida) → *Superado* (≥ 80 % de sus preguntas acertadas en el último intento de cada una) →
*Dominado* (todas acertadas). En nodos no evaluables cuenta la autoevaluación.
**Agregado de una rama** = media ponderada por número de temas evaluables de sus descendientes
(cada nodo cuenta una vez aunque tenga accesos). Para no perderlo al cambiar de navegador, la
cuenta Kopi (4.5.1); "Exportar / Importar" (JSON) quedó descartado el 2026-11-06.

### 4.5.1 Progreso en la cuenta Kopi (opcional)

**Decisión del usuario (2026-11-06):** backend sí, con la cuenta Kopi, siempre que no haya
filtración de datos privados de Kopi; login con la **opción A** (página de login gestionada de
Cognito, Authorization Code + PKCE); si funciona, se propaga a aws-trainer.

- **Backend en `kopi-media-admin`:** tabla `kopi_study_progress` (PK `ownerId`, SK `site`), Lambdas
  `kopi-study/{get,save,delete}StudyProgress.mjs` en `GET/PUT/DELETE /study/{site}/progress`,
  borrado en cascada en `rejectUser`, bootstrap `documentation/scripts/bootstrap-study-progress.ps1`
  (lo ejecuta el usuario con AWS CLI; imprime dominio y Client ID).
- **Aislamiento:** App Client propio `kopi-study-client` y **authorizer propio** con audiencia solo
  ese cliente. Todas las webs de `arquitechthor.github.io` comparten origen y `localStorage`: un token
  de aquí no sirve para el resto de la API de Kopi (notas, contraseñas…), ni uno de Angular para
  `/study/*`. El código público no expone nada: Client ID y dominio no son secretos (cliente público
  con PKCE).
- **Front:** `assets/cuenta.js` (`SpiderCuenta`, sin librerías) y `cuenta.html` (vuelta del login y
  gestión: estado, sincronizar, salir, borrar el progreso remoto). Mientras `CONFIG.dominio` y
  `CONFIG.clientId` estén vacíos, la cuenta no se ofrece.
- **Qué se sincroniza:** `progreso`, `autoevaluacion`, `leidas`, `evaluaciones`, `simulacros` (no
  `vista` ni `lectura`, que son del dispositivo). Cada clave lleva la hora de su último cambio en
  `spider.sincronizacion` (`{ cuenta, t: { clave: ms } }`); el servidor se queda, clave a clave, con
  la más reciente. La primera vez con una cuenta en un navegador, lo local y lo remoto se unen.
- **Sesión:** `kopi.estudio.sesion` (fuera del prefijo `spider.` a propósito: la comparten las webs
  de estudio del mismo origen, así que entrar en una vale para las demás).

---

## 5. Diseño de la experiencia

### 5.1 Portada: el mapa (pieza central)

Dos vistas del mismo árbol con un conmutador "Telaraña | Cajas". **La Telaraña es la
predeterminada** (decisión del usuario: es la temática del proyecto); si se elige Cajas, se
recuerda en `spider.vista`. Las dos comparten el nodo enfocado, el panel de detalle, el buscador,
los filtros y el color, así que cambiar de vista no pierde el contexto.

**A. Vista "Telaraña" (predeterminada).** Una telaraña **enfocada**: el nodo enfocado en el
centro, sus hijos en el primer anillo y sus nietos en el segundo, unidos por hilos radiales; los
anillos concéntricos de fondo dibujan la tela.

```
                    Spring Cloud      Spring Batch
        Spring Security ↗   \           /    Spring WebFlux
                       \   ·──·────·──·   /
      Spring MVC ───────●      SPRING      ●─────── Spring Data ─── JPA
                       /     FRAMEWORK      \                   \── MongoDB
      Spring Boot ●●●○ ·──·────·──·  Spring Core
                          Spring Context
  Inicio › Backend y Spring › Spring Framework        [buscar…] [Color: área ▾]
```

- **Nivel inicial:** "Software Engineer" en el centro y las 13 áreas como patas de la araña, cada
  una con su color, icono y un arco de progreso; sus 56 bloques en el anillo exterior. De un
  vistazo se ve el conjunto entero.
- **Solo dos anillos a la vez:** nunca hay más de unas decenas de etiquetas en pantalla (las
  áreas tienen como mucho 6 bloques y los bloques como mucho 9 hijos; el caso más denso es la raíz, con 13 áreas y 56 bloques), así que se lee bien
  también en móvil. Los niveles más profundos aparecen al recentrar.
- **Clic en un nodo con hijos = recentrar** en él (giro y acercamiento animados, desactivados con
  `prefers-reduced-motion`). **Clic en el centro o en las migas de pan = subir**; `Esc` sube un
  nivel.
- **Hilos entre ramas:** los `accesos` (↗) y los `relacionados` del nodo enfocado se dibujan como
  hilos finos y curvos hacia su sitio real; al pasar por un hilo se nombra el destino y un clic
  viaja hasta él. Es lo que las cajas no pueden mostrar y lo que justifica la "telaraña".
- **"Vista general" opcional** (pantallas anchas): el árbol radial completo (13 sectores, todos
  los temas en el borde, etiquetas solo al pasar el ratón) como mapa de orientación; un clic
  recentra la telaraña enfocada en ese punto.
- **Etiquetas** (cambiado en el prototipo, 2026-11-02): las del **primer anillo** son
  horizontales, a izquierda o derecha según el lado del círculo (arriba y abajo, centradas),
  partidas en líneas sin dejar "y"/"de" colgando. Las del **segundo anillo** van **radiales**
  (giradas en la dirección del hilo y siempre legibles de izquierda a derecha), recortadas a 26
  caracteres con el nombre completo en `<title>`: con hasta 56 nodos en el anillo exterior (la
  raíz) las horizontales se pisaban arriba y abajo; las radiales caben siempre. El texto del
  centro ajusta el radio del círculo y la letra a su longitud. El `viewBox` se ajusta al
  contenido (cuadrado centrado en el nodo enfocado), así que una rama con pocos nodos no queda
  pequeña.
- **Móvil (≤ 760 px):** la misma telaraña enfocada a todo el ancho, con letra más grande, el
  segundo anillo solo como puntos (sin etiquetas) y el panel con la lista "Contiene" debajo como
  respaldo legible. En la raíz, las áreas usan su `nombreCorto` (Fundamentos, Testing, Backend…).
  Sin scroll horizontal a 375 px.
- **Tras la primera revisión del usuario (2026-11-02):** letra más grande, lienzo sin tope de
  altura (ocupa todo el ancho de su columna; la página hace scroll), las áreas de la raíz con su
  `nombreCorto` también en escritorio (los nombres completos se pisaban) y, **debajo de la
  telaraña, las tarjetas de las 13 áreas** (icono, frase, bloques y número de temas): el área y
  cada bloque enlazan a la telaraña enfocada en ellos y la página sube al mapa.
- **Cabecera de la portada (petición del usuario):** se mantiene el hero de la Fase 2 (etiqueta,
  título, descripción y botones "Explorar la telaraña", "Ver las áreas" y "AWS Trainer"), algo más
  bajo, encima de la telaraña. Menú: Inicio · Telaraña · Áreas · Sobre mí.
- **Implementación:** SVG generado a mano en `assets/telarana.js` (dos anillos = ángulos
  repartidos según el número de descendientes; no hace falta librería). Para la "Vista general"
  se valora `d3-hierarchy` en copia local (MIT) si el layout a mano se complica.

**B. Vista "Cajas" (alternativa).** Cajas dentro de cajas con zoom semántico:

```
┌ Software Engineer ─────────────────────────────── [buscar…] [Color: área ▾] ┐
│ Inicio › Backend y Spring                                                   │
│ ┌ Java Backend ──────┐ ┌ Spring Framework ──────────────────────────────┐   │
│ │ HTTP  Servlet API  │ │ Core  Context  [Boot ●●●○]  MVC                │   │
│ │ DI    Configuración│ │ ┌ Spring Data ┐  Security↗  Cloud  Batch       │   │
│ └────────────────────┘ │ │ JPA  MongoDB│  WebFlux                       │   │
│ ┌ ORM y persistencia ┐ │ └─────────────┘                                │   │
│ │ JPA Hibernate JDBC │ └────────────────────────────────────────────────┘   │
│ │ Transacciones      │ ┌ Build y dependencias ┐                             │
│ └────────────────────┘ │ Maven Gradle Deps     │                            │
│                        └───────────────────────┘                             │
└──────────────────────────────────────────────────────────────────────────────┘
```

- **Siempre dos niveles:** el nodo enfocado y sus hijos, con los nietos como chips dentro de cada
  hijo. Clic en una caja = entrar (View Transitions API si existe).
- **Tamaño de las cajas** proporcional al número de temas de la rama (como un *treemap*), con
  mínimos y máximos; maquetado con CSS Grid (`grid-column: span n`).
- **Móvil:** una columna; los nietos como chips con salto de línea.
- Se mantiene porque es la más cómoda para **leer listas** y para lectores de pantalla (la
  Telaraña enlaza a ella con "Ver como lista").

**Común a las dos vistas:**
- **URL:** el nodo enfocado va en `?n=spring-framework` (el botón atrás y los enlaces compartidos
  funcionan), junto con la vista y los filtros (`?n=&v=cajas&q=&cert=&color=`).
- **Clic en un tema (hoja) = panel de detalle** (lateral en escritorio, hoja inferior en móvil):
  nombre, `frase`, estado, mi autoevaluación (5 puntos clicables), progreso del test,
  certificaciones en las que entra, relacionados y botones **"Leer la guía"** y **"Evaluarme"**.
  En los nodos con hijos, "Evaluar esta rama (N preguntas)"; en los de AWS, solo
  "Guía en AWS Trainer ↗".
- **Color por** (selector): *área*, *progreso* (4 tonos, de gris "sin empezar" a verde
  "dominado") o *autoevaluación*. Leyenda siempre visible.
- **Marcas:** ● progreso, ↗ acceso (el nodo vive en otra rama), ☁ guía en aws-trainer,
  "Próximamente" atenuado (sigue siendo clicable).
- **Buscador:** filtra en vivo por nombre, `alias` y `frase`; resalta los resultados y una lista
  desplegable salta al nodo (la Telaraña se recentra en su padre).
- **Filtros:** certificación (resalta solo su temario, ver Fase 6), estado, prioridad ("Lo
  esencial").
- **Accesibilidad:** cada nodo del SVG es un `<a>` enfocable con `aria-label` (nombre, estado,
  progreso); Tab recorre el anillo en el sentido de las agujas del reloj y las flechas giran por
  él; el foco vuelve al nodo de origen al subir; contraste AA y estado también en texto o icono,
  nunca solo en color.

**C. Radar "Mi telaraña".** En la portada (bajo el mapa, si hay progreso) y en `progreso.html`:
gráfico de radar de 13 ejes (uno por área) con dos capas, **resultado en tests** y
**autoevaluación**. Es el resumen de "cómo es mi perfil". Clic en un eje = enfocar esa área en el
mapa. SVG propio en `assets/radar.js`, sin librería.

### 5.2 Fichas (`temas/<id>.html`)

**Todo nodo tiene ficha** (decisión del usuario, 2026-11-03), también los que solo agrupan, para
que se entienda qué son y por qué importan:

| Tipo | Ficha | Evaluación |
|---|---|---|
| **Tema** (con o sin subtemas con ficha) | Guía completa (estructura de abajo) | Propia (mínimo 5, objetivo 8–15) y, si tiene subtemas publicados, "Evaluar esta rama" |
| **Bloque o área** | **Presentación**: qué es, qué significan sus siglas, por qué importa (uso real, peso en el mercado), qué contiene y por dónde empezar | Sin preguntas propias: "Evaluar esta rama" junta las de sus temas |

**Criterio bloque → tema:** un bloque pasa a ser tema cuando tiene **conocimiento propio que no
cubren sus hijos** (ejemplo: "Bases de datos relacionales (SQL)": el modelo relacional, el lenguaje
SQL y su peso en el mercado no caben en las fichas de PostgreSQL o MySQL). Si solo reúne cosas que
se explican por separado (Maven y Gradle), se queda como bloque con su presentación. Pendiente: una
pasada por los 63 bloques con la lista de candidatos para que decida el usuario (tarea 4.5).
**No enterrar temas:** se prefiere la ubicación más plana que siga siendo correcta; la jerarquía
conceptual se explica en la ficha del padre.

Copiada de `plantillas/tema.html`. La cabecera (migas, icono, nombre y original, "En una frase",
fecha de revisión, botones "Evaluarme", "Ver en el mapa" y "Evaluar esta rama"), "Qué contiene"
(hijos como cajas) y "Relacionados" los pinta `assets/tema.js` desde `nodos.json`. Estructura de
un tema:
1. Cabecera: migas de pan (ruta en el árbol, enlazadas al mapa), nombre, "En una frase:",
   certificaciones, prioridad, autoevaluación.
2. **Qué es y para qué sirve.**
3. **Conceptos clave** (lista o tabla).
4. **Cómo se usa** (ejemplo mínimo de código o configuración, con palabras propias).
5. **Errores frecuentes y buenas prácticas.**
6. **Comparativas / cuándo elegirlo** (p. ej. JPA vs JDBC, Kafka vs RabbitMQ) cuando aplique.
7. **Relacionados** (enlaces a otros temas; los pendientes van a `tema.html?id=`).
8. **Fuentes y documentación oficial.**
9. **Evaluación** (`<div class="quiz" data-quiz="<id>">`) con 5–15 preguntas.

Mismas reglas de contenido que aws-trainer (enlazar la primera mención de otro tema por
sección, nada copiado), con siglas y conceptos así:
- **Siglas:** se escriben tal cual ("IA", "LLM"). `assets/siglas.js` las marca **al cargar** desde
  `data/glosario.json` (no hay `revisar_texto.py`): tooltip con el inglés y una explicación, y si la
  sigla tiene ficha o concepto (`enlace`), su primera aparición en cada sección enlaza a ella
  (salvo en su propia ficha). Una sigla nueva solo necesita su entrada en el glosario. En las
  preguntas se marcan sin enlace.
- **Conceptos** (términos que no merecen nodo: modelo, IA agéntica, herramienta, orquestación):
  viven en `glosario.json` con definición propia, el tema que los trata a fondo, relacionados y
  fuentes; se ven en `glosario.html` (con ancla por concepto) y en las fichas se enlazan a mano con
  `<a class="concepto" data-concepto="<id>">`, que recibe el mismo tooltip. Sus preguntas van en la
  evaluación del tema que los trata.

`tema.html?id=` genérica: para un **bloque o área** muestra su descripción, sus hijos como
tarjetas y "Evaluar esta rama"; para un **tema pendiente** muestra "Próximamente" con su frase,
sus relacionados y un enlace al mapa; para un tema publicado redirige a `temas/<id>.html`; para
uno `externo` enlaza a aws-trainer.

### 5.3 Evaluación por tema y por rama (`evaluacion.html`)

- **Hecho (2026-11-03):** el test al final de cada ficha (`data-quiz`) y
  `evaluacion.html?id=<nodo>` con **todas** las preguntas de los temas publicados y evaluables de
  la rama, agrupadas por tema (`data-rama`). Cada respuesta cuenta en el progreso de su tema
  (`spider.progreso`), se responda donde se responda. Lo de abajo (muestra al azar, desglose,
  repaso, diagnóstico) sigue pendiente.
- **Tema:** el test al final de cada guía (como aws-trainer) y también en
  `evaluacion.html?id=<tema>`.
- **Rama:** `evaluacion.html?id=<bloque|area>&n=10|20|40&nivel=1-3` saca preguntas al azar de
  todos los temas evaluables de la rama, **repartidas por tema** (como el simulacro reparte por
  dominio). Muestra el resultado **desglosado por tema** con enlace a cada guía, y pinta el
  resultado en el mapa al volver.
- **Repaso de falladas:** `evaluacion.html?repaso=1[&id=<rama>]`, con la cola `fallos` de
  `spider.progreso`.
- **Modo "Diagnóstico"** (atajo en la portada): 1–2 preguntas de nivel 1 por bloque de un área,
  para colorear el mapa rápido la primera vez.

### 5.4 Certificaciones temáticas (Fase 6, preparadas desde el modelo)

`data/certificaciones.json`:

```json
{
  "codigo": "1Z0-830",
  "id": "java-ocp-21",
  "nombre": "Oracle Certified Professional: Java SE 21 Developer",
  "emisor": "Oracle",
  "estado": "vigente",
  "guia": "https://…",
  "examen": { "preguntas": 50, "minutos": 120, "aprobado": 68 },
  "dominios": [
    { "id": 1, "nombre": "Tipos de datos y operadores", "nombreEn": "…", "peso": 10,
      "temas": ["java-language-fundamentals"] }
  ]
}
```

- Cada dominio enlaza a **temas del mapa** (`temas`). Así una certificación es un **filtro del
  mapa** (resalta su temario y atenúa el resto), una **barra de preparación** (progreso de sus
  temas ponderado por peso) y un **simulacro** con preguntas repartidas por peso de dominio,
  tiempo real y corrección por dominio (se adapta `simulacro.js` de aws-trainer).
- Las preguntas se etiquetan con `certificaciones` + `dominio` como en aws-trainer.
- Las certificaciones de AWS **no** se modelan aquí: se enlazan a aws-trainer.
- Añadir una certificación nueva = una entrada en el JSON + preguntas etiquetadas; nada de código.
- Antes de modelar cada una: verificar código, temario, pesos y duración con la guía oficial
  (cambian con frecuencia) y anotarlo en "Decisiones" con la fecha.

### 5.5 Menú y pie

Menú (política común): marca a la izquierda; enlaces **Inicio** (mapa) · Evaluación ·
Certificaciones (desde la Fase 6) · Mi progreso · **Sobre mí** (último). Pie con aviso legal,
licencia y la línea `.footer-sitios` común (D3).

### 5.6 Integración con aws-trainer

**Decisión del usuario (2026-11-02):** los temas de AWS van en su web dedicada y aquí solo se
enlazan. **Ampliada el 2026-11-11** (decisión del usuario, buscando una experiencia unificada y sin
redundancia): las dos webs se mantienen, cada una con su telaraña, y comparten el progreso.
- **Todos los servicios en el mapa.** La rama `aws` se genera con `scripts/importar_aws.py` desde
  `aws-trainer/data/servicios.json` y `categorias.json` (aws-trainer es la única fuente): un
  bloque por categoría oficial (19; los siete que ya existían conservan su id, p. ej. `aws-storage`) y
  un nodo `externo` por servicio, con su frase de allí y el nombre sin "Amazon"/"AWS" (el completo va en
  `alias`). El script conserva nombre, alias, accesos, relacionados y prioridad de los nodos que ya
  existían; `cdk` sigue en `iac` y gana un acceso a su categoría. Los 20 servicios que ya estaban
  tienen `prioridad: 1` ("Lo esencial"); los nuevos, 3. El validador falla si falta algún servicio de
  aws-trainer: al publicar uno allí, se ejecuta el script aquí.
- Cada nodo de AWS lleva la marca ☁ y el panel de detalle ofrece "Ver la guía en AWS Trainer ↗" (sin
  "Evaluarme": se evalúa allí).
- **Progreso de allí, en solo lectura.** Las dos webs comparten origen (`arquitechthor.github.io`) y,
  por tanto, `localStorage`: `SpiderDatos.progresoAws()` lee `apuntes-aws.progreso` (nunca escribe).
  Un servicio superado allí ("finalizado": todas sus preguntas acertadas) lleva ✓ en el mapa; el panel
  muestra "✓ Superado en AWS Trainer el …" o "En curso: x de y acertadas", y las ramas, "Superados en
  AWS Trainer: x de y". **No** se convierte en un 4 de "Mi nivel": la autoevaluación sigue siendo del
  usuario.
- **AWS cuenta como un tema.** En "Mis tests" del radar, el bloque `aws` es un único tema del área
  Nube, con la media de sus categorías y, en cada una, la media de la parte acertada de sus servicios.
  Así sus 177 servicios no se comen la cifra del área.
- **Telaraña densa.** Con más de 100 nietos (la rama AWS) `telarana.js` agranda los anillos, reduce la
  letra del anillo exterior, da más hueco a las categorías pequeñas, intercala grandes y pequeñas y
  separa en vertical los nombres del anillo 1 que se pisarían. El resto del mapa no cambia.
- **Audios:** los servicios con `"audio": true` en aws-trainer llevan `externo.audio` y, en el
  panel, la insignia "🎧 Resumen en audio en su guía" (solo enlaza: el audio vive en aws-trainer y
  este lo lee de la API pública de Kopi al pulsar "Escuchar"). De momento, S3 y CodeArtifact.
- **En aws-trainer:** "Mi telaraña de AWS" en Mi progreso, con una copia de `telarana.js`
  (`AwsTelarana`): si se arregla el dibujo, hay que llevarlo a los dos repos.
- **Pendiente:** con la cuenta Kopi, el progreso de AWS solo llega a Spider en un dispositivo donde ya
  se ha abierto aws-trainer (cada web sincroniza solo sus claves). Se podría hacer que `cuenta.js`
  de Spider lo descargue en solo lectura.

---

## 6. Fases y tareas

### Fase 0: alcance y decisiones
- [x] 0.1 Analizar `docs/tecnologias.md` y `aws-trainer`; redactar este plan.
- [x] 0.2 El usuario resuelve D1–D7 (2026-11-02).
- [x] 0.3 Cambiar la licencia a CC BY-SA 4.0 (LICENSE + README), aceptada en D2.

### Fase 1: datos
Completa el 2026-11-02.
- [x] 1.0 Ampliación del área 13 aplicada en `docs/tecnologias.md`.
- [x] 1.1 `scripts/importar_arbol.py`: parsea el árbol del `.md` (profundidad por la posición de
      `├──`/`└──`), genera ids, aplica la tabla de normalización 4.2 y escribe `data/nodos.json`.
      Se niega a sobrescribirlo sin `--forzar`.
- [x] 1.2 Colores de las 13 áreas (en el propio nodo, sin `areas.json` aparte para no duplicar
      nombres) e iconos SVG propios en `assets/iconos/areas/`, revisados en una captura sobre el
      fondo oscuro.
- [x] 1.3 `nombreEs` y `frase` de las 13 áreas y sus 56 hijos directos; `nombreEs` también de los
      bloques de nivel 3.
- [x] 1.4 `externo` (19 servicios de la rama AWS + CDK + el bloque AWS), `evaluable: false` (área 12
      salvo Scrum, y los externos), `prioridad: 1` (33 temas: Java, paradigmas, testing en Java,
      Spring, JPA/Hibernate/transacciones y Scrum; el resto 2), `volatil: true` (área 13, GDPR,
      Modern Java y Spring Boot), alias (siglas y nombres de las apariciones fusionadas) y 19 pares
      de relacionados.
- [x] 1.5 `scripts/revisar_arbol.py` (validaciones de 4.4) en verde.

### Fase 2: esqueleto publicado
- [x] 2.1 `styles.css` (base, menú, botones, hero, tarjetas, chips, siglas, páginas interiores y
      pie de aws-trainer, sin lo específico de AWS, más las tarjetas de área) y `nav.js` copiados;
      menú ("Inicio · Áreas · Sobre mí" por ahora) y pie con la línea común de cuatro webs.
      `siglas.js` se trae en la Fase 4, cuando haya glosario y páginas que lo usen.
- [x] 2.2 `assets/datos.js` (`SpiderDatos`): carga de `nodos.json` con rutas relativas y caché,
      `hijos` (propios + accesos), `temasDe()`, nombre "español (original)", icono del área como
      máscara CSS y `leer`/`guardar` de las claves `spider.*` con `try/catch`.
- [x] 2.3 `aviso-legal.html` (sin afiliación con los titulares de las tecnologías, marcas, preguntas
      originales, exactitud y temas legales, licencia, `localStorage` `spider.*`, GitHub Pages).
- [x] 2.4 `CLAUDE.md` del repo, `README.md`, `.nojekyll`; logo propio (`assets/logo.svg`) y favicons
      PNG generados de él con Chrome sin interfaz. Portada provisional con las 13 áreas
      (`assets/inicio.js`), probada a escritorio y a 375 px (sin scroll horizontal).
- [x] 2.5 GitHub Pages activado (main / raíz) y URL publicada comprobada.
- [ ] 2.6 Fuera del repo. Hecho: fila de Tech Trainer en la tabla de `kopi/CLAUDE.md` (y en el
      párrafo de dominios). **2026-11-03 (publicado):** enlace en el `.footer-sitios`
      de `kopi-web`, `aws-trainer` (incluida `plantillas/servicio.html`),
      `arquitechthor.github.io` y `kopi-chess` (plantilla Thymeleaf, clave `sites.techSpider` y
      `HomePageTest`); en la web personal, además, sección `#tech-trainer`, entrada en "Mis
      proyectos" y botón en `#proyectos`. El pie común ya era "Kopi Tools · AWS Trainer · Kopi
      Chess · Prompt Quest · Sobre mí"; queda **"Kopi Tools · AWS Trainer · Tech Trainer · Kopi
      Chess · Prompt Quest · Sobre mí"** (también en el pie de Tech Trainer). Prompt Quest no
      tiene el pie común. **Falta solo** `kopi-docs/politicas.md` (no versionado, en otro ordenador:
      pendiente hasta trabajar en él).

### Fase 3: el mapa
- [x] 3.1 `arbol.js` (`SpiderArbol`): ancestros, ruta, área, accesos y búsqueda sin tildes
      (nombre, alias y frase). Los hijos con accesos y `temasDe()` ya estaban en `datos.js`. Los
      agregados de progreso se añaden con la 3.5 ("Color por progreso").
- [x] 3.2 Vista **Telaraña** (prototipo, pendiente de revisión): dos anillos con sectores según el
      número de nietos, tela de anillos cóncavos, enlaces del color del área, nodos con anillo
      doble si contienen más, accesos con borde discontinuo y ↗, ☁ para AWS, hilos discontinuos
      entre relacionados a la vista, resaltado de la rama al pasar el ratón o el foco y animación
      de entrada (sin ella con `prefers-reduced-motion`).
- [x] 3.3 Navegación: clic en un nodo con hijos = entrar, en una hoja = seleccionarla, en el
      centro = subir; migas de pan; estado en la URL (`?n=&s=`) con historial (atrás/adelante);
      cada nodo es un `<a href>` real; Tab en el sentido de las agujas del reloj, flechas por el
      anillo, Esc sube (o quita la selección) y el foco vuelve a la rama de la que se viene.
      Comprobado con una prueba automática en Chrome sin interfaz.
- [x] 3.4b Tarjetas de áreas debajo de la telaraña, enlazadas a ella (petición del usuario).
      **Retiradas el 2026-11-03** (decisión del usuario): la vista Cajas en la raíz las sustituye
      con el mismo aspecto. Fuera también el enlace "Áreas" del menú (portada y aviso legal); el
      botón "Ver las áreas" de la cabecera pasa a "Ver como cajas".
- [x] 3.4 Panel de detalle (lateral y pegado en escritorio, debajo en móvil): tipo y área,
      nombre, frase, estado, "Lo esencial", "Mi nivel" (0–4, `spider.autoevaluacion`; pulsar el
      mismo número lo quita), guía y evaluación (desactivadas hasta las fases 4 y 5; AWS enlaza a
      su guía), "Contiene", "Vive en" / "También aparece en" (accesos) y "Relacionados".
- [x] 3.5 (2026-11-03, publicada) Barra sobre la telaraña:
      buscador *combobox* (nombre, alias y frase; lista de 12 con tipo y ruta; flechas, Enter y
      Esc; al elegir, la telaraña se centra en el padre y el foco pasa al nodo), "Color por"
      **Área / Mi nivel** (rojo → verde, gris sin marcar; ramas con la media de sus temas marcados,
      también en el panel como "Mi nivel medio"), filtros **Estado** (publicado, próximamente,
      AWS Trainer) y **Lo esencial**, "Quitar filtros" y resumen en texto con `aria-live`. Lo que
      no pasa se atenúa (sigue pulsable); las coincidencias llevan halo y lo dicen en su
      `aria-label`. Estado en la URL (`q`, `color=nivel`, `estado`, `esencial=1`) con
      `replaceState`, conservado por todos los enlaces. Leyenda de color siempre visible.
      Comprobado con una prueba automática en Chrome sin interfaz (18 comprobaciones) y a 375 px.
      **Aplazado:** "Color por progreso" a la Fase 5 (aún no hay evaluaciones) y el filtro de
      certificación a la Fase 6.
- [x] 3.6 Vista **Cajas** (`cajas.js`, 2026-11-03): el nodo enfocado como cabecera con "▲ Subir a…",
      sus hijos como cajas (borde y fondo del color, frase) y los nietos como chips ("· N" si
      contienen más; ↗ y borde discontinuo para accesos, ☁ para AWS). Ancho de cada caja con
      `flex-grow` según los temas de su rama (treemap sencillo; cada fila se llena); una columna
      por debajo de 560 px. Conmutador "Telaraña | Cajas" que conserva nodo, selección, búsqueda,
      color y filtros; vista en la URL (`v=cajas`) y recordada en `spider.vista` junto con el
      color (la URL manda). Buscador, filtros, "Color por" y panel funcionan igual en las dos
      vistas (`decorar()` sobre `[data-decora]`); Esc sube; leyenda con lo propio de cada vista.
      Entrada con fundido CSS (`.cajas-entra`, sin él con `prefers-reduced-motion`): la View
      Transitions API se descartó porque su callback asíncrono dejaba el DOM sin actualizar en
      Chrome sin interfaz. Prueba automática (16 comprobaciones) y 375 px sin scroll horizontal.
      La telaraña no tiene un enlace aparte "Ver como lista": el conmutador cumple esa función.
      **Ajuste del usuario (2026-11-03):** aspecto de las antiguas tarjetas de áreas (superficie
      neutra, borde superior del color, icono del área en las cajas de áreas y en la cabecera,
      nombre original debajo del título) y chips grises sin el recuento "· N"; con "Color por:
      Mi nivel" el borde del chip toma el color de su nivel. Ni recuento de temas ni de
      evaluaciones en las cajas.
- [x] 3.7 (2026-11-05) Responsive y accesibilidad: todas las páginas medidas a 375 px sin
      desbordes (la telaraña ya era reducida en móvil y el panel con "Contiene" va debajo). Al tocar
      un tema en móvil o tableta la página baja al panel, y "← Volver" sube al mapa.
      `prefers-reduced-motion` global en CSS (sin scroll suave, transiciones ni animaciones; el JS ya
      lo respetaba). Enlace "Saltar al contenido" en todas las páginas (`<main id="contenido">`). El
      panel deja de ser región viva (se leía entero en cada paso): una frase corta en
      `#mapa-anuncio` dice qué se ha seleccionado o qué se ve.
- [x] 3.8 (2026-11-05) Radar "Mi telaraña" (`radar.js`), sección bajo el mapa (`#mi-telarana`):
      13 ejes, capa "Mi nivel" (media de la autoevaluación de los temas marcados, /4, línea
      discontinua cian) y capa "Mis tests" (media, entre los temas publicados y evaluables del área,
      de la parte acertada de sus preguntas; los no empezados cuentan 0; violeta). Pulsar un área la
      enfoca en el mapa. Al lado, una lista con los valores en texto, que es la versión accesible (el
      SVG va `aria-hidden`). **Cambio sobre 5.1-C:** se enseña siempre, también sin datos, con un aviso
      que explica cómo llenarlo (si no, nadie descubriría que existe). Se repinta al cambiar el nivel,
      al volver de una ficha y con cambios desde otra pestaña (evento `storage`).
- [x] 3.9 (2026-11-05) "Vista general" (`general.js`), tercer botón del conmutador ("General",
      `v=general`), solo a partir de 961 px (por debajo se dibuja la telaraña y se conserva la
      elección). Árbol radial completo en el mismo `<svg>`: cada nivel en su anillo, los 268 nodos sin
      hijos en el borde, huecos entre áreas, nombres cortos de las áreas fijos y el resto en una línea
      de información al pasar el ratón (o con el foco), con el camino resaltado. Pulsar un punto abre
      la telaraña enfocada en él. Color por nivel, búsqueda y filtros funcionan igual (`decorar()`).
      Con teclado se recorren la raíz, las áreas y los bloques (70 paradas); los temas, desde la
      telaraña. Sin librería: no hizo falta `d3-hierarchy`.

### Fase 4: guías
- [x] 4.1 (2026-11-03) `plantillas/tema.html`, `assets/tema.js` y `tema.html?id=` genérica
      ("Ficha próximamente" con lo que contiene y sus relacionados; redirige si ya está publicada
      o es de AWS). El panel del mapa enlaza siempre a la ficha.
- [x] 4.2 (2026-11-03) Siglas y conceptos **sin** `revisar_texto.py`: `data/glosario.json` +
      `assets/siglas.js` (marcado al cargar, enlace a la ficha) y `glosario.html`. El validador
      comprueba el glosario.
- [ ] 4.3 `scripts/generar_sitemap.py`.
- [x] 4.4 Piloto: en lugar de 3 guías de Java, el usuario pidió el de IA (2026-11-03): ficha de
      presentación del área `ai` y 6 temas con 71 preguntas. **Pendiente de revisión del usuario.**
- [ ] 4.5 Pasada por los 63 bloques con el criterio bloque → tema (5.2): lista de candidatos para
      que decida el usuario.

### Fase 5: evaluación
- [x] 5.1 (2026-11-03) `preguntas.js` y `quiz.js` copiados y adaptados (`codigo`, `nivel`,
      progreso por tema, evaluación de rama); sin la exportación a Noria (es de Kopi Tools).
- [x] 5.2 (2026-11-03) Dentro de `scripts/revisar_arbol.py` (no un script aparte): ids
      `<tema>-NNN`, tipos, campos, `correctas` en rango, permutación en "ordenar", mínimo por tema
      y `temas` existentes. Falta el aviso de reparto de la correcta entre posiciones.
- [ ] 5.3 `evaluacion.html`: test por rama, desglose por tema, repaso de falladas, diagnóstico.
- [x] 5.4 Excluir los temas `externo` (AWS) de los tests por rama (hecho en `quiz.js`); los agregados llegarán con 5.6.
- [ ] 5.5 `progreso.html`: radar, lista por área, falladas, historial (exportar/importar descartado
      el 2026-11-06: lo sustituye la cuenta Kopi).
- [ ] 5.7 Progreso en la cuenta Kopi (4.5.1). Hecho (2026-11-06): backend y bootstrap en
      `kopi-media-admin`, `cuenta.js`, `cuenta.html`, aviso legal. Falta: el usuario ejecuta
      `bootstrap-study-progress.ps1`, se rellena `CONFIG` en `cuenta.js`, push de los dos repos,
      prueba real (login, dos dispositivos, cuenta pendiente, salir, borrar) y mencionar Tech Trainer
      en la política de privacidad de Kopi Tools (`kopi-web/legal/privacidad.html`).
- [ ] 5.8 Llevarlo a aws-trainer (opción A, mismo App Client y sesión compartida). Hecho
      (2026-11-06, a petición del usuario, sin esperar a probar 5.7): `cuenta.js` común con bloque
      `SITIO`, `cuenta.html`, progreso y simulacros, URL de vuelta en el bootstrap. Falta lo mismo que
      en 5.7 (pasos en "Estado actual").

### Fase 6: certificaciones temáticas
- [ ] 6.1 Verificar temario oficial de la primera certificación (D7) y escribir su entrada.
- [ ] 6.2 Filtro `?cert=` en el mapa y barra de preparación.
- [ ] 6.3 `certificaciones.html` y `simulacro.html` (adaptado de aws-trainer).
- [ ] 6.4 Etiquetar preguntas existentes y completar hasta poder hacer un simulacro completo.
- [ ] 6.5 Certificación de Scrum (decisión D6): verificar emisor, temario y formato (p. ej. PSM I
      de Scrum.org) y modelarla como las demás.
- [ ] 6.6 Siguientes certificaciones, una por una (CKAD, Terraform, las propuestas del usuario).

### Fase 7: contenido (iterativa, la más larga)

> **2026-11-19:** la cola por rutas de esta tabla queda solo como referencia. El orden real lo marca
> la decisión "Orden del contenido" (sección 2): temas sueltos de distintas áreas, primero los que
> salen de los proyectos personales.

**Cola desde Kopi Chess (2026-11-19).** Temas con ejemplos reales en `kopi/kopi-chess` (Java 25,
Spring Boot 4, hexagonal en módulos Maven, PostgreSQL), por relevancia y por cuánto material da el
proyecto. Cada ficha lleva ejemplos de Kopi Chess siempre que se pueda (sección "Caso real: Kopi
Chess", como SOLID y arquitectura limpia), pero **las preguntas evitan Kopi Chess** en lo posible:
evalúan el concepto general (decisión del usuario, 2026-11-19).

| # | Nodo | Qué sale de Kopi Chess |
|---|---|---|
| 1 ✓ | `modern-java` (2026-11-19) | Java 17→25: `record`, `sealed` + `switch` exhaustivo (`Evaluation`, `MoveKind`), patrones de registro, `_`, cuerpos de constructor flexibles (`InvalidFenException`), archivos fuente compactos (`Perft.java`), `///`, colecciones secuenciadas, caché AOT y la política de *preview* (`kopi-labs`, ADR-012) |
| 2 ✓ | `concurrency` (2026-11-19) | hilos virtuales para leer la salida de Stockfish (`UciProcess`, `EnginePool`) y en el relé; bloqueos; *structured concurrency* en preview (`PositionBatchAnalyser`) |
| 3 ✓ | `testcontainers` (2026-11-20) | PostgreSQL real en los IT (`JdbcGameRepositoryIT`, `TestcontainersConfiguration`) |
| 4 | `strategy-pattern`, `decorator-pattern`, `adapter-pattern` | ya enlazados desde SOLID: bots por nivel, `TimedBotPlayer` y métricas como decoradores, adaptadores de Stockfish y persistencia |
| 5 | `junit-5` | `@ParameterizedTest`, `@Tag("slow")`, perft contra Stockfish y test diferencial (ADR-004) |
| 6 | `jdbc` | `JdbcClient` sin JPA (ADR-003), bloqueo optimista de `GameRepository` |
| 7 | `postgresql` | cola de análisis con `FOR UPDATE SKIP LOCKED` (ADR-007) |
| 8 | `transaction-management` | casos de uso sin transacción (ADR-014) |
| 9 | `dependency-injection` | casos de uso sin Spring, cableados en `kopi-bootstrap` (ADR-002) |
| 10 | `websockets` | relé de partidas (ADR-020, `RelayWebSocket`) |
| 11 | `metrics` / `prometheus` | métricas fuera de los casos de uso (ADR-017), carpeta `observability` |
| 12 | `streams-lambdas` | lambdas, *streams* y *Stream Gatherers* (`AnalysisSummary`) |
| 13 | resto | `maven` (multimódulo), `github-actions` (CI, *release*, Dependabot), `docker-compose`, `flyway`, `modularity` (ArchUnit) |

Cola anterior por rutas (solo referencia). Cada tema sigue el flujo de `CLAUDE.md` (investigar en documentación
oficial → copiar plantilla → apuntes → 5–15 preguntas → `estado: publicado` → validadores →
sitemap → probar en navegador → commit y push a `main`).

| Orden | Ruta | Temas |
|---|---|---|
| 1 | Java | los 9 temas de Java + Programming Paradigms |
| 2 | Testing en Java | Unit/Integration Testing, Test Doubles, Test Pyramid, TDD, JUnit 5, Mockito, AssertJ, Testcontainers |
| 3 | Spring | Spring Core, Context, Boot, MVC, Data JPA, Security; JPA, Hibernate, Transaction Management |
| 4 | Diseño | Clean Code, SOLID, DRY/KISS/YAGNI, patrones GoF |
| 5 | APIs y datos | REST, OpenAPI, HTTP, SQL (PostgreSQL), Data Modeling, Indexing, Transactions & ACID, Isolation Levels, Flyway/Liquibase |
| 6 | Arquitectura | estilos, DDD, patrones distribuidos, resiliencia, Kafka |
| 7 | Scrum | guía detallada y preguntas suficientes para su certificación (puede adelantarse si el usuario lo prioriza) |
| 8 | AI Engineering | primero la rama Java Ecosystem (Spring AI, LangChain4j, MCP Java SDK), que enlaza con Java y Spring; después LLMs, RAG, agentes, LLMOps y seguridad |
| 9 | Resto | seguridad, DevOps, observabilidad, frontend, habilidades |

Meta orientativa: una ruta publicada por bloque de trabajo; el mapa es útil desde el primer día
aunque casi todo esté en "Próximamente", porque la autoevaluación ya funciona.

### Fase 8: extras (en cola, sin compromiso)
- **Idiomas (inglés e italiano):** línea de trabajo propia, con sus fases en
  [`docs/PLAN-IDIOMAS.md`](PLAN-IDIOMAS.md).
- **Propuestas del usuario:** el usuario tiene propuestas de temáticas para pasos posteriores
  (2026-11-02); se recogen aquí cuando las comparta y se decide en qué fase entra cada una.
- **Hecho (2026-11-11):** pintar en el mapa, en solo lectura, el progreso de los servicios ya
  estudiados en aws-trainer (`apuntes-aws.progreso`, mismo origen); ver 5.6.
- Juego **Clasificador**: caen temas y hay que soltarlos en su caja del mapa (refuerza la
  estructura; aprovecha la vista Cajas).
- Juego **Empareja** (tema ↔ frase), adaptado de aws-trainer.
- **Rutas de aprendizaje** guiadas (secuencias de temas con orden recomendado sobre el mapa).
- Exportar preguntas a Noria (formato de `kopi-docs/importar_temas.md`), como en aws-trainer.
- Exportar "Mi telaraña" como imagen (SVG → PNG) para compartir.
- **Hecho (2026-11-04): "Escuchar" en las fichas** (`assets/lectura.js`, petición del usuario). Web Speech API del
  navegador: gratis, sin librerías ni peticiones propias. Lee nombre, frase y el texto de `.doc` por bloques
  (títulos, párrafos, listas, citas, filas de tabla) frase a frase, resaltando el bloque; se salta `<pre>`,
  evaluación, "Qué contiene", "Relacionados", "Fuentes" y `[data-sin-lectura]`. Barra fija con anterior/pausar/
  siguiente/parar, velocidad y voz (en español; Google primero por decisión del usuario el 2026-11-04, aunque es en línea; las no locales marcadas "(en línea)" y cubiertas
  en el aviso legal). Siglas: campo opcional `leer` en `glosario.json`; sin él, las de solo mayúsculas se
  deletrean. Alternativa descartada por ahora: MP3 pregenerados (Piper/edge-tts), mejor voz pero hay que
  regenerarlos con cada cambio.

---

## 7. Consideraciones técnicas

- **Rendimiento:** `nodos.json` ronda 60–80 KB; se carga una vez. Las preguntas se cargan bajo
  demanda (por tema o, para una rama, en paralelo con `Promise.all`). Sin librerías en la vista
  Cajas.
- **Pruebas en local:** `python -m http.server 8765` (con `file://` falla `fetch`). Para probar la
  integración con aws-trainer, servir desde `kopi/` y abrir `/tech-trainer/`.
- **Verificación de cada cambio:** navegador a escritorio y a 375 px, teclado, modo sin
  `localStorage` (navegación privada: la web debe funcionar sin progreso), y los validadores.
- **SEO:** cada tema publicado tiene su HTML estático (como aws-trainer) y entra en
  `sitemap.xml`; las páginas de progreso y evaluación llevan `noindex`. `robots.txt` vive en
  `arquitechthor.github.io` (repo de la web personal): añadir este sitemap allí.
- **Compatibilidad:** View Transitions y `:has()` como mejora progresiva; todo funciona sin ellas.
- **Riesgos:** (1) volumen de contenido (~295 temas): mitigado con prioridades y con el mapa útil
  sin contenido; (2) mapa ilegible con muchos nodos: mitigado mostrando solo dos niveles; (3)
  temarios de certificaciones que cambian: fecha de verificación en cada entrada; (4) duplicar a
  aws-trainer: mitigado con `externo`.

---

## Registro de sesiones

| Fecha | Qué se hizo |
|---|---|
| 2026-12-22 | **Web instalable como app en Android** (pedido por el usuario, en los siete Trainers): `manifest.json` en la raíz (ámbito `/tech-trainer/`), iconos `assets/icon-192.png`, `icon-512.png` e `icon-maskable-512.png`, y etiquetas `manifest` y `theme-color` en todas las páginas (salvo las redirecciones a AI Trainer) y en la plantilla. Sin service worker: necesita conexión. Sin probar en un móvil. |
| 2026-12-16 | **Progreso solo con cuenta Kopi** (decisión del usuario): sin cuenta se puede leer todo pero no evaluarse; el progreso se carga de la cuenta y cada cambio se guarda directamente en ella (nada en `localStorage`; lo local anterior se descarta). `assets/cuenta.js` y `assets/pagina-cuenta.js` pasan a ser comunes e idénticos en todas las webs de estudio; cada web declara `window.KOPI_SITIO`. Política «Progreso solo con cuenta Kopi» en kopi-docs. |
| 2026-12-16 | **El área de IA se muda a AI Trainer** (petición del usuario): repo nuevo `ai-trainer` con los 62 nodos de `ai`, sus 25 fichas, 223 preguntas, 2 imágenes y la parte de IA del glosario, portada en tarjetas al estilo de AWS Trainer y certificaciones AIF-C01, CCAO-F, CCDV-F y CCAR-F. Aquí el área se queda en el mapa con `"sitio": "ai-trainer"` (`scripts/importar_ai.py`), `datos.js` (`prefijoSitio`/`nombreSitio`), `quiz.js` y `tema.js` resuelven fichas y preguntas allí, las fichas de IA son redirecciones (`data-redirige`) y el validador entiende los nodos con `sitio`. Mismo progreso (`spider.*`) y misma cuenta Kopi. Pie con AI Trainer, English Trainer e Italian Trainer. |
| 2026-12-03 | **Desambiguación de «bean»** (petición del usuario: «¿Bean es de Java o de Spring?»): fichas `javabeans`, `cdi`, `ejb` y `jmx` (30 preguntas) y 2 preguntas más en `spring-core`; tabla de los seis significados en Spring Core, concepto `bean` en el glosario, secciones sobre beans en Quarkus, `Introspector` en Reflexión. Contrastado con la especificación CDI 4.1 y la página de CDI 5.0, las guías de CDI de Quarkus, Weld, Jakarta EE 11 y 12, Enterprise Beans 4.0, la API de `java.beans` y `java.management` y la documentación de JMX de Spring Boot. Tablas en `.table-wrap`; 375 px sin scroll horizontal. |
| 2026-12-03 | **Fichas de classpath, reflexión y Spring Core** (petición del usuario, para entender cómo arranca Spring Boot): `temas/classpath.html`, `temas/reflection.html` y `temas/spring-core.html`, 27 preguntas (la opción más larga es la correcta en 4, 4 y 2 de 9), contrastadas con el manual de `java` y la API de `ClassLoader` del JDK 25, los tutoriales de Oracle, JEP 403 y la documentación de Spring Framework 7 y Spring Boot 4. Chrome sin ventana: cabecera, cuestionario y 375 px sin scroll horizontal. |
| 2026-11-30 | **Deep Learning con resumen en audio** (petición del usuario): recurso de Kopi `4871666d-…` (comprobado: `AUDIO`, «Deep Learning»), `"audio": true` en `nodos.json`, bloque antes de «Qué es» y `audio-kopi.js` en `temas/deep-learning.html`. |
| 2026-11-30 | Pie del resumen en audio (petición del usuario): queda solo «(conversación generada con NotebookLM)» en las cuatro fichas con audio. |
| 2026-11-30 | **Imagen de sesgo y varianza en la ficha de ML** (petición del usuario): `assets/imagenes/machine-learning-sesgo-varianza.webp` (generada con IA, 1200×800; sustituida el mismo día por una versión corregida) al final de la sección «Sesgo y varianza» de `temas/machine-learning.html`, y nota de imágenes generadas con IA tras «Fuentes». |
| 2026-11-27 | **Diez fichas para el día a día de backend con IA** (petición del usuario): nodo nuevo `quarkus` y fichas publicadas de `quarkus`, `langchain4j`, `structured-outputs`, `tool-calling`, `evals`, `rate-limits-retries-fallbacks`, `wiremock`, `kubernetes`, `kafka` y `git`, con 8 preguntas cada una (ver 4.2.1). Siglas CDI, PR, IP, GPG y SSH en el glosario. URL de fuentes y preguntas comprobadas (una corregida: el capítulo de rebase de Pro Git). `versionar.py` y validador en verde; sin probar en navegador. |
| 2026-11-27 | **Cola de estudio** (petición del usuario, a la vez que en aws-trainer): botón en `tema.js`, `cola.html` + `assets/cola.js`, enlace «Cola» antes de «Arquitechthor» en las 42 páginas, helpers `leerCola/ordenCola/posicionEnCola/ponerEnCola` en `datos.js`, clave `cola` sincronizada en `cuenta.js`, estilos `.cola-*`, aviso legal, `cuenta.html` y `CLAUDE.md`. `versionar.py` y validador en verde; lógica probada en Node; sin probar en navegador. |
| 2026-11-26 | **Aprendizaje automático: tema frente a categoría de AWS y resumen en audio** (petición del usuario): el bloque `aws-machine-learning` se llama ahora «Aprendizaje automático (*Machine Learning*)» como el tema `machine-learning`, y los dos se enlazan con relacionados recíprocos; igual con `containers` ↔ `aws-containers` (ver 4.2.1). `importar_aws.py` gana `NOMBRE_ES_BLOQUE` para que la traducción sobreviva a la importación (`--comprobar` en verde). Resumen en audio en `temas/machine-learning.html`: recurso público de Kopi `6cb97ab6-facb-4eb4-83bd-8e9b70a93cef` (AUDIO, «Machine Learning», `Machine_Learning.m4a`, comprobado en la API pública) antes de "Qué es", con `assets/audio-kopi.js` y `"audio": true`. Validador en verde; sin probar en navegador. |
| 2026-11-25 | **Caso real de Kopi Chess en la ficha de inteligencia artificial** (petición del usuario, a raíz de «¿Stockfish es IA simbólica o basada en datos?»): búsqueda frente a evaluación; `PAWN` y `KNIGHT` como IA simbólica pura (pesos y evaluación escritos a mano, alfa-beta a dos medias jugadas); Stockfish 19 como híbrido (búsqueda simbólica, evaluación NNUE aprendida desde la 12 y sin evaluación manual desde la 16; ML pero no deep learning); clasificación de jugadas por umbrales; Leela Chess Zero como motor de deep learning. El ejemplo de IA de la tabla pasa a «motor de ajedrez clásico». Glosario: NNUE. `revisado` 2026-11-25. Validador en verde. |
| 2026-11-25 | **Imagen en la ficha de inteligencia artificial** (petición del usuario): muñecas rusas con IA, ML, deep learning e IA generativa (original: recurso de Kopi `52170b85-0107-48f5-b693-762f4a3f4bfd`, PNG de 2,2 MB) tras la tabla de "IA, ML, deep learning e IA generativa". Primero se sirvió desde Kopi; el usuario decidió tenerla en el repo: `assets/imagenes/artificial-intelligence-jerarquia.webp` (1200×800, 127 KB, convertida con ffmpeg), `<img loading="lazy">` en `<figure class="imagen-recurso">`, y al final de la ficha la nota «Esta ficha tiene imágenes generadas con inteligencia artificial.» (`.nota-ia`). Regla en `CLAUDE.md`: imágenes optimizadas en el repo, audios desde Kopi. Validador en verde. |
| 2026-11-24 | **Resumen en audio en la ficha de inteligencia artificial** (petición del usuario): recurso público de Kopi `b6424a92-828e-4280-b8c2-ce9e55cf2668` (AUDIO, «Inteligencia Artificial», `Inteligencia_artificial.m4a`, comprobado en la API pública) antes de "Qué es" en `temas/artificial-intelligence.html`, con `assets/audio-kopi.js`, y `"audio": true` en `nodos.json`. Validador en verde; sin probar en navegador. |
| 2026-11-20 | **Ficha de Testcontainers** (`testcontainers`, tercero de la cola de Kopi Chess): vocabulario (prueba de integración, imagen y contenedor, desechable, doble de prueba), por qué frente a bases compartidas o H2, cómo funciona (espera, puerto aleatorio, Ryuk, módulos y `GenericContainer`), ciclo de vida (por prueba, por clase, singleton, bean de Spring, modo reutilizable experimental), ejemplos de JUnit 5 y de Spring Boot con `@ServiceConnection`, uso al desarrollar, Failsafe y `*IT`, y la 2.x (fin de JUnit 4, módulos `testcontainers-*`, paquetes nuevos). Caso real de Kopi Chess: `TestcontainersConfiguration` compartida por las pruebas de extremo a extremo y `TestKopiApplication`, imagen fijada igual que `compose.yaml`, `JdbcGameRepositoryIT` con una mini aplicación (adaptador, JDBC y Flyway), bloqueo optimista, restricciones de la tabla, `SKIP LOCKED` en `JdbcAnalysisJobQueueIT` y la CI. 11 preguntas sin Kopi Chess (la más larga es la correcta en 2 de 10). Glosario: CI. Validador en verde; sin probar en navegador. |
| 2026-11-20 | **Ficha del modelo C4** (pedida por el usuario; no existía nodo): qué es y de dónde sale (Simon Brown, 2006–2011), las piezas (persona, sistema, contenedor que no es Docker, componente, código), los cuatro niveles con público y recomendación oficial (bastan contexto y contenedores), los complementarios (panorama, dinámico, despliegue), las reglas de notación, modelar frente a dibujar (Structurizr DSL con ejemplo, C4-PlantUML, Mermaid) y errores frecuentes. Caso real: Kopi Chess en C4 (Stockfish y backend Kopi como sistemas externos; aplicación web, PostgreSQL y app Android como contenedores; los módulos Maven como grupos de componentes, no contenedores; diagrama dinámico de «juegas una jugada»). 11 preguntas sin Kopi Chess (la más larga es la correcta en 2 de 10). Glosario: DSL, HTTPS, JAR y UML. Fuentes de c4model.com leídas con el agente web (la página se monta con JavaScript). Validador en verde; sin probar en navegador. |
| 2026-11-20 | **Preguntas de IA etiquetadas para AIF-C01** (paso 3 del plan conjunto): 63 preguntas de 8 fichas ya publicadas con `"certificaciones": ["AIF-C01"]` y `"dominio"` según las tareas de la guía v1.2 (artificial-intelligence 5, machine-learning 13, deep-learning 5, generative-ai 9, llms 12, ai-agents 10, reasoning-models 3, sampling-parameters 6). Sin etiquetar: Spring AI, IA simbólica, definición de la OCDE, retropropagación, activaciones, pérdida, hiperparámetros y variantes del Transformer. Total en Tech Trainer: 146 (IA y ML 30, IA generativa 39, aplicaciones 55, IA responsable 13, seguridad 9). Validador en verde. |
| 2026-11-20 | **Temas de AIF-C01** (paso 1 del plan conjunto con aws-trainer, pedido por el usuario): 8 fichas del área IA alineadas con la guía de AIF-C01 v1.2: tokens y ventana de contexto (precio por tokens, longitud de entrada y salida, capacidad reservada), ingeniería de prompts (partes, zero/one/few-shot, cadena de pensamiento, plantillas, prompts negativos, versionado; riesgos: inyección, jailbreak, exposición, envenenamiento), alucinaciones (causas, tipos, anclaje, comprobación de anclaje, puntuación de confianza), RAG (ingesta, consulta, búsqueda híbrida, reordenación, evaluación, bases vectoriales de AWS), fine-tuning (instrucciones, dominio, preentrenamiento continuo, RLHF, destilación, PEFT/LoRA, tabla de costes frente a prompt y RAG, datos), selección de modelo (criterios, tamaños, enrutado y cascada, abierto frente a gestionado), métricas de evaluación (nuevo: matriz de confusión, exactitud, precisión, exhaustividad, F1, AUC, MAE, RMSE, ROUGE, BLEU, BERTScore, LLM como juez, benchmarks, negocio) e IA responsable (nuevo: dimensiones, sesgos y análisis por subgrupos, explicabilidad, fichas de modelo, riesgos legales, sostenibilidad). Casos reales de Prompt Quest (prompt de sistema del compilador, delimitadores e inyección, JSON Schema, Haiku con esfuerzo bajo, caché del prompt, límites de salida, crónica anclada en hechos) y Kopi (preguntas de repaso generadas desde el apunte). 83 preguntas con `certificaciones` y `dominio` (la más larga es la correcta en 26 de 74 de respuesta única). Glosario: AUC, BLEU, FM, LoRA, MAE, OWASP, PEFT, RMSE, ROI y ROUGE. 12 enlaces de fichas existentes pasan de «Próximamente» a la ficha publicada. Fuentes comprobadas (todas responden salvo la ayuda de OpenAI, que bloquea clientes automáticos). Validador en verde; sin probar en navegador. |
| 2026-11-19 | **Ficha de Concurrencia** (`concurrency`, segundo de la cola de Kopi Chess): concurrencia frente a paralelismo, vocabulario (hilo de plataforma y virtual, estado compartido, condición de carrera, sección crítica), los tres problemas (atomicidad, visibilidad, orden y JMM), `synchronized`, `volatile`, inmutabilidad y confinamiento, `java.util.concurrent` (ejecutores, `CompletableFuture`, atómicas y `LongAdder`, colecciones concurrentes, candados, `Semaphore`), interrupción, hilos virtuales (pools, JEP 491, `ScopedValue`), concurrencia estructurada (preview) e interbloqueos. Caso real de Kopi Chess: `UciProcess` (hilo virtual + `BlockingQueue` con tiempo límite), `EnginePool` (semáforo justo, `ConcurrentLinkedQueue`, `LongAdder`), `AnalysisWorker` (parada con `volatile`, interrupción y `join`), `OnlineGames` (`synchronized`, bloqueo optimista), `RelayWebSocket` (envíos encadenados con `CompletableFuture`) y `kopi-labs`. 13 preguntas sin Kopi Chess (la más larga es la correcta en 1). Glosario: CPU y JMM. Validador en verde; sin probar en navegador. |
| 2026-11-19 | **Ficha de Java moderno** (`modern-java`, primero de la cola de Kopi Chess): vocabulario (JDK, JEP, LTS, preview), versiones que marcan época (8, 11, 17, 21, 25, y 26/27), una sección por novedad (lambdas, `var`, `switch` y bloques de texto, `record`, patrones, `sealed`, colecciones secuenciadas, hilos virtuales, *Gatherers*, `///`, constructores flexibles, ficheros compactos, caché AOT, preview), caso real de Kopi Chess (`MoveKind`, `Evaluation`, `InvalidFenException`, `windowSliding`, `SequencedMap`, `UciProcess`, `Perft.java`, caché AOT medida y `kopi-labs`/ADR-012), errores frecuentes y por dónde empezar. 14 preguntas sin Kopi Chess (la opción más larga es la correcta en 3). Glosario: FEN, JDK, JEP, LTS, AOT y TLS. Fuentes: índice de JEP, calendario de Oracle, anuncios de Java 26 y 27 (openjdk.org devolvió 403 al consultarlo automáticamente; JEP verificadas de memoria y con buscador). Validador en verde; sin probar en navegador. |
| 2026-11-19 | El usuario revisa la Fase 3 en producción (radar, vista General y móvil): todo bien y usable. Se cierra el repaso de términos sin explicar como tarea aparte (la regla se aplica siempre). Decisión "Orden del contenido": temas sueltos de distintas áreas sacados de los proyectos personales, en lugar de completar ramas. |
| 2026-11-17 | **Patrones GoF en el árbol** (petición del usuario): 23 temas nuevos, uno por patrón, bajo sus tres familias (ver 4.2.1). En la ficha de SOLID y en su pregunta `solid-004`, los patrones se nombran en inglés (Strategy, Decorator, Factory Method, Adapter) y Strategy y Decorator enlazan a su ficha (`tema.html?id=`, que redirige cuando se publique). Validador en verde; sin probar en navegador. |
| 2026-11-16 | **Ficha de SOLID** (petición del usuario, con ejemplos detallados de Kopi Chess): `temas/solid.html` con vocabulario mínimo (módulo, interfaz, dependencia), una sección por principio con ejemplo en Java y señales de alarma, cómo encajan, caso real de Kopi Chess con un ejemplo por principio (Stockfish en cuatro clases, `TimedBotPlayer` como decorador, el contraejemplo de `MoveKind` sellado, el bloqueo optimista de `GameRepository` en memoria y en PostgreSQL, una interfaz por caso de uso, ArchUnit), errores frecuentes y si siguen vigentes; 10 preguntas (la opción más larga es la correcta en 4). Siglas nuevas en el glosario: SRP, OCP, LSP, ISP, DIP y UCI. Relacionados recíprocos con `dependency-injection`, `clean-code`, `oop`, `high-cohesion-low-coupling` y `test-doubles`; los enlaces a `tema.html?id=solid` de tres fichas apuntan ya a la ficha. Enlaza a la nueva página `aprendizajes/kopi-chess-solid.html` de la web personal. Fuentes: artículos de Robert C. Martin (2014 y 2020), Wikipedia (SOLID, LSP, ISP) y Liskov y Wing (1994, solo como referencia). Sin probar en navegador en local (no se permitió levantar el servidor); pendiente de comprobar en producción. |
| 2026-11-16 | **Ficha de Sampling Parameters (Temperature, Top-p)** (petición del usuario, con énfasis en que los términos queden claros para principiantes): `temas/sampling-parameters.html` con sección "Vocabulario para empezar" (token, probabilidad, distribución, muestrear, elección voraz, determinista), un ejemplo numérico que recorre la ficha («El café está muy…»: temperatura 0,5 / 1 / 1,5 y top-p 0,9), top-k, penalizaciones y semilla, tabla de valores por tarea, aviso de que los modelos que razonan ya no admiten estos ajustes (Anthropic los rechaza, OpenAI usa el esfuerzo, Gemini los ignora en sus modelos nuevos) y errores frecuentes; 10 preguntas (la opción más larga es la correcta en 2). `nombreEs` "Parámetros de muestreo", alias, relacionados recíprocos con `tokens-context-window`, `reasoning-models`, `hallucinations`, `structured-outputs` y `evals`; conceptos nuevos **token** y **top-p** en el glosario; el enlace de la ficha de LLMs apunta ya a la ficha. Fuentes: Holtzman et al. 2019, referencia y guía de razonamiento de OpenAI, referencia de Anthropic, estrategias de prompt de Gemini y glosario de Google. Probada a 375 px sin scroll horizontal. |
| 2026-11-13 | **Ficha de arquitectura limpia** (petición del usuario; sus ancestros `architectural-styles` y `architecture` ya estaban publicados): `temas/clean-architecture.html` (qué es y de dónde viene, los cuatro círculos, regla de dependencias, cruzar fronteras con puertos de salida y presentador, datos que cruzan las fronteras, Screaming Architecture, ejemplo en Java con interactor, presentador y estructura de carpetas, la variante que devuelve el modelo de respuesta, Kopi Chess como caso real, errores frecuentes y comparativa con hexagonal y cebolla) con 10 preguntas (la opción más larga es la correcta solo en 1). Relacionados recíprocos con `hexagonal-architecture`, `layered-architecture`, `solid`, `dependency-injection` y `clean-code`; sigla DTO en el glosario; los enlaces de las fichas hexagonal y de estilos apuntan ya a la ficha. Fuentes: artículos de Robert C. Martin (The Clean Architecture y Screaming Architecture), Jeffrey Palermo (Onion Architecture), Microsoft Learn y Alistair Cockburn. Probada a 375 px sin scroll horizontal. |
| 2026-11-13 | **Resumen en audio en la ficha de arquitectura hexagonal** (petición del usuario): recurso público de Kopi `6516972e-41d0-431f-8f22-40b62e2fe372` (AUDIO, «Arquitectura Hexagonal», comprobado en la API pública) antes de "Qué es", como en AWS Trainer: `assets/audio-kopi.js` copiado de aws-trainer (pide el enlace de S3 al pulsar «Escuchar» y lo renueva si caduca), estilos `.audio-recurso`, campo nuevo `audio` en `nodos.json` (4.2) comprobado por el validador, insignia 🎧 en el panel, opción "🎧 Con resumen en audio" en el filtro Estado, «Escuchar la ficha» se salta el bloque y no suena a la vez que el audio, y aviso legal (secciones 5 y 10) actualizado. |
| 2026-11-13 | **Ficha de arquitectura hexagonal y sus ancestros** (petición del usuario): `temas/hexagonal-architecture.html` (qué es, conceptos, ejemplo en Java de puerto, caso de uso, adaptadores, prueba en memoria y regla de ArchUnit, casos reales de Kopi Chess y Prompt Quest, errores frecuentes y comparativa con capas y arquitectura limpia) con 10 preguntas (opciones equilibradas; la más larga es la correcta solo en 1), y presentaciones de `architectural-styles` y `architecture`. Alias "Ports and Adapters" / "Puertos y adaptadores"; relacionados recíprocos con `clean-architecture`, `layered-architecture`, `dependency-injection`, `solid`, `test-doubles` y `ddd`. Siglas nuevas en el glosario: ADR, CAP, CQRS, CRUD, DDD, SOLID y TCP. Fuentes: artículo original de Alistair Cockburn (2005), AWS Prescriptive Guidance, Robert C. Martin, guía de ArchUnit, Martin Fowler, Azure Architecture Center y Michael Nygard. Probadas a 375 px sin scroll horizontal; cuestionario cargado. |
| 2026-11-13 | **Casos reales de código público** (petición del usuario, junto con las páginas "Aprendizajes de" de arquitechthor.github.io): sección `id="caso-real"` antes de "Qué contiene" en `llms`, `ai-integration` y `ai-agents` (Prompt Quest), `backend` y `spring-framework` (Kopi Chess) e `iac` (Prompt Quest con CDK), cada una con enlace al caso de estudio en `arquitechthor.github.io/aprendizajes/`; `revisado` de las seis fichas a 2026-11-13. Las páginas de aprendizajes enlazan muchos temas aún sin ficha (p. ej. `hexagonal-architecture`), que muestran "Ficha próximamente". |
| 2026-11-11 | Insignia 🎧 en el panel de los servicios de AWS con audio (`externo.audio`, desde `importar_aws.py`): S3 y CodeArtifact, cuyo audio aws-trainer lee ahora de la API pública de Kopi. |
| 2026-11-11 | **AWS unificado con aws-trainer** (decisión del usuario tras valorar un 4 automático, quitar AWS o fusionar las webs): `scripts/importar_aws.py` (177 servicios en 19 categorías, 527 nodos), comprobación inversa en el validador, progreso de AWS Trainer en solo lectura (`SpiderDatos.progresoAws`: ✓, panel, ramas, radar con AWS como un tema), telaraña densa en `telarana.js`, aviso legal. En aws-trainer, "Mi telaraña de AWS" en Mi progreso. Probado en Chrome sin ventana (1400, 1100 y 520 px). |
| 2026-11-07 | **Ficha de Terraform y sus ancestros** (petición del usuario): `temas/terraform.html` con 10 preguntas (opciones equilibradas; la más larga es la correcta en 3, por 1–3 caracteres) y presentaciones de `iac` y `devops`. Comprobada con la documentación oficial de Terraform 1.17 (backend S3 con `use_lockfile` y bloqueo con DynamoDB obsoleto, datos sensibles en el estado, workspaces), las releases de GitHub y la FAQ de OpenTofu. 13 siglas nuevas en el glosario. Probadas a 375 px sin scroll horizontal y sin errores de consola. |
| 2026-11-07 | **Ficha de Spring AI y sus ancestros** (petición del usuario): `temas/spring-ai.html` con 10 preguntas (opciones equilibradas; la más larga es la correcta solo en 1) y presentaciones de `ai-java-ecosystem`, `ai-integration`, `spring-framework` y `backend`. Contrastada con la referencia oficial de Spring AI 2.0.2 (ChatClient, Tool Calling, Advisors, Getting Started) y la documentación de LangChain4j. 13 siglas nuevas en el glosario y estilo `.doc pre` para bloques de código. Probadas a 375 px sin scroll horizontal y sin errores de consola. |
| 2026-11-06 | **Cuenta Kopi también en aws-trainer** (petición del usuario). `cuenta.js` reorganizado con un bloque `SITIO` (lo único que cambia entre webs; con unión propia por clave, p. ej. los intentos de simulacro); URL de vuelta de aws-trainer y alternativa a la interfaz clásica de login en el bootstrap. Push de los tres repos; pasos para terminarlo desde otro ordenador en "Estado actual". |
| 2026-11-06 | **Progreso en la cuenta Kopi** (decisión del usuario: backend sí mientras no se filtren datos privados de Kopi; opción A, login gestionado de Cognito con PKCE; fuera Exportar/Importar). Backend en `kopi-media-admin` (tabla, 3 Lambdas, authorizer y App Client propios, bootstrap, cascada en `rejectUser`, docs) y front (`cuenta.js`, `cuenta.html`, aviso en "Mi telaraña", aviso legal). Sincronización probada en Chrome headless con `fetch` simulado (unión la primera vez, subida a los 2 s, gana lo más reciente); sin configurar, la cuenta no se ofrece. Pendiente: bootstrap en AWS y prueba real. |
| 2026-11-06 | **Ficha de Reasoning Models** publicada (petición del usuario): `temas/reasoning-models.html` y 9 preguntas (`data/preguntas/reasoning-models.json`, opciones equilibradas en longitud), contrastada con las guías de OpenAI y Anthropic, Wei et al. 2022, Snell et al. 2024 y el estudio de fidelidad de Anthropic. El blog de OpenAI da 403: el concepto Sistema 1 / Sistema 2 cita su guía de *reasoning* en su lugar. Probada a 375 px. |
| 2026-11-06 | El usuario pregunta si el área de IA trata los *System One Models*: no estaban. Nuevo tema `reasoning-models` (pendiente de ficha) bajo LLMs y concepto "Sistema 1 y Sistema 2" en el glosario (4.2.1). |
| 2026-11-07 | Aprobar el cuestionario de una ficha al 100 % la marca como leída (si no lo estaba), en la ficha y en la evaluación de rama; los aprobados de antes se migran una vez por navegador (`spider.leidasPorCuestionario`), y desmarcar se respeta (petición del usuario). |
| 2026-11-05 | Verificado "Mi telaraña" en producción con Chrome: tras publicar, el navegador mezclaba el HTML nuevo con el `mapa.js` viejo de su caché y el radar no salía. Solución (aceptada por el usuario): `scripts/versionar.py` pone `?v=<huella SHA-256>` en los .js y el .css de todas las páginas y `revisar_arbol.py` falla si alguna queda desfasada. Quitar el último nivel marcado borra la clave en vez de dejar `{}`. |
| 2026-11-05 | **Fase 3 completa** (orden pedido por el usuario: 3.8, 3.7, 3.9): radar "Mi telaraña" (`radar.js`), responsive y accesibilidad (panel visible al tocar un tema en móvil, movimiento reducido global, "Saltar al contenido", anuncio corto en vez de panel vivo) y "Vista general" (`general.js`). Probado en Chrome headless a 1400 y 375 px. Concepto **temperatura** en el glosario, enlazado desde IA generativa y LLMs (el usuario vio que se nombraba sin explicar) y regla nueva en `CLAUDE.md`: cada ficha se entiende sola. |
| 2026-11-05 | ✓/↻ de fichas leídas también en las listas del panel del mapa ("Contiene", "Vive en", "También aparece en", "Relacionados") (petición del usuario). Regla nueva para preguntas futuras: la longitud de las opciones no delata la correcta (4.3). |
| 2026-11-04 | Voz de Google como predeterminada de "Escuchar" (petición del usuario: suena mejor); la elegida en el selector sigue mandando. Aviso legal: se dice que por defecto el texto va a Google y cómo evitarlo. |
| 2026-11-04 | **Fichas leídas** (petición del usuario, cinco puntos): `spider.leidas` con helpers en `datos.js` (`tieneFicha`, `lecturaDe`, `marcarLeida`, `hoy`); botón y sugerencia en `tema.js` (`alTerminar` en `lectura.js`); ✓/↻ en el mapa vía `decorar()`, filtro "Mi lectura", recuento por rama en el panel; aviso de ficha actualizada si `revisado` es posterior; aviso legal. Probado en Chrome y a 375 px. |
| 2026-11-04 | **"Escuchar" en las fichas** (petición del usuario): `assets/lectura.js` con la Web Speech API, barra de control, `spider.lectura`, `leer` en el glosario (AI, GenAI, RAG, BERT, JSON), aviso legal (voces en línea). Probado en Chrome con Microsoft Helena y a 375 px. |
| 2026-11-03 | **Ampliación del piloto de IA** (el usuario va a hacer pruebas con una lista de conceptos): los 10 primeros ya estaban cubiertos; se añaden 8 conceptos al glosario (parámetros e hiperparámetros, arquitectura/estructura del modelo, datos estructurados y no estructurados, regresión, sesgo con sus tres sentidos, varianza, NLP, Transformer) y las siglas PLN y BERT (NLP enlaza a su concepto). Nuevas secciones: "Regresión y clasificación" y "Sesgo y varianza" (ML), arquitectura y "El Transformer por dentro" (DL), "Del NLP a los LLM" (LLMs). 14 preguntas nuevas (71 en total). |
| 2026-11-03 | **Piloto de IA:** todo nodo tiene ficha (temas: guía y evaluación; áreas y bloques: presentación y "Evaluar esta rama"), criterio bloque → tema y "no enterrar temas". `artificial-intelligence` pasa a tema; nuevos Machine Learning y Deep Learning. Fichas del área IA y de 6 temas, 57 preguntas, `glosario.json` con 17 siglas y 4 conceptos, `siglas.js` (tooltip y enlace), `tema.js`, `quiz.js`, `evaluacion.html`, `glosario.html`, `tema.html`. El ☁ de AWS pasa delante del nombre (petición del usuario). |
| 2026-11-03 | Cajas con el aspecto de las tarjetas de áreas (icono, nombre en inglés, chips grises, sin recuentos) y **sección "Áreas" retirada** de la portada (decisión del usuario). |
| 2026-11-03 | **Tarea 3.6 (publicada):** vista Cajas (`assets/cajas.js`) con conmutador, vista en la URL y en `spider.vista`, buscador/filtros/color compartidos, fundido CSS en vez de View Transitions. |
| 2026-11-03 | **Tarea 3.5 (publicada):** buscador con lista y salto, "Color por" área / mi nivel con leyenda, filtros Estado y Lo esencial, atenuado y halo en la telaraña, estado en la URL. `SpiderArbol.nivelMedio()`; `buscar()` sin límite por defecto. Progreso → Fase 5; certificación → Fase 6. |
| 2026-11-03 | **Tarea 2.6:** Tech Trainer enlazado en el pie común de `kopi-web`, `aws-trainer`, `arquitechthor.github.io` y `kopi-chess` (`HomePageTest` en verde), y con sección propia en la web personal. El pie de Tech Trainer se pone al día con Kopi Chess y Prompt Quest. Publicado en los cinco repos; pendiente `kopi-docs/politicas.md`. |
| 2026-11-02 | Revisión del usuario: letra mayor, lienzo más alto, tarjetas de áreas debajo de la telaraña, cabecera de la Fase 2 recuperada. **Telaraña publicada** (`adf8322`). |
| 2026-11-02 | **Fase 3 (prototipo, en local):** `arbol.js`, `telarana.js` y `mapa.js`; la portada pasa a ser el mapa (fuera `inicio.js` y las tarjetas). Etiquetas radiales en el segundo anillo, `viewBox` ajustado al contenido, `nombreCorto` de las áreas para móvil. Pendiente de revisión del usuario. |
| 2026-11-02 | **Fase 2:** esqueleto publicado en GitHub Pages (portada provisional con las áreas, aviso legal, logo, `datos.js`, `CLAUDE.md`); 2.6 aplazada salvo `kopi/CLAUDE.md`. |
| 2026-11-02 | **Fase 1 completa:** `scripts/importar_arbol.py` → `data/nodos.json` (355 nodos, 12 accesos, 21 externos), `nombreEs` y frases de áreas y bloques, colores e iconos de las áreas, `scripts/revisar_arbol.py` en verde. Decisiones de detalle: `bloque` = nodo que solo agrupa; color en el nodo de área (sin `areas.json`); campos opcionales omitidos. |
| 2026-11-02 | Ampliación del área 13 → AI Engineering (propuesta del usuario con ajustes: fusiones, Fine-Tuning nuevo, GDPR al área 7 en "Compliance & Privacy"); aplicada en `docs/tecnologias.md` (364 nodos). Campos `revisado` y `volatil`. |
| 2026-11-02 | D1 "Tech Trainer", D4 aceptada, D6 aceptada salvo Scrum (detallado y con certificación). Licencia cambiada a CC BY-SA 4.0. |
| 2026-11-02 | El usuario acepta D2 (CC BY-SA 4.0), D3, D5 y D7; decide que AWS solo se enlaza y que la Telaraña es la vista predeterminada (5.1 reescrita, Fase 3 reordenada). D1 pasa a nombre en inglés con *Spider*. |
| 2026-11-02 | Análisis de `docs/tecnologias.md` (322 nodos, duplicados, solapamiento con AWS) y de `aws-trainer`; redacción de este plan. |
