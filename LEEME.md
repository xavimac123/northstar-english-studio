# Northstar

App web para dos cosas: preparar el examen Cambridge B2 First y llevar el registro de las clases de inglés de tus hijos en casa. No usa servidor: los datos quedan en el navegador de cada dispositivo.

## Publicar

GitHub Pages sirve la rama `main` desde la raíz. Al subir cambios, sube carpetas completas y aumenta el número de `version.js` para que los equipos reciban la actualización. `js/update.js` la busca al abrir, al volver a la app y cada 15 minutos; avisa con un botón, sincroniza y recarga. Si no se pulsa, se aplica al cambiar de pantalla.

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
| Archivo | Qué hace |
| --- | --- |
| `js/help.js` | Finalidad e instrucciones, pistas del segundo intento, modo «Como en el examen» y ventana de los phrasal verbs |
| `js/content-help.js` | `EV` (la frase que prueba cada respuesta) y `SPM` (respuestas modelo de Speaking, con audio `sm-1` a `sm-4`) |
| `js/content-pv.js` | `PV`: phrasals, verbos con preposición y expresiones de cada texto. `PVG`: los que son la respuesta de un hueco. `PVX` y `PVEN`: significado en español y en inglés |
| `js/dict.js`, `data/dict.json` | Diccionario al tocar una palabra: significado, tiempo o forma en esa frase y pronunciación británica |
| `js/results.js` | Etapas de cada parte, por qué falla cada respuesta y página de control de errores |
| `js/content-why.js` | `WRONG` (por qué no vale cada opción), `TIPS` (consejos por etapa) y `LEVEL` (dificultad relativa de cada texto) |

`data/dict.json` guarda el análisis de cada palabra junto a sus dos vecinas de cada lado. Si cambias un texto, las palabras nuevas o movidas usarán el análisis general y habrá que generar el archivo otra vez. Revisa también que las frases de `PV`, `EV` y las opciones de `WRONG` sigan apareciendo igual.

## Diccionario y repaso de errores
| Archivo | Qué hace |
| --- | --- |
| `js/lexicon.js` | Sección Diccionario: búsqueda en inglés y español, ficha, nota propia y ventana sobre los ejercicios |
| `data/d1/` | Base de datos: `index.json` (lista de entradas) y un archivo por letra inicial. Se guarda sola para usarla sin conexión |
| `js/errors.js` | Tarjetas de error por área (gramática, sintaxis, vocabulario, redacción, lectura y escucha) y diagnóstico del reverso |

Si cambias los datos del diccionario, usa una carpeta nueva (`data/d2/`) y actualiza `DIR` en `js/lexicon.js`: los archivos de `data/` quedan guardados en cada equipo y no se vuelven a descargar.

## Decir frases
| Archivo | Qué hace |
| --- | --- |
| `js/say.js` | Pantallas: frases en tres formas, acento de palabra, entonación y uniones |
| `js/content-say.js` | Frases, tabla de acentos, tiempos y curvas medidas en los audios `audio/f-*`, `ac-*`, `to-*`, `fo-*`, `lk-*` (us y uk) |
| `js/content-tone.js` | Reglas y explicaciones |
| `js/voice.js` | Compara tu grabación con el modelo dentro del equipo: pausas, ritmo, altura de la voz y golpe principal |
| `js/scorer.js` | Transcripción del navegador y conexión opcional con un evaluador externo |

### Añadir Azure más adelante
1. Crea un recurso de Azure Speech y un servidor propio (por ejemplo, una función en la nube) que guarde la clave. La clave no puede ir en esta app: el repositorio es público.
2. El servidor recibe un POST con `audio` (WAV, 16 kHz, mono), `text` y `lang` (`en-US` o `en-GB`), llama a Pronunciation Assessment y devuelve la respuesta de Azure tal cual, o `{accuracy, fluency, completeness, prosody, words:[{word, score, error}]}`. Debe comprobar quién llama y permitir solo el origen de esta app.
3. Escribe su dirección en `SPEECH.url`, en `js/config.js`. Aparecerá el botón «Evaluación detallada». Con la dirección vacía no se envía nada.

