# 📋 Bitácora del Proyecto — Flor de Chañar v2
**Repositorio:** [mannyelcarrasco/flordechanar-v2-claude](https://github.com/mannyelcarrasco/flordechanar-v2-claude)  
**Última actualización:** 2026-12-16

---

## ✅ Avances completados

### 🧲 Corrección de Registro y Edición del Curso de Biomagnetismo Médico en el Panel (`server.js`, `public/escuela.html`) (NUEVO)
- [x] **Diagnóstico de por qué no aparecía en el Panel de Administración:**
  - En `server.js` (`initDB()`), la verificación de auto-registro consultaba `WHERE slug = 'biomagnetismo-medico-calama' OR titulo LIKE '%Biomagnetismo%'`. Como ya existía en base de datos el curso heredado *"Programa de Reflexología Holística Biomagnetismo y Flores de Bach"*, la condición `LIKE '%Biomagnetismo%'` arrojaba un falso positivo y omitía por completo la inserción del curso de **Biomagnetismo Médico** en la tabla `cursos`.
  - Además, el `INSERT` omitía `tipo_acceso` (quedando por defecto en `'gratis'`), `idioma`, `profesor_id`, `fecha_inicio`/`fecha_fin` por sede, y usaba valores de `categoria` y `nivel` fuera de las opciones del editor `curso-crear.html`.
- [x] **Solución en Backend (`server.js`):**
  - Se afinó la detección en `initDB()` para verificar únicamente el curso específico (`slug = 'biomagnetismo-medico-calama'`, `slug LIKE 'biomagnetismo-medico%'`, `titulo LIKE '%Biomagnetismo Médico%'` o `ventas_meta` apuntando a `/biomagnetismo-medico`) junto con la bandera persistente `seed_curso_biomagnetismo_v1` en `configuracion`, evitando duplicados o re-inserciones si luego el administrador renombra o elimina el curso.
  - Se completaron todos los campos compatibles con el editor completo (`tipo_acceso = 'pago_unico'`, `categoria = 'Terapia Energética'`, `nivel = 'Todos los niveles'`, `idioma = 'Español'`, `sede = 'Sede Calama'`, `profesor_id` asignado automáticamente a Ivonne si existe o al admin, y `horarios_sedes` con `fecha_inicio`, `fecha_fin` y `realizado: false`).
- [x] **Sincronización 100% Real con la Escuela y Calendario (`public/escuela.html`):**
  - Se retiró la inyección forzada de tarjeta y evento estáticos de Biomagnetismo cuando la API responde correctamente, de modo que cualquier cambio hecho desde el panel (título, valores, fechas, portada, estado `borrador`/`publicado`, `realizado` o landing) se refleje en vivo igual que el resto de los cursos.

### 📋 Duplicación de Cursos (Nuevas Fechas / Sedes) y Estado "Ya Realizado", Fechas y Valores por Sede (`server.js`, `public/admin.html`, `public/curso-crear.html`, `public/escuela.html`, `public/detalle.html`, `public/profesor.html`)
- [x] **Duplicación Inteligente de Cursos (`POST /api/cursos/:id/duplicar` en `server.js`):**
  - Permite clonar un curso existente para montar una nueva edición/fecha o dictarlo en otra sede manteniendo por defecto el profesor, descripción, portada, PDF, testimonios, funnel, módulos/lecciones y planes.
  - **Cohorte 100% limpia de estudiantes:** la copia inicia siempre con `0` estudiantes inscritos (no copia inscripciones, progreso, intentos ni clases en vivo de la cohorte anterior), `cupos_ocupados = 0`, `cupos_agotados_forzado = 0`, `realizado = 0`, `atendia_event_id = NULL` y un nuevo `slug` SEO único autogenerado.
  - Permite sobrescribir al vuelo: título, sede, fechas (`fecha_inicio_clases`, `fecha_fin_clases`, `fecha_inicio_ventas`), valores (`precio`, `precio_mensual`, `tiene_matricula`, `valor_matricula`, `cobra_matricula`), `cupos`, `profesor_id`, estado inicial (`borrador`/`publicado`/`interno`) y si conservar o no la landing personalizada.
- [x] **Modal de Duplicación en Admin y Accesos Directos (`public/admin.html`, `public/curso-crear.html`, `public/profesor.html`):**
  - En `admin.html`: botón `📋 Duplicar` por curso y modal `#modalDuplicarCurso` completo con selector de sedes globales, fechas, precios, matrícula, cupos, profesor y opciones de qué copiar (*Duplicar aquí* o *Duplicar y Abrir Editor*).
  - En `curso-crear.html` y `profesor.html`: botón directo `Duplicar` para lanzar una nueva edición/sede y abrir el editor inmediatamente.
- [x] **Estado "Ya Realizado", Fechas y Valor Opcional por Sede (`PATCH /api/cursos/:id/sede-realizado`, `horarios_sedes`):**
  - Cada sede dentro de `horarios_sedes.sedes[]` ahora admite `realizado`, `fecha_inicio`, `fecha_fin` y `precio` opcional (100% retrocompatible).
  - **Regla automática de orden:** si un curso tiene varias sedes (ej. *Calama* ya realizada y *La Serena* pendiente), el curso permanece **arriba** en el catálogo con Calama marcada `✓ Calama · Realizado` y La Serena activa; cuando **todas** sus sedes se marcan como realizadas, el curso completo baja automáticamente a la sección *"Cursos y Talleres Ya Realizados"*.
  - En `admin.html`: cada sede en la tabla de cursos es una píldora interactiva de 1 clic para alternar `realizado` por sede.
  - En `curso-crear.html`: simplificación visual para evitar duplicación de inputs — cuando el curso tiene sedes, las fechas de inicio/término, valor opcional, aviso de fecha pasada y estado `Ya realizado` por sede se editan en un único lugar (*"Sedes y Horarios del Programa"*), mientras que abajo se oculta la duplicación y se mantiene sincronizado en segundo plano junto a *"Apertura de Ventas / Matrícula"* y el interruptor general *"Marcar curso completo como Ya realizado"*. Cuando el curso es 100% online sin sedes, abajo muestra las fechas generales normalmente.
  - En `server.js`: `PATCH /api/cursos/:id/realizado` ahora sincroniza también `horarios_sedes.sedes[*].realizado` al marcar o reactivar el curso completo, y `PATCH /api/cursos/:id/sede-realizado` actualiza automáticamente `fecha_inicio_clases` / `fecha_fin_clases` con la próxima sede activa cuando una sede queda realizada.
  - En `escuela.html` (Catálogo y Calendario) y `detalle.html`: ordenamiento de sedes activas antes que realizadas, insignias diferenciadas por sede, despliegue de fechas/precios por sede y generación automática de entradas independientes por sede en `GET /api/calendario/publico` cuando existen fechas o estados distintos entre sedes.

### ✅ Marcado de Cursos "Ya Realizados" y Ordenamiento Automático al Final (`server.js`, `public/admin.html`, `public/curso-crear.html`, `public/escuela.html`, `public/profesor.html`, `public/dashboard.html`, `public/detalle.html`)
- [x] **Base de Datos y API Backend (`server.js`):**
  - Se agregó la columna `realizado BOOLEAN DEFAULT FALSE` a la tabla `cursos` tanto en `CREATE TABLE` como en la migración automática (`ALTER TABLE`) dentro de `initDB()`.
  - Se creó el endpoint rápido `PATCH /api/cursos/:id/realizado` (autorizado para `admin` y `profesor`) para marcar o desmarcar en 1 clic si un curso ya fue realizado.
  - Se actualizó `POST /api/cursos` y `PUT /api/cursos/:id` para guardar y preservar el campo `realizado`.
  - Se actualizó el ordenamiento (`ORDER BY COALESCE(c.realizado, 0) ASC, ...`) en todos los endpoints que listan cursos:
    * `GET /api/cursos` (catálogo público y selectores)
    * `GET /api/admin/cursos` (panel de administración)
    * `GET /api/cursos/dictados` (portal del profesor)
    * `GET /api/cursos/mis-cursos` (dashboard del estudiante)
    * `GET /api/calendario/publico` (calendario público de inicios, ordenando también la lista combinada para dejar los realizados al final)
    * `GET /api/calendario/interno` y `GET /api/admin/seo/status`
- [x] **Controles de Gestión en Admin, Editor y Portal Profesor (`public/admin.html`, `public/curso-crear.html`, `public/profesor.html`):**
  - En `admin.html` y `profesor.html`: botón directo de 1 clic (`Realizado` / `Reactivar`) por curso, insignia visual `✓ Ya realizado` y estilo atenuado en la fila con recarga inmediata del orden.
  - En `curso-crear.html`: nueva casilla dedicada *"Marcar curso como 'Ya realizado'"* sincronizada con una insignia en la barra lateral de Publicación y persistida al guardar borrador o publicar.
- [x] **Ordenamiento y Visualización en Páginas de Cursos (`public/escuela.html`, `public/dashboard.html`, `public/detalle.html`):**
  - En `escuela.html` (`#catalogo`): los cursos vigentes se muestran primero y los marcados como `realizado` pasan automáticamente más abajo bajo un separador visual (*"Cursos y Talleres Ya Realizados"*), con etiqueta superpuesta e insignia `YA REALIZADO`.
  - En `escuela.html` (`#calendario`): los cursos realizados aparecen al final de la vista Agenda con insignia gris `✓ Ya realizado` y diferenciación visual en la Grilla Mensual.
  - En `dashboard.html` y `detalle.html`: los cursos realizados se muestran al final de *Mis Cursos* y exhiben la insignia `✓ Ya realizado` / `Curso ya realizado` (además de corregir un cierre de template literal suelto en `dashboard.html`).

### 🔥 Creación de la Landing Page Oficial y Registro del Taller de Ventosas con Calor (`public/ventosas-con-calor/`, `server.js`, `public/escuela.html`, `public/admin.html`, `public/curso-crear.html`, `.htaccess`)
- [x] **Extracción de Contenidos y Activos desde el PDF Oficial:**
  - Se procesó íntegramente el documento oficial *"TALLER DE VENTOSAS CON CALOR — Formación teórico-práctica para integrar la ventosaterapia a la práctica corporal"*:
    * **Fechas:** Enero 2027 — Lunes 11, Miércoles 13, Viernes 15 y Lunes 18 (4 jornadas teórico-prácticas).
    * **Horario:** A convenir con el grupo.
    * **Dirigido a:** Profesionales, estudiantes y exestudiantes de Masoterapia, así como personas con conocimientos previos en trabajo corporal.
    * **Temario en 4 Módulos:** (1) Fundamentos, (2) Cuidados y seguridad (incluyendo manejo seguro del fuego y apagado), (3) Aplicación corporal (espalda, extremidades, abdomen, contracturas, lumbago, ciática, relajación profunda y liberación energética) y (4) Práctica integrativa supervisada con protocolo completo.
    * **Incluye:** Manual / guía de apoyo y Certificado oficial Flor de Chañar.
    * **Sede y Docente:** Sede Calama (Cobija #2019) · Profesora: **Carolina Castillo, Directora de la Escuela Flor de Chañar**.
    * **Valores e Inscripciones:** $190.000 CLP curso completo + Matrícula de inscripción $30.000 CLP (se inscribe pagando la matrícula) · Medios de pago: Crédito hasta 3 cuotas, transferencia o efectivo · Datos de transferencia de Carolina Castillo (Banco Falabella).
  - Se generó una portada fotográfica editorial acorde a la identidad visual de Flor de Chañar y se alojó permanentemente en:
    * `public/ventosas-con-calor/img/hero.jpg`
    * `public/img/cursos/ventosas-con-calor.jpg`
    * `public/uploads/ventosas-con-calor.jpg`
  - Se rediseñó un dossier PDF editorial de 2 páginas A4 con estética Flor de Chañar, enlaces clicables a WhatsApp/web, cronograma, temario de 4 módulos y datos de transferencia en `public/uploads/programa-ventosas-con-calor.pdf`.
- [x] **Desarrollo de la Landing Page de Alta Conversión (`public/ventosas-con-calor/index.html`):**
  - Hero con métricas clave, fotografía editorial, botones de reserva por WhatsApp y descarga del PDF oficial.
  - Secciones de Dirigido a, Objetivo, 3 pilares de valor y temario completo distribuido en 4 módulos visuales.
  - Bloque oscuro de cronograma con las 4 jornadas de enero 2027, perfil de Carolina Castillo, tarjeta de inversión con medios de pago y bloque interactivo de **Datos de Transferencia con botón de copiado en 1 clic**.
  - Muro de testimonios de estudiantes de Masoterapia (`testimonios-escuela-data.js`), acordeón de Preguntas Frecuentes (FAQ), menú móvil responsivo y conexión dinámica con `wa-connect.js`.
- [x] **Enrutamiento, Base de Datos, CMS y Catálogo (`server.js`, `.htaccess`, `public/escuela.html`, `public/admin.html`, `public/curso-crear.html`):**
  - Rutas amigables `/ventosas-con-calor`, `/ventosas-con-calor/`, `/ventosas`, `/ventosas/`, inclusión en `/sitemap.xml` y sincronización en `paginas` + auto-siembra en `cursos` durante `initDB()`.
  - Tarjeta destacada y evento de enero 2027 en `public/escuela.html` (`#catalogo` y `#calendario`).
  - Integración completa en `public/admin.html` (`#modalVincularLanding`, insignias, CMS) y `public/curso-crear.html` (selector visual en Sección 5).

### 💆 Portada Oficial y Persistencia Instantánea del Curso de Drenaje Linfático Método Mushuu (`server.js`, `public/curso-crear.html`, `public/admin.html`, `public/img/cursos/`)
- [x] **Alojamiento Fijo e Inmutable de la Portada en Repositorio:**
  - Se incorporó la imagen oficial proporcionada por el usuario (*"CURSO DRENAJE LINFÁTICO MÉTODO MUSHUU - ACADEMIA DE MASAJES"*) en los activos estáticos del proyecto:
    * `public/img/cursos/curso-drenaje-linfatico-mushuu.jpg`
    * `public/img/cursos/drenaje-linfatico.jpg`
    * `public/uploads/curso-drenaje-linfatico-mushuu.jpg`
  - Al estar versionada directamente en Git, la portada ya no depende del almacenamiento efímero de Docker ni se pierde tras reinicios o nuevos despliegues en EasyPanel.
- [x] **Auto-asignación Automática en Base de Datos (`server.js`):**
  - Se añadió en `initDB()` una sentencia de vinculación que actualiza de forma automática el curso activo de Drenaje Linfático (`WHERE titulo LIKE '%Drenaje%' OR titulo LIKE '%Linfático%'`) asignándole la portada estática `/img/cursos/curso-drenaje-linfatico-mushuu.jpg`.
- [x] **Nuevo Endpoint de Auto-Guardado Inmediato de Portada (`server.js`):**
  - Se implementó `PATCH /api/cursos/:id/portada` para actualizar exclusivamente el campo `portada_url` de un curso en base de datos.
- [x] **Sincronización y Auto-Guardado en Tiempo Real en Formulario (`public/curso-crear.html`):**
  - **Auto-Guardado al Subir:** Al seleccionar o arrastrar una imagen en la edición de un curso, una vez completada la subida a `/api/upload`, el sistema invoca inmediatamente `PATCH /api/cursos/:id/portada`. La portada queda guardada en base de datos al instante, sin depender de que el usuario haga clic en un botón posterior.
  - **Botón "Guardar Cambios":** Se incorporó un botón principal verde destacado (`💾 Guardar Cambios`) tanto en la cabecera superior como en la barra lateral, preservando el estado original del curso (`publicado`, `interno` o `borrador`).
- [x] **Gestión Rápida de Portada en Panel de Administración (`public/admin.html`):**
  - En el catálogo de cursos de `admin.html`, ahora se muestra la miniatura visual de cada portada.
  - Al hacer clic sobre la miniatura con el ícono de cámara, se abre directamente el selector de archivos y se actualiza la portada en la base de datos en 2 clics con recarga en vivo.

### 🧲 Creación de la Landing Page Oficial y Registro de Formación de Biomagnetismo Médico Calama (`public/biomagnetismo-medico/`, `server.js`, `public/escuela.html`, `public/admin.html`, `public/curso-crear.html`, `.htaccess`) (NUEVO)
- [x] **Extracción de Contenidos y Activos desde el PDF Oficial:**
  - Se procesó íntegramente el documento oficial *"PROGRAMA DE FORMACIÓN BIOMAGNETISMO MÉDICO - Calama · Presencial"*:
    * **Docente:** Ivonne Chihuailaf (Terapeuta Integral).
    * **Fechas:** Del 26 al 30 de noviembre de 2026.
    * **Horario:** 16:00 a 19:00 horas (15 horas cronológicas intensivas en 5 días).
    * **Sede:** Calama (Cobija #2019).
    * **Metodología:** Enseñanza personalizada con cupo máximo de 6 participantes.
    * **Valores:** Arancel del Curso: $240.000 CLP | Matrícula de reserva: $20.000 CLP.
    * **Contacto directo:** WhatsApp +56 9 3422 5467 | contacto@flordechanar.cl.
    * **Fundamentos bioenergéticos:** Terapia descubierta en 1988 por el Dr. Isaac Goiz para restaurar el pH (homeostasis) y neutralizar patógenos (virus, bacterias, hongos, parásitos), estimulando la autocuración (100% no invasiva e indolora).
    * **Beneficios físicos y psicoemocionales:** Alivio de sintomatología física, reducción de procesos inflamatorios, fortalecimiento inmune, depuración celular, equilibrio neuroquímico, reducción de estrés y ansiedad, mayor claridad mental y armonización bioenergética integral.
  - Se extrajo la portada original en alta definición del PDF y se normalizó en:
    * `public/biomagnetismo-medico/img/hero.jpg`
    * `public/img/cursos/biomagnetismo-medico-calama.jpg`
    * `public/uploads/biomagnetismo-medico-calama.jpg`
  - Se alojó el PDF oficial descargable en `public/uploads/programa-biomagnetismo-calama.pdf`.
- [x] **Desarrollo de la Landing Page de Alta Conversión (`public/biomagnetismo-medico/index.html`):**
  - Estructura moderna orientada a la conversión y experiencia del estudiante:
    * **Hero Header:** Con insignias dinámicas, titular magnético, métricas destacadas (15 hrs intensivas, 5 días, solo 6 cupos, imanes de alta intensidad), badges de sede Calama e inversión con botón de reserva directa por WhatsApp.
    * **Sección de Fundamentos y Mecanismo de Acción:** Explicación científica y holística del equilibrio del pH, polaridad de imanes y homeostasis tisular.
    * **Malla de Beneficios Dual:** Grilla interactiva comparativa de Beneficios Físicos y Beneficios Psicoemocionales.
    * **Ficha Técnica del Programa:** Fechas (26 al 30 de noviembre de 2026), horarios (16:00 a 19:00 hrs), lugar (Cobija #2019, Calama), certificación y modalidad presencial.
    * **Perfil de la Docente:** Tarjeta de presentación de Ivonne Chihuailaf como Terapeuta Integral y facilitadora clínica.
    * **Card de Inversión y Medios de Pago:** Desglose transparente de $240.000 CLP + Matrícula de reserva $20.000 CLP, botón directo a WhatsApp con mensaje precargado.
    * **Banner de Descarga de Dossier en PDF:** Acceso con un clic a `programa-biomagnetismo-calama.pdf`.
    * **Widget de Testimonios Multimedia:** Conexión con `testimonios-escuela-data.js` para ofrecer prueba social auténtica de alumnas y egresadas.
    * **Acordeón de Preguntas Frecuentes (FAQ):** 6 preguntas clave (requisitos previos, entrega de imanes, certificación, ubicación, cupos y facilidades de pago).
    * **Botonera Flotante de WhatsApp:** Acceso rápido para consultas inmediatas.
- [x] **Enrutamiento, Base de Datos y Redirecciones (`server.js`, `.htaccess`):**
  - Servido estático y dinámico para URLs amigables `/biomagnetismo-medico`, `/biomagnetismo-medico/`, `/biomagnetismo`, `/biomagnetismo/`.
  - Inserción y sincronización automática en tabla `paginas` de MySQL durante `initDB()`.
  - Auto-siembra (seeding) de la formación en la tabla `cursos` (`slug: 'biomagnetismo-medico-calama'`) con fechas de clases (2026-11-26 a 2026-11-30), cupos (6), sede, precios y vinculación a la landing.
  - Inclusión en el generador dinámico de Sitemap XML (`/sitemap.xml`) con prioridad 0.85.
  - Reglas de reescritura en `.htaccess` para `/biomagnetismo` y `/biomagnetismo/`.
- [x] **Integración en Escuela, Calendario y Panel de Administración (`public/escuela.html`, `public/admin.html`, `public/curso-crear.html`):**
  - **Catálogo de Escuela (`public/escuela.html`):** Tarjeta destacada con insignia presencial, sede Calama, fechas y enlace directo a la landing.
  - **Calendario Público de Inicios (`public/escuela.html#calendario`):** Integración garantizada en la agenda y vista mensual para noviembre de 2026 en la sede de Calama.
  - **Panel de Administración (`public/admin.html`):** Nueva opción en `#modalVincularLanding` (`🧲 Biomagnetismo (/biomagnetismo-medico/)`) e insignia visual en el listado de cursos.
  - **Formulario de Creación/Edición de Cursos (`public/curso-crear.html`):** Nueva tarjeta interactiva en Sección 5 para seleccionar y previsualizar la landing de Biomagnetismo con un solo clic.

### 🎓 Integración de Testimonios Multimedia de Estudiantes en Escuela y Cursos (`public/testimonios-escuela-data.js`, `public/escuela.html`, `public/detalle.html`)
- [x] **Extracción y Curaduría de Testimonios de Estudiantes:**
  - Se rescataron y estructuraron los testimonios de estudiantes desde la web oficial (`web1.flordechanar.cl/testimonios/`):
    * **15 Videos de YouTube:** Entrevistas y testimonios de estudiantes y egresados de *Terapeuta Integral* (Fany Cruz, María Ester, etc.), *Masoterapia Profesional* (alumnas sede Calama y San Pedro), *Terapia Emocional Evolutiva (T.E.E.)* (Carlos), *Reflexología Holística y Flores de Bach*, e institucionales.
    * **4 Videos Institucionales Directos (MP4):** Testimonios en alta definición de Katherine M., Sra. Nidia, testimonio original y opinión estudiantil EyCT.
    * **Reseñas Escritas de Egresadas:** Opiniones verificadas de Feña Loica (San Pedro de Atacama 2018), Leticia (San Pedro de Atacama 2016) y Paola Miranda (Calama 2017).
- [x] **Módulo de Datos Centralizado y Reutilizable (`public/testimonios-escuela-data.js`):**
  - Estructuración de datos con categorías temáticas (`masoterapia`, `terapeuta_integral`, `terapia_emocional`, `reflexologia_flores`, `institucional`), tipo de medio (`video_yt`, `video_mp4`, `texto`), autor, sede, programa y calificación.
  - Implementación de la función `renderTestimoniosEscuelaWidget(containerId, options)` que inyecta dinámicamente un panel con:
    * **Trust Badge de Autoridad:** Insignia destacada con métricas clave (*15+ años de trayectoria*, *1.200+ terapeutas formados*, *100% práctica clínica real*).
    * **Pestañas de Filtro Interactivas:** Filtros rápidos por programa formativo (*Todos*, *Masoterapia*, *Terapeuta Integral*, *Terapia Emocional*, *Reflexología & Flores de Bach*, *Solo Videos*, *Reseñas Escritas*).
    * **Tarjetas Multimedia con Lazy Loading:** Portadas optimizadas con botón de Play interactivo que evita la sobrecarga de iframes simultáneos y optimiza la velocidad de carga (*Core Web Vitals*).
    * **Reproductor Modal de Video:** Ventana emergente flotante responsiva con soporte para reproducción fluida de YouTube y MP4 en cualquier dispositivo.
- [x] **Integración en la Vista de Escuela (`public/escuela.html`):**
  - **Selector Superior de Vistas:** Nueva pestaña interactiva `[🎓 Testimonios de Estudiantes]` junto a *Catálogo de Cursos* y *Calendario de Inicios*.
  - **Acceso en Hero y Sidebar:** Botón destacado en la cabecera principal y enlace directo en el menú lateral con insignia amarilla *Videos*.
  - **Banner de Conversión:** Banner ubicado al pie del catálogo que invita a los prospectos a conocer las experiencias de los alumnos.
  - **Soporte de Navegación por Hash:** Carga instantánea al ingresar directamente mediante URL con ancla `#testimonios` (ej. `flordechanar.cl/escuela.html#testimonios`).
- [x] **Integración y Fallback Inteligente en Fichas de Curso (`public/detalle.html`):**
  - Si un curso no posee testimonios individuales en su base de datos (`ventas_meta.testimonios`), el sistema ahora busca y despliega automáticamente hasta 3 testimonios afines según el programa (Masoterapia, T.E.E., Reflexología o Integral), garantizando prueba social de alta conversión en todas las URLs limpias (`/curso/:slug`).

### 🔗 Sincronización Automática de Banners con Open Graph / WhatsApp (`server.js`, `public/admin.html`, `public/metodo-mushuu/`, `public/TerapiaEmocionalEvolutiva/`) (NUEVO)
- [x] **Diagnóstico de Previsualización en WhatsApp:**
  - WhatsApp, Facebook y Twitter/X no ejecutan JavaScript al rastrear una URL compartida; leen exclusivamente las etiquetas estáticas `<meta property="og:image">` en el HTML crudo retornado por el servidor.
  - Al compartir `https://flordechanar.cl/escuela.html#catalogo`, el HTML contenía la imagen por defecto `banner-spa-zen.jpg` quemada en el código, por lo que los cambios del banner en el panel de administración no se reflejaban en WhatsApp.
  - Además, páginas como `/metodo-mushuu/` y `/TerapiaEmocionalEvolutiva/` tenían rutas de imagen relativas (`img/hero.jpg` y `assets/img/hero-arbol.jpg`), las cuales WhatsApp ignora por requerir URLs absolutas con `https://`.
- [x] **Inyección Dinámica en Servidor (`server.js`):**
  - Se implementó un interceptor dinámico previo a `express.static` para las rutas principales (`/escuela`, `/escuela.html`, `/terapias`, `/terapias.html`, `/`, `/index.html`).
  - Obtiene en tiempo real de la base de datos (`configuracion`) la imagen, título y subtítulo vigentes del banner configurado.
  - Inyecta dinámicamente las etiquetas `<meta property="og:image">`, `<meta property="og:title">`, `<meta property="og:description">`, Twitter Cards y Schema.org con URLs absolutas seguras (`https://flordechanar.cl/...`).
  - Incluye caché en memoria ultra-rápida (30s) para evitar consultas redundantes a la base de datos en tráfico alto.
- [x] **Sincronización Bidireccional en Disco:**
  - En `POST /api/admin/config`, cada vez que el administrador guarda un banner (Escuela, Terapias o Inicio), se sincronizan automáticamente los archivos HTML físicos en disco (`escuela.html`, `terapias.html`, `index.html`), garantizando persistencia ante cualquier método de entrega estática.
  - Durante `initDB()`, se ejecuta una verificación inicial al arranque para mantener sincronizado el disco con la base de datos.
- [x] **Nuevo Módulo "Banner Inicio (Home)" e Indicadores en el Panel de Administración (`public/admin.html`):**
  - Se añadió la pestaña `🏡 Banner Inicio` en la sección Ajustes de `admin.html` para personalizar la portada y vista previa de `https://flordechanar.cl/`.
  - Se incluyeron selectores de presets visuales, subida de imágenes propias y previsualización en vivo.
  - Se añadieron insignias verdes informativas en cada sub-panel de banner notificando al usuario que la imagen guardada se sincroniza en automático con WhatsApp y redes sociales.
- [x] **Corrección de URLs Relativas a Absolutas en Landings:**
  - Se actualizaron las etiquetas Open Graph y Twitter Cards en `public/metodo-mushuu/index.html` y `public/TerapiaEmocionalEvolutiva/index.html` a URLs absolutas (`https://flordechanar.cl/...`) para que WhatsApp siempre renderice sus portadas con total nitidez.

### 🛡️ Corrección de Sobrescritura de Portadas en Arranque del Servidor y Persistencia de Imágenes (`server.js`, `public/curso-crear.html`) (NUEVO)
- [x] **Diagnóstico de la Reversión de la Portada en Cursos (ej. Drenaje Linfático):**
  - **Causa Raíz Principal en `server.js` (`initDB()`):** Existían consultas SQL `UPDATE cursos SET portada_url = ...` de migraciones antiguas que se ejecutaban forzosamente en cada arranque o reinicio del contenedor (por ejemplo tras cada despliegue de Git en EasyPanel).
  - En particular, las sentencias ejecutaban:
    * `SET portada_url = '/img/cursos/masoterapia-calama-2026.png' WHERE id = 25 OR titulo LIKE '%Calama%' OR (titulo LIKE '%Reflexolog%' AND portada_url NOT LIKE '/img/%')`
    * `SET portada_url = 'https://web1.flordechanar.cl/wp-content/uploads/2024/04/4472777.jpg' WHERE (id = 27 OR titulo LIKE '%Masoterapia Profesional%Online%') AND (portada_url LIKE '%4472777.jpg%' OR portada_url LIKE '/uploads/%' OR portada_url IS NULL)`
  - Si el curso guardado (como Drenaje Linfático) coincidía por ID, sede o título, o contenía una imagen subida recientemente en `/uploads/`, el arranque del servidor sobreescribía la imagen recién guardada volviendo a la imagen predeterminada anterior.
- [x] **Solución en Backend (`server.js`):**
  - Se eliminaron definitivamente las consultas SQL destructivas en `initDB()`. Ahora el servidor respeta de forma permanente la imagen de portada configurada y guardada por el usuario en base de datos sin alterarla en ningún reinicio.
  - Se conservó únicamente la normalización de dominios caídos de WordPress (`i0.wp.com` a `web1.flordechanar.cl`) que no afecta imágenes subidas.
- [x] **Mejoras en el Frontend del Formulario de Creación/Edición (`public/curso-crear.html`):**
  - **Control de Estado de Subida (`isUploadingCover`):** Al guardar borrador o publicar, el sistema verifica que la imagen no esté en proceso de subida activa, evitando enviar URLs temporales o estados incompletos.
  - **Aislamiento de Objetos Blob:** La previsualización inmediata local (`URL.createObjectURL`) ya no contamina los campos de texto ni permite que una URL `blob:` se envíe por error a la base de datos.
  - **Sincronización Bidireccional Segura:** La función `getValidPortadaUrl()` prioriza la URL final retornada por el servidor (`/uploads/...`) o la URL remota válida ingresada en el input directo, asegurando persistencia íntegra.

### 📄 Programa o Dossier del Curso Descargable en PDF en la Landing (`public/curso-crear.html`, `public/detalle.html`, `public/admin.html`) (NUEVO)
- [x] **Subida y Gestión del PDF en el Formulario del Curso (`public/curso-crear.html`):**
  - En la Sección 5 (*Página de Ventas / Landing*), se agregó un módulo dedicado para subir el **Programa, Dossier o Brochure del Curso en formato PDF**.
  - Permite arrastrar y soltar el archivo (Drag & Drop), seleccionarlo desde el equipo o pegar un enlace externo directo (Google Drive, Dropbox, etc.).
  - Muestra una tarjeta con vista previa del archivo cargado, botón para previsualizar/ver el PDF en pestaña nueva, botón para cambiarlo y botón para eliminarlo.
  - Permite personalizar el texto del botón que verán los prospectos en la landing (por defecto: *"Descargar Programa Completo (PDF)"*).
  - Persiste automáticamente dentro de `ventas_meta` (`programa_pdf_url`, `programa_pdf_nombre`, `programa_pdf_btn_text`) sin requerir migraciones de base de datos.
- [x] **Visualización y Descarga en la Landing del Curso (`public/detalle.html`):**
  - **En la Barra Lateral (Buy Box):** Tarjeta destacada con insignia de PDF y botón directo de descarga para prospectos que desean revisar la malla antes de comprar.
  - **En el Contenido Principal:** Banner llamativo ubicado antes del temario con llamada a la acción clara (*"¿Quieres revisar la malla y detalles en calma? Descarga el dossier oficial con el programa completo en PDF"*).
  - Ambos bloques se ocultan automáticamente si el curso no tiene un PDF asignado.
- [x] **Insignia Informativa en el Panel de Administración (`public/admin.html`):**
  - En el catálogo de cursos, se añadió la insignia roja `📄 Programa PDF` que permite al administrador verificar y abrir el documento con un solo clic.

### 🖼️ Compatibilidad Total con Imágenes `.jfif` de Gemini y Google (`server.js`, `public/curso-crear.html`, `public/admin.html`)
- [x] **Diagnóstico del Rechazo de Archivos `.jfif`:**
  - En navegadores sobre Windows, al descargar imágenes generadas por Google Gemini o AI Studio, el sistema operativo asigna frecuentemente la extensión `.jfif` (JPEG File Interchange Format).
  - **Filtro de Servidor (`server.js`):** El middleware Multer (`fileFilter`) restringía las extensiones a una lista cerrada (`['.jpg', '.jpeg', '.png', '.webp', '.pdf']`). Cualquier intento de subida de un archivo `.jfif` devolvía un error HTTP 400 *"Tipo de archivo no permitido"*.
  - **Filtro de Navegador (`public/curso-crear.html`, `public/admin.html`):** Los inputs de subida de portadas y banners contenían `accept=".jpg,.jpeg,.png,.webp"`, ocultando automáticamente los archivos `.jfif` en la ventana de selección de archivos de Windows.
- [x] **Solución y Normalización Automática Implementadas:**
  - **Backend (`server.js`):**
    * Inclusión de `.jfif` en `allowedExts` y comprobación ampliada de tipos MIME (`image/jpeg`, `image/jfif`, `image/pjpeg`).
    * **Normalización Automática a `.jpg`:** Al guardar en el disco (`storage.filename`), si la extensión original es `.jfif`, se renombra transparentemente a `.jpg`. Esto garantiza 100% de compatibilidad con todos los navegadores, etiquetas `<img>`, previsualizaciones de WhatsApp, OpenGraph y servidores sin problemas de MIME types.
  - **Frontend (`public/curso-crear.html`, `public/admin.html`):**
    * Actualizado el atributo `accept` en selector de portadas de cursos y banners a `.jpg,.jpeg,.png,.webp,.jfif,image/*` para que los archivos `.jfif` sean visibles y seleccionables de inmediato.
    * Indicadores de texto actualizados para reflejar compatibilidad con JFIF / Gemini.
    * Incorporado soporte completo de **Drag & Drop** en el área de portada del curso (`#coverDrop`), permitiendo arrastrar imágenes `.jfif` directamente desde el explorador de archivos.

### 🛡️ Corrección de Sobrescritura Involuntaria de Landings en Cursos y Modal de Asignación Rápida (`server.js`, `public/admin.html`)
- [x] **Diagnóstico del Fallo (Reversión persistente a "Landing: 🌸 Método Mushuu"):**
  - **Causa Raíz en `server.js` (`initDB`):** Existía un bucle residual de auto-asociación que se ejecutaba en el arranque del servidor (`initDB()`). Al iterar sobre los cursos, si `!vm.landing_personalizada_url` (condición que se cumple cuando el usuario elige la landing "Estándar Escuela" o deja el campo vacío), el script evaluaba el título del curso: si contenía la palabra `"masoterapia"` o `"mushuu"`, ejecutaba automáticamente `UPDATE cursos SET ventas_meta = ?` asignando forzosamente `/metodo-mushuu/`. Lo mismo ocurría para cursos con `"terapia emocional"` asignándoles `/TerapiaEmocionalEvolutiva/`.
  - Cada vez que el servidor se reiniciaba (por redeploy, EasyPanel, o recarga del proceso), los cursos de masoterapia que el usuario había configurado como Estándar o con otra landing volvían a quedar fijados con la plantilla de Método Mushuu.
- [x] **Solución y Mejoras Implementadas:**
  - **En `server.js`:**
    * Eliminado por completo el bucle de auto-asociación arbitraria en `initDB()`. Los cursos conservan ahora estrictamente la landing elegida por el administrador sin mutaciones en el arranque del servidor.
    * Nuevo endpoint específico `PATCH /api/admin/cursos/:id/landing`: permite actualizar o desvincular la landing personalizada de un curso de forma atómica y segura sin tener que reenviar el formulario completo de edición.
  - **En `public/admin.html`:**
    * **Modal de Asignación Rápida de Landing (`#modalVincularLanding`):** Nuevo modal interactivo que permite cambiar la landing de cualquier curso directamente desde la tabla del panel admin. Opciones seleccionables:
      1. `📄 Estándar Escuela (Ficha Oficial /curso/:slug)` (Recomendado).
      2. `🌸 Método Mushuu (/metodo-mushuu/)`.
      3. `🌳 Terapia Emocional Evolutiva (/TerapiaEmocionalEvolutiva/)`.
      4. `⚙️ Personalizada / CMS (/p/... o URL externa)`.
    * **Botón `[⚙️ Cambiar]` en la Tabla de Cursos:** Añadido junto a la insignia de Landing para alternar la landing en 1 clic.
    * **Botón `[Landing]` inteligente:** Si el curso utiliza la landing oficial Estándar, al hacer clic en `[Landing]` se abre directamente el modal de asignación para facilitar la personalización en vez de un aviso pasivo.

### 🎯 Vinculación Total de la Landing Estándar de Escuela con la URL Amigable (`/curso/:slug`) (`public/curso-crear.html`, `public/detalle.html`, `public/admin.html`, `.htaccess`)
- [x] **Diagnóstico del Enlace en la Landing Estándar:**
  - **Causa 1 (Previsualización en Formulario de Creación/Edición):** En `public/curso-crear.html`, la función `probarLandingPersonalizada()` abría fijamente `detalle.html?id=` cuando el campo de landing personalizada estaba vacío (modo Estándar). Por ende, al hacer clic en "Previsualizar" en la tarjeta "Estándar Escuela" o "Probar Link", el navegador abría la URL con ID numérico antiguo.
  - **Causa 2 (Bypass de LiteSpeed sobre Node.js para archivos físicos):** Al solicitar directamente `detalle.html` en el navegador, el servidor web LiteSpeed servía el archivo HTML estático de inmediato por coincidencia de archivo físico (`-f`), sin llegar al backend Express donde residía la redirección 301 de `server.js`.
  - **Causa 3 (Falta de reescritura de URL en caliente):** `detalle.html` cargaba el curso pero no actualizaba dinámicamente la barra de direcciones del navegador con el slug limpio del curso.
- [x] **Solución y Vinculación Implementadas:**
  - **En `public/curso-crear.html`:**
    * Función `probarLandingPersonalizada()` actualizada: Si no hay landing personalizada externa, lee inmediatamente el slug del campo `#courseSlug` o ID y abre la URL limpia `/curso/:slug` (ej. `/curso/terapeuta-en-masoterapia-y-reflexologia-holistica-2027`).
    * Tarjeta "Estándar Escuela" actualizada: ahora indica explícitamente `Ficha oficial del curso (/curso/:slug) generada automáticamente...`.
    * Indicador dinámico de URL activa: muestra en vivo la ruta limpia oficial `📄 Estándar Escuela (/curso/:slug)` y se sincroniza en tiempo real al escribir el título o slug.
    * Corrección de estilos CSS en el input `#courseSlug` (`flex: 1; min-width: 0`) para evitar que el texto largo se corte o solape visualmente con el prefijo o botón `[Auto]`.
  - **En `public/detalle.html`:**
    * Inyección de `window.history.replaceState`: Si cualquier usuario entra a través de una URL antigua (`/detalle.html?id=25`, `/detalle?id=25` o `/curso/25`), en cuanto se cargan los datos del curso, la barra del navegador se actualiza instantáneamente y de forma transparente a la URL limpia `/curso/:slug` sin recargar la página.
  - **En `.htaccess` (LiteSpeed / Apache en Hostinger):**
    * Regla de reescritura directa añadida: `RewriteRule ^(curso|cursos)/([^/]+)/?$ public/detalle.html [L,QSA]`, permitiendo que LiteSpeed sirva la ficha oficial del curso en cualquier URL `/curso/:slug` conservando el slug intacto en la barra de direcciones.
  - **En `public/admin.html`:**
    * Actualizado mensaje informativo de landing estándar haciendo referencia a la ruta oficial `/curso/:slug`.

### 🚀 URLs Amigables para Cursos (`/curso/:slug`), Metadatos Dinámicos SSR, Mecanismo Automatizado de SEO, Sitemap XML y Centro SEO en Admin (`server.js`, `detalle.html`, `curso-crear.html`, `admin.html`, `escuela.html`, `terapias.html`, `index.html`, `robots.txt`, `sitemap.xml`) (NUEVO)
- [x] **URLs Amigables y Limpias para Posicionamiento en Buscadores (SEO Slugs):**
  - **Problema previo:** Las páginas de cursos usaban URLs genéricas con parámetros numéricos opacos (ej. `flordechanar.cl/detalle.html?id=13`), lo que impedía que Google, Bing y los motores de búsqueda reconocieran las palabras clave del programa formativo, sede física o año en la URL.
  - **Solución implementada:**
    - Se agregó la columna `slug VARCHAR(300) UNIQUE` a la tabla `cursos` en `server.js` (con índice único y auto-generación en migraciones).
    - Nueva ruta amigable oficial de cursos: `/curso/:slug` (ej. `/curso/programa-de-estudio-terapeuta-en-masoterapia-profesional-presencial-la-serena-2027`).
    - Soporte transparente para `/cursos/:slug` y `/curso/:id`.
    - **Redirección 301 Permanente:** Cualquier petición entrante a la URL antigua (`flordechanar.cl/detalle.html?id=13` o `/detalle?id=13`) es redirigida permanentemente (301) hacia `/curso/:slug`, traspasando todo el posicionamiento y pagerank hacia la nueva URL sin romper enlaces existentes ni compartidos en redes sociales.
- [x] **Server-Side Rendering (SSR) de Metadatos SEO y Datos Estructurados:**
  - Al ingresar a `/curso/:slug`, el servidor inyecta dinámicamente en el `<head>` antes de enviar la respuesta al navegador:
    * `<title>[Título del Curso] | Flor de Chañar</title>`.
    * `<meta name="description">` y `<meta name="keywords">` basados en el subtítulo, descripción y sede.
    * `<link rel="canonical" href="https://flordechanar.cl/curso/:slug">`.
    * Metadatos **Open Graph** (`og:title`, `og:description`, `og:image`, `og:url`) para previsualizaciones ricas y atractivas al compartir en WhatsApp, Facebook y LinkedIn.
    * **Twitter Cards** con tarjeta grande `summary_large_image`.
    * **Datos Estructurados Schema.org (JSON-LD)** tipo `Course`, `Product` y `EducationalOrganization` con precios, modalidad, certificación y disponibilidad de cupos para Rich Snippets en Google.
    * Inyección de `window.__INITIAL_COURSE__` para carga instantánea en el navegador con *Zero Layout Shift*.
- [x] **Mecanismo Automatizado de Generación de Sitemap y Robots:**
  - **Sitemap Dinámico (`/sitemap.xml`):** Generador dinámico en tiempo real que consulta cursos publicados, páginas del CMS y landings estáticas, asignando fechas de modificación, frecuencias de actualización y prioridades. También persiste automáticamente `public/sitemap.xml`.
  - **`public/robots.txt`:** Configuración de directivas de rastreo que habilita indexación de cursos y páginas públicas, protegiendo rutas privadas del panel administrativo y aula, y vinculando `https://flordechanar.cl/sitemap.xml`.
  - **Notificación y Ping Automático a Google:** Endpoint `POST /api/admin/seo/ping-google` para notificar a Google y Bing cada vez que se actualiza o publica contenido.
- [x] **Herramientas de Auditoría y Creación SEO en el Panel de Administración:**
  - **En `curso-crear.html`:**
    * Campo editable para el **Slug / URL amigable** del curso con botón `[Auto]` y conversión automática en tiempo real desde el título.
    * **Vista Previa en Resultados de Google (Snippet Preview):** Muestra en vivo exactamente cómo lucirá el enlace azul, la ruta en migas de pan y la descripción en el buscador de Google.
    * **Insignias de Auditoría SEO:** Chequeos en vivo de longitud de título (30-60 caracteres), URL amigable limpia y meta descripción adecuada.
  - **En `admin.html`:**
    * En el catálogo de cursos se muestra la píldora verde `🔗 /curso/:slug` con botón para copiar el enlace directo en 1 clic.
    * Nueva sub-pestaña **`🚀 SEO & Buscadores`** en Ajustes (`#spanel-seo`) con métricas en tiempo real de cursos indexados, enlaces directos a `sitemap.xml` y `robots.txt`, botón para *Asignar Slugs Faltantes*, botón para *Notificar a Google (Ping)* y tabla de auditoría con puntuaciones SEO porcentuales por curso.
- [x] **Optimización de Metadatos en Páginas Principales:**
  - Inclusión de metadatos Open Graph, Twitter Cards, Canonical links y Schema.org JSON-LD (`EducationalOrganization`, `HealthAndBeautyBusiness`) en `index.html`, `escuela.html` y `terapias.html`.
  - Actualización de los enlaces del catálogo en `escuela.html` para abrir directamente `/curso/:slug`.

### 🔗 Corrección Integral de Enrutamiento y Enlaces de "Terapias" y "Escuela" (`server.js`, `.htaccess`, `index.html`, `escuela.html`, `terapias.html`, `detalle.html`, `login.html`, `pagina.html`, paneles LMS) (NUEVO)
- [x] **Diagnóstico del Fallo de Navegación (Redirección indeseada a Portada / Página Principal):**
  - **Causa 1 (Ausencia de soporte para URLs limpias en Express - `server.js`):** El middleware `express.static` no tenía habilitado `{ extensions: ['html'] }` y no existían rutas definidas para `/terapias`, `/terapias/`, `/escuela` o `/escuela/`. Al ingresar a dichas rutas sin extensión, la petición caía en el fallback SPA `app.get(/.*/, ...)` que servía siempre `public/index.html` (la página principal).
  - **Causa 2 (Reglas de reescritura estrictas en `.htaccess` de LiteSpeed / Hostinger):** El archivo `.htaccess` sólo evaluaba `RewriteCond %{DOCUMENT_ROOT}/public%{REQUEST_URI} -f` (coincidencia de archivo exacta). Peticiones como `flordechanar.cl/terapias` o `flordechanar.cl/escuela` no coincidían con ningún archivo físico sin extensión, traspasando la solicitud al servidor Node.js que devolvía la portada.
  - **Causa 3 (Rutas relativas en enlaces de navegación):** Los enlaces del navbar, menú móvil, tarjetas y footer estaban escritos como `href="terapias.html"`, `href="escuela.html"` y `href="index.html"`. Al navegar desde rutas anidadas (ej. `/metodo-mushuu/`, `/TerapiaEmocionalEvolutiva/`, `/p/:slug`), el navegador intentaba resolver `/metodo-mushuu/terapias.html`, fallaba y caía en el fallback de la página principal.
- [x] **Solución Implementada en Backend, Servidor Web y Frontend:**
  - **Backend (`server.js`):**
    - Activado soporte de extensiones automáticas: `app.use(express.static(..., { extensions: ['html'] }))`.
    - Agregado mapa de rutas limpias explícitas con y sin barra final para todas las páginas públicas del sistema: `/terapias`, `/terapias/` (sirve `terapias.html`), `/escuela`, `/escuela/` (sirve `escuela.html`), `/detalle`, `/login`, `/admin`, `/dashboard`, etc.
  - **Servidor Web LiteSpeed (`.htaccess`):**
    - Añadidas reglas de reescritura para URLs limpias sin extensión (`RewriteCond %{DOCUMENT_ROOT}/public%{REQUEST_URI}.html -f` -> `public/$1.html [L]`).
    - Añadida regla de reescritura para URLs limpias con barra final (`RewriteCond %{REQUEST_URI} ^/(.+)/$` -> `public/%1.html [L]`).
  - **Estandarización de Enlaces en Frontend (`index.html`, `escuela.html`, `terapias.html`, `detalle.html`, `login.html`, `pagina.html`, etc.):**
    - Sustituidas todas las rutas relativas por rutas absolutas a la raíz: `/`, `/terapias.html`, `/escuela.html`.
    - Garantizada navegación directa, instantánea e inmune al subdirectorio desde el cual se acceda.

### 📱 Corrección Integral de Visualización del Logo en Vista de Celular / Móvil (`index.html`, `escuela.html`, `terapias.html`, `detalle.html`, `shared.js`, `shared.css`, `login.html`, `pagina.html`)
- [x] **Diagnóstico del Fallo de Visualización en Celulares:**
  - **Causa 1 (Colisión y desborde en el Navbar Público - `index.html`, `escuela.html`, `terapias.html`):** La tipografía del logo (`font-size: 1.5rem`), la imagen fija de 52px y el padding del contenedor de 48px sumaban más de 340px de ancho. En celulares de 360px a 390px, al no existir reglas responsive para `.logo` ni `flex-shrink: 0`, el logo colisionaba con los botones del header, el texto se partía en dos líneas o la imagen se encogía y desaparecía.
  - **Causa 2 (Colapso total del Header en `detalle.html`):** La página de detalle de cursos carecía de `@media (max-width: 768px)` para la cabecera. Todos los enlaces de navegación de escritorio (`Inicio`, `Terapias`, `Escuela`, `Sedes`, `Contacto`, `Iniciar Sesión`) permanecían visibles a pantalla completa en celulares, aplastando y expulsando el logo fuera de la pantalla.
  - **Causa 3 (Ausencia de Logo en Header Móvil del LMS - `shared.js`, `shared.css`):** En todos los paneles internos (`dashboard.html`, `admin.html`, `profesor.html`, `clase-vivo.html`, `configuracion.html`, `materiales.html`, `ranking.html`, etc.), al abrir en móvil el sidebar se oculta y la barra superior inyectada (`.mhd`) solo renderizaba un texto plano `"Flor de Chañar"`, sin etiqueta `<img>` para el logo.
  - **Causa 4 (Ocultamiento del Brand Panel en `login.html`):** En móviles, `@media (max-width: 768px)` aplicaba `display: none` al `.brand-panel` completo (donde estaba la marca y el logo), dejando el formulario flotando sin identidad institucional.
  - **Causa 5 (Rutas relativas `src="logo.png"`):** Al navegar desde URLs con barra final o subrutas, las rutas relativas no resolvían la raíz.
- [x] **Solución y Adaptabilidad Responsive Implementadas:**
  - **Páginas Públicas (`index.html`, `escuela.html`, `terapias.html`):**
    - Cabecera móvil optimizada a 68px de altura y padding lateral ajustado a 1rem.
    - Regla responsive `@media (max-width: 768px)` con `.logo { font-size: 1.15rem; gap: 0.45rem; flex-shrink: 0; white-space: nowrap; }`.
    - Logo `<img>` protegido con `height: 42px !important; width: 42px !important; min-width: 42px !important; flex-shrink: 0; object-fit: cover; border-radius: 50%`.
    - Soporte ultra-compacto `@media (max-width: 380px)` (36px de logo y 1.02rem font-size).
    - Desplegable móvil `.nav-links.mob-open` sincronizado exactamente a `top: 68px`.
    - Estandarización a ruta absoluta `/logo.png`.
  - **Página de Detalle de Cursos (`detalle.html`):**
    - Incorporación completa de media queries responsive para el header.
    - Ocultamiento de links de escritorio y botón de aula en móviles, activación del botón hamburguesa interactivo (`.mobile-menu-btn`).
    - Logo asegurado a 42px con borde circular y tipografía serif responsiva.
  - **Paneles LMS, Aula Virtual y Admin (`shared.js`, `shared.css`):**
    - Inclusión del logo oficial en la cabecera móvil `.mhd` (`.mhd-brand` con `<img src="/logo.png" class="mhd-logo">` y título enlazado).
    - Estilo `.mhd-logo` circular (32px, fondo blanco, sombra sutil) visible en todos los teléfonos.
  - **Portal de Acceso / Login (`login.html`):**
    - Nuevo bloque de marca superior `.mobile-logo-bar` con el logo circular de 44px y tipografía oficial visible en la parte superior del formulario al consultar desde un smartphone.
  - **Páginas CMS Dinámicas (`pagina.html`):**
    - Sustitución de icono plano por la imagen oficial del logo `/logo.png` con protección `flex-shrink: 0`.
  - **Pasarela y Formularios (`pago.html`, `pago-exitoso.html`, `suscripcion.html`):**
    - Rutas absolutas `/logo.png` y proporciones cuadradas `36x36px` con `object-fit: cover`.

### 🔒 Corrección de Vulnerabilidades Reportadas por Hostinger (`package.json`, `package-lock.json`) (NUEVO)
- [x] **Remediación de Vulnerabilidades Detectadas en hPanel / npm audit:**
  - **`proxy-addr` (Crítico - CVE-2026-90711):** Mitigación de spoofing de IP en subredes IPv6. Forzada versión segura `^2.0.8` mediante `overrides` en `package.json`.
  - **`mysql2` (Alto - GHSA-3f6p-5ww8-9rcr):** Mitigación de degradación de plugin de autenticación (`mysql_clear_password`). Actualizado de `3.20.0` a `3.24.6` (>= 3.22.0).
  - **`mysql2` (Moderado - GHSA-rgwj-5xj2-c3m3):** Mitigación de DoS por compresión zlib desmedida. Actualizado a `3.24.6` (>= 3.23.1).
  - **Otras dependencias auditadas:** `body-parser`, `ip-address`, `multer` y `qs` actualizadas a sus versiones parcheadas sin vulnerabilidades.
  - **Resultado de auditoría:** **`found 0 vulnerabilities`** (109 paquetes auditados limpios).

### 🛡️ Auditoría de Seguridad Web, Diagnóstico de Bloqueos en Celulares y Blindaje HSTS (`server.js`, `.htaccess`)
- [x] **Auditoría de Seguridad y Reputación del Dominio (`flordechanar.cl` y `web1.flordechanar.cl`):**
  - **Google Safe Browsing:** Estado limpio (`sb.ssr` código 1, sin malware ni phishing detectado).
  - **Sucuri SiteCheck:** Calificación Domain A (limpio, sin listas negras ni inyecciones).
  - **URLVoid (36 motores de seguridad):** Puntuación perfecta 0/36 detecciones.
  - **Certificados SSL:** Ambos certificados Let's Encrypt (ECDSA YE2) válidos y vigentes hasta dic-2026 / ene-2027.
- [x] **Diagnóstico de las Causas de Bloqueo / Advertencia "Sitio Inseguro" en Celulares:**
  1. **Reputación residual en antivirus móviles (Samsung / Xiaomi / Avast / McAfee):**
     - Los celulares **Samsung Galaxy** integran de fábrica *Smart Protection / Device Care* impulsado por **McAfee**.
     - Los celulares **Xiaomi / Redmi** integran *Seguridad MIUI* con el motor de **Avast**.
     - Cuando el WordPress antiguo tuvo plugins vulnerables en el pasado, McAfee y Avast registraron el dominio en sus listas negras. A diferencia de Google, estas compañías **no limpian automáticamente** su base de datos al cambiar de plataforma a menos que se envíe una solicitud de reclasificación o pase un tiempo prolongado.
  2. **Caché persistente en navegadores móviles:** Celulares que intentaron ingresar durante el periodo de infección o cambio de DNS conservan la advertencia en su caché de certificados/DNS local.
  3. **Filtro de seguridad en redes móviles (4G/5G de operadoras):** Servicios tipo "Navegación Segura" de compañías como Entel, Claro o Movistar que bloquean dominios con historial negativo previo.
- [x] **Blindaje de Cabeceras de Seguridad y Forzado HTTPS (`server.js`, `.htaccess`):**
  - **Cabecera HSTS activada (`server.js`):** Inyección de `Strict-Transport-Security: max-age=31536000; includeSubDomains; preload` para obligar a todos los dispositivos móviles a conectarse exclusivamente mediante HTTPS cifrado.
  - **Cabeceras anti-sniffing y aislamiento:** `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN` y `Referrer-Policy: strict-origin-when-cross-origin`.
  - **Redirección forzada en `.htaccess`:** Reglas RewriteCond en LiteSpeed para asegurar que ninguna petición en puerto 80 / HTTP pase sin cifrar.

### 🔑 Selector Visual de Motores IA, Fallback Automático y Guardado de Claves en Base de Datos (`server.js`, `admin.html`) (NUEVO)
- [x] **Diagnóstico y Corrección del Error `ANTHROPIC_API_KEY en EasyPanel`:**
  - El error ocurría porque el selector de IA del panel mantenía por defecto el proveedor en `claude` (Anthropic). Si el servidor no tenía configurada esa variable de entorno específica, el endpoint detenía la ejecución de inmediato con un error 400.
  - El sistema carecía de un mecanismo de respaldo (*fallback*) a otros proveedores activos (Gemini, OpenAI, Groq) y el modal no permitía alternar el motor de IA de forma visual ni guardar claves desde la interfaz.
- [x] **Fallback Inteligente y Auto-recuperación en Backend (`server.js`):**
  - Si el usuario solicita un proveedor cuya API Key no está presente, el servidor ahora busca y conmuta automáticamente al primer motor con clave configurada (orden: **Google Gemini → OpenAI → Groq → Claude**).
  - La respuesta informa al cliente qué motor se utilizó (`fallbackUsed: true`, `fallbackMsg`) evitando cualquier interrupción o alerta de error.
  - El proveedor predeterminado se configuró en **Google Gemini** (gratuito, con contexto masivo y alta velocidad).
- [x] **Gestión y Guardado de API Keys Directo en Base de Datos (`server.js`, tabla `configuracion`):**
  - Nuevo endpoint `POST /api/admin/ia/guardar-key`: permite a los administradores registrar, actualizar o revocar claves para Gemini, Claude, OpenAI y Groq directamente desde el panel web.
  - Persistencia bidireccional: las claves se almacenan en la tabla MySQL `configuracion` (`ia_gemini_key`, `ia_anthropic_key`, etc.) y se cargan dinámicamente en la memoria del proceso (`process.env`), permitiendo su uso inmediato **sin necesidad de reiniciar contenedores ni ingresar a EasyPanel**.
  - `initDB()` precarga las claves almacenadas al arrancar el servidor.
- [x] **Interfaz Visual en Modal `#modalMejoraIA` (`public/admin.html`):**
  - **Selector de Motor IA:** 4 botones interactivos (`🤖 Google Gemini`, `🧠 Claude`, `⚡ ChatGPT`, `🚀 Groq`) con insignia de estado en tiempo real (`✅ Activo` o `⚠️ Sin Clave`).
  - **Caja Desplegable "Configurar / Guardar Clave":** Formulario rápido integrado en el modal donde el usuario puede pegar su clave API (ej. la de Google AI Studio gratuita), guardarla con 1 clic y dejar el sistema 100% operativo al instante.
  - Enlace directo a Google AI Studio (`aistudio.google.com/app/apikey`) para obtener la clave gratuita en menos de 1 minuto.
  - Indicador dinámico del motor activo en el pie de las 3 pestañas (*Propuesta Actual*, *Traer de Otro Sitio*, *Desde Cero*).
  - Detección automática al abrir el modal: si ningún proveedor tiene clave, el panel de configuración se despliega automáticamente para guiar al usuario.

### 🪄 Optimización de Propuestas con IA & Soporte Multiescenario (`admin.html`, `server.js`)
- [x] **Soporte Completo para los 3 Escenarios de Creación y Mejora:**
  1. **📄 Si ya empezaste con el editor (Propuesta Existente):**
     - Toma el contenido actual del editor y lo optimiza con inteligencia artificial según el objetivo elegido sin perder la estructura ni el diseño base.
     - Presets a 1 clic:
       * **🎯 Copywriting & Ventas de Alta Conversión:** Mejora titulares de impacto, ganchos de atención, claridad de beneficios y llamados a la acción (WhatsApp / matrícula), preservando 100% las hojas de estilo y clases CSS.
       * **✨ Modernizar Estructura y Limpiar Código:** Reorganiza secciones, optimiza espaciados y fluidez en móviles.
       * **🌿 Adaptar a la Marca Flor de Chañar:** Incorpora la paleta oficial (verde #687A61, crema #F5F0E8, dorado #D9A95B) y tono holístico profesional.
       * **❓ Agregar Sección de Preguntas Frecuentes (FAQ):** Inserta un acordeón moderno con las 5 dudas y respuestas esenciales.
       * **🌟 Agregar Muro de Testimonios y Garantía:** Añade prueba social y respaldo institucional de la escuela.
       * **✍️ Instrucción Personalizada:** Campo libre para pedir ajustes específicos en lenguaje natural.
  2. **📥 Si te traes la página desde otro lugar (WordPress / Elementor / Texto / Otra Web):**
     - Nuevo panel de importación asistida: permite pegar el HTML copiado de WordPress/Wix o simplemente un texto con el temario.
     - La IA elimina código sucio, clases obsoletas y shortcodes, estructurándolo como una Landing Page limpia, responsive y con los colores de Flor de Chañar.
  3. **🌱 Si comienzas desde cero (Página en Blanco):**
     - Permite ingresar el nombre del programa, sede/modalidad (Online, Calama, La Serena), duración y público objetivo.
     - La IA redacta y diseña la landing completa con Hero, Pilares, Malla Curricular, Director, Aranceles y CTA a WhatsApp.
- [x] **Backend & API (`server.js`):**
  - Detección inteligente de tipo de documento (`esDocumentoCompleto`): si el HTML contiene `<!DOCTYPE` o `<html>`, el sistema preserva la estructura completa, las hojas de estilo `<style>`, tipografías y scripts, evitando que la IA corte o mutile el diseño.
  - Ampliación del límite de contexto a 60.000 caracteres (evitando truncamiento en landings extensas).
  - Aumento de límite de salida a 8.192 tokens en Gemini, Claude y OpenAI para permitir landings íntegras.
- [x] **Interfaz de Usuario & Accesos Rápidos (`public/admin.html`):**
  - Nuevo botón principal **`[🪄 Mejorar con IA]`** en la cabecera del editor.
  - Botones directos **`[🪄 Mejorar Propuesta con IA]`** y **`[📥 Traer de Otro Sitio]`** en la barra de modos.
  - Modal interactivo con selector de 3 pestañas, diagnóstico de caracteres en vivo y barra de acciones para mantener o deshacer con 1 clic (`_iaUndoStack`).

### 🖥️ Rediseño y Optimización Integral del Editor de Páginas & Landings (`admin.html`, `server.js`, `pagina.html`) (NUEVO)
- [x] **Diagnóstico del Fallo de Visualización y Destrucción de Código:**
  - **Causa 1 (Pérdida de estilos e imágenes rotas en la vista previa):** La previsualización anterior inyectaba el HTML en un simple contenedor `<div>` (`pagVistaPrevia.innerHTML = ...`). Al no poseer aislamiento ni etiqueta `<base href="...">`, las rutas relativas (`assets/img/logo-eti.jpg`, `css/styles.css`, `img/...`) intentaban resolverse contra `/admin.html`, provocando iconos de imagen rota, tipografías planas y ausencia total de hojas de estilo.
  - **Causa 2 (Mutilación del HTML por Quill):** Al cargar una landing page completa en el editor de texto Quill (`new Quill()`), la librería sanitizaba y eliminaba etiquetas fundamentales como `<!DOCTYPE>`, `<head>`, `<style>`, `<header>`, `<nav>`, `<section>`, SVG y clases CSS avanzadas. Al hacer clic en Guardar, la landing quedaba arruinada irreversiblemente.
  - **Causa 3 (Sin soporte de dispositivos):** No existía forma de comprobar cómo lucía la landing en smartphones (celulares) ni tablets.
- [x] **Arquitectura de Previsualización de Alta Fidelidad (`admin.html`):**
  - **Iframe Aislado en Sandbox:** La vista previa ahora se procesa dentro de un `<iframe>` aislado que inyecta automáticamente la etiqueta `<base href="...">` correspondiente según el slug o plantilla (`/TerapiaEmocionalEvolutiva/`, `/metodo-mushuu/`, `/plantillas/...` o `/`). Todas las imágenes, fuentes tipográficas de Google Fonts, estilos CSS, botones y animaciones renderizan con fidelidad absoluta al 100%.
  - **Barra de Dispositivos Responsive:** Selector rápido en la cabecera para alternar entre:
    - 🖥️ **Escritorio:** ancho completo (100%).
    - 💻 **Tablet:** marco de 768px centrado con sombras.
    - 📱 **Celular / Smartphone:** marco de 390px con estética de dispositivo móvil.
  - **Herramientas:** Botón para **Refrescar** y botón para **Abrir en Pestaña Nueva** directa.
- [x] **Edición en Pantalla (Click-to-Edit en Vivo) & Campos Rápidos (`admin.html`):**
  - **Interruptor de Edición en Pantalla (`contenteditable`):** Al activarse, los títulos, subtítulos, párrafos, badges y botones dentro del iframe se iluminan con un contorno interactivo al pasar el mouse. El administrador puede hacer clic sobre cualquier texto en la landing real, corregirlo directamente en pantalla y los cambios se sincronizan en caliente hacia el código HTML sin tocar una sola etiqueta.
  - **Panel de Campos Rápidos:** Formulario desplegable que detecta y permite cambiar en 1 clic el **Título Hero H1**, **Subtítulo / Bajada**, **Fecha de Convocatoria** y **WhatsApp de Contacto**.
- [x] **Vista Dividida (Split View) & Editor de Código Mejorado (`admin.html`):**
  - **Modo Vista Dividida:** Panel de dos columnas que muestra el editor de código HTML a la izquierda y la vista previa en vivo a la derecha, con sincronización automática mediante *debounce*.
  - **Formateador HTML:** Botón *"✨ Formatear HTML"* que indenta ordenadamente el código.
  - **Botón Copiar:** Copia el código limpio completo al portapapeles en 1 clic.
- [x] **Protección Inteligente de Landings contra Quill (`admin.html`):**
  - Detección automática `_esLandingCompleta()`. Si una página es una landing, el editor abre por defecto la **Vista Previa en Vivo** y muestra una advertencia de seguridad si se intenta abrir el editor de texto básico (Quill), evitando la corrupción accidental del diseño.
- [x] **Soporte Servidor y Frontend para Landings en `/p/:slug` (`server.js`, `pagina.html`):**
  - En `server.js`, el endpoint `GET /p/:slug` detecta si la página solicitada es una landing page completa y la sirve directamente inyectando su `<base href="...">` adecuado, logrando que cualquier landing clonada o personalizada funcione de inmediato.
  - En `pagina.html`, si la carga se realiza vía SPA/fetch, reemplaza el documento nativamente con `document.open() / document.write()` para preservar el rendimiento, estilos y scripts.

### 🚀 Integración Total de Landings Oficiales: Edición Directa en CMS y Selector Visual en Cursos (`server.js`, `admin.html`, `curso-crear.html`) (NUEVO)
- [x] **Disponibilidad y Edición Directa de las Landings Oficiales en el Admin:**
  - **Auto-seeding inteligente (`server.js`):** Al inicializar la base de datos, las 2 landings maestras (**Terapia Emocional Evolutiva** y **Método Mushuu**) se registran automáticamente en la tabla `paginas` con sus títulos, extractos, fotos de portada y código HTML íntegro.
  - **Sincronización bidireccional DB ↔ Servidor (`server.js`):**
    - Las rutas `/TerapiaEmocionalEvolutiva/` y `/metodo-mushuu/` ahora consultan en la base de datos si existe una versión actualizada y la sirven en tiempo real.
    - Al editar y guardar la página desde el CMS, el endpoint `PUT /api/admin/paginas/:id` actualiza MySQL y reescribe físicamente los archivos `index.html` en disco para redundancia y sincronización absoluta.
  - **Acceso a edición en 1-clic (`admin.html`):**
    - En el catálogo de plantillas se incorporó el botón **`[✏️ Editar Landing]`** junto a "Ver Demo" y "Clonar Plantilla".
    - En la lista de páginas del CMS, las landings oficiales lucen el distintivo **`🌟 OFICIAL`**, borde púrpura destacado, enlace directo a sus rutas oficiales y protección contra eliminación accidental.
    - Soporte para parámetros URL (`admin.html?tab=paginas&edit=metodo-mushuu` o `terapia-emocional-evolutiva`) para saltar de inmediato al editor desde cualquier otra pantalla.
- [x] **Selector Visual de Landing Page en la Creación/Edición de Cursos (`curso-crear.html`):**
  - Se sustituyó el campo de texto plano de la Sección 5 por un **Selector Visual Interactivo** con tarjetas gráficas:
    1. **🌸 Método Mushuu:** Para masoterapia y cursos prácticos (asigna `/metodo-mushuu/`). Incluye botones directos `[👁️ Ver]` y `[✏️ Editar]`.
    2. **🌳 Terapia Emocional (T.E.E.):** Para diplomados y formaciones extensas (asigna `/TerapiaEmocionalEvolutiva/`). Incluye botones directos `[👁️ Ver]` y `[✏️ Editar]`.
    3. **📄 Estándar Escuela:** Ficha institucional clásica (`detalle.html?id=X`) con previsualización en vivo.
    4. **⚙️ Personalizada / CMS:** Para enlazar páginas creadas libremente en el CMS (`/p/slug`) o enlaces externos.
  - **Detección inteligente:** Al cargar cualquier curso existente, el selector ilumina y marca automáticamente la tarjeta correspondiente según su URL guardada.
- [x] **Visibilidad y Edición Rápida en el Listado de Cursos del Admin (`admin.html`):**
  - En la tabla de administración de cursos se añadió la insignia de la landing asignada (`Landing: 🌸 Método Mushuu`, `Landing: 🌳 Terapia Emocional`, etc.).
  - En las acciones por fila se incorporaron dos accesos rápidos:
    - **`[👁️ Ver]`:** Abre la landing pública vinculada en una nueva pestaña.
    - **`[✏️ Landing]`:** Cambia a la pestaña de CMS y abre inmediatamente el editor con el contenido de esa landing para modificar textos, fotos o módulos al instante.
- [x] **Auto-vinculación de Cursos Existentes (`server.js`):**
  - Cursos con palabras clave como masoterapia o mushuu quedan automáticamente asociados a `/metodo-mushuu/`, y los de terapia emocional o TEE a `/TerapiaEmocionalEvolutiva/`, asegurando que el flujo esté 100% operativo sin configuración manual.

### 🌟 Sistema de Plantillas Maestras Landing y Desacople de GrapesJS (`public/plantillas/`, `admin.html`, `server.js`, `pagina.html`) (NUEVO)
- [x] **Modularización de las 2 Landings Oficiales como Plantillas Maestras:**
  - **Plantilla 1: Diplomado Holístico & Formación Extensa (`public/plantillas/diplomado-holistico/`):**
    - Basada en la arquitectura de alta conversión de **Terapia Emocional Evolutiva (T.E.E.)**.
    - Preparada para formaciones largas (1 a 2 años), diplomados y programas de alto valor.
    - Secciones: Hero con llamado a postulación, pilares metodológicos, malla curricular en 9 módulos, fechas y metodología, perfil del director/docente, aranceles y pasarela/WhatsApp.
  - **Plantilla 2: Academia Profesional & Formación Técnica (`public/plantillas/academia-terapias/`):**
    - Basada en la arquitectura de **Método Mushuu (Masoterapia Profesional)**.
    - Optimizada para cursos técnicos, talleres prácticos presenciales y online con sedes físicas.
    - Secciones: Hero lateral destacado, barra de cifras de autoridad (15+ años, 200+ técnicas, 12 alumnos máx), pilares técnicos, oferta por sedes y llamado a reserva.
- [x] **Manifest Central y Endpoints de Plantillas (`public/plantillas/plantillas.json`, `server.js`):**
  - Creación del registro central `plantillas.json` con metadatos, demos, badges, secciones y variables configurables por plantilla.
  - Nuevo endpoint `GET /api/plantillas`: entrega la lista pública y dinámica de todas las plantillas registradas.
  - Nuevo endpoint `GET /api/plantillas/:id/contenido`: obtiene el código HTML base de cualquier plantilla para clonación o personalización instantánea.
- [x] **Depuración y Eliminación de GrapesJS (Constructor Pesado) en el Panel Admin (`public/admin.html`):**
  - Se eliminaron las librerías CDN externas de GrapesJS (`grapes.min.css`, `grapes.min.js`, `grapesjs-blocks-basic`), aligerando la carga del panel admin y evitando bloqueos o conflictos de memoria en el navegador.
  - Se eliminaron más de 300 líneas de código muerto y bloques CSS inline que generaban estilos inconsistentes y se descuadraban en móviles.
  - Se transformó la pestaña de Páginas en un centro moderno con dos sub-vistas:
    1. **🌟 Plantillas Maestras:** Catálogo visual con tarjetas, vistas previas, botones "Ver Demo en Vivo", "Usar Plantilla como Base" y modal de "Variables Configurables".
    2. **📄 Mis Páginas Creadas:** Gestor ágil y veloz con Editor Visual (Quill), Editor de Código HTML limpio, Vista Previa en Vivo y Asistente de IA integrado.
- [x] **Detección Automática de Landings Completas en el Frontend Público (`public/pagina.html`):**
  - Si una página creada contiene estructura de landing completa (`<!DOCTYPE`, `<header`, `.hero`, `.seccion`), el renderizador público oculta los elementos genéricos de blog (nav estándar, hero simple, footer fijo) y despliega la landing a pantalla completa (100% full-width responsivo), manteniendo a la vez el diseño tipo artículo para páginas informativas clásicas.
- [x] **Conexión Directa entre Cursos y Landings Dedicadas / Plantillas (`curso-crear.html`, `admin.html`, `escuela.html`):**
  - En el editor de cursos (`curso-crear.html`, Paso 5 "Página de Ventas"), se agregó un nuevo control destacado para ingresar una **URL de Landing Personalizada o Plantilla** (ej. `/TerapiaEmocionalEvolutiva/`, `/metodo-mushuu/` o `/p/mi-landing`) con botón de prueba en vivo.
  - En la tabla de administración de cursos (`admin.html`), se añadió un botón directo **`[👁️ Landing]`** que abre la landing de ventas correspondiente (personalizada o estándar `detalle.html?id=X`) con 1 clic.
  - En el catálogo público de la escuela (`escuela.html`), si el curso tiene una landing personalizada asignada, los clics en la tarjeta y en el botón "Ver detalles" redirigen directamente a esa landing page.
- [x] **Protocolo de Integración para Futuras Plantillas:**
  - Guía informativa integrada directamente en la interfaz del administrador explicando los 3 pasos para sumar nuevos diseños en el futuro (carpeta en `public/plantillas/`, manifest `plantillas.json`, detección automática en el sistema).

### 💆 Banner Visual Atractivo para Terapias con Gestión Integral desde el Panel Admin (`terapias.html`, `admin.html`, `server.js`, `public/img/banners/`) (NUEVO)
- [x] **Diseño Visual Atractivo en la Portada de Terapias (`public/terapias.html`):**
  - Se modernizó la cabecera reemplazando el fondo beige plano por una imagen de relajación y bienestar de alta definición (`/img/banners/banner-masaje.jpg` por defecto).
  - Capa de gradiente oscuro suave y destello radial que proporciona un contraste óptimo para la lectura nítida de los textos en blanco con sombras tipográficas.
  - Insignia destacada superior tipo píldora translúcida con icono de sanación: `💓 SANACIÓN & TERAPIAS PRESENCIALES Y ONLINE`.
  - Botón de reserva directa "Ir directo a Reservar Hora" estilizado en blanco sobre el fondo oscuro con sombras envolventes y transición suave.
- [x] **Gestión Dinámica en el Panel de Administración (`public/admin.html`):**
  - **Nueva sub-pestaña `💆 Banner Terapias` en Ajustes (`#ts`):** ubicada junto al Banner de Escuela para una administración centralizada de la identidad visual.
  - **Previsualizador interactivo en tiempo real:** refleja de inmediato el título, subtítulo, imagen de fondo y oscurecimiento del filtro de Terapias.
  - **Galería de estilos predeterminados a 1-clic específicos para Terapias:**
    1. *💆 Masoterapia & Relax* (`/img/banners/banner-masaje.jpg`)
    2. *🌿 Spa & Cuencos Tibetanos* (`/img/banners/banner-spa-zen.jpg`)
    3. *🌸 Aromaterapia & Flores de Bach* (`/img/banners/banner-aromaterapia.jpg`)
    4. *✨ Sanación Holística* (`/img/banners/banner-sanacion.jpg`)
    5. *🧘 Meditación & Calma* (`/img/banners/banner-meditacion.jpg`)
    6. *🌳 Terapia Emocional* (`/TerapiaEmocionalEvolutiva/assets/img/hero-arbol.jpg`)
  - **Subida de imágenes desde el computador:** carga directa mediante `/api/upload` con indicador de progreso.
  - **Entrada de URL externa:** permite ingresar cualquier link https directo de imágenes externas.
  - **Control de contraste/oscuridad (Slider):** regulador de 30% a 90% para equilibrar la visibilidad de los textos según la fotografía.
  - **Textos personalizables:** edición del título y bajada descriptiva de la sección de agendamiento.
  - **Acciones:** botón para *Guardar Cambios del Banner*, *Restaurar Valores Originales* y link *Ver en vivo*.
- [x] **Backend & Base de Datos (`server.js`):**
  - En `initDB()`: inicialización automática con valores por defecto mediante `INSERT IGNORE INTO configuracion` (`terapias_banner_img`, `terapias_banner_overlay`, `terapias_banner_titulo`, `terapias_banner_subtitulo`).
  - En `GET /api/config/publica`: inclusión de las 4 claves del banner de Terapias para carga pública instantánea.

### 🎨 Banner Visual Atractivo para la Escuela con Gestión Integral desde el Panel Admin (`escuela.html`, `admin.html`, `server.js`, `public/img/banners/`) (NUEVO)
- [x] **Diseño Visual Atractivo en la Portada de Escuela (`public/escuela.html`):**
  - Se sustituyó el fondo verde plano anterior por una composición visual de alta calidad orientada a terapias holísticas y bienestar (`/img/banners/banner-spa-zen.jpg` por defecto).
  - Capa de gradiente oscuro suave (`linear-gradient`) y destello radial cálido que garantiza un contraste perfecto y máxima legibilidad de los textos en blanco con sutiles sombras tipográficas.
  - Se incorporó la insignia destacada tipo píldora translúcida con icono brillante (`✨ FORMACIÓN HOLÍSTICA & BIENESTAR`) sobre el título principal.
  - Botones de acción mejorados con efectos de sombra, elevación y estilo translúcido tipo vidrio pulido (glassmorphism).
- [x] **Gestión Dinámica en el Panel de Administración (`public/admin.html`):**
  - **Nueva sub-pestaña `🎨 Banner Escuela` en Ajustes (`#ts`):** con acceso rápido directo también desde la pestaña de Cursos.
  - **Previsualizador interactivo en tiempo real:** muestra exactamente cómo lucirá el banner en la escuela mientras se escribe o selecciona una foto.
  - **Galería de estilos predeterminados a 1-clic:** presets locales de alta calidad versionados en Git:
    1. *🌿 Spa & Cuencos Tibetanos* (`/img/banners/banner-spa-zen.jpg`)
    2. *🌸 Aromaterapia & Flores* (`/img/banners/banner-aromaterapia.jpg`)
    3. *💆 Masoterapia & Relax* (`/img/banners/banner-masaje.jpg`)
    4. *🧘 Meditación & Paz* (`/img/banners/banner-meditacion.jpg`)
    5. *🌳 Árbol Transgeneracional* (`/TerapiaEmocionalEvolutiva/assets/img/hero-arbol.jpg`)
  - **Subida de imágenes desde el computador:** carga directa mediante el endpoint seguro `/api/upload` con indicador de progreso.
  - **Entrada de URL externa:** soporte para pegar enlaces directos de Unsplash, WordPress o cualquier CDN.
  - **Control de contraste y oscuridad del filtro:** selector tipo slider (desde 30% hasta 90%) para adaptar el oscurecimiento según la claridad de la imagen elegida.
  - **Textos personalizables:** campos editables para el título principal y subtítulo/bajada.
  - **Acciones:** botones para *Guardar Cambios*, *Restaurar Predeterminado* y enlace directo a *Ver en vivo*.
- [x] **Backend & Base de Datos (`server.js`):**
  - En `initDB()`: inicialización automática con valores por defecto mediante `INSERT IGNORE INTO configuracion` (`escuela_banner_img`, `escuela_banner_overlay`, `escuela_banner_titulo`, `escuela_banner_subtitulo`).
  - En `GET /api/config/publica`: inclusión de las claves del banner para que la portada pública pueda leer los datos sin requerir inicio de sesión.
  - Los cambios guardados desde el admin persisten en MySQL y se reflejan instantáneamente en toda la plataforma.

### ✍️ Corrección Integral de Subtítulo / Bajada en Cursos: Persistencia y Visualización Multicanal (`curso-crear.html`, `server.js`, `detalle.html`, `escuela.html`, `admin.html`, `profesor.html`) (NUEVO)
- [x] **Diagnóstico del Problema:**
  - En el formulario de creación/edición de cursos (`public/curso-crear.html`), el campo *"Subtítulo / descripción corta"* no poseía atributo `id`, por lo que su valor nunca era leído, nunca se enviaba en los payloads de guardado (`saveDraft` / `publishCourse`), nunca se cargaba al editar un curso existente y no se reflejaba en ninguna vista pública ni administrativa.
- [x] **Base de Datos y API Backend (`server.js`):**
  - Se agregó la columna `subtitulo VARCHAR(500)` a la tabla `cursos` en `initDB()` (`CREATE TABLE` y migración automática vía `ALTER TABLE`).
  - Se actualizó el endpoint de creación `POST /api/cursos` para recibir y persistir `subtitulo`.
  - Se actualizó el endpoint de edición `PUT /api/cursos/:id` para actualizar `subtitulo`.
  - Se incluyó `c.subtitulo` en las consultas de `GET /api/cursos` y `GET /api/calendario/publico`.
- [x] **Editor de Cursos (`public/curso-crear.html`):**
  - Se asignó `id="courseSubtitle"` y `oninput="updateChecklist()"` al campo de entrada.
  - Se vinculó la carga del curso (`c.subtitulo`) en la función de inicialización.
  - Se incorporó `subtitulo` a los payloads de guardado como borrador (`saveDraft`) y publicación (`publishCourse`).
  - Se añadió la previsualización en vivo del subtítulo en la tarjeta lateral de *Vista previa*.
- [x] **Visualización en Landing del Curso (`public/detalle.html`):**
  - En la sección Hero, el elemento `<p id="cDesc">` ahora renderiza preferentemente `c.subtitulo` (con fallback a `c.descripcion` si no hay subtítulo definido).
  - En la descripción por defecto (`cLongDesc`), si no hay texto de ventas, se muestra la descripción general disponible.
- [x] **Visualización en Catálogo y Calendario de la Escuela (`public/escuela.html`):**
  - En las tarjetas del catálogo de cursos, se renderiza el subtítulo destacado en tipografía media y color de marca sobre la descripción corta, enriqueciendo la presentación sin duplicar contenido.
  - En las tarjetas de actividades y cursos del calendario interactivo, se muestra el subtítulo bajo el título.
- [x] **Paneles de Administración y Profesor (`public/admin.html`, `public/profesor.html`):**
  - En la tabla de cursos se despliega el subtítulo bajo el título principal en texto sutil, permitiendo al administrador y profesores verificar de inmediato la bajada de cada programa.

### 🎟️ Gestión Integral y Precisa de Cupos: Capacidad Total, Ocupados Manuales/Externos, Inscritos Web y Cierre Forzado (`curso-crear.html`, `server.js`, `escuela.html`, `admin.html`)
- [x] **Diagnóstico del Problema de Cupos:**
  - En la administración del curso solo existía un único campo de `cupos`. En la página pública de la escuela y en el calendario aparecía un mensaje confuso tipo *"¡Quedan 12 de 12 cupos!"*, calculando los disponibles únicamente contra las matrículas automáticas de la tabla `inscripciones`.
  - Como muchos alumnos se inscriben presencialmente, por transferencia directa o por WhatsApp, en la base de datos figuraban 0 ocupados y no había ninguna forma en el admin de registrar cuántos cupos ya estaban tomados ni cuántos faltaban por completar en la realidad.
- [x] **Gestor de Capacidad y Cupos en el Editor de Cursos (`public/curso-crear.html`):**
  - Se diseñó un panel interactivo con 4 controles claros:
    1. **Capacidad Máxima / Cupos Totales (`cupos`):** Límite máximo de alumnos para el grupo (o 0 para ilimitado).
    2. **Cupos Ya Ocupados (Manuales / Externos / Transferencias) (`cupos_ocupados`):** Campo editable donde el administrador ingresa las reservas y matrículas cerradas fuera de la web.
    3. **Inscritos Web Automáticos (`inscritos_count`):** Contador informativo de sólo lectura que refleja en tiempo real las compras directas en la web.
    4. **Interruptor de Forzar Cierre ("CUPOS AGOTADOS"):** Switch para cerrar inscripciones manualmente en cualquier momento aunque sobren cupos.
  - **Previsualizador reactivo en vivo:** Barra de progreso y cálculo dinámico en tiempo real (`¡Quedan X de Y cupos! (Z ocupados)`) que reacciona mientras el administrador escribe.
- [x] **Base de Datos y API Backend (`server.js`):**
  - Migración automática en `initDB()`:
    - `ALTER TABLE cursos ADD COLUMN cupos_ocupados INT DEFAULT 0`
    - `ALTER TABLE cursos ADD COLUMN cupos_agotados_forzado BOOLEAN DEFAULT FALSE`
  - Actualización en endpoints `POST /api/cursos`, `PUT /api/cursos/:id` y `GET /api/cursos`.
  - En `GET /api/calendario/publico` y `GET /api/calendario/interno`:
    - Suma consolidada real: `totalOcupados = cupos_ocupados_manual + inscritos_web`.
    - Cupos disponibles: `cuposLibres = Math.max(0, cupoTotal - totalOcupados)` (o sincronizado con AtendIA si tiene evento vinculado).
    - Estado de agotado: `cupos_agotados_forzado || cuposLibres === 0`.
- [x] **Visualización en Calendario Público (`public/escuela.html`):**
  - Las tarjetas del calendario y los badges muestran con total transparencia:
    - Si hay disponibilidad: `¡Quedan 3 de 15 cupos! (12 ocupados)` y barra de progreso al 80%.
    - Si queda 1 cupo: `¡ÚLTIMO CUPO DISPONIBLE! (14 de 15 ocupados)` en color ámbar.
    - Si está completo o forzado: `CUPOS AGOTADOS` con barra roja al 100% y botón de reserva deshabilitado.
- [x] **Sincronización en Calendario del Panel de Administración (`public/admin.html`):**
  - El modal de eventos manuales del calendario incorpora también el campo de **Cupos Ya Ocupados**, permitiendo reflejar la ocupación real de talleres y actividades presenciales.

### 🖼️ Inclusión Permanente de Portadas Oficiales y Corrección de Permisos en Uploads (`server.js`, `public/img/cursos/`, `public/uploads/`) (NUEVO)
- [x] **Incorporación Permanente de Imágenes en el Repositorio Git:**
  - Se agregaron las imágenes oficiales de **Masoterapia Profesional Sede La Serena** y **Masoterapia Profesional Sede Calama** (Método Mushuu) tanto en `public/img/cursos/` como en `public/uploads/`:
    - `masoterapia-la-serena-2026.png`
    - `masoterapia-calama-2026.png`
  - Al estar versionadas directamente en el repositorio Git, quedan blindadas frente a despliegues y reinicios de contenedores en Hostinger.
- [x] **Permisos de Archivos y Directorio en Servidor (Hostinger LiteSpeed):**
  - En entornos compartidos como Hostinger LiteSpeed con CloudLinux, los procesos Node.js pueden crear archivos con umask restrictiva (`0600`), impidiendo que el servidor web LiteSpeed o la CDN de Hostinger (`hcdn`) los lea y provocando el fallo de visualización o el error 422.
  - Se incorporó `fs.chmodSync(req.file.path, 0o644)` tras cada subida en `POST /api/upload` y permisos `0o755` automáticos para la carpeta `uploadsDir`, garantizando lectura pública para el servidor web.
- [x] **Auto-asignación en `initDB()`:**
  - Actualización automática en base de datos para asignar `/img/cursos/masoterapia-la-serena-2026.png` al curso de La Serena y `/img/cursos/masoterapia-calama-2026.png` al curso de Calama.

### 🎯 Simplificación de Botones de Compra en Detalle (`public/detalle.html`) (NUEVO)
- [x] **Eliminación de Botón Redundante de Matrícula en Buy Box:**
  - Se removió el botón amarillo secundario de "Pagar Matrícula" en la tarjeta de compra de [detalle.html](file:///c:/Users/manny/OneDrive/Documents/flordechanar-v2-claude/public/detalle.html).
  - El valor de la matrícula se mantiene de forma clara y elegante en la insignia superior (`🎓 Matrícula: $XX.XXX` o `Matrícula Gratis ($0)`).
  - Ahora las acciones principales quedan limpias y directas:
    1. **"Suscribirme Ahora"** (o "Comprar Ahora" / Pago único).
    2. **"Postular / Solicitar Admisión e Info"** (formulario interactivo del funnel).

### 🐛 Corrección de Error en Detalle de Cursos (`public/detalle.html`) (NUEVO)
- [x] **Diagnóstico del Error de Conexión en `/detalle.html?id=X`:**
  - Al abrir la página de detalle de cualquier curso (ej. `/detalle.html?id=13`), la pantalla se quedaba en blanco mostrando únicamente `"⚠️ Error de conexión."`.
  - La causa raíz fue un `ReferenceError: meta is not defined` en `renderCourse()` al consultar `meta.matricula_config` (la variable `meta` no estaba declarada).
  - Dado que la llamada a `renderCourse()` estaba contenida en el mismo `try/catch` de la petición `fetch`, cualquier excepción en JavaScript saltaba al bloque `catch` y mostraba el texto `"⚠️ Error de conexión."`.
- [x] **Solución y Resiliencia en Frontend (`detalle.html`):**
  - Se declaró correctamente `parsedVm` al deserializar `c.ventas_meta` y se asoció `matCfg = (parsedVm && parsedVm.matricula_config) || {}`.
  - Se desacopló el flujo en tres fases independientes con manejo de errores granular:
    1. **Carga de datos del curso:** Muestra mensaje de conexión si la red falla.
    2. **Renderizado de la interfaz:** Si ocurre algún error visual, se reporta claramente sin confundirlo con un fallo de servidor.
    3. **Carga del currículum / temario:** Si falla o no tiene temario publicado, no interrumpe ni oculta la información general, precios ni botones de compra del curso.

### 🖼️ Corrección y Resiliencia de Imágenes de Portada en Cursos (`escuela.html`, `detalle.html`, `server.js`, `curso-crear.html`) (NUEVO)
- [x] **Diagnóstico de Imágenes No Visibles:**
  - Se identificaron dos causas por las que las imágenes no cargaban y mostraban un recuadro gris vacío (`background-color: #E2E8F0`):
    1. **Archivos de `/uploads/` faltantes o no persistentes tras redeploys:** Al solicitar `/uploads/...` y no existir el archivo en disco, la petición caía en el fallback SPA (`index.html`) devolviendo código 200 con HTML; Hostinger CDN (`hcdn`) al intentar optimizar la imagen recibía HTML y arrojaba error `422 Invalid source image`, haciendo que el CSS `background-image` fallara silenciosamente a color gris.
    2. **URLs históricas de WordPress con CDN de Jetpack (`i0.wp.com`):** Las imágenes migradas apuntaban a `flordechanar.cl/wp-content/...`, pero WordPress fue movido a `web1.flordechanar.cl`, lo que provocaba que Jetpack devolviera error `400 Bad Request`.
- [x] **Backend & API (`server.js`):**
  - **Redirección de `/wp-content`:** Nuevo middleware que redirige automáticamente cualquier solicitud a `/wp-content/*` hacia `https://web1.flordechanar.cl/wp-content/*` (donde residen todas las imágenes oficiales de WordPress).
  - **Ruta de rescate para `/uploads/:filename`:** Si un archivo subido no existe físicamente en disco, en lugar de devolver `index.html` (que producía 422 en CDN), el servidor redirige de inmediato (302) a una imagen de bienestar/terapia válida de alta resolución.
  - **Normalizador de URLs (`normalizePortadaUrl`):** En `GET /api/cursos`, `GET /api/cursos/publico/:id`, `GET /api/cursos/:id`, `GET /api/cursos/dictados`, `GET /api/cursos/mis-cursos` y `GET /api/admin/cursos`, se reescriben al vuelo las URLs de `flordechanar.cl/wp-content/` a `web1.flordechanar.cl/wp-content/`.
  - **Auto-reparación en `initDB()`:** Script de inicialización que actualiza automáticamente las portadas de los cursos existentes con sus imágenes oficiales válidas (Presencial La Serena, Reflexología Holística y Masoterapia Online).
- [x] **Frontend Público y Alumno (`escuela.html`, `detalle.html`, `dashboard.html`):**
  - Reemplazo de `background-image` en CSS estático por elementos `<img>` con `loading="lazy"` y controlador `onerror` automático: si una imagen falla por red o CDN, se reemplaza al instante por la portada de respaldo sin dejar jamás el recuadro gris vacío.
  - Efecto de zoom suave al pasar el cursor (`transform: scale(1.05)`) y cursor clicable hacia el detalle del curso.
  - En `detalle.html`: pre-carga y verificación con `new Image()` para el fondo del Hero, cayendo al fondo por defecto si falla la imagen externa.
- [x] **Panel de Creación de Cursos (`curso-crear.html`):**
  - Nuevo campo opcional para **Ingresar enlace directo (URL)** de imagen (`#coverUrlInput`), permitiendo a los administradores pegar links directos de Unsplash, Cloudinary o WordPress además de la opción de subir archivos locales.
  - Archivo `.gitkeep` agregado a `public/uploads/` para asegurar que el directorio permanezca versionado en git.

### 📅 Sistema de Calendario Organizativo, Docente y Promocional + Eventos con Cupo AtendIA (NUEVO)
- [x] **Pestaña Propia y Reorganización de Navegación en la Escuela (`public/escuela.html`):**
  - El Calendario de Actividades e Inicios ahora cuenta con su propia **pestaña dedicada** y se ubica limpiamente después del catálogo de cursos para que la oferta académica principal sea lo primero que vea el visitante al entrar.
  - **Selector Superior de Vistas:** Pestañas tipo pastilla (`Catálogo de Cursos` vs `📅 Calendario de Inicios y Talleres`) justo debajo de la portada para alternar entre ambos modos en 1 clic con persistencia en URL hash (`#catalogo`, `#calendario`).
  - **Navegación en Barra Lateral (Sidebar):** Nuevo bloque de *Modo de Vista* en la barra lateral de categorías con acceso directo a `Catálogo de Cursos` y `📅 Calendario de Inicios` con insignia de *Nuevo*.
  - **Banner al Final de los Cursos:** Tarjeta interactiva al pie del listado de cursos que invita a los alumnos a consultar las próximas fechas de clases y talleres con cupos en vivo.
- [x] **Diferenciación Clara entre Fecha de Inicio de Clases (Docencia) y Apertura de Matrícula (Ventas) (`curso-crear.html`, `server.js`, `escuela.html`, `admin.html`):**
  - Incorporación de la columna `fecha_inicio_clases` en la tabla `cursos`, separando explícitamente:
    1. **Fecha de Inicio de Clases (Docencia):** Cuándo inician efectivamente las clases o se dicta el taller (se muestra destacada en el calendario como "INICIO CLASES" y fecha oficial).
    2. **Apertura de Ventas / Matrícula:** Cuándo está disponible para comprarse o postularse (evitando que una venta abierta hoy se confunda con que el curso arranca hoy).
    3. **Fecha de Término de Clases (Opcional):** Hasta qué fecha se proyectan las clases.
  - En la tarjeta del calendario de `escuela.html`:
    - El badge superior ahora indica explícitamente `INICIO CLASES` (o `TALLER` / `EVENTO`), y debajo del título se diferencian con claridad el inicio de clases en verde y la fecha de matrícula abierta.
    - Corrección del badge de duración (`⏳ 160 hrs` en lugar de un número suelto `160`).
  - En `admin.html`:
    - El calendario y la planificación anual muestran ambos hitos (`🚀 Inicio Clases: ...` y `🛒 Apertura Matrícula: ...`) para permitir control total tanto del área académica como del área comercial.
- [x] **Motor de Proyección de Clases y API de Calendario (`server.js`):**
  - Nuevas columnas `fecha_fin_clases` y `atendia_event_id` en la tabla `cursos`, más nueva tabla `calendario_eventos` para talleres especiales, charlas abiertas, cierres de matrícula, reuniones docentes y feriados.
  - Proyección automática de días de clase recurrentes durante los próximos meses/año (`buildCourseRecurringSessions`, `parseDiasSemana`, `estimateFechaFin`) a partir de `fecha_inicio_clases`, `duracion`, `dias_clase` y `horarios_sedes` de cada curso activo o publicado.
  - Nuevos endpoints `GET /api/calendario/publico`, `GET /api/calendario/interno`, `POST/PUT/DELETE /api/calendario/eventos` y `POST /api/calendario/inscribir-evento`.
- [x] **Integración Bidireccional con Eventos con Cupo de AtendIA (`server.js` & `curso-crear.html`):**
  - Conexión en tiempo real con `GET /n8n/events?company_id=8` y `POST /n8n/event-register` de AtendIA (`X-Atendia-Token`) para compartir cupos disponibles (`capacity`, `seats_left`, `is_full`) entre el Bot de WhatsApp y la web.
  - En el editor de cursos (`curso-crear.html`, Paso 5), ahora se puede definir la **Fecha de Término de Clases** y vincular un programa o taller con un **Evento con Cupo de AtendIA**, de modo que cuando un alumno completa el formulario o se registra desde el calendario web, descuenta automáticamente el cupo en AtendIA y sincroniza su perfil con el Bot de IA.
- [x] **Calendario y Planificación para Directivos (`admin.html`):**
  - Nueva pestaña **📅 Calendario y Planificación** con 4 sub-vistas interactivas:
    1. **Grilla Mensual:** Visualización día a día con detalle de clases regulares proyectadas, inicios de curso, talleres, evaluaciones, clases en vivo y eventos de AtendIA.
    2. **Planificación Anual (Mes a Mes):** Línea de tiempo anual para planificar aperturas de programas, talleres e hitos mes por mes.
    3. **Carga por Profesor y Sede:** Resumen de sesiones proyectadas en el mes y próximos días de clase agrupados por docente y sede (*Sede Calama*, *Sede La Serena*, *Online*).
    4. **Eventos con Cupo (AtendIA):** Panel de control de eventos grupales sincronizados con el Bot de WhatsApp y barra de ocupación de cupos en vivo.
  - Modal para crear/editar/eliminar eventos, talleres promocionales e hitos internos o públicos.
- [x] **Mi Calendario de Clases para Profesores (`profesor.html`):**
  - Nueva pestaña **📅 Mi Calendario de Clases** para que cada docente consulte su grilla mensual personalizada y el listado cronológico de sus próximas clases regulares, sesiones en vivo y evaluaciones.
- [x] **Calendario Promocional Público y Reserva de Cupos (`escuela.html`):**
  - Nueva sección pública **📅 Calendario de Próximos Inicios, Talleres y Actividades** (`#calendario-actividades`) con acceso directo desde el Hero de la escuela.
  - Filtros por **Sede / Modalidad** (*Calama*, *La Serena*, *Online*) y por **Mes**, alternando entre vista de **Próximas Fechas (Tarjetas con barra de cupos en tiempo real)** y **Calendario Mensual**.
  - Modal de **Reserva Directa de Cupo** (`#pubEventRegModal`) que registra al interesado en AtendIA (`/n8n/event-register` + `/n8n/save-profile`), descuenta el cupo en vivo y ofrece confirmación inmediata vía WhatsApp.

### 🎯 Embudo Interactivo de Admisión (Funnel Editable) + Integración API con Bot AtendIA (NUEVO)
- [x] **3 Modos de Flujo de Entrada por Programa (`curso-crear.html` & `detalle.html`):**
  - En el editor de cursos (*Precio y Acceso*), ahora se puede elegir entre **3 opciones de flujo** para cada programa o curso:
    1. **`pago` (Solo Pasarela de Pago):** Envía directo al checkout/suscripción en Flow (ideal para cursos cortos grabados).
    2. **`formulario` (Solo Formulario Interactivo / Funnel):** Reemplaza el botón de compra por un cuestionario interactivo paso a paso de postulación/orientación (ideal para programas de 1 o 2 años).
    3. **`ambos` (Ambos flujos):** Muestra el botón de inscripción/pago directo y debajo el botón del formulario interactivo para quienes prefieren orientación previa.
- [x] **Constructor Editable de Preguntas y Plantillas Rápidas (`curso-crear.html`):**
  - Permite personalizar el texto del botón, título/subtítulo de la ventana interactiva y agregar/editar/eliminar preguntas (de alternativas clicables o respuesta abierta).
  - Incluye botones de **Plantilla Rápida en 1 clic** para *Programas de 1 a 2 Años* y *Cursos Cortos*.
- [x] **Integración Directa por API con AtendIA (`server.js`):**
  - Nueva tabla `prospectos_cursos` y endpoints `POST /api/prospectos`, `GET /api/prospectos`, `PUT /api/prospectos/:id`, `POST /api/prospectos/:id/resync` y `DELETE /api/prospectos/:id`.
  - Al completar el formulario en `detalle.html`, el backend sincroniza automáticamente al interesado con **AtendIA** (`POST /n8n/save-profile` con header `X-Atendia-Token` y `POST /api/submit-form.php`), creando el contacto en la empresa correspondiente (`company_id = 8`), asignando su sede (*Sede Calama*, *Sede La Serena*, *Online*) e inyectando todas sus respuestas en `personal_notes` dentro de la memoria del **Bot de IA de WhatsApp** (más disparo opcional de plantilla vía `/n8n/send`).
  - Corrección de compatibilidad en `POST /api/prospectos` para recibir indistintamente `whatsapp` o `telefono` y `sede_modalidad` o `sede_interes`.
- [x] **Gestión de Prospectos en Panel de Administración (`admin.html`):**
  - Nueva pestaña **🎯 Prospectos / Funnel** para visualizar todos los interesados, sus respuestas del cuestionario, estado de sincronización con la memoria del Bot de AtendIA (con botón de re-sincronización manual), cambio de estado (*Nuevo*, *En conversación*, *Inscrito*, *Descartado*) y acceso directo a WhatsApp.

### 📍 Gestión y Visualización de Sedes en Programas (NUEVO)
- [x] **Panel de Edición de Cursos (`curso-crear.html`):**
  - El bloque **Sedes y Horarios del Programa** en el Paso 1 (*Información Básica*) ahora está siempre visible para que sea fácil de encontrar en cualquier modalidad.
  - Corrección de carga asíncrona al editar cursos existentes (`renderSedesConfig()`, `renderOnlineHorarios()`, `handleModalidadChange()`) y sincronización automática con la columna `sede` y `horarios_sedes`.
  - Posibilidad de elegir una sede existente (*Sede Calama*, *Sede La Serena*, etc.) o **escribir y crear una sede directamente** desde el editor del curso sin salir de la página.
- [x] **Panel de Administración (`admin.html` & `server.js`):**
  - Botón directo **Configurar Sedes Físicas** en la pestaña *Cursos* (que redirige a *Ajustes → Sedes Físicas*).
  - Corrección en `guardarSedesGlobales()` (`localStorage.getItem('token')` y `showT`) y precarga por defecto de *Sede Calama* y *Sede La Serena* en `/api/configuracion/sedes`.
  - Visualización de la(s) sede(s) asignada(s) en la columna **Modalidad / Sede** de la tabla de cursos del administrador.
- [x] **Catálogo y Página de Ventas (`escuela.html` & `detalle.html`):**
  - Visualización de insignias (*badges*) de Sede y sus horarios tanto en las tarjetas de programas (`escuela.html`) como en la cabecera y tarjeta lateral de compra ("Este curso incluye") de `detalle.html`, independientemente de la modalidad del programa.

### 🌿 Landing de Terapia Emocional Evolutiva (`/TerapiaEmocionalEvolutiva`) (NUEVO)
- [x] Integración de la landing page de **Terapia Emocional Evolutiva (T.E.E.)** en `public/TerapiaEmocionalEvolutiva/` (`index.html`, `css/styles.css`, `js/main.js`, `assets/img/`).
- [x] Enlace en tiempo real (*Windows Directory Junction* `mklink /J`) entre `C:\Users\manny\OneDrive\Documents\TerapiaEmocionalEvolutiva` y `public/TerapiaEmocionalEvolutiva` para sincronización instantánea entre ambos proyectos.
- [x] Middleware en `server.js` para asegurar redirección limpia con barra final (`/TerapiaEmocionalEvolutiva/`) e insensibilidad a mayúsculas/minúsculas en Linux/Hostinger.

### 👨‍🏫 Panel de Profesores y Cursos (NUEVO)
- [x] **Panel de Edición de Cursos (`curso-crear.html` & `server.js`):**
  - Corrección de un error tipográfico en el ID del contenedor HTML (`professorsContainer` en lugar de `professorsPanel`) que impedía cargar y mostrar la lista de profesores para asignar a un curso ("Cargando profesores...").
  - Incorporación del campo **Mensualidad (CLP / mes)** directamente en la sección *Precio y Acceso* de `curso-crear.html`, sincronizado automáticamente con la tabla `planes` en `GET/POST/PUT /api/cursos` (y reinicio de `flow_plan_id` al cambiar el monto).
  - Corrección de la carga/cambio de **Imagen de portada**: ahora se muestran botones visibles de *Cambiar / Subir nueva imagen* y *Quitar imagen* tanto en Información Básica como directamente en la tarjeta lateral de *Vista Previa*, además de incluir `portada_url` al crear cursos nuevos (`POST /api/cursos`).
  - Incorporación de **Configuración de Matrícula** por curso/programa (`tiene_matricula`, `valor_matricula`, `cobra_matricula`) en la sección *Precio y Acceso* de `curso-crear.html`, permitiendo definir si el programa incluye matrícula, su valor en CLP y si se cobra o es **Matrícula Gratis / Liberada ($0)** (mostrando el valor de referencia tachado como promoción en `escuela.html`, `detalle.html` y `pago.html`, y habilitando el cobro de matrícula por curso vía Flow).

### 🔒 Seguridad & Dependencias (NUEVO)
- [x] Corrección de vulnerabilidades de NPM detectadas por Hostinger (`qs`, `ip-address`).
- [x] Corrección final de vulnerabilidades restantes: actualización manual de `multer` a la versión `2.2.0` y `body-parser` a `2.3.0` (se descartó el PR automático de Hostinger porque eliminaba endpoints críticos del `server.js`).
- [x] Configuración de `overrides` en `package.json` para forzar el uso de versiones seguras en dependencias transitivas.

### 💳 Integración de Pasarela de Pagos y Suscripciones (Flow) (NUEVO)
- [x] **Frontend (`detalle.html`, `pago.html`, `login.html`, `suscripcion.html`):**
  - **Ventana flotante (Modal) en `detalle.html`:** Si el visitante no tiene sesión iniciada al apretar *"Suscribirme Ahora"* o *"Comprar"*, se despliega un modal de **"Paso 1 de 2: Tus datos de alumno"** con el resumen del programa y pestañas para crear cuenta rápida o iniciar sesión sin salir de la página.
  - **Checkout integrado sin rebote en `pago.html` (estilo Hotmart/Udemy):** `pago.html` ya no expulsa al usuario hacia `login.html` si no tiene sesión o si su token expiró; muestra el bloque de registro/login integrado dentro de la misma tarjeta de pago y en un solo clic registra/autentica al alumno y lo redirige a Flow.
  - Corrección del envío y preselección automática de `plan_id` y `curso_id` al pasar de `detalle.html` o `suscripcion.html` a `pago.html` (evitando que se envíe el ID del curso como `plan_id`).
  - Mensajes de confirmación y error claros en `suscripcion.html` al volver del enrolamiento de tarjeta en Flow.
- [x] **Backend & API (`server.js`):**
  - Corrección del endpoint oficial de Flow a `plans/create` (en plural) con `interval: 3` (mensual) / `4` (anual), `interval_count: 1`, `trial_period_days: 0` y `urlCallback`, además de verificación automática mediante `plans/get` para reparar planes previos con IDs inválidos.
  - Auto-recuperación de `flow_customer_id` si un usuario tenía un ID antiguo de Sandbox al operar en Producción.
  - Configuración de `url_return` en `customer/register` apuntando a `/api/suscripciones/confirmar-registro` (soportando `POST` y `GET`), que verifica `customer/getRegisterStatus`, ejecuta `subscription/create` en Flow, activa la suscripción, inscribe automáticamente al alumno en `inscripciones`, registra el cobro en `pagos` y redirige a `/suscripcion.html?estado=ok`.
  - Middleware `POST → GET (303)` para páginas `.html` estáticas cuando Flow redirige vía `POST`.
  - Inclusión de cursos con suscripción activa en `/api/cursos/mis-cursos` para que aparezcan siempre en el Dashboard del estudiante.
- [x] **Fixes previos de entorno y JWT:**
  - Creación del endpoint `/api/debug/env` y resolución de credenciales Sandbox vs Producción (`FLOW_SANDBOX=false`).
  - Inclusión del campo `email` en el token JWT y respaldo desde base de datos en `/api/suscripciones/iniciar`.

### 🚀 Integración de Asistente de IA & Landing Builder (NUEVO)
- [x] **Panel de Creación de Cursos (`curso-crear.html`):**
  - Reestructuración del orden de pasos: "Página de Ventas" movido al **Paso 5**.
  - Diseño nativo integrado para la caja del Asistente de IA, eliminando la antigua ventana modal emergente.
  - Implementación de campos para contexto dinámico: **Documento PDF**, **Contexto Web (URL)** y **Caja de Instrucciones**.
  - Implementación de campos estructurados para crear Landing Pages: **Video VSL (URL)** y sistema dinámico de **Testimonios**.
- [x] **Backend & API (`server.js`):**
  - Actualización del endpoint `POST /api/ai/generar-ventas` para aceptar URL, PDFs y texto.
  - Implementación de scraping de texto automático desde las URLs proporcionadas por el usuario.
  - Integración de `pdf-parse@1.1.1` para lectura y extracción de texto de archivos PDF (funcionando de forma local).
  - Configuración global para usar la API de **Gemini** o **OpenAI** (configurable en `.env`).
- [x] **Frontend Cliente (`detalle.html`):**
  - Actualización de la visualización del curso para incrustar automáticamente el Video VSL.
  - Renderizado dinámico de la grilla de Testimonios del curso extrayendo los datos JSON desde `c.ventas_meta`.

### 🔧 Infraestructura & Deploy
- [x] Repositorio GitHub configurado y sincronizado con local
- [x] Workflow de GitHub Actions creado (`.github/workflows/deploy.yml`) para deploy automático a Hostinger al hacer push a `main`
- [x] Merge del branch de trabajo `claude/build-lms-repo-page-eWLsk` → `main` completado
- [x] Deploy manual realizado desde hPanel de Hostinger (Git integration activada)

### 📅 Página de Reservas (`public/terapias.html`)
- [x] Widget de agenda **AtendIA** incrustado (`data-company="3"`) reemplazando los paneles mock de WhatsApp
- [x] Script del widget: `https://funnelstudio.click/AtendIA_dev/embed.js`
- [x] Texto corregido: "Selecciona tu ciudad" → **"Selecciona tu servicio"**
- [x] Contenedor del widget con altura controlada (`min-height:600px`, `max-height:90vh`) para evitar crecimiento excesivo de espacio en blanco
- [x] Botón flotante de WhatsApp de Reservas incrustado (`56984281226`) protegido con `data-wa-ignore="true"` para no ser sobrescrito por el número general/escuela

### 🌟 Muro de Testimonios & Prueba Social de Fresha (NUEVO)
- [x] **Curación y Sistema de Testimonios (`public/testimonios-data.js`):**
  - Creación de un script modular con 18 testimonios curados y verificados que representan las 115+ reseñas con 4.9⭐ en Fresha.
  - Actualización completa del catálogo de servicios en comentarios y pestañas de filtrado para reflejar la oferta vigente: **Terapia Energética** (reemplazando Reiki), **Acupuntura** (para dolor crónico/agudo), **Masoterapia y Masajes** (relajante, descontracturante, drenaje), **Terapia Emocional** (Flores de Bach) e **Hipnosis y Regresión**.
- [x] **Integración y Depuración en Plataforma:**
  - `terapias.html`: Incrustación del Muro de Confianza, botón de llamada a la acción en la cabecera ("Ir directo a Reservar Hora ↓") con scroll suave hacia el widget de AtendIA, y actualización de tarjetas de servicios con el catálogo vigente.
  - `admin.html`, `profesor.html`, `curso-crear.html`, `eval-crear.html`, `foro.html`: Eliminación de menciones a biomagnetismo/reiki en placeholders y ejemplos, alineando todo el ecosistema web y LMS.

---

## 🕐 Pendientes

### Alta prioridad
- [x] ~~Configurar **Secrets de GitHub**~~ (Cancelado: Hostinger ya actualiza automáticamente con su propia integración Git al hacer push)
- [x] Configurar **PM2** en el servidor de Hostinger para mantener el proceso Node.js corriendo (Asumido resuelto, servidor ya operativo)
- [ ] Verificar que el widget AtendIA se adapte bien en móvil (responsive)

### Media prioridad
- [ ] Evaluar si las tarjetas de terapias deben reactivarse o reemplazarse por contenido dinámico desde el panel admin
- [/] Revisar los números de WhatsApp en los botones flotantes (actualizado número de reservas a `56984281226`; escuela/general mantiene su número independiente)
- [ ] Decidir si se mantiene la sección `booking-integration` con su diseño oscuro o se adapta al tema claro del widget

### Baja prioridad
- [x] Sección de testimonios agregada en `terapias.html` y en `index.html` (Muro de Confianza 4.9⭐ de Fresha)
- [ ] Agregar meta tags SEO específicos para la página de terapias

---

## 📎 Anexos

### Anexo A — Variables de Entorno (.env)
Para activar la Inteligencia Artificial, es necesario proveer la API Key correspondiente en el archivo `.env` en la raíz del proyecto:
```env
GEMINI_API_KEY=tu_clave_de_gemini
OPENAI_API_KEY=tu_clave_de_openai
```

### Anexo B — Tarjetas de Terapias (ocultas)
Las tarjetas de servicio (Biomagnetismo Clínico, Terapia Floral, Reiki y Canalización, Masoterapia Integral) están **ocultas visualmente pero presentes en el código**.

**Archivo:** `public/terapias.html` — línea ~189

**Para reactivarlas:** buscar esta línea y eliminar `style="display:none"`:
```html
<!-- ANTES (ocultas): -->
<section class="container therapies-section" style="display:none">

<!-- DESPUÉS (visibles): -->
<section class="container therapies-section">
```
> **Nota:** Estas tarjetas son HTML estático — no se configuran desde el panel de administración ni desde AtendIA.

---

### Anexo C — Estructura de Branches
| Branch | Propósito | Estado |
|--------|-----------|--------|
| `main` | Producción — conectado a Hostinger | ✅ Activo |
| `claude/build-lms-repo-page-eWLsk` | Branch de trabajo anterior | Mergeado a main |

---

### Anexo D — Widget AtendIA
| Parámetro | Valor |
|-----------|-------|
| `data-company` | `3` |
| Script embed | `https://funnelstudio.click/AtendIA_dev/embed.js` |
| Ubicación en página | `#agendar` — sección "Agenda tu Espacio de Sanación" |
| Archivo | `public/terapias.html` línea ~228 |

---

### Anexo E — GitHub Actions Deploy
| Elemento | Detalle |
|----------|---------|
| Workflow | `.github/workflows/deploy.yml` |
| Trigger | Push a branch `main` |
| Estado actual | ⚠️ Inactivo — faltan Secrets de Hostinger |
| Secrets requeridos | `HOSTINGER_HOST`, `HOSTINGER_USER`, `HOSTINGER_SSH_KEY`, `HOSTINGER_PORT` |
| Dónde configurarlos | GitHub → Settings → Secrets and variables → Actions |

---

*Documento generado y mantenido durante el desarrollo del proyecto.*
