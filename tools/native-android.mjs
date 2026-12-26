import {Capacitor} from '@capacitor/core';import {App} from '@capacitor/app';import {Share} from '@capacitor/share';import {Filesystem,Directory,Encoding} from '@capacitor/filesystem';
import {TextToSpeech} from '@capacitor-community/text-to-speech';import {FirebaseAuthentication} from '@capacitor-firebase/authentication';
import {AdMob,BannerAdPosition,BannerAdSize,BannerAdPluginEvents,AdmobConsentStatus} from '@capacitor-community/admob';
// Los anuncios solo aparecen en pantallas de lista. Nunca en ejercicios, simulacro, tarjetas, cuenta ni ajustes.
const LISTS=['practicar','aprender','mas','progreso'];let ads=null,allowed=false,shown=false,made=false,screen='',busy=Promise.resolve();
const gap=n=>document.documentElement.style.setProperty('--ad',n?n+16+'px':'0px');
const want=()=>allowed&&LISTS.includes(screen);
const step=()=>busy=busy.then(async()=>{if(want()===shown)return;try{if(want()){if(made)await AdMob.resumeBanner();else{await AdMob.showBanner({adId:ads.banner,adSize:BannerAdSize.ADAPTIVE_BANNER,position:BannerAdPosition.BOTTOM_CENTER,margin:0});made=true}shown=true}else{await AdMob.hideBanner();shown=false;gap(0)}}catch(e){console.warn('anuncios',e);gap(0)}});
async function startAds(){try{let c=await AdMob.requestConsentInfo();if(c.isConsentFormAvailable&&c.status===AdmobConsentStatus.REQUIRED)c=await AdMob.showConsentForm();allowed=!!c.canRequestAds;if(!allowed){step();return}
 await AdMob.initialize({maxAdContentRating:'General'});step()}catch(e){console.warn('consentimiento',e)}}
export const native=!Capacitor.isNativePlatform()?null:{
 async googleToken(){const r=await FirebaseAuthentication.signInWithGoogle({skipNativeAuth:true});if(!r.credential?.idToken)throw Error('sin token');return r.credential.idToken},
 googleOut:()=>FirebaseAuthentication.signOut().catch(()=>{}),
 speak(text,rate){TextToSpeech.stop().catch(()=>{}).then(()=>TextToSpeech.speak({text,lang:'en-GB',rate})).catch(()=>TextToSpeech.speak({text,lang:'en-US',rate}).catch(()=>{}))},
 quiet(){TextToSpeech.stop().catch(()=>{})},
 async share(name,body){try{const f=await Filesystem.writeFile({path:name,data:body,directory:Directory.Cache,encoding:Encoding.UTF8});await Share.share({title:name,url:f.uri})}catch(e){if(!/cancel/i.test(e?.message||''))throw e}},
 screen(r){screen=r||'';if(ads)step()},
 async adsPrivacy(){try{await AdMob.showPrivacyOptionsForm()}catch{const c=await AdMob.requestConsentInfo().catch(()=>null);if(c?.isConsentFormAvailable)await AdMob.showConsentForm().catch(()=>{})}},
 start(o){App.addListener('backButton',()=>{if(!o.back())App.exitApp()});if(o.ads){ads=o.ads;AdMob.addListener(BannerAdPluginEvents.SizeChanged,s=>gap(want()?s.height:0));startAds()}}};
