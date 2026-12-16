// Sol Orellana · Querido Empleo
// Ejecutar "node sitio.mjs" para generar la web estática en dist/.
// La navegación de cada página, el pie compartido y el contenido se editan aquí.
// El diseño está en estilo.css. Las ilustraciones y las tipografías son locales.
import { writeFileSync, mkdirSync, copyFileSync } from "node:fs";
import { dirname } from "node:path";
import { ilustraciones } from "./ilustraciones.mjs";
import { fuentes } from "./fuentes.mjs";

function publicar(ruta, contenido) {
  const archivo = "dist/" + ruta;
  mkdirSync(dirname(archivo), { recursive: true });
  writeFileSync(archivo, contenido);
}

for (const [ruta, svg] of Object.entries(ilustraciones)) publicar("assets/" + ruta, svg);
for (const [nombre, archivo] of Object.entries(fuentes)) publicar("assets/fonts/" + nombre, archivo);
copyFileSync("estilo.css", "dist/assets/estilo.css");

// Pie común
const pie = String.raw`<footer class="pie" id="pie">
  <div class="wrap">
    <div class="columnas">
      <div class="presentacion-pie">
        <a class="nombre" href="index.html" aria-label="Sol Orellana"><span class="logo-pie logo-letra" aria-hidden="true"><span>sol<svg class="estrellita" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.5 14.6 8.6 22.2 9 16.3 13.7 18.4 21 12 16.8 5.6 21 7.7 13.7 1.8 9 9.4 8.6Z"/></svg></span><span>orellana</span></span></a>
        <p>Coach laboral para profesionales con experiencia.</p>
        <h2>CONECTÁ CONMIGO</h2><div class="redes"><a href="https://www.linkedin.com/in/solabrilorellana-reclutamiento-y-selecci%C3%B3n/" aria-label="LinkedIn" title="LinkedIn" target="_blank" rel="noopener noreferrer"><svg class="sticker-red" viewBox="0 0 60 58" aria-hidden="true"><path class="fondo-red" d="M5 6.5 51.5 2.5 57.5 40 47 55 3.5 53.2Z"/><rect class="caja-red" x="13.5" y="12.5" width="32" height="32" rx="8.5"/><g class="glifo" transform="translate(14.6 13.4) scale(.63)"><circle cx="14.5" cy="14" r="3.25"/><path d="M11.6 19h5.8v17h-5.8zm9.1 0H26v2.4Q28.2 18 31.5 18.5 37 18.5 37 26v10h-5.6v-9q0-3.6-2.4-3.6-2.8 0-2.8 4V36h-5.5Z"/></g></svg></a><a href="https://www.instagram.com/queridoempleo/" aria-label="Instagram (@queridoempleo)" title="Instagram (@queridoempleo)" target="_blank" rel="noopener noreferrer"><svg class="sticker-red" viewBox="0 0 60 58" aria-hidden="true"><path class="fondo-red" d="M5 6.5 51.5 2.5 57.5 40 47 55 3.5 53.2Z"/><rect class="caja-red" x="13.5" y="12.5" width="32" height="32" rx="8.5"/><g class="glifo" transform="translate(17.6 16.6) scale(.5)"><path d="M17 6 32 5Q43 5 43 17V31Q43 42 32 43L16 42Q5 42 5 31V17Q5 6 17 6Z" fill="none" stroke="currentColor" stroke-width="4.9"/><circle cx="24" cy="24" r="9.1" fill="none" stroke="currentColor" stroke-width="4.5"/><circle cx="35" cy="12.9" r="2.95"/></g></svg></a><a href="https://wa.me/5491173597166" aria-label="WhatsApp (+54 9 11 7359 7166)" title="WhatsApp (+54 9 11 7359 7166)" target="_blank" rel="noopener noreferrer"><svg class="sticker-red" viewBox="0 0 60 58" aria-hidden="true"><path class="fondo-red" d="M5 6.5 51.5 2.5 57.5 40 47 55 3.5 53.2Z"/><rect class="caja-red" x="13.5" y="12.5" width="32" height="32" rx="8.5"/><g class="glifo" transform="translate(16.9 16.2) scale(.54)"><path fill="none" stroke="currentColor" stroke-width="4.8" stroke-linejoin="round" d="M8 33C1 22 8 5 24 5A18.9 18.9 0 1 1 16 41L5 44Z"/><path d="M16 14Q18 12 20 14L22.1 19Q22.7 20.2 21 22l-1 1.3q1.6 4.1 6.8 6.1l2.8-3.3q1-1 2.3-.2l4 2.3Q37.5 29 36 32q-2.4 5-9.1 2.6Q18 31.4 14.7 23 12 17 16 14Z"/></g></svg></a></div>
      </div>
      <div><h2>MENÚ</h2><nav aria-label="Menú del pie"><a href="index.html">Inicio</a><a href="conoceme.html">Conóceme</a><a href="servicios.html">Servicios</a><a href="blog.html">Blog</a><a href="contacto.html">Contacto</a></nav></div>
      <div><h2>SERVICIOS</h2>
        <a href="programa-integral.html">Programa integral de búsqueda laboral</a>
        <a href="cv-profesional.html">CV profesional</a>
        <a href="index.html#plantilla">Plantilla de CV gratis</a>
      </div>
      <div><h2>POLÍTICAS</h2><a href="politicas-de-privacidad.html">Políticas de privacidad</a></div>
    </div>
    <div class="derechos"><p>© 2026 Sol Orellana. Todos los derechos reservados. Hecho <b>CON ESTRATEGIA.</b></p><a href="#arriba">Volver arriba</a></div>
  </div>
</footer>
</body>
</html>
`;

function pagina(nombre, contenido) {
  const final = nombre === "index" ? pie.replace('class="presentacion-pie"', 'class="presentacion-pie" id="contacto"') : pie;
  publicar(nombre + ".html", contenido + final);
}