Cada frase empieza por el oído: se escribe lo que se oye y se señala por qué se escapó cada palabra. `SAY` guarda, además de los tiempos y la melodía: `gp` (grupo), `g` (grupos de sentido), `nus` (golpe de cada grupo), `rd` (cómo se reduce cada palabra, por acento), `va` (la parte que se cambia) y `src` (obra y año, si es una cita). Las citas son de obras de dominio público en Estados Unidos y las lee la voz sintética de la app; no hay audio de las películas.

## Gramática y diagnóstico
| Archivo | Qué hace |
| --- | --- |
| `js/content-gram.js` | `G2`: por regla, forma, cómo decidir, palabras pista, puntos, contraste con el español, truco, fuentes y dos preguntas de comprobación por punto |
| `js/gram.js` | Relaciona cada fallo con un punto de la regla (mapa `X` para Use of English), explica qué se escribió y qué hacía falta, y guarda los puntos pendientes |
| `js/content-tense.js` y `js/tense.js` | `TENSE`: los 12 tiempos con usos, línea de tiempo y práctica de la forma. `CON`: por qué se confunden los que se comparan. Las líneas se describen con marcas (punto, repetición, barra, en marcha, enlace) y se dibujan solas |

## Tabla de sonidos
| Archivo | Qué hace |
| --- | --- |
| `js/content-snd.js` | `SND`: cada sonido con su símbolo británico y estadounidense, palabras clave, cómo se hace, contraste con el español, grafías y con cuál se confunde. También los tiempos de `audio/ph-uk` y `ph-us` |
| `js/sound.js` | Ventana flotante, página `#/sonidos/tabla`, búsqueda de una palabra o expresión y apertura al tocar cualquier transcripción (clase `ipa`) |

## Precisión y fuentes
| Archivo | Qué hace |
| --- | --- |
| `js/content-fix.js` | 48 correcciones y 8 decisiones de párrafo. Frases propias; cada regla lleva la entrada y la página que la respalda |
| `js/fix.js` | Pantallas de `#/afinar` |
| `js/method.js` | `SRC` (qué aporta y qué no cada libro) y `LIM` (lo que la app no puede garantizar) |

Los libros son del dueño y tienen derechos: no subas sus PDF ni copies sus frases o ejercicios a este repositorio, que es público.

## Complementos: novelas, expresiones e inglés jurídico
| Archivo | Qué hace |
| --- | --- |
| `js/reader.js` | `#/leer`: abre un `.epub` en el equipo, lo parte en tramos, elige vocabulario, marca expresiones y arma la práctica |
| `js/content-expr.js` | `EXPR` (expresiones e idioms, con el patrón que las encuentra) y `NARR` (phrasal verbs de narración) |
| `js/content-law.js`, `js/law.js` | Inglés jurídico (`#/juridico`) y páginas de expresiones (`#/expresiones`) |
| `js/content-src.js` | Unidad de los libros «in Use» donde se amplía cada expresión |

El texto de los libros se guarda en IndexedDB (`book-…`) y, con la sesión iniciada, comprimido en la cuenta privada del dueño (`users/{uid}/m/book-…`). Sube y baja solo, después de cada sincronización. En `S.books` van título, capítulos, avance, resúmenes y la marca `nube`. No subas archivos `.epub` a este repositorio.

