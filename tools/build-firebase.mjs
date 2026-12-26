// Genera js/firebase.js, para que la web siga sin necesitar compilación.
import {build} from 'esbuild';
await build({entryPoints:['tools/firebase-entry.mjs'],bundle:true,minify:true,format:'esm',target:'es2022',outfile:'js/firebase.js',legalComments:'eof',banner:{js:'// Firebase JS SDK, Apache License 2.0. Generado con tools/build-firebase.mjs.'}});