// index
pagina("index", String.raw`<!doctype html>
<html lang="es-AR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#972642">
  <title>Sol Orellana · Coach laboral | CV profesional, LinkedIn y entrevistas de trabajo</title>
  <meta name="description" content="Coach laboral y reclutadora IT. Búsqueda laboral personalizada para profesionales con experiencia. CV profesional, LinkedIn y entrevistas de trabajo.">
  <link rel="canonical" href="https://solorellana-queridoempleo.vercel.app/">
  <meta property="og:url" content="https://solorellana-queridoempleo.vercel.app/">
  <meta property="og:locale" content="es_AR">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Sol Orellana">
  <meta property="og:title" content="Sol Orellana · Coach laboral | CV profesional, LinkedIn y entrevistas de trabajo">
  <meta property="og:description" content="Coach laboral y reclutadora IT. Búsqueda laboral personalizada para profesionales con experiencia. CV profesional, LinkedIn y entrevistas de trabajo.">
  <link rel="icon" href="assets/recortes/ojo.svg" type="image/svg+xml">
  <link rel="preload" href="assets/fonts/figtree.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="assets/fonts/courgette.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="assets/estilo.css?v=3">
  <script src="assets/sitio.js?v=3" defer></script>
  <noscript><style>
    .tarjeta-giro{display:flex;flex-direction:column;background:var(--crema);clip-path:var(--rect);cursor:default}
    .tarjeta-giro .dorso{transform:none;padding-top:0}
    .tarjeta-giro .cara,.tarjeta-giro .dorso{width:100%}
  </style></noscript>
</head>
<body id="arriba" class="pag-index">
<header class="top">
    <div class="wrap barra">
      <a class="marca logo-letra" href="index.html" aria-label="Sol Orellana, inicio"><span aria-hidden="true">sol</span><svg class="estrellita" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.5 14.6 8.6 22.2 9 16.3 13.7 18.4 21 12 16.8 5.6 21 7.7 13.7 1.8 9 9.4 8.6Z"/></svg><span aria-hidden="true">orellana</span></a>
      <nav aria-label="Menú principal" class="navegacion"><a href="index.html" aria-current="page">Inicio</a><a href="conoceme.html">Conóceme</a><a href="servicios.html">Servicios</a><a href="blog.html">Blog</a><a href="contacto.html">Contacto</a></nav>
      <details class="movil"><summary aria-label="Menú"><span></span></summary>
        <nav aria-label="Menú principal para celular"><a href="index.html" aria-current="page">Inicio</a><a href="conoceme.html">Conóceme</a><a href="servicios.html">Servicios</a><a href="blog.html">Blog</a><a href="contacto.html">Contacto</a></nav>
      </details>
    </div>
</header>
<main id="contenido">

<section class="portada fondo-formas" id="inicio">
  <div class="wrap portada-grid">
    <div class="portada-texto">
      <h1 data-enter="side" style="--i:0">
        <span class="papel naranja rotulo-cv">CV, LINKEDIN,</span>
        <span class="papel petroleo script rotulo-entrevistas">entrevistas:</span>
        <span class="frase">ENCONTRÁ EL TRABAJO QUE QUERÉS</span>
      </h1>
      <p data-enter="up" style="--i:1">Convertí tu experiencia en <b>+entrevistas.</b> Dejá de mandar CV a todos lados y postulate <strong class="subrayado">CON ESTRATEGIA.</strong></p>
      <a class="boton grande" data-enter="up" style="--i:2" href="servicios.html">Descubrí cómo</a>
    </div>
    <div class="portada-foto">
      <div class="foto foto-portada" data-enter="photo" style="--i:1" data-foto="inicio">
    <div class="imagen-sol"><div class="muestra-foto"><svg class="camara" viewBox="0 0 90 72" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M13 16h14l5-9h25l6 9h13c6 0 9 3 9 9v31q0 9-9 9H14q-9 0-9-9V25q0-9 8-9Z"/><circle cx="45" cy="39" r="16"/><path d="M36 38q1-6 7-7m26-6h5M14 10h6"/></svg><span>Foto de Sol</span></div></div>
    </div>
      <a class="atajo mi-mirada" href="#sol" aria-label="Mi trabajo como coach laboral">
        <img class="art" data-enter="pop" style="--i:2" width="120" height="120" alt="" src="assets/recortes/ojo.svg">
      </a>
      <a class="atajo mi-red" href="https://www.linkedin.com/in/solabrilorellana-reclutamiento-y-selecci%C3%B3n/" aria-label="LinkedIn de Sol Orellana" target="_blank" rel="noopener noreferrer">
        <img class="art" data-enter="pop" style="--i:3" width="120" height="120" alt="" src="assets/recortes/linkedin.svg">
      </a>
      <a class="atajo mi-cv" href="cv-profesional.html" aria-label="CV profesional">
        <img class="art" data-enter="pop" style="--i:4" width="120" height="120" alt="" src="assets/recortes/cv.svg">
      </a>
      <a class="atajo mi-charla" href="programa-integral.html#resultados" aria-label="Entrevistas y búsqueda laboral">
        <img class="art" data-enter="pop" style="--i:5" width="120" height="120" alt="" src="assets/recortes/charla.svg">
      </a>
    </div>
  </div>
</section>
<section class="bio bloque ola borde-recto rayas" id="sol">
  <div class="wrap duo">
    <div class="retrato"><div class="foto " data-enter="photo" style="--i:1" data-foto="sobre-mi">
    <div class="imagen-sol"><div class="muestra-foto"><svg class="camara" viewBox="0 0 90 72" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M13 16h14l5-9h25l6 9h13c6 0 9 3 9 9v31q0 9-9 9H14q-9 0-9-9V25q0-9 8-9Z"/><circle cx="45" cy="39" r="16"/><path d="M36 38q1-6 7-7m26-6h5M14 10h6"/></svg><span>Foto de Sol</span></div></div>
    </div>
    <img class="art estrella-bio" data-enter="pop" style="--i:4" width="120" height="120" alt="" src="assets/recortes/estrella-naranja.svg">
    <img class="art brillo-bio" data-enter="pop" style="--i:5" width="120" height="120" alt="" src="assets/recortes/brillo.svg">
    </div>
    <div class="bio-texto">
      <h2 class="logo-letra titulo-logo" data-enter="side" style="--i:0" aria-label="Sol Orellana"><span aria-hidden="true">sol</span><svg class="estrellita" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.5 14.6 8.6 22.2 9 16.3 13.7 18.4 21 12 16.8 5.6 21 7.7 13.7 1.8 9 9.4 8.6Z"/></svg><span aria-hidden="true">orellana</span></h2>
      <h3 data-enter="up" style="--i:1">COACH LABORAL PARA PROFESIONALES CON EXPERIENCIA</h3>
      <p data-enter="up" style="--i:2">Trabajo como reclutadora IT: leo CV, busco perfiles en LinkedIn y entrevisto candidatos. Por eso sé qué hace que alguien avance en un proceso y qué lo deja afuera. Pongo esa mirada al servicio de tu búsqueda laboral, para que consigas el trabajo que querés.</p>
    </div>
  </div>
</section>
<section class="cifras" id="experiencia"><div class="wrap centro numeros"><div data-enter="photo" style="--i:0"><img class="art " data-enter="pop" style="--i:0" width="120" height="120" alt="" src="assets/recortes/telefono.svg"><strong>+20.000</strong><p>seguidores en LinkedIn</p></div><div data-enter="photo" style="--i:1"><img class="art " data-enter="pop" style="--i:1" width="120" height="120" alt="" src="assets/recortes/charla.svg"><strong>+300</strong><p>entrevistas en búsquedas IT</p></div><div data-enter="photo" style="--i:2"><img class="art " data-enter="pop" style="--i:2" width="120" height="120" alt="" src="assets/recortes/calendario.svg"><strong>+3 años</strong><p>en Recursos Humanos</p></div><div data-enter="photo" style="--i:3"><img class="art " data-enter="pop" style="--i:3" width="120" height="120" alt="" src="assets/recortes/anteojos.svg"><strong>2 miradas<span>:</span></strong><p>reclutadora y coach laboral</p></div></div></section>
<section class="franja bloque ola borde-rasgado"><div class="wrap centro">
  <h2 data-enter="side" style="--i:0">SÉ CÓMO SE ELIGE A UN CANDIDATO. Y ESTOY <span class="papel vino vaivén">DE TU LADO.</span></h2>
  <a class="boton grande burdeos" data-enter="up" style="--i:2" href="conoceme.html">Conocé mi historia</a>
</div></section>
<section class="confianza bloque ola borde-recto" id="confianza"><div class="wrap centro">
  <h2 data-enter="side" style="--i:0">¿POR QUÉ CONFIAR EN MÍ <br> PARA TU BÚSQUEDA LABORAL?</h2>
  <div class="motivos"><div class="giro" data-enter="photo" style="--i:0"><button class="tarjeta-giro" type="button" aria-expanded="false" aria-controls="motivo-0" aria-label="+3 AÑOS EN RECURSOS HUMANOS."><span class="cara"><img class="art icono-confianza" width="120" height="120" alt="" src="assets/recortes/calendario.svg"><span>+3 AÑOS EN RECURSOS HUMANOS.</span></span><span class="dorso" id="motivo-0">Como reclutadora busco perfiles en LinkedIn y entrevisto candidatos. Sé qué busca una empresa y qué te hace avanzar en un proceso.</span></button></div><div class="giro" data-enter="photo" style="--i:1"><button class="tarjeta-giro" type="button" aria-expanded="false" aria-controls="motivo-1" aria-label="BÚSQUEDA CON ESTRATEGIA."><span class="cara"><img class="art icono-confianza" width="120" height="120" alt="" src="assets/recortes/clic.svg"><span>BÚSQUEDA CON ESTRATEGIA.</span></span><span class="dorso" id="motivo-1">Primero vemos qué pide el mercado para el puesto que buscás. Después encontramos dónde se traba tu búsqueda y qué cambiar para que avance.</span></button></div><div class="giro" data-enter="photo" style="--i:2"><button class="tarjeta-giro" type="button" aria-expanded="false" aria-controls="motivo-2" aria-label="+20.000 SEGUIDORES."><span class="cara"><img class="art icono-confianza" width="120" height="120" alt="" src="assets/recortes/telefono.svg"><span>+20.000 SEGUIDORES.</span></span><span class="dorso" id="motivo-2">Todos los días publico sobre búsqueda laboral: CV, LinkedIn, entrevistas y novedades del mercado.</span></button></div><div class="giro" data-enter="photo" style="--i:3"><button class="tarjeta-giro" type="button" aria-expanded="false" aria-controls="motivo-3" aria-label="PARA PROFESIONALES CON EXPERIENCIA."><span class="cara"><img class="art icono-confianza" width="120" height="120" alt="" src="assets/recortes/cartera.svg"><span>PARA PROFESIONALES CON EXPERIENCIA.</span></span><span class="dorso" id="motivo-3">Si querés cambiar de trabajo, crecer o volver al mercado, identificás todo lo que tenés para aportar y aprendés a mostrarlo para que la empresa te elija.</span></button></div></div>
</div></section>
<section class="servicios-inicio bloque" id="servicios">
  <div class="wrap centro">
    <h2 data-enter="side" style="--i:0">SERVICIOS DISEÑADOS <br><span class="con-estrategia"><span class="sello-con script">con</span><span class="papel vino estrategia">ESTRATEGIA</span></span></h2>
    <p class="bajada" data-enter="up" style="--i:1"><b>CV profesional</b> y <b>programa integral</b>: todo lo que necesitás para tu búsqueda laboral.</p>
    <a class="boton verde" data-enter="up" style="--i:2" href="servicios.html">Explorar servicios</a>
  </div>
</section>
<section class="programa bloque ola" id="ayuda"><div class="wrap">
  <div class="centro">
   <h2 data-enter="side" style="--i:0">PROGRAMA INTEGRAL DE BÚSQUEDA LABORAL: <br><span class="papel vino vaivén">ENCONTRÁ EL TRABAJO QUE QUERÉS.</span></h2>
   <h3 data-enter="up" style="--i:1">MENTORÍA PERSONALIZADA - PARA PROFESIONALES CON EXPERIENCIA</h3>
  </div>
  <div class="duo programa-info">
    <div class="videos centro"><div class="clases"><div class="pantalla primera" data-enter="photo" style="--i:1"><div class="marco-video"><i></i><i></i><i></i></div>
      <div class="tema"><span>LINKEDIN</span><i class="play"></i></div>
      <div class="reproductor"><b></b><i></i></div></div><div class="pantalla segunda" data-enter="photo" style="--i:2"><div class="marco-video"><i></i><i></i><i></i></div>
      <div class="tema"><span>ENTREVISTAS</span><i class="play"></i></div>
      <div class="reproductor"><b></b><i></i></div></div><div class="pantalla tercera" data-enter="photo" style="--i:3"><div class="marco-video"><i></i><i></i><i></i></div>
      <div class="tema"><span>CV</span><i class="play"></i></div>
      <div class="reproductor"><b></b><i></i></div></div></div><div class="sellos" data-enter="up" style="--i:2"><span class="papel vino ">+20 VIDEOS PREGRABADOS</span> <span>·</span> <span class="papel vino ">+5 SESIONES 1 A 1</span></div></div>
    <div class="contenido-programa">
      <p data-enter="up" style="--i:1">Un recorrido completo, pensado para conseguir entrevistas en 30 a 60 días:</p>
      <ul class="lista"><li data-enter="up" style="--i:0"><b>Objetivo:</b> definimos a qué puesto apuntar según tu experiencia, tu seniority y hacia dónde querés ir.</li><li data-enter="up" style="--i:1"><b>Análisis de mercado laboral:</b> identificamos qué piden las empresas para tu puesto objetivo.</li><li data-enter="up" style="--i:2"><b>CV:</b> lo optimizamos con las palabras clave de tu puesto, para que pase los filtros automáticos (ATS).</li><li data-enter="up" style="--i:3"><b>LinkedIn:</b> optimizamos tu perfil y aprendés a sacarle provecho a las herramientas que ofrece para buscar trabajo.</li><li data-enter="up" style="--i:4"><b>Entrevistas:</b> aprendés a contar tu experiencia y a diferenciarte de otros candidatos.</li><li data-enter="up" style="--i:4"><b>Búsqueda avanzada de vacantes:</b> usamos filtros y técnicas para que encuentres las que encajan con tu objetivo.</li></ul>
    </div>
  </div>
  <div class="centro"><a class="boton grande burdeos" data-enter="up" style="--i:2" href="https://wa.me/5491173597166" target="_blank" rel="noopener noreferrer">Inscribite ahora</a></div>
</div></section>
<section class="novedades bloque en-inicio">
  <div class="wrap centro">
    <div class="titulo-blog"><h2 data-enter="side" style="--i:0">NOVEDADES DEL MERCADO <br>Y ESTRATEGIAS PARA <br><span class="papel naranja vaivén">PROFESIONALES CON EXPERIENCIA</span></h2><img class="art globo-blog" data-enter="pop" style="--i:3" width="120" height="120" alt="" src="assets/recortes/cafe-b.svg"></div>
    <div class="notas"><article class="tarjeta-blog" data-enter="photo" style="--i:1">
        <a class="portada-post" href="hola-soy-sol.html" aria-label="Hola, soy Sol"><div class="foto foto-blog" data-enter="photo" style="--i:1" data-foto="blog">
    <div class="imagen-sol"><div class="muestra-foto"><svg class="camara" viewBox="0 0 90 72" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M13 16h14l5-9h25l6 9h13c6 0 9 3 9 9v31q0 9-9 9H14q-9 0-9-9V25q0-9 8-9Z"/><circle cx="45" cy="39" r="16"/><path d="M36 38q1-6 7-7m26-6h5M14 10h6"/></svg><span>Foto de Sol</span></div></div>
    </div></a>
        <div class="texto-post"><h3><a href="hola-soy-sol.html">Hola, soy Sol</a></h3>
        <p>Como reclutadora, paso los días mirando perfiles ajenos. Ya era hora de ordenar el mío…</p>
        <p class="fecha">Por Sol Orellana</p>
        <a class="boton chico" data-enter="up" style="--i:2" href="hola-soy-sol.html">Leer artículo</a></div>
    </article></div>
  </div>
</section>
<section class="testimonios bloque ola borde-diagonal" id="resenas"><div class="wrap centro">
  <h2 data-enter="side" style="--i:0">LO QUE DICEN QUIENES <br><span class="papel vino ligero">YA TRABAJARON CONMIGO</span></h2>
  <p class="bajada" data-enter="up" style="--i:1">Mirá cómo otras personas con experiencia mejoraron su CV y su búsqueda laboral.</p>
  <div class="resenas">
    <figure class="testimonio" data-enter="photo" style="--i:0">
      <blockquote><p>Contraté la asesoría para mejorar mi CV y la verdad fue de muchísima ayuda. No solo logró que quedara mucho más atractivo y profesional, sino que también me ayudó a identificar con claridad mis fortalezas y a comunicar mejor mi experiencia. Después de actualizarlo, <strong>lo envié a 4 lugares y ya me llamaron de 3</strong>, así que realmente noté el cambio. Además, Sol explica muy bien todas las herramientas y estrategias que se pueden usar para potenciar la búsqueda laboral. Recomiendo 100% sus asesorías.</p></blockquote>
      <figcaption>Federico G.</figcaption>
    </figure>
    <figure class="testimonio" data-enter="photo" style="--i:1">
      <blockquote><p>Las asesorías de Sol me ayudaron a mejorar mi CV y LinkedIn, prepararme para entrevistas y <strong>lograr el cambio de trabajo que buscaba</strong>. Su mirada estratégica y su empatía hicieron toda la diferencia.</p></blockquote>
      <figcaption>Andrea R.</figcaption>
    </figure>
    <figure class="testimonio" data-enter="photo" style="--i:2">
      <blockquote><p>Quiero destacar el excelente trabajo de Sol en la optimización y posicionamiento de mi perfil profesional. Su enfoque estratégico, capacidad de síntesis y comprensión del mercado ejecutivo permitieron transformar mi experiencia en <strong>un CV sólido, moderno y alineado con oportunidades de alto nivel</strong>. Sin dudas, una profesional altamente recomendable para quienes buscan fortalecer su marca profesional y presentación ejecutiva.</p></blockquote>
      <figcaption>Gary T.</figcaption>
    </figure>
  </div>
</div></section>
<section class="plantilla bloque" id="plantilla"><div class="wrap duo">
  <div class="muestra-cv" data-enter="photo" style="--i:1" aria-hidden="true">
      <div class="hoja"><div class="lineas cabecera-cv"><b></b><i></i></div><span class="lineas"><b></b><i></i><i></i><i></i></span><span class="lineas"><b></b><i></i><i></i><i></i><i></i><i></i></span><span class="lineas"><b></b><i></i><i></i><i></i><i></i></span><span class="lineas"><b></b><i></i><i></i></span></div>
      <span class="papel oro gratis">GRATIS</span>
    </div>
  <div class="descarga">
    <h2 data-enter="side" style="--i:0">¿QUERÉS ARMAR TU CV <br><span class="papel vino vaivén">CON ESTRATEGIA?</span></h2>
    <p data-enter="up" style="--i:1">Descargá gratis mi plantilla de CV, lista para editar. Tiene una sola columna, pensada para los sistemas de filtrado (ATS).</p>
    <form id="suscripcion" autocomplete="off" data-enter="up" style="--i:2">
      <fieldset disabled>
        <label>Nombre<input type="text" name="nombre" autocomplete="given-name" required></label>
        <label>Email<input type="email" name="email" autocomplete="email" required></label>
        <label>País<input type="text" name="pais" autocomplete="country-name" required></label>
      </fieldset>
      <div class="consentir"><input type="checkbox" id="consentimiento" required disabled><label for="consentimiento">Acepto las <a href="politicas-de-privacidad.html">políticas de privacidad</a></label></div>
      <button type="submit" disabled class="boton">Descargar plantilla + suscribirme</button>
      <small class="pendiente">[completar]</small>
    </form>
  </div>
</div></section>
</main>
<aside id="firmas" aria-label="Opciones de firma para el pie">
      <div class="wrap"><h2>Firma del pie</h2><div class="firmas-prueba"><button type="button" data-firma="a" aria-pressed="true"><b>A</b><span class="firma firma-a"><span>Sol</span> <span>Orellana</span></span></button><button type="button" data-firma="b" aria-pressed="false"><b>B</b><span class="firma firma-b"><span>Sol</span> <span>Orellana</span></span></button><button type="button" data-firma="c" aria-pressed="false"><b>C</b><span class="firma firma-c"><span>Sol</span> <span>Orellana</span></span></button></div>
      <a class="boton" href="#pie">Ver en el pie</a></div>
    </aside>
`);

