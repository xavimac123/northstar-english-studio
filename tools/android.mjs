// Crea el proyecto de Android a partir de dist-play/ y aplica la configuración. Uso: npm run play && npm run android
import {readFile,writeFile,rm,cp,access} from 'node:fs/promises';import {execSync} from 'node:child_process';
const cfg=JSON.parse(await readFile('tools/play.config.json')),R='android/',run=c=>execSync(c,{stdio:'inherit'}),edit=async(f,...p)=>{let s=await readFile(R+f,'utf8');for(const [a,b] of p){if(!(a instanceof RegExp?a.test(s):s.includes(a)))throw Error('No encontré '+a+' en '+f);s=s.replace(a,b)}await writeFile(R+f,s)};
if(process.env.PUBLICAR&&(/pendiente/.test(cfg.paquete)||/3940256099942544/.test(cfg.admob.app)||/3940256099942544/.test(cfg.admob.banner)))throw Error('Antes de publicar, pon tu paquete y tus identificadores de AdMob en tools/play.config.json');
await writeFile('capacitor.config.json',JSON.stringify({appId:cfg.paquete,appName:cfg.nombre,webDir:'dist-play',backgroundColor:'#151c44',plugins:{FirebaseAuthentication:{skipNativeAuth:true,providers:['google.com']}}},null,1));
await rm('android',{recursive:true,force:true});run('npx cap add android');
const code=process.env.VERSION_CODE||'1';
await edit('variables.gradle',[/ext \{/,"ext {\n    rgcfaIncludeGoogle = true"]);
await edit('app/build.gradle',[/minifyEnabled true/,'minifyEnabled false'],[/versionCode 1/,'versionCode '+code],[/versionName "1.0"/,`versionName "${cfg.version}"`],[/buildTypes \{\s*release \{/,`signingConfigs {
        release {
            if (System.getenv('KEYSTORE')) {
                storeFile file(System.getenv('KEYSTORE'))
                storePassword System.getenv('KEYSTORE_PASSWORD')
                keyAlias System.getenv('KEY_ALIAS')
                keyPassword System.getenv('KEY_PASSWORD')
            }
        }
    }
    buildTypes {
        release {
            if (System.getenv('KEYSTORE')) signingConfig signingConfigs.release`]);
await edit('app/src/main/AndroidManifest.xml',['android:allowBackup="true"','android:allowBackup="false"'],['</application>','    <meta-data android:name="com.google.android.gms.ads.APPLICATION_ID" android:value="@string/admob_app_id" />\n    </application>'],['</manifest>','    <uses-permission android:name="android.permission.RECORD_AUDIO" />\n    <uses-permission android:name="android.permission.MODIFY_AUDIO_SETTINGS" />\n    <uses-feature android:name="android.hardware.microphone" android:required="false" />\n    <queries>\n        <intent>\n            <action android:name="android.intent.action.TTS_SERVICE" />\n        </intent>\n    </queries>\n</manifest>']);
await edit('app/src/main/res/values/strings.xml',['</resources>',`    <string name="admob_app_id">${cfg.admob.app}</string>\n</resources>`]);
await cp('tools/res',R+'app/src/main/res',{recursive:true});
try{await access('google-services.json');await cp('google-services.json',R+'app/google-services.json')}catch{console.log('Sin google-services.json: la app compila, pero no permite entrar con Google.')}
console.log('Proyecto Android listo en android/');