## Objetivo de cada ejercicio, panel y tipos de examen
| Archivo | Qué hace |
| --- | --- |
| `js/content-focus.js` | `AIM`: qué se evalúa y por qué se practica así, por parte. `FOCUS`: una letra por pregunta (ver `KIND`), que se muestra al corregir. Los demás ejercicios lo llevan en `TASK`, en `content-help.js` |
| `js/content-pv.js` | Marcas de los textos. Tipos en `PVX`: `p` phrasal verb, `v` verbo con preposición, `c` colocación, `x` expresión. La marca debe aparecer tal cual en el texto |
| `js/panel.js` | Cielo de habilidades, regla de nivel, evolución de doce semanas, intentos por parte y calendario. Las animaciones respetan «reducir movimiento» |
| `js/content-exams.js`, `js/exams.js` | `#/examenes`: comparación de exámenes con sus fuentes. Los datos cambian: revisa la fecha del pie |

## Biblia y teología
| Archivo | Qué hace |
| --- | --- |
| `data/b1/*.json` | Textos de dominio público: Proverbios, Salmos y Romanos (King James), Isaac Watts y John Bunyan. Los genera `tools/biblia.py` a partir de los .epub. Si cambian, usa otra carpeta: el navegador los guarda |
| `data/b2` | Proverbios, Salmos y Romanos en la Berean Standard Bible (dominio público) y `tiempos.json`: segundo en que empieza cada versículo en cada grabación, del proyecto Bible Widget (Unlicense) |
| `js/vozbib.js` | Reproductor: las grabaciones se oyen desde openbible.com y archive.org, no se copian. La ESV no se incluye: sus condiciones no permiten guardar libros enteros |
| `js/content-biblia.js` | Libros, claves, palabras antiguas, cambios de significado, vocabulario y expresiones. `tools/citas.mjs` comprueba que cada cita bíblica sea literal |
| `js/antiguo.js` | Reconoce thou, hath, walketh… y da la forma actual |
| `js/biblia.js` | `#/biblia`. La lectura usa `js/reader.js`, con `APP` para los libros incluidos; en la cuenta solo se guarda el avance |

## Aprender por niveles
`js/ruta.js` dibuja `#/aprender`: cuatro etapas (`STAGES`) y sus áreas (`areas`). El avance sale de los resultados guardados: un bloque cuenta con 80 %, o 60 % en los ejercicios de examen, y todas las áreas pesan igual. Al añadir contenido, ponle `lv` (B1, B2 o C1) y aparecerá en su etapa. `#/aprender/prueba/base` y `/b2` son pruebas de gramática que dan por superada esa área.

La misma página tiene otras dos vistas: `#/aprender/cambridge` (lo que evalúa el examen) y `#/aprender/complementos`. Se recuerda la última. `js/art.js` guarda las ilustraciones, todas propias; las animaciones se apagan si el equipo pide reducir el movimiento.

## Dilo en inglés y lecturas guiadas
| Archivo | Qué hace |
| --- | --- |
| `js/content-dilo.js` | `DILO`: 10 historias de 8 frases `[español, inglés, otras formas, motivo]`, cada una con su regla (`r`). `VARIAS`: 8 palabras del español con varias en inglés, que se ven en `#/sinonimos/es-…` |
| `js/dilo.js` | `#/dilo`: tiempo por frase, respuesta con voz, autoevaluación y tarjetas de lo fallado |
| `js/content-lect.js` | `LECT`: 10 lecturas propias con preparación, verdadero/falso/no se dice y una tarea de destreza. `BC`: enlaces a las lecciones gratuitas del British Council; sus condiciones no permiten copiarlas ni adaptarlas, así que aquí solo se enlazan |
| `js/lect.js` | `#/lecturas` y la caja de lecciones del British Council |
| `js/content-escr.js`, `js/escr.js` | `#/escritura`: 9 modelos propios con tres tareas y, en `BCW`, los enlaces de Writing |
| `audio/v2`, `audio/v3` | Voces de estas frases. `js/bank.js` suma los índices de todas las carpetas de `DIRS` |

