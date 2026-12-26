// Edición de la app.
export const EDITION={id:'completa',kids:true,ads:null,site:''};
// Configuración pública de Firebase (Consola > Configuración del proyecto > Tus apps > Web).
// No es una clave secreta: quien protege los datos son las reglas de firestore.rules.
// Con null, la app funciona sin cuentas, como hasta ahora.
export const FIREBASE=null;
// Uso personal: las reglas de Firestore solo aceptan el correo del dueño y no se enlazan los borradores legales.
export const PERSONAL=true;