// conoceme
pagina("conoceme", String.raw`<!doctype html>
<html lang="es-AR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#972642">
  <title>Conóceme · Sol Orellana, coach laboral y reclutadora IT</title>
  <meta name="description" content="Conocé a Sol Orellana, coach laboral para profesionales con experiencia. Búsqueda laboral personalizada, CV profesional, LinkedIn y entrevistas de trabajo.">
  <link rel="canonical" href="https://solorellana-queridoempleo.vercel.app/conoceme">
  <meta property="og:url" content="https://solorellana-queridoempleo.vercel.app/conoceme">
  <meta property="og:locale" content="es_AR">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Sol Orellana">
  <meta property="og:title" content="Conóceme · Sol Orellana, coach laboral y reclutadora IT">
  <meta property="og:description" content="Conocé a Sol Orellana, coach laboral para profesionales con experiencia. Búsqueda laboral personalizada, CV profesional, LinkedIn y entrevistas de trabajo.">
  <link rel="icon" href="assets/recortes/ojo.svg" type="image/svg+xml">
  <link rel="preload" href="assets/fonts/figtree.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="assets/fonts/courgette.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="assets/estilo.css?v=3">
  <script src="assets/sitio.js?v=3" defer></script>
</head>
<body id="arriba" class="pag-conoceme">
<header class="top">
    <div class="wrap barra">
      <a class="marca logo-letra" href="index.html" aria-label="Sol Orellana, inicio"><span aria-hidden="true">sol</span><svg class="estrellita" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.5 14.6 8.6 22.2 9 16.3 13.7 18.4 21 12 16.8 5.6 21 7.7 13.7 1.8 9 9.4 8.6Z"/></svg><span aria-hidden="true">orellana</span></a>
      <nav aria-label="Menú principal" class="navegacion"><a href="index.html">Inicio</a><a href="conoceme.html" aria-current="page">Conóceme</a><a href="servicios.html">Servicios</a><a href="blog.html">Blog</a><a href="contacto.html">Contacto</a></nav>
      <details class="movil"><summary aria-label="Menú"><span></span></summary>
        <nav aria-label="Menú principal para celular"><a href="index.html">Inicio</a><a href="conoceme.html" aria-current="page">Conóceme</a><a href="servicios.html">Servicios</a><a href="blog.html">Blog</a><a href="contacto.html">Contacto</a></nav>
      </details>
    </div>
</header>
<main id="contenido">

<section class="conoceme-portada grilla fondo-naranja">
  <div class="wrap centro"><div class="letrero">
   <h1 data-enter="side" style="--i:0">
     <span>PARA QUE TE CONTRATEN, NO ALCANZA CON</span>
     <span class="papel rosa vaivén">TENER EXPERIENCIA.</span>
     <span class="papel oro ">TENÉS QUE SABER MOSTRARLA</span>
     <span class="papel petroleo script ligero">CON ESTRATEGIA</span>
   </h1>
   <img class="art clic-bio" data-enter="pop" style="--i:3" width="120" height="120" alt="" src="assets/recortes/clic-b.svg">
  </div></div>
</section>
<section class="bio bio-pagina bloque">
  <div class="wrap duo">
    <div class="retrato"><div class="foto " data-enter="photo" style="--i:1" data-foto="conoceme">
    <div class="imagen-sol"><div class="muestra-foto"><svg class="camara" viewBox="0 0 90 72" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M13 16h14l5-9h25l6 9h13c6 0 9 3 9 9v31q0 9-9 9H14q-9 0-9-9V25q0-9 8-9Z"/><circle cx="45" cy="39" r="16"/><path d="M36 38q1-6 7-7m26-6h5M14 10h6"/></svg><span>Foto de Sol</span></div></div>
    </div></div>
    <div class="bio-texto">
      <h2 class="script" data-enter="side" style="--i:0">Soy Sol Orellana,</h2>
      <h3 data-enter="up" style="--i:1">coach laboral, reclutadora IT y creadora de contenido.</h3>
      <p data-enter="up" style="--i:2">Entrevisto candidatos en búsquedas IT y acompaño en su búsqueda laboral a profesionales con experiencia. Las dos cosas tienen algo en común: las hago <b>CON ESTRATEGIA.</b> Creo que el trabajo ocupa un lugar enorme en la vida, y por eso tiene que ir con lo que querés y hacerte bien.</p>
      <a class="boton " data-enter="up" style="--i:3" href="#trabajamos">Mirá cómo te ayudo</a>
    </div>
  </div>
</section>
<section class="historia bloque ola borde-recto" id="historia">
  <div class="wrap">
    <h2 class="centro titulo-doble" data-enter="side" style="--i:0"><span class="antetitulo">MI HISTORIA</span><span class="papel oro vaivén">NO LLEGUÉ POR CASUALIDAD.</span><span class="papel naranja ligero script">Llegué con estrategia.</span></h2>
    <ol class="recorrido" role="list">
      <li data-enter="photo" style="--i:0"><img class="art figura-paso" data-enter="pop" style="--i:0" width="120" height="120" alt="" src="assets/recortes/libros-b.svg"><p>Me gradué como Técnica Superior en Administración de Recursos Humanos.</p></li>
      <li data-enter="photo" style="--i:1"><img class="art figura-paso" data-enter="pop" style="--i:1" width="120" height="120" alt="" src="assets/recortes/charla-b.svg"><p>Empecé a trabajar en el área y conocí el otro lado de una entrevista.</p></li>
      <li data-enter="photo" style="--i:2"><img class="art figura-paso" data-enter="pop" style="--i:2" width="120" height="120" alt="" src="assets/recortes/compu-b.svg"><p>Me especialicé en reclutamiento IT.</p></li>
      <li data-enter="photo" style="--i:3"><img class="art figura-paso" data-enter="pop" style="--i:3" width="120" height="120" alt="" src="assets/recortes/cv-b.svg"><p>Descubrí que muchos perfiles valiosos quedaban afuera porque no sabían comunicar su experiencia.</p></li>
      <li data-enter="photo" style="--i:0"><img class="art figura-paso" data-enter="pop" style="--i:0" width="120" height="120" alt="" src="assets/recortes/correo-b.svg"><p>Yo también busqué trabajo y supe lo que es esperar una respuesta.</p></li>
      <li data-enter="photo" style="--i:1"><img class="art figura-paso" data-enter="pop" style="--i:1" width="120" height="120" alt="" src="assets/recortes/cafe-b.svg"><p>Así nació mi propósito de ayudar a más personas a encontrar un trabajo que las haga sentir plenas.</p></li>
      <li data-enter="photo" style="--i:2"><img class="art figura-paso" data-enter="pop" style="--i:2" width="120" height="120" alt="" src="assets/recortes/cartera-b.svg"><p>Hoy acompaño a profesionales con experiencia a buscar trabajo <b>CON ESTRATEGIA.</b></p></li>
    </ol>
  </div>
</section>
<section class="trabajamos bloque" id="trabajamos"><div class="wrap centro">
  <h2 data-enter="side" style="--i:0">Lo que <span class="papel naranja script vaivén">trabajamos</span><br><span class="papel vino ">para que te elijan</span></h2>
  <div class="areas"><div class="area" data-enter="photo" style="--i:0"><div class="area-imagen"><img class="art " data-enter="pop" style="--i:0" width="120" height="120" alt="" src="assets/recortes/clic.svg"></div><div class="area-ficha"><h3>OBJETIVO LABORAL</h3><p>Saber dónde querés seguir desarrollándote es el primer paso.</p></div></div><div class="area" data-enter="photo" style="--i:1"><div class="area-imagen"><img class="art " data-enter="pop" style="--i:1" width="120" height="120" alt="" src="assets/recortes/ojo.svg"></div><div class="area-ficha"><h3>MERCADO LABORAL</h3><p>Saber qué piden las empresas te ayuda a destacarte.</p></div></div><div class="area" data-enter="photo" style="--i:2"><div class="area-imagen"><img class="art " data-enter="pop" style="--i:2" width="120" height="120" alt="" src="assets/recortes/cv.svg"></div><div class="area-ficha"><h3>CURRÍCULUM</h3><p>Adaptar tu CV al idioma del mercado te abre puertas.</p></div></div><div class="area" data-enter="photo" style="--i:3"><div class="area-imagen"><img class="art " data-enter="pop" style="--i:3" width="120" height="120" alt="" src="assets/recortes/linkedin.svg"></div><div class="area-ficha"><h3>LINKEDIN</h3><p>Optimizar tu perfil en la red profesional por excelencia te acerca a los reclutadores.</p></div></div><div class="area" data-enter="photo" style="--i:4"><div class="area-imagen"><img class="art " data-enter="pop" style="--i:4" width="120" height="120" alt="" src="assets/recortes/charla.svg"></div><div class="area-ficha"><h3>ENTREVISTAS</h3><p>Comunicar tu trayectoria y hacia dónde querés ir es la clave.</p></div></div></div>
  <p class="cierre-chico" data-enter="up" style="--i:2">No se trata de postularte a todo. Se trata de buscar CON ESTRATEGIA.</p>
</div></section>
<section class="valores bloque ola borde-rasgado"><div class="wrap centro">
  <h2 data-enter="side" style="--i:0"><span class="papel naranja vaivén">MI FORMA DE TRABAJAR</span></h2>
  <div class="grupo-iconos cuatro"><div data-enter="photo" style="--i:0"><img class="art " data-enter="pop" style="--i:0" width="120" height="120" alt="" src="assets/recortes/cafe.svg"><p>Acompañar <b>CON ESTRATEGIA.</b></p></div><div data-enter="photo" style="--i:1"><img class="art " data-enter="pop" style="--i:1" width="120" height="120" alt="" src="assets/recortes/libros.svg"><p>Aprender siempre.</p></div><div data-enter="photo" style="--i:2"><img class="art " data-enter="pop" style="--i:2" width="120" height="120" alt="" src="assets/recortes/charla.svg"><p>Escuchar antes de proponer.</p></div><div data-enter="photo" style="--i:3"><img class="art " data-enter="pop" style="--i:3" width="120" height="120" alt="" src="assets/recortes/anteojos.svg"><p>Sacar la mejor versión de cada perfil.</p></div></div>
</div></section>
</main>

`);

