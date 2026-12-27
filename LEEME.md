# Northstar

App web para dos cosas: preparar el examen Cambridge B2 First y llevar el registro de las clases de inglés de tus hijos en casa. No usa servidor: los datos quedan en el navegador de cada dispositivo.

## Publicar

GitHub Pages sirve la rama `main` desde la raíz. Al subir cambios, sube carpetas completas y aumenta `VERSION` en `sw.js` para que los celulares reciban la actualización.

No subas copias de seguridad a este repositorio: es público y las copias llevan los nombres de tus hijos.

## Dónde está cada cosa

| Archivo | Contenido |
| --- | --- |
| `js/content-exam.js` | Use of English, Reading, Writing, Speaking, escala de puntuación y enlaces |
| `js/content-exam2.js`, `js/exam-index.js` | Más Use of English y Reading; índice de todos los conjuntos |
| `js/listening.js`, `js/listening2.js` y `audio/l*.mp3` | Listening, con guion y respuestas |
| `js/content-learn.js` y `audio/p-*`, `v-*`, `s-*` | Gramática, phrasal verbs, vocabulario y pronunciación |
| `js/content-tech.js` | Técnica de examen y logros según el MCER |
| `js/learn.js` | Pantallas de Aprender y simulacro |
| `data/words.json` | Lista de palabras por nivel |
| `js/content-cards.js` | Tarjetas de repaso |
| `js/content-kids.js` y `audio/k*.mp3` | 36 lecciones para niños. No cambies su número: los registros de clase lo usan |
| `js/content-units.js` y `audio/c*.mp3` | 18 unidades: orden, objetivos, cuentos originales, sonidos, enlaces e investigaciones |
| `js/content-verbs.js`, `js/verbs.js` y `audio/pv-*`, `d-*`, `iv-*` | Phrasal verbs, frases del día a día y verbos irregulares |
| `js/method.js` | Qué evidencia respalda cada decisión y sus límites |
| `js/adult.js`, `js/kids.js` | Pantallas |
| `js/store.js` | Guardado, combinación de copias y migración de la versión anterior |
| `css/app.css` | Diseño |

## Probar en la computadora

`python -m http.server` en esta carpeta y abre `http://localhost:8000`. Abrir `index.html` con doble clic no funciona.

## Aviso

Los ejercicios son originales y siguen el formato del examen, pero no son de Cambridge. Las conversiones de puntos usan la guía oficial de Cambridge para exámenes de práctica.

Las canciones y cuentos externos solo se enlazan: son de LearnEnglish Kids, del British Council. Cambridge y el British Council no participan en esta app.

`js/decks.js` y `js/apkg.js` abren mazos de Anki en el dispositivo. No subas archivos `.apkg` a este repositorio: es público y esos mazos tienen sus propios derechos.

## Sincronización
`js/cloud.js` combina los datos de cada dispositivo con la cuenta de Google del dueño, en Firestore. `js/config.js` lleva la configuración pública de Firebase, que no es una clave secreta. Quien protege los datos son las reglas de `firestore.rules`: en la consola solo aceptan el correo del dueño. No escribas ese correo en este repositorio. Los mazos importados se suben a esa cuenta privada desde la pantalla de cada mazo, nunca al repositorio.

## Ayudas de estudio
`js/help.js` pone la finalidad y las instrucciones de cada ejercicio, las pistas del segundo intento, el modo «Como en el examen» y la ventana de los phrasal verbs. Los datos están en `js/content-help.js`: `PV` (phrasals de cada texto), `EV` (la frase que prueba cada respuesta) y `SPM` (respuestas modelo de Speaking, con audio `sm-1` a `sm-4`). Si cambias un texto, revisa que esas frases sigan apareciendo igual.