## Sinónimos
| Archivo | Qué hace |
| --- | --- |
| `js/content-syn.js` | `SYN`: grupos con el matiz de cada palabra, contrarios y aviso. `EQ`: equivalente y contrario de phrasal verbs y expresiones |
| `data/s1/syn.json` | Parejas de WordNet confirmadas por al menos un diccionario de sinónimos: `{palabra:{categoría:[[sinónimos],[contrarios]]}}`. Si cambia, usa una carpeta nueva y actualiza `FILE` |
| `js/syn.js` | `#/sinonimos`, bloque de la ficha del diccionario y filas de las ventanas al tocar una palabra |

En `js/content-law.js`, `ROUTE` ordena las unidades por nivel y `BOOKS` dice qué hacer con cada libro.

## Plan 2027 de las clases en casa
| Archivo | Qué hace |
| --- | --- |
| `js/content-plan.js` | `WEEKS`: 36 semanas, cada una `[unidad, parte]` o `'e'` (evaluación). `U27`: por unidad, libros y páginas, materiales, guion, error típico y enlace con otra materia. `PH` y `TRACK`: escalera de sonidos de A y B. `GAMES`, `TALK`, `EV`, `RUB` |
| `js/lamina.js` | 18 láminas originales en SVG con preguntas para A y B. Si mueves algo en el dibujo, revisa que las respuestas sigan siendo ciertas |
| `js/plan.js` | `#/k/plan`, `#/k/semana/N`, guía impresa, juegos (`#/k/juego/unidad/tipo`), sonidos y evaluaciones. Las fechas y semanas libres van en `settings.plan27`; una clase del plan guarda `ses:'semana-clase'` |

De los libros infantiles solo se cita título y página. No subas sus textos, dibujos ni audios.

## Lector con voz natural
| Archivo | Qué hace |
| --- | --- |
| `js/vozn.js` | Reproductor de los libros: resalta la frase y la palabra que suenan, repite, cambia la velocidad, guarda cada tramo y prepara capítulos. Las lecturas pasan a los otros equipos por la cuenta (`voz-libro-capítulo-tramo`, como mucho 80) |
| `js/vozw.js` | Crea el sonido en un proceso aparte. Con tarjeta gráfica (WebGPU) usa `voz1/gpu-*`; si no hay o falla la frase de control, `voz1/cpu-*`, con varios procesos a la vez. Ajusta ritmo, pausas y volumen |
| `js/fonemas.js` | De texto a sonidos: números, siglas, homógrafos («read», «live», «wound»), habla popular y nombres propios (`NOM`, para corregir uno que suene mal). `frases` corta sin romper «Mr.» ni «…», said» |
| `js/ogg.js` | Comprime a Opus |
| `voz1/`, `data/voz1/` | Modelo, voces, diccionarios y motor. Los prepara `tools/voz-modelo.py`. El navegador los guarda: si cambian, usa `voz2` |

Nunca subas al repositorio lecturas de libros con derechos: cada una se crea y se queda en los equipos y la cuenta del dueño.

## Voces de palabras y frases sueltas
| Archivo | Qué hace |
| --- | --- |
| `audio/v1/us`, `audio/v1/uk`, `audio/v1/index.json` | Palabras frecuentes del diccionario, formas irregulares, vocabulario y frases de Speaking. Voz neuronal Kokoro-82M (Apache 2.0), generada con `tools/voces.py` |
| `js/bank.js` | Busca el audio por el texto (`fid`), y pide a Wikcionario las grabaciones de personas de Wikimedia Commons. Estas no se copian al repositorio: se enlazan con autor y licencia |
| `js/content-model.js` | Una frase completa por cada comienzo de «Frases que suman» |

Orden al pulsar un altavoz: voz grabada de la app, persona real con ese acento (solo en el diccionario) y voz del dispositivo. El acento sale de `settings.acc`.

## Idioma de los menús
`js/i18n.js` traduce al inglés lo que la app ya pintó en español, con las parejas de `js/i18n-en.js` (`español | inglés`). Si cambias un texto en español, cambia también su pareja; si falta, ese texto se queda en español. Las reglas, las explicaciones de los errores y el espacio de clases no se traducen.