// servicios
pagina("servicios", String.raw`<!doctype html>
<html lang="es-AR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#972642">
  <title>Servicios de coach laboral · CV profesional y búsqueda laboral personalizada | Sol Orellana</title>
  <meta name="description" content="Elegí tu servicio de coach laboral para profesionales con experiencia. CV profesional y búsqueda laboral personalizada con LinkedIn y entrevistas de trabajo.">
  <link rel="canonical" href="https://solorellana-queridoempleo.vercel.app/servicios">
  <meta property="og:url" content="https://solorellana-queridoempleo.vercel.app/servicios">
  <meta property="og:locale" content="es_AR">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Sol Orellana">
  <meta property="og:title" content="Servicios de coach laboral · CV profesional y búsqueda laboral personalizada | Sol Orellana">
  <meta property="og:description" content="Elegí tu servicio de coach laboral para profesionales con experiencia. CV profesional y búsqueda laboral personalizada con LinkedIn y entrevistas de trabajo.">
  <link rel="icon" href="assets/recortes/ojo.svg" type="image/svg+xml">
  <link rel="preload" href="assets/fonts/figtree.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="assets/fonts/courgette.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="assets/estilo.css?v=3">
  <script src="assets/sitio.js?v=3" defer></script>
</head>
<body id="arriba" class="pag-servicios">
<header class="top">
    <div class="wrap barra">
      <a class="marca logo-letra" href="index.html" aria-label="Sol Orellana, inicio"><span aria-hidden="true">sol</span><svg class="estrellita" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.5 14.6 8.6 22.2 9 16.3 13.7 18.4 21 12 16.8 5.6 21 7.7 13.7 1.8 9 9.4 8.6Z"/></svg><span aria-hidden="true">orellana</span></a>
      <nav aria-label="Menú principal" class="navegacion"><a href="index.html">Inicio</a><a href="conoceme.html">Conóceme</a><a href="servicios.html" aria-current="page">Servicios</a><a href="blog.html">Blog</a><a href="contacto.html">Contacto</a></nav>
      <details class="movil"><summary aria-label="Menú"><span></span></summary>
        <nav aria-label="Menú principal para celular"><a href="index.html">Inicio</a><a href="conoceme.html">Conóceme</a><a href="servicios.html" aria-current="page">Servicios</a><a href="blog.html">Blog</a><a href="contacto.html">Contacto</a></nav>
      </details>
    </div>
</header>
<main id="contenido">

<section class="servicios-portada bloque rayas"><div class="wrap centro">
  <div class="letrero">
  <h1 data-enter="side" style="--i:0"><span class="papel vino vaivén">BUSCÁ TRABAJO <span class="script">CON ESTRATEGIA</span><img class="art brillo-serv" data-enter="pop" style="--i:3" width="120" height="120" alt="" src="assets/recortes/brillo.svg"></span> <br><span class="papel naranja ligero">Y CONSEGUÍ MÁS ENTREVISTAS<img class="art mouse-serv" data-enter="pop" style="--i:4" width="120" height="120" alt="" src="assets/recortes/clic.svg"></span></h1>
  </div>
  <p class="bajada" data-enter="up" style="--i:1">Servicios pensados para profesionales con experiencia que quieren dar el próximo paso en su carrera.</p>
  <a class="boton grande" data-enter="up" style="--i:2" href="#catalogo">Elegí tu servicio</a>
</div></section>
<section class="categorias bloque ola borde-recto" id="objetivos"><div class="wrap centro"><div class="grupo-iconos "><div data-enter="photo" style="--i:0"><img class="art " data-enter="pop" style="--i:0" width="120" height="120" alt="" src="assets/recortes/cartera-b.svg"><h3>CAMBIAR DE TRABAJO</h3><p>Encontrá un lugar donde valoren lo que aportás.</p></div><div data-enter="photo" style="--i:1"><img class="art " data-enter="pop" style="--i:1" width="120" height="120" alt="" src="assets/recortes/libros-b.svg"><h3>CRECER EN TU CARRERA</h3><p>Postulate a puestos con más responsabilidad.</p></div><div data-enter="photo" style="--i:2"><img class="art " data-enter="pop" style="--i:2" width="120" height="120" alt="" src="assets/recortes/telefono-b.svg"><h3>VOLVER AL MERCADO</h3><p>Mostrá que tu experiencia sigue vigente.</p></div></div></div></section>
<section id="catalogo" class="catalogo"><div class="wrap centro opciones">
    <article data-enter="photo" style="--i:0">
      <div class="ilustra-servicio"><div class="clases"><div class="pantalla primera" data-enter="photo" style="--i:1"><div class="marco-video"><i></i><i></i><i></i></div>
      <div class="tema"><span>LINKEDIN</span><i class="play"></i></div>
      <div class="reproductor"><b></b><i></i></div></div><div class="pantalla segunda" data-enter="photo" style="--i:2"><div class="marco-video"><i></i><i></i><i></i></div>
      <div class="tema"><span>ENTREVISTAS</span><i class="play"></i></div>
      <div class="reproductor"><b></b><i></i></div></div><div class="pantalla tercera" data-enter="photo" style="--i:3"><div class="marco-video"><i></i><i></i><i></i></div>
      <div class="tema"><span>CV</span><i class="play"></i></div>
      <div class="reproductor"><b></b><i></i></div></div></div></div>
      <h2>PROGRAMA INTEGRAL DE BÚSQUEDA LABORAL</h2>
      <p>MENTORÍA 1 A 1 · 3 MESES</p>
      <a class="boton burdeos" data-enter="up" style="--i:2" href="programa-integral.html"><span>Conocé el programa</span></a>
    </article>
    <article data-enter="photo" style="--i:1">
      <div class="ilustra-servicio"><div class="muestra-cv" data-enter="photo" style="--i:1" aria-hidden="true">
      <div class="hoja"><div class="lineas cabecera-cv"><b></b><i></i></div><span class="lineas"><b></b><i></i><i></i><i></i></span><span class="lineas"><b></b><i></i><i></i><i></i><i></i><i></i></span><span class="lineas"><b></b><i></i><i></i><i></i><i></i></span><span class="lineas"><b></b><i></i><i></i></span></div>
      
    </div></div>
      <h2>CV PROFESIONAL</h2>
      <p>ENTREGA EN 48 HS</p>
      <a class="boton burdeos" data-enter="up" style="--i:2" href="cv-profesional.html"><span>Conocé el servicio</span></a>
    </article>
</div></section>
<section class="beneficios bloque ola"><div class="wrap centro"><div class="grupo-iconos "><div data-enter="photo" style="--i:0"><img class="art " data-enter="pop" style="--i:0" width="120" height="120" alt="" src="assets/recortes/ojo-b.svg"><p>Entender qué mira una empresa cuando elige a un candidato.</p></div><div data-enter="photo" style="--i:1"><img class="art " data-enter="pop" style="--i:1" width="120" height="120" alt="" src="assets/recortes/clic-b.svg"><p>Postularte <b>CON ESTRATEGIA,</b> ganando claridad y confianza.</p></div><div data-enter="photo" style="--i:2"><img class="art " data-enter="pop" style="--i:2" width="120" height="120" alt="" src="assets/recortes/calendario-b.svg"><p>Lo que me hubiera servido a mí cuando busqué trabajo.</p></div></div></div></section>
<section class="faq bloque"><div class="wrap centro">
      <h2 data-enter="side" style="--i:0"><span class="papel naranja vaivén">PREGUNTAS</span> <span class="papel vino ligero">FRECUENTES</span></h2>
      <p class="bajada" data-enter="up">Todo lo que necesitás saber antes de empezar. Y si tenés otra pregunta, <a href="contacto.html">escribime</a>. Voy a estar feliz de ayudarte.</p>
      <div class="preguntas"><details data-enter="up" style="--i:1"><summary>¿Qué incluye el CV profesional?</summary><p>Analizo tu perfil profesional y redacto tu CV en el idioma del mercado, optimizado para los sistemas de filtrado (ATS). Te lo entrego en PDF y en formato editable.</p></details><details data-enter="up" style="--i:2"><summary>¿En cuánto tiempo recibo mi CV?</summary><p>Lo tenés listo en 48 horas, para empezar a postularte cuanto antes.</p></details><details data-enter="up" style="--i:3"><summary>¿Qué diferencia hay entre el CV profesional y el programa?</summary><p>El CV profesional es un servicio puntual, que termina cuando lo tenés listo para usar. En el programa te acompaño tres meses en toda tu búsqueda, desde definir tu objetivo hasta las entrevistas.</p></details><details data-enter="up" style="--i:4"><summary>¿Cuánto dura el programa?</summary><p>Tres meses. En ese tiempo tenemos cinco sesiones 1 a 1 y accedés a más de 20 videos para avanzar a tu ritmo.</p></details><details data-enter="up" style="--i:4"><summary>¿Cómo son las sesiones?</summary><p>Son online e individuales. En cada encuentro trabajamos sobre tu caso real, con ejercicios pensados para tu búsqueda.</p></details><details data-enter="up" style="--i:4"><summary>¿Puedo consultarte entre una sesión y otra?</summary><p>Sí. Podés escribirme por WhatsApp cuando te surja una duda, y la resolvemos.</p></details><details data-enter="up" style="--i:4"><summary>¿El programa es para mí?</summary><p>Es para vos si tenés experiencia y querés cambiar de trabajo, crecer en tu carrera o volver al mercado. Y sobre todo, si sentís que tu búsqueda no avanza como esperabas.</p></details></div>
    </div></section>
</main>

`);

