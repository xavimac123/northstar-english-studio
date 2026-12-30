// Edición de la app.
export const EDITION={id:'completa',kids:true,ads:null,site:''};
// Configuración pública de Firebase (Consola > Configuración del proyecto > Tus apps > Web).
// No es una clave secreta: quien protege los datos son las reglas de firestore.rules.
// Con null, la app funciona sin cuentas, como hasta ahora.
export const FIREBASE={apiKey:'AIzaSyAipshAsz7cWuzXxxSvnSoRdsE-oydV-wA',authDomain:'northstar-personal-7a73e.firebaseapp.com',projectId:'northstar-personal-7a73e',appId:'1:225936161827:web:f9e9eadabf9bcbf9c08596'};
// Uso personal: las reglas de Firestore solo aceptan el correo del dueño y no se enlazan los borradores legales.
export const PERSONAL=true;
// Evaluación de pronunciación en la nube, opcional. Dirección de tu propio servidor, que guarda la clave del servicio. Vacía: no se envía nada.
export const SPEECH={url:''};
