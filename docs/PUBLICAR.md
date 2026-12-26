# De la rama a Google Play

Lo que ya está hecho: cuentas con Google, sincronización, eliminación de cuenta, edición pública sin Kids, anuncios de prueba, proyecto Android y compilación automática. Lo que sigue necesita tus cuentas, así que lo haces tú.

## 0. Antes de nada: el nombre
«NorthStar» es una serie de cursos de inglés de Pearson, del mismo sector y con niveles hasta B2. Publicar con ese nombre es un riesgo de marca. Elige otro, búscalo en Google Play y en el SENADI, y escríbelo en `tools/play.config.json` (`nombre`). El `paquete` (por ejemplo `com.tudominio.nombre`) **no se puede cambiar después de publicar**. Tampoco pongas «Cambridge» ni «B2 First» en el nombre ni en el ícono.

## 1. Firebase (cuentas y datos)
1. En https://console.firebase.google.com crea un proyecto. No hace falta activar Analytics.
2. **Authentication > Método de acceso**: activa **Google**.
3. **Authentication > Configuración > Dominios autorizados**: añade `xavimac123.github.io` (o tu dominio).
4. **Firestore Database > Crear**: edición Standard, modo producción. La región no se puede cambiar después; anótala, porque va en la política de privacidad.
5. **Firestore > Reglas**: pega el contenido de `firestore.rules` y publica. Sin este paso nadie puede guardar.
6. **Firestore > Índices > Exenciones**: añade una para el grupo `d`, campo `j`, y otra para `users`, campo `v`, sin índices. (O ejecuta `npx firebase deploy --only firestore`.)
7. **Configuración del proyecto > Tus apps > Web**: registra la app y copia el objeto `firebaseConfig` en `js/config.js`, en lugar de `null`. No es secreto.
8. **Tus apps > Android**: registra tu paquete, añade la huella SHA-1 y SHA-256 de tu clave de subida y, después del paso 4 de abajo, también las de la clave de firma de Google Play. Descarga `google-services.json`.

Si faltan las huellas, «Continuar con Google» falla solo en Android. Es el error más común.

## 2. Clave de subida
En tu computadora, con Java instalado:

    keytool -genkeypair -v -keystore subida.jks -alias subida -keyalg RSA -keysize 2048 -validity 10000
    keytool -list -v -keystore subida.jks -alias subida

Guarda el archivo y la contraseña en un lugar seguro. No los subas al repositorio.

En GitHub, **Settings > Secrets and variables > Actions**, crea: `GOOGLE_SERVICES_JSON` (contenido del archivo), `KEYSTORE_BASE64` (el .jks en base64), `KEYSTORE_PASSWORD`, `KEY_ALIAS`, `KEY_PASSWORD`.

## 3. AdMob
1. Crea la cuenta, registra la app y un bloque de tipo banner.
2. Pon tus dos identificadores en `tools/play.config.json`.
3. En **Privacidad y mensajes**, crea el mensaje de consentimiento para Europa. La app ya lo muestra.
4. Mientras pruebas, usa los identificadores de prueba. Pulsar tus propios anuncios puede hacer que suspendan la cuenta.
5. Publica `app-ads.txt` en el sitio web que pongas en la ficha de Play. Tiene que estar en la raíz del dominio.

## 4. Google Play Console
1. Crea la cuenta de desarrollador y verifica tu identidad. Si es personal, tus datos legales pueden mostrarse en la ficha.
2. En GitHub, **Actions > Cuentas y app Android > Run workflow**, marca «Generar el paquete firmado» y descarga `paquete-google-play`.
3. Súbelo primero a **Prueba interna** para probarlo en tu teléfono, y luego a **Prueba cerrada**.
4. Una cuenta personal nueva necesita al menos 12 personas inscritas durante 14 días seguidos antes de pedir acceso a producción.

### Formularios (Contenido de la aplicación)
| Formulario | Respuesta |
|---|---|
| Política de privacidad | `…/legal/privacidad.html` |
| Anuncios | Sí |
| Acceso a la app | Todo funciona sin cuenta |
| Público objetivo | 18 o más. Incluir menores activa la política de Familias y limita los anuncios |
| Seguridad de los datos | Correo e ID de usuario; actividad y contenido del usuario (resultados y textos); identificador de publicidad, diagnósticos e interacciones por AdMob. Cifrado en tránsito: sí. Se puede pedir eliminación: sí |
| Eliminación de cuenta | `…/legal/eliminar-cuenta.html` |
| ID de publicidad | Sí, para publicidad |

Contrasta la fila de seguridad con la guía vigente del SDK de AdMob antes de enviarla.

## 5. Textos legales
En `legal/` hay borradores con campos entre corchetes. Complétalos y revísalos antes de publicar: responsable, contacto, región, edad, base legal de los anuncios y transferencias internacionales.

## 6. Borrador de la ficha
- **Descripción breve:** Practica inglés B2: ejercicios, listening, speaking y tarjetas de vocabulario.
- **Descripción:** Ejercicios originales con el formato del B2 First, gramática explicada en español, phrasal verbs con audio, verbos irregulares en todos los tiempos, simulacro con tiempo y tarjetas con repaso espaciado. Funciona sin conexión y sin cuenta. Si entras con Google, tu avance te sigue a otro dispositivo. App independiente, sin relación con Cambridge University Press & Assessment.

## Límites que conviene conocer
- El plan gratuito de Firestore permite 20.000 escrituras y 50.000 lecturas al día. Al pasarse, la sincronización se detiene hasta el día siguiente; la app sigue funcionando.
- El repositorio es público: cualquiera puede ver el código y los ejercicios. Para un producto conviene pasarlo a privado y alojar la web en otro servicio, porque GitHub Pages con repositorio privado exige un plan de pago.
- `data/words.json` es CC BY-SA: puedes usarlo con anuncios si mantienes la atribución (pantalla Licencias) y compartes ese archivo con la misma licencia.