// programa-integral
pagina("programa-integral", String.raw`<!doctype html>
<html lang="es-AR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#972642">
  <title>Búsqueda laboral personalizada · Programa integral con Sol Orellana, coach laboral</title>
  <meta name="description" content="Tres meses de mentoría 1 a 1 con una coach laboral. Búsqueda laboral personalizada para profesionales con experiencia, CV profesional, LinkedIn y entrevistas de trabajo.">
  <link rel="canonical" href="https://solorellana-queridoempleo.vercel.app/programa-integral">
  <meta property="og:url" content="https://solorellana-queridoempleo.vercel.app/programa-integral">
  <meta property="og:locale" content="es_AR">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Sol Orellana">
  <meta property="og:title" content="Búsqueda laboral personalizada · Programa integral con Sol Orellana, coach laboral">
  <meta property="og:description" content="Tres meses de mentoría 1 a 1 con una coach laboral. Búsqueda laboral personalizada para profesionales con experiencia, CV profesional, LinkedIn y entrevistas de trabajo.">
  <link rel="icon" href="assets/recortes/ojo.svg" type="image/svg+xml">
  <link rel="preload" href="assets/fonts/figtree.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="assets/fonts/courgette.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="assets/estilo.css?v=3">
  <script src="assets/sitio.js?v=3" defer></script>
</head>
<body id="arriba" class="pag-programa-integral">
<header class="top">
    <div class="wrap barra">
      <a class="marca logo-letra" href="index.html" aria-label="Sol Orellana, inicio"><span aria-hidden="true">sol</span><svg class="estrellita" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.5 14.6 8.6 22.2 9 16.3 13.7 18.4 21 12 16.8 5.6 21 7.7 13.7 1.8 9 9.4 8.6Z"/></svg><span aria-hidden="true">orellana</span></a>
      <nav aria-label="Menú principal" class="navegacion"><a href="index.html">Inicio</a><a href="conoceme.html">Conóceme</a><a href="servicios.html" aria-current="location">Servicios</a><a href="blog.html">Blog</a><a href="contacto.html">Contacto</a></nav>
      <details class="movil"><summary aria-label="Menú"><span></span></summary>
        <nav aria-label="Menú principal para celular"><a href="index.html">Inicio</a><a href="conoceme.html">Conóceme</a><a href="servicios.html" aria-current="location">Servicios</a><a href="blog.html">Blog</a><a href="contacto.html">Contacto</a></nav>
      </details>
    </div>
</header>
<main id="contenido">

<section class="venta-portada rayas bloque"><div class="wrap duo">
  <div class="texto-venta">
    <h1 data-enter="side" style="--i:0">EL PROBLEMA <br><span class="papel vino vaivén">NO SOS VOS</span></h1>
    <h2 data-enter="up" style="--i:1">PROGRAMA INTEGRAL DE BÚSQUEDA LABORAL</h2>
    <h3 data-enter="up">MENTORÍA 1 A 1 · 3 MESES</h3>
    <p data-enter="up" style="--i:1">Es la forma de buscar. En tres meses te doy el método y el acompañamiento para mostrar tu experiencia <b>CON ESTRATEGIA</b> y llegar a más entrevistas.</p>
    <a class="boton grande" data-enter="up" style="--i:2" href="https://wa.me/5491173597166" target="_blank" rel="noopener noreferrer">Inscribite ahora</a>
  </div>
  <div class="arte-venta"><img class="art compu-curso" data-enter="pop" style="--i:2" width="120" height="120" alt="" src="assets/recortes/compu.svg"></div>
</div></section>
<section class="desafio bloque ola"><div class="wrap centro">
  <h2 data-enter="side" style="--i:0"><span class="papel naranja vaivén">¿CON GANAS DE UN NUEVO TRABAJO,</span> <br><span class="papel vino ">PERO SIN SABER CÓMO LLEGAR?</span></h2>
  <div class="situaciones">
    <div data-enter="photo" style="--i:0"><img class="art " data-enter="pop" style="--i:0" width="120" height="120" alt="" src="assets/recortes/cartera.svg"><p>Tenés años de experiencia, pero querés que se note más.</p></div><div data-enter="photo" style="--i:1"><img class="art " data-enter="pop" style="--i:1" width="120" height="120" alt="" src="assets/recortes/clic.svg"><p>Te postulás a lo que aparece y sentís que algo falta.</p></div><div data-enter="photo" style="--i:2"><img class="art " data-enter="pop" style="--i:2" width="120" height="120" alt="" src="assets/recortes/anteojos.svg"><p>Querés dejar de probar suerte y empezar a buscar <b>CON ESTRATEGIA.</b></p></div>
  </div>
  <p class="bajada" data-enter="up" style="--i:2">Si alguna de estas situaciones te resultó familiar, llegaste al lugar indicado. No vas a encontrar fórmulas mágicas. Vas a entender cómo elige una empresa y a mostrar tu experiencia para que te llamen.</p>
</div></section>
<section class="resultados bloque ola borde-recto" id="resultados"><div class="wrap">
  <h2 class="centro" data-enter="side" style="--i:0">LO QUE VAS A LOGRAR <br><span class="papel oro ligero">EN ESTE PROGRAMA</span></h2>
  <p class="centro bajada" data-enter="up" style="--i:1">Al terminar, vas a encarar tu búsqueda de una forma completamente distinta.</p>
  <ul class="lista"><li data-enter="up" style="--i:0"><img class="art punto" width="120" height="120" alt="" src="assets/recortes/estrella-b.svg"><span>Definir con claridad qué puesto buscás y por qué.</span></li><li data-enter="up" style="--i:1"><img class="art punto" width="120" height="120" alt="" src="assets/recortes/estrella-b.svg"><span>Entender qué piden las empresas para ese rol.</span></li><li data-enter="up" style="--i:2"><img class="art punto" width="120" height="120" alt="" src="assets/recortes/estrella-b.svg"><span>Tener un CV que hable el idioma del mercado.</span></li><li data-enter="up" style="--i:3"><img class="art punto" width="120" height="120" alt="" src="assets/recortes/estrella-b.svg"><span>Usar LinkedIn para que los reclutadores te encuentren.</span></li><li data-enter="up" style="--i:4"><img class="art punto" width="120" height="120" alt="" src="assets/recortes/estrella-b.svg"><span>Contar tu trayectoria con seguridad en cada entrevista.</span></li></ul>
</div></section>
<section class="bio coach bloque"><div class="wrap duo"><div class="retrato"><div class="foto " data-enter="photo" style="--i:1" data-foto="coach">
    <div class="imagen-sol"><div class="muestra-foto"><svg class="camara" viewBox="0 0 90 72" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M13 16h14l5-9h25l6 9h13c6 0 9 3 9 9v31q0 9-9 9H14q-9 0-9-9V25q0-9 8-9Z"/><circle cx="45" cy="39" r="16"/><path d="M36 38q1-6 7-7m26-6h5M14 10h6"/></svg><span>Foto de Sol</span></div></div>
    </div></div>
      <div class="bio-texto">
        <h2 data-enter="side" style="--i:0"><span class="papel naranja vaivén">TU COACH LABORAL</span></h2>
        <h3 class="script" data-enter="up" style="--i:1">Sol Orellana</h3>
        <p data-enter="up" style="--i:1">Desde Recursos Humanos veo cada día cómo se decide a quién contratar.</p>
        <p data-enter="up" style="--i:2">Ahí descubrí algo que se repite. Personas con mucho para aportar que no logran que se note.</p>
        <p data-enter="up" style="--i:3">Yo también pasé por una búsqueda laboral y sé lo que es esperar una respuesta.</p>
        <p data-enter="up" style="--i:3">Este programa une las dos miradas para acompañarte en cada paso.</p>
        <a class="boton " data-enter="up" style="--i:4" href="https://wa.me/5491173597166" target="_blank" rel="noopener noreferrer">Inscribite ahora</a>
      </div>
    </div></section>
<section class="faq bloque"><div class="wrap centro">
      <h2 data-enter="side" style="--i:0"><span class="papel naranja vaivén">PREGUNTAS</span> <span class="papel vino ligero">FRECUENTES</span></h2>
      
      <div class="preguntas"><details data-enter="up" style="--i:1"><summary>¿Cuándo puedo empezar?</summary><p>Cuando quieras. Escribime por WhatsApp y coordinamos la primera sesión.</p></details><details data-enter="up" style="--i:2"><summary>¿Cuántas sesiones 1 a 1 tiene el programa?</summary><p>Cinco, repartidas en los tres meses. Son online, solo vos y yo.</p></details><details data-enter="up" style="--i:3"><summary>¿El programa es personalizado?</summary><p>Totalmente. Trabajamos sobre tu experiencia, tu objetivo y avisos reales, y te acompaño en cada paso del proceso.</p></details></div>
    </div></section>
<section class="cierre bloque ola borde-rasgado rayas"><div class="wrap centro">
  <h2 data-enter="side" style="--i:0">TU PRÓXIMO TRABAJO EMPIEZA <br><span class="papel vino vaivén">CON UNA CONVERSACIÓN</span></h2>
  
  <a class="boton grande burdeos" data-enter="up" style="--i:2" href="https://wa.me/5491173597166" target="_blank" rel="noopener noreferrer">Inscribite ahora</a>
  <p data-enter="up" style="--i:3">Te respondo personalmente por WhatsApp.</p>
</div></section>
</main>

`);

