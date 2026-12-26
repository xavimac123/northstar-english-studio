# Instalar Northstar en el celular

Este paquete contiene una aplicación web instalable. Necesita una dirección
HTTPS para instalarse y guardar los archivos para uso sin conexión. Aún no está
publicada en Internet. No subas copias JSON con datos de alumnos a un sitio público.

## Publicar desde una computadora con GitHub Pages

1. Descomprime el ZIP. Mantén juntos index.html, sw.js, manifest.webmanifest,
   los tres iconos PNG y .nojekyll.
2. En GitHub crea un repositorio para Northstar y sube esos archivos a la raíz.
   No incluyas tus copias de seguridad. GitHub Pages puede ser público incluso
   cuando el repositorio es privado.
3. En Settings > Pages, elige Deploy from a branch y selecciona la rama main
   y la carpeta / (root). Guarda y espera a que aparezca la dirección HTTPS.
4. Abre esa dirección en el celular con conexión a Internet.

Guía oficial https://docs.github.com/en/pages/quickstart

También puedes usar cualquier alojamiento de sitios estáticos que sirva HTTPS.

## Android

En Chrome abre la dirección HTTPS. En el menú ⋮ busca Instalar aplicación,
Instalar y crear acceso directo o Añadir a pantalla de inicio. Confirma la
instalación. Los nombres pueden variar según la versión.
https://support.google.com/chrome/answer/9658361?co=GENIE.Platform%3DAndroid

## iPhone

En Safari abre la dirección HTTPS. Pulsa Compartir > Añadir a pantalla de inicio.
Si aparece, activa Abrir como app web y pulsa Añadir.
https://support.apple.com/guide/iphone/iph42ab2f3a7/ios

Abre la app una vez con conexión y espera a que termine de cargar. Después el
contenido local puede usarse sin conexión. Los enlaces externos y algunas voces
requieren Internet. La disponibilidad de voces UK y US depende del dispositivo.

## Registros y diccionario

En la versión anterior abre Datos y copias > Descargar copia JSON. En la nueva
usa Restaurar copia de Northstar. Los registros se guardan por navegador y
dirección del sitio. La restauración reemplaza los registros existentes tras
confirmarlo. Guarda las copias de forma privada.

El catálogo Northstar 3000/5000 está disponible de inmediato y se ordena por
frecuencia. Para revisar las listas oficiales Oxford, abre el PDF oficial desde
la pestaña Oxford correspondiente, guárdalo e impórtalo. Las listas Oxford son
distintas del catálogo Northstar. La importación se realiza localmente.

Los avisos de fuentes y licencias se encuentran en Northstar-licencias.txt y
en Diccionario > Fuentes y licencias del diccionario.

## Tema y sincronización con Google Drive

El selector Tema ofrece Sistema, Claro y Oscuro. La opción Sistema sigue la
preferencia visual del dispositivo. Nori es la mascota de los espacios Adult y KIDS.

GitHub Pages publica la aplicación. Para usar tu Drive existente, instala Drive
para ordenadores desde https://support.google.com/drive/answer/10838124

1. Abre Northstar en Chrome de escritorio. En Datos y copias, crea el archivo
   dentro de Mi unidad o vincula uno existente. Northstar revisa y guarda el
   archivo mientras está abierto. Drive para ordenadores sincroniza la carpeta.
2. En el celular, descarga o selecciona el archivo desde Drive en Importar y
   combinar. Si el selector no muestra Drive, descarga el archivo primero.
3. Tras estudiar en el celular, comparte una copia a Drive o descárgala y súbela.
   En la PC importa esa copia desde Northstar. Si está vinculada, la PC guarda
   la combinación en el archivo original. Las copias móviles tienen fecha para
   distinguirlas. Espera a que Drive termine de sincronizar.

El celular requiere importar y compartir manualmente. La aplicación no accede
directamente a tu cuenta de Google ni necesita un proyecto de Google Cloud.
Si hay cambios incompatibles, Northstar se detiene para que elijas qué conservar.
Mantén los registros de alumnos en una ubicación privada y conserva una copia
de respaldo antes de resolver conflictos.