// cv-profesional
pagina("cv-profesional", String.raw`<!doctype html>
<html lang="es-AR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#972642">
  <title>CV profesional en 48 horas · Sol Orellana, coach laboral</title>
  <meta name="description" content="CV profesional para profesionales con experiencia, en PDF y editable. Sol Orellana, coach laboral especializada en búsqueda laboral personalizada, LinkedIn y entrevistas de trabajo.">
  <link rel="canonical" href="https://solorellana-queridoempleo.vercel.app/cv-profesional">
  <meta property="og:url" content="https://solorellana-queridoempleo.vercel.app/cv-profesional">
  <meta property="og:locale" content="es_AR">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Sol Orellana">
  <meta property="og:title" content="CV profesional en 48 horas · Sol Orellana, coach laboral">
  <meta property="og:description" content="CV profesional para profesionales con experiencia, en PDF y editable. Sol Orellana, coach laboral especializada en búsqueda laboral personalizada, LinkedIn y entrevistas de trabajo.">
  <link rel="icon" href="assets/recortes/ojo.svg" type="image/svg+xml">
  <link rel="preload" href="assets/fonts/figtree.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="assets/fonts/courgette.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="assets/estilo.css?v=3">
  <script src="assets/sitio.js?v=3" defer></script>
</head>
<body id="arriba" class="pag-cv-profesional">
<header class="top">
    <div class="wrap barra">
      <a class="marca logo-letra" href="index.html" aria-label="Sol Orellana, inicio"><span aria-hidden="true">sol</span><svg class="estrellita" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.5 14.6 8.6 22.2 9 16.3 13.7 18.4 21 12 16.8 5.6 21 7.7 13.7 1.8 9 9.4 8.6Z"/></svg><span aria-hidden="true">orellana</span></a>
      <nav aria-label="Menú principal" class="navegacion"><a href="index.html">Inicio</a><a href="conoceme.html">Conóceme</a><a href="servicios.html" aria-current="location">Servicios</a><a href="blog.html">Blog</a><a href="contacto.html">Contacto</a></nav>
      <details class="movil"><summary aria-label="Menú"><span></span></summary>
        <nav aria-label="Menú principal para celular"><a href="index.html">Inicio</a><a href="conoceme.html">Conóceme</a><a href="servicios.html" aria-current="location">Servicios</a><a href="blog.html">Blog</a><a href="contacto.html">Contacto</a></nav>
      </details>
    </div>
</header>
<main id="contenido">

<section class="venta-portada rayas bloque"><div class="wrap duo">
  <div class="texto-venta">
    <h1 data-enter="side" style="--i:0">TU EXPERIENCIA <br> MERECE UN CV <br><span class="papel vino vaivén">A LA ALTURA</span></h1>
    <h2 data-enter="up" style="--i:1">CV PROFESIONAL · ENTREGA EN 48 HS</h2>
    
    <p data-enter="up" style="--i:1">Ordeno tu trayectoria en el idioma del mercado, para que pase los filtros automáticos y quien la lea vea todo lo que sabés hacer.</p>
    <a class="boton grande" data-enter="up" style="--i:2" href="https://wa.me/5491173597166" target="_blank" rel="noopener noreferrer">Quiero mi CV</a>
  </div>
  <div class="arte-venta"><div class="muestra-cv" data-enter="photo" style="--i:1" aria-hidden="true">
      <div class="hoja"><div class="lineas cabecera-cv"><b></b><i></i></div><span class="lineas"><b></b><i></i><i></i><i></i></span><span class="lineas"><b></b><i></i><i></i><i></i><i></i><i></i></span><span class="lineas"><b></b><i></i><i></i><i></i><i></i></span><span class="lineas"><b></b><i></i><i></i></span></div>
      
    </div></div>
</div></section>
<section class="desafio bloque ola borde-diagonal"><div class="wrap centro">
  <h2 data-enter="side" style="--i:0"><span class="papel naranja vaivén">¿CON AÑOS DE EXPERIENCIA,</span> <br><span class="papel vino ">PERO UN CV QUE NO LA REFLEJA?</span></h2>
  <div class="situaciones">
    <div data-enter="photo" style="--i:0"><img class="art " data-enter="pop" style="--i:0" width="120" height="120" alt="" src="assets/recortes/compu.svg"><p>No sabés si tu currículum pasa los filtros automáticos.</p></div><div data-enter="photo" style="--i:1"><img class="art " data-enter="pop" style="--i:1" width="120" height="120" alt="" src="assets/recortes/calendario.svg"><p>Hace tiempo que no lo actualizás y no sabés qué cambiar.</p></div><div data-enter="photo" style="--i:2"><img class="art " data-enter="pop" style="--i:2" width="120" height="120" alt="" src="assets/recortes/cv.svg"><p>Querés dejar de adivinar y presentarte <b>CON ESTRATEGIA.</b></p></div>
  </div>
  <p class="bajada" data-enter="up" style="--i:2">Si te reconociste en alguna de estas situaciones, este servicio es para vos. No es una plantilla más. Es tu historia, contada para que se note.</p>
</div></section>
<section class="resultados bloque ola borde-recto" id="resultados"><div class="wrap">
  <h2 class="centro" data-enter="side" style="--i:0">LO QUE VAS A TENER <span class="papel oro ligero">EN 48 HORAS</span></h2>
  <p class="centro bajada" data-enter="up" style="--i:1">Listo para postularte desde el primer día.</p>
  <ul class="lista"><li data-enter="up" style="--i:0"><img class="art punto" width="120" height="120" alt="" src="assets/recortes/ojo-b.svg"><span>Un análisis completo de tu perfil profesional.</span></li><li data-enter="up" style="--i:1"><img class="art punto" width="120" height="120" alt="" src="assets/recortes/cv-b.svg"><span>Una redacción estratégica, con tus logros en primer plano.</span></li><li data-enter="up" style="--i:2"><img class="art punto" width="120" height="120" alt="" src="assets/recortes/compu-b.svg"><span>Un formato optimizado para los sistemas de filtrado (ATS).</span></li><li data-enter="up" style="--i:3"><img class="art punto" width="120" height="120" alt="" src="assets/recortes/correo-b.svg"><span>Tu archivo en PDF y en versión editable.</span></li></ul>
</div></section>

<section class="faq bloque"><div class="wrap centro">
      <h2 data-enter="side" style="--i:0"><span class="papel naranja vaivén">PREGUNTAS</span> <span class="papel vino ligero">FRECUENTES</span></h2>
      
      <div class="preguntas"><details data-enter="up" style="--i:1"><summary>¿En cuánto tiempo lo recibo?</summary><p>En 48 horas, para que puedas postularte cuanto antes.</p></details><details data-enter="up" style="--i:2"><summary>¿En qué formato me llega?</summary><p>En PDF, para enviarlo, y en versión editable, para ajustarlo cuando quieras.</p></details><details data-enter="up" style="--i:3"><summary>¿Cómo empezamos?</summary><p>Escribime por WhatsApp y te cuento qué necesito para arrancar.</p></details></div>
    </div></section>
<section class="cierre bloque ola rayas"><div class="wrap centro">
  <h2 data-enter="side" style="--i:0">TU PRÓXIMA POSTULACIÓN <br><span class="papel vino vaivén">EMPIEZA ACÁ</span></h2>
  <strong class="precio" data-enter="up">$65.000</strong>
  <a class="boton grande burdeos" data-enter="up" style="--i:2" href="https://wa.me/5491173597166" target="_blank" rel="noopener noreferrer">Quiero mi CV</a>
  <p data-enter="up" style="--i:3">Te respondo personalmente por WhatsApp.</p>
</div></section>
</main>

`);

// blog
pagina("blog", String.raw`<!doctype html>
<html lang="es-AR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#972642">
  <title>Blog de Sol Orellana · Coach laboral | CV, LinkedIn y entrevistas de trabajo</title>
  <meta name="description" content="Novedades del mercado y estrategias para profesionales con experiencia. CV profesional, búsqueda laboral personalizada, LinkedIn y entrevistas de trabajo con tu coach laboral.">
  <link rel="canonical" href="https://solorellana-queridoempleo.vercel.app/blog">
  <meta property="og:url" content="https://solorellana-queridoempleo.vercel.app/blog">
  <meta property="og:locale" content="es_AR">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Sol Orellana">
  <meta property="og:title" content="Blog de Sol Orellana · Coach laboral | CV, LinkedIn y entrevistas de trabajo">
  <meta property="og:description" content="Novedades del mercado y estrategias para profesionales con experiencia. CV profesional, búsqueda laboral personalizada, LinkedIn y entrevistas de trabajo con tu coach laboral.">
  <link rel="icon" href="assets/recortes/ojo.svg" type="image/svg+xml">
  <link rel="preload" href="assets/fonts/figtree.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="assets/fonts/courgette.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="assets/estilo.css?v=3">
  <script src="assets/sitio.js?v=3" defer></script>
</head>
<body id="arriba" class="pag-blog">
<header class="top">
    <div class="wrap barra">
      <a class="marca logo-letra" href="index.html" aria-label="Sol Orellana, inicio"><span aria-hidden="true">sol</span><svg class="estrellita" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.5 14.6 8.6 22.2 9 16.3 13.7 18.4 21 12 16.8 5.6 21 7.7 13.7 1.8 9 9.4 8.6Z"/></svg><span aria-hidden="true">orellana</span></a>
      <nav aria-label="Menú principal" class="navegacion"><a href="index.html">Inicio</a><a href="conoceme.html">Conóceme</a><a href="servicios.html">Servicios</a><a href="blog.html" aria-current="page">Blog</a><a href="contacto.html">Contacto</a></nav>
      <details class="movil"><summary aria-label="Menú"><span></span></summary>
        <nav aria-label="Menú principal para celular"><a href="index.html">Inicio</a><a href="conoceme.html">Conóceme</a><a href="servicios.html">Servicios</a><a href="blog.html" aria-current="page">Blog</a><a href="contacto.html">Contacto</a></nav>
      </details>
    </div>
</header>
<main id="contenido">
<section class="novedades bloque solo-blog">
  <div class="wrap centro">
    <div class="titulo-blog"><h1 data-enter="side" style="--i:0">NOVEDADES DEL MERCADO <br>Y ESTRATEGIAS PARA <br><span class="papel naranja vaivén">PROFESIONALES CON EXPERIENCIA</span></h1><img class="art globo-blog" data-enter="pop" style="--i:3" width="120" height="120" alt="" src="assets/recortes/cafe-b.svg"></div>
    <div class="notas"><article class="tarjeta-blog" data-enter="photo" style="--i:1">
        <a class="portada-post" href="hola-soy-sol.html" aria-label="Hola, soy Sol"><div class="foto foto-blog" data-enter="photo" style="--i:1" data-foto="blog">
    <div class="imagen-sol"><div class="muestra-foto"><svg class="camara" viewBox="0 0 90 72" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M13 16h14l5-9h25l6 9h13c6 0 9 3 9 9v31q0 9-9 9H14q-9 0-9-9V25q0-9 8-9Z"/><circle cx="45" cy="39" r="16"/><path d="M36 38q1-6 7-7m26-6h5M14 10h6"/></svg><span>Foto de Sol</span></div></div>
    </div></a>
        <div class="texto-post"><h3><a href="hola-soy-sol.html">Hola, soy Sol</a></h3>
        <p>Como reclutadora, paso los días mirando perfiles ajenos. Ya era hora de ordenar el mío…</p>
        <p class="fecha">Por Sol Orellana</p>
        <a class="boton chico" data-enter="up" style="--i:2" href="hola-soy-sol.html">Leer artículo</a></div>
    </article></div>
  </div>
</section>
</main>

`);

// hola-soy-sol
pagina("hola-soy-sol", String.raw`<!doctype html>
<html lang="es-AR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#972642">
  <title>Hola, soy Sol · Sol Orellana, coach laboral y reclutadora IT</title>
  <meta name="description" content="Sol Orellana, coach laboral para profesionales con experiencia. Conocé Querido Empleo, la búsqueda laboral personalizada, el CV profesional, LinkedIn y las entrevistas de trabajo.">
  <link rel="canonical" href="https://solorellana-queridoempleo.vercel.app/hola-soy-sol">
  <meta property="og:url" content="https://solorellana-queridoempleo.vercel.app/hola-soy-sol">
  <meta property="og:locale" content="es_AR">
  <meta property="og:type" content="article">
  <meta property="og:site_name" content="Sol Orellana">
  <meta property="og:title" content="Hola, soy Sol · Sol Orellana, coach laboral y reclutadora IT">
  <meta property="og:description" content="Sol Orellana, coach laboral para profesionales con experiencia. Conocé Querido Empleo, la búsqueda laboral personalizada, el CV profesional, LinkedIn y las entrevistas de trabajo.">
  <link rel="icon" href="assets/recortes/ojo.svg" type="image/svg+xml">
  <link rel="preload" href="assets/fonts/figtree.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="assets/fonts/courgette.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="assets/estilo.css?v=3">
  <script src="assets/sitio.js?v=3" defer></script>
</head>
<body id="arriba" class="pag-hola-soy-sol">
<header class="top">
    <div class="wrap barra">
      <a class="marca logo-letra" href="index.html" aria-label="Sol Orellana, inicio"><span aria-hidden="true">sol</span><svg class="estrellita" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.5 14.6 8.6 22.2 9 16.3 13.7 18.4 21 12 16.8 5.6 21 7.7 13.7 1.8 9 9.4 8.6Z"/></svg><span aria-hidden="true">orellana</span></a>
      <nav aria-label="Menú principal" class="navegacion"><a href="index.html">Inicio</a><a href="conoceme.html">Conóceme</a><a href="servicios.html">Servicios</a><a href="blog.html" aria-current="location">Blog</a><a href="contacto.html">Contacto</a></nav>
      <details class="movil"><summary aria-label="Menú"><span></span></summary>
        <nav aria-label="Menú principal para celular"><a href="index.html">Inicio</a><a href="conoceme.html">Conóceme</a><a href="servicios.html">Servicios</a><a href="blog.html" aria-current="location">Blog</a><a href="contacto.html">Contacto</a></nav>
      </details>
    </div>
</header>
<main id="contenido">

<article class="lectura bloque">
 <div class="wrap">
  <header class="centro">
   <h1 data-enter="side" style="--i:0"><span class="papel naranja vaivén">Hola, soy Sol</span></h1>
   <p class="fecha" data-enter="up" style="--i:1">Por Sol Orellana</p>
  </header>
  <div class="foto foto-articulo" data-enter="photo" style="--i:1" data-foto="articulo">
    <div class="imagen-sol"><div class="muestra-foto"><svg class="camara" viewBox="0 0 90 72" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M13 16h14l5-9h25l6 9h13c6 0 9 3 9 9v31q0 9-9 9H14q-9 0-9-9V25q0-9 8-9Z"/><circle cx="45" cy="39" r="16"/><path d="M36 38q1-6 7-7m26-6h5M14 10h6"/></svg><span>Foto de Sol</span></div></div>
    </div>
  <div class="texto-articulo">
    <p data-enter="up">Como reclutadora, paso los días mirando perfiles ajenos. Ya era hora de ordenar el mío.</p>
    <p data-enter="up">Soy Sol Orellana y trabajo en Recursos Humanos hace más de tres años. Hoy soy reclutadora IT: leo CV y entrevisto candidatos. Y con Querido Empleo asesoro a profesionales con experiencia en su búsqueda laboral. Lo que aprendo eligiendo candidatos lo uso para ayudarte a que te elijan.</p>
    <p data-enter="up">Todos los días me cruzo con personas con mucha experiencia que no logran mostrar lo que valen. Por eso hago esto: para acompañarte a descubrir tu valor y a comunicarlo, y que encuentres un trabajo en el que te sientas en tu lugar.</p>
    <p data-enter="up">En esta web vas a encontrar mis dos servicios. Si querés trabajar conmigo tu búsqueda laboral de principio a fin, está el <a href="programa-integral.html">programa integral</a>. Si lo que necesitás es solo un CV nuevo, está el servicio de <a href="cv-profesional.html">CV profesional</a>. Y en el <a href="blog.html">blog</a> comparto novedades del mercado y estrategias para tu búsqueda.</p>
    <p data-enter="up">Un dato: si me seguís en <a href="https://www.linkedin.com/in/solabrilorellana-reclutamiento-y-selecci%C3%B3n/" target="_blank" rel="noopener noreferrer">LinkedIn</a>, ya sabés que Homero Simpson es parte de mi equipo de contenido. Gracias por leer hasta acá. Recorré la web y, si hay un tema que te gustaría que trate en el blog, <a href="contacto.html">escribime</a>.</p>
    <p data-enter="up">Te leo.</p>
    <p class="script" data-enter="up">Sol</p>
  </div>
 </div>
</article>
</main>

`);

// contacto
pagina("contacto", String.raw`<!doctype html>
<html lang="es-AR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#972642">
  <title>Contacto · Sol Orellana, coach laboral para profesionales con experiencia</title>
  <meta name="description" content="Hablá con Sol Orellana, coach laboral para profesionales con experiencia. Consultas de búsqueda laboral personalizada, CV profesional, LinkedIn y entrevistas de trabajo.">
  <link rel="canonical" href="https://solorellana-queridoempleo.vercel.app/contacto">
  <meta property="og:url" content="https://solorellana-queridoempleo.vercel.app/contacto">
  <meta property="og:locale" content="es_AR">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Sol Orellana">
  <meta property="og:title" content="Contacto · Sol Orellana, coach laboral para profesionales con experiencia">
  <meta property="og:description" content="Hablá con Sol Orellana, coach laboral para profesionales con experiencia. Consultas de búsqueda laboral personalizada, CV profesional, LinkedIn y entrevistas de trabajo.">
  <link rel="icon" href="assets/recortes/ojo.svg" type="image/svg+xml">
  <link rel="preload" href="assets/fonts/figtree.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="assets/fonts/courgette.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="assets/estilo.css?v=3">
  <script src="assets/sitio.js?v=3" defer></script>
</head>
<body id="arriba" class="pag-contacto">
<header class="top">
    <div class="wrap barra">
      <a class="marca logo-letra" href="index.html" aria-label="Sol Orellana, inicio"><span aria-hidden="true">sol</span><svg class="estrellita" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.5 14.6 8.6 22.2 9 16.3 13.7 18.4 21 12 16.8 5.6 21 7.7 13.7 1.8 9 9.4 8.6Z"/></svg><span aria-hidden="true">orellana</span></a>
      <nav aria-label="Menú principal" class="navegacion"><a href="index.html">Inicio</a><a href="conoceme.html">Conóceme</a><a href="servicios.html">Servicios</a><a href="blog.html">Blog</a><a href="contacto.html" aria-current="page">Contacto</a></nav>
      <details class="movil"><summary aria-label="Menú"><span></span></summary>
        <nav aria-label="Menú principal para celular"><a href="index.html">Inicio</a><a href="conoceme.html">Conóceme</a><a href="servicios.html">Servicios</a><a href="blog.html">Blog</a><a href="contacto.html" aria-current="page">Contacto</a></nav>
      </details>
    </div>
</header>
<main id="contenido">

<section class="contactame grilla">
  <div class="wrap centro"><div class="letrero">
    <h1 data-enter="side" style="--i:0"><span class="papel naranja vaivén">CONTACTAME</span></h1>
    <img class="art tel-contacto" data-enter="pop" style="--i:2" width="120" height="120" alt="" src="assets/recortes/telefono.svg">
  </div></div>
</section>
<section class="contacto bloque ola"><div class="wrap centro">
  <h2 data-enter="side" style="--i:0">¿HABLAMOS DE TU <span class="script">búsqueda?</span></h2>
  <p class="bajada" data-enter="up" style="--i:1">Si tenés una duda, una propuesta o querés empezar, escribime por donde te quede más cómodo. Voy a estar feliz de leerte.</p>
  <div class="contacto-links">
    <a class="boton " data-enter="up" style="--i:2" href="https://wa.me/5491173597166" target="_blank" rel="noopener noreferrer"><svg aria-hidden="true" class="social" viewBox="0 0 24 24" fill="currentColor"><path fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="1.9" d="M4.3 17A9.45 9.45 0 1 1 7.7 20.2L2.4 21.7Z"/><path d="M7 7.3q1-1.3 2.2-.7l1.3 3.1-1 1.4q1.1 2.6 3.9 3.6l1.5-1.5 3 1.6q0 2.2-2.7 2.9Q10.2 17 7.2 12.2 5.4 9.6 7 7.3"/></svg>WhatsApp</a>
    <a class="boton verde" data-enter="up" style="--i:3" href="https://www.linkedin.com/in/solabrilorellana-reclutamiento-y-selecci%C3%B3n/" target="_blank" rel="noopener noreferrer"><svg aria-hidden="true" class="social" viewBox="0 0 24 24" fill="currentColor"><circle cx="5.4" cy="5" r="2.1"/><path d="M3.4 9h4v12h-4zM10 9h3.8v1.7Q15 8.6 17.7 8.6Q22 8.6 22 14v7h-4v-6.8q0-2.3-1.9-2.3-2.2 0-2.2 2.5V21H10Z"/></svg>LinkedIn</a>
    <a class="boton burdeos" data-enter="up" style="--i:4" href="https://www.instagram.com/queridoempleo/" target="_blank" rel="noopener noreferrer"><svg aria-hidden="true" class="social" viewBox="0 0 24 24" fill="currentColor"><g fill="none" stroke="currentColor" stroke-width="2.2"><rect x="2.5" y="2.5" width="19" height="19" rx="5.5"/><circle cx="12" cy="12" r="4.5"/></g><circle cx="18" cy="6.2" r="1.3"/></svg>Instagram (@queridoempleo)</a>
  </div>
</div></section>
</main>

`);

// politicas-de-privacidad
pagina("politicas-de-privacidad", String.raw`<!doctype html>
<html lang="es-AR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#972642">
  <title>Políticas de privacidad · Sol Orellana</title>
  <meta name="description" content="Políticas de privacidad de Sol Orellana.">
  <link rel="canonical" href="https://solorellana-queridoempleo.vercel.app/politicas-de-privacidad">
  <meta property="og:url" content="https://solorellana-queridoempleo.vercel.app/politicas-de-privacidad">
  <meta name="robots" content="noindex,follow">
  <meta property="og:locale" content="es_AR">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Sol Orellana">
  <meta property="og:title" content="Políticas de privacidad · Sol Orellana">
  <meta property="og:description" content="Políticas de privacidad de Sol Orellana.">
  <link rel="icon" href="assets/recortes/ojo.svg" type="image/svg+xml">
  <link rel="preload" href="assets/fonts/figtree.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="assets/fonts/courgette.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="assets/estilo.css?v=3">
  <script src="assets/sitio.js?v=3" defer></script>
</head>
<body id="arriba" class="pag-politicas-de-privacidad">
<header class="top">
    <div class="wrap barra">
      <a class="marca logo-letra" href="index.html" aria-label="Sol Orellana, inicio"><span aria-hidden="true">sol</span><svg class="estrellita" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.5 14.6 8.6 22.2 9 16.3 13.7 18.4 21 12 16.8 5.6 21 7.7 13.7 1.8 9 9.4 8.6Z"/></svg><span aria-hidden="true">orellana</span></a>
      <nav aria-label="Menú principal" class="navegacion"><a href="index.html">Inicio</a><a href="conoceme.html">Conóceme</a><a href="servicios.html">Servicios</a><a href="blog.html">Blog</a><a href="contacto.html">Contacto</a></nav>
      <details class="movil"><summary aria-label="Menú"><span></span></summary>
        <nav aria-label="Menú principal para celular"><a href="index.html">Inicio</a><a href="conoceme.html">Conóceme</a><a href="servicios.html">Servicios</a><a href="blog.html">Blog</a><a href="contacto.html">Contacto</a></nav>
      </details>
    </div>
</header>
<main id="contenido">

<section class="politicas bloque"><div class="wrap centro">
  <h1 data-enter="side" style="--i:0"><span class="papel vino vaivén">Políticas de privacidad</span></h1>
  <p class="bajada">[completar]</p>
</div></section>
</main>

`);

// assets/sitio.js
publicar("assets/sitio.js", String.raw`(() => {
  'use strict';
  const all = selector => [...document.querySelectorAll(selector)];
  const menu = document.querySelector('.movil');
  if (menu) {
    document.addEventListener('click', event => {
      if (!menu.contains(event.target) || event.target.closest('a')) menu.open = false;
    });
    document.addEventListener('focusin', event => {
      if (!menu.contains(event.target)) menu.open = false;
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && menu.open) {
        menu.open = false;
        menu.querySelector('summary').focus();
      }
    });
    matchMedia('(max-width: 48rem)').addEventListener('change', () => { menu.open = false; });
  }

  // Cada tarjeta funciona con mouse, pantalla táctil y teclado.
  let openCard = null;
  all('.tarjeta-giro').forEach(button => {
    const face = button.querySelector('.cara');
    const back = button.querySelector('.dorso');
    function show(open) {
      if (open && openCard && openCard !== show) openCard(false);
      if (open) openCard = show;
      else if (openCard === show) openCard = null;
      button.setAttribute('aria-expanded', String(open));
      button.setAttribute('aria-label', open ? back.textContent : face.textContent);
      face.setAttribute('aria-hidden', String(open));
      back.setAttribute('aria-hidden', String(!open));
    }
    show(false);
    button.parentElement.addEventListener('pointerenter', e => {if (e.pointerType === 'mouse') show(true);});
    button.parentElement.addEventListener('pointerleave', e => {if (e.pointerType === 'mouse') show(false);});
    button.addEventListener('click', () => show(button.getAttribute('aria-expanded') !== 'true'));
    button.addEventListener('keydown', e => {if (e.key === 'Escape') show(false);});
    button.addEventListener('blur', () => show(false));
  });

  document.addEventListener('pointerdown', event => {
    if (openCard && !event.target.closest('.tarjeta-giro')) openCard(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && openCard) openCard(false);
  });

  // Comparativa privada. Solo se abre al ir al ancla #firmas.
  const choices = all('[data-firma]');
  function firma(v) {
    if (!['a','b','c'].includes(v)) return;
    const pieFirma = document.querySelector('.pie .firma');
    if (pieFirma) pieFirma.className = 'firma firma-' + v;
    choices.forEach(element => element.setAttribute('aria-pressed', String(element.dataset.firma === v)));
  }
  try { firma(localStorage.getItem('sol-firma')); } catch {}
  choices.forEach(element => element.addEventListener('click', () => {
    const choice = element.dataset.firma;
    firma(choice);
    try { localStorage.setItem('sol-firma', choice); } catch {}
  }));

  // La guía deja la plantilla y el proveedor de correo pendientes de confirmación.
  document.querySelector('#suscripcion')?.addEventListener('submit', e => e.preventDefault());

  // Las animaciones se añaden a contenido que ya es visible, nunca se oculta por defecto.
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const format = new Intl.NumberFormat('es-AR');
  function counter(node) {
    const field = node.querySelector('.numeros strong');
    if (!field) return;
    const label = field.firstChild;
    const final = label.nodeValue;
    const match = final.match(/^(\+?[\d.]+)(.*)$/);
    if (!match) return;
    const total = Number(match[1].replace(/[+.]/g, ''));
    if (!(total > 0)) return;
    const prefix = final.startsWith('+') ? '+' : '';
    const start = performance.now() + (Number(node.style.getPropertyValue('--i')) || 0) * 85;
    const duration = total > 10 ? 1050 : 700;
    function update(time) {
      const progress = Math.min(1, Math.max(0, (time - start) / duration));
      if (progress === 1 || reduced.matches || document.hidden) {
        label.nodeValue = final;
        return;
      }
      const value = Math.max(1, Math.floor(total * (1 - Math.pow(1 - progress, 3))));
      label.nodeValue = prefix + format.format(value) + match[2];
      requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }
  const reveal = new IntersectionObserver(items => {
    for (const item of items) {
      if (!item.isIntersecting) continue;
      const node = item.target;
      reveal.unobserve(node);
      if (item.boundingClientRect.top < 0 || reduced.matches) continue;
      if (node.parentElement.classList.contains('numeros')) counter(node);
      node.classList.add('entra');
      function finish(event) {
        if (event.target !== node || event.pseudoElement) return;
        node.classList.remove('entra');
        node.removeEventListener('animationend', finish);
      }
      node.addEventListener('animationend', finish);
    }
  }, {rootMargin:'0px 0px 4% 0px',threshold:0});
  all('[data-enter]').forEach(element => reveal.observe(element));
})();
`);

// robots.txt
publicar("robots.txt", String.raw`User-agent: *
Allow: /
Sitemap: https://solorellana-queridoempleo.vercel.app/sitemap.xml
`);

// sitemap.xml
publicar("sitemap.xml", String.raw`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://solorellana-queridoempleo.vercel.app/</loc></url>
  <url><loc>https://solorellana-queridoempleo.vercel.app/blog</loc></url>
  <url><loc>https://solorellana-queridoempleo.vercel.app/conoceme</loc></url>
  <url><loc>https://solorellana-queridoempleo.vercel.app/contacto</loc></url>
  <url><loc>https://solorellana-queridoempleo.vercel.app/cv-profesional</loc></url>
  <url><loc>https://solorellana-queridoempleo.vercel.app/hola-soy-sol</loc></url>
  <url><loc>https://solorellana-queridoempleo.vercel.app/programa-integral</loc></url>
  <url><loc>https://solorellana-queridoempleo.vercel.app/servicios</loc></url>
</urlset>
`);

console.log("Web de Sol Orellana generada en dist/");
