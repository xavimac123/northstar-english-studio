// Expresiones e idioms. Significados y ejemplos propios de Northstar.
// Una por línea: grupo|expresión|patrón para encontrarla en un texto|español|ejemplo. En el patrón, ~ es un posesivo.
const RAW=String.raw`
men|make up your mind|(make|made|making) up ~ minds?|decidirse|I can't make up my mind between the two jobs.
men|change your mind|chang(e|es|ed|ing) ~ minds?|cambiar de opinión|She was going to come, but she changed her mind.
men|cross your mind|(cross(ed)?|enter(ed)?) ~ mind|pasársele a uno por la cabeza|It never crossed my mind that he was lying.
men|have something on your mind|on ~ mind|tener algo que preocupa|You look worried. Is there something on your mind?
men|have in mind|(have|has|had) (\w+ )?in mind|tener pensado|What sort of holiday did you have in mind?
men|make sense|(make|makes|made|making) (any |no |perfect |more |a lot of )?sense|tener sentido|Your explanation doesn't make sense to me.
men|rack your brains|rack(ed|ing)? ~ brains?|devanarse los sesos|I racked my brains, but I couldn't remember her name.
men|think twice|(think|thought) twice|pensárselo dos veces|Think twice before you sign that contract.
men|have second thoughts|second thoughts|empezar a dudar|He was going to buy the car, but now he's having second thoughts.
men|take something for granted|for granted|dar por sentado|We take clean water for granted until there isn't any.
men|get the hang of|the hang of|cogerle el truco a|Driving in the city is hard, but you'll soon get the hang of it.
men|by heart|by heart|de memoria|My daughter knows the whole poem by heart.
men|be at a loss|at a loss|no saber qué hacer o decir|I was at a loss for words when they gave me the prize.
men|tongue-tied|tongue-tied|cohibido, sin poder hablar|He gets tongue-tied when he has to speak in public.
emo|lose your temper|(lose|loses|lost|losing) ~ tempers?|perder los estribos|She lost her temper and shouted at the driver.
emo|keep your temper|(keep|kept|keeping) ~ temper|mantener la calma|It was hard to keep my temper during the meeting.
emo|lose your nerve|(lose|lost|losing) ~ nerve|acobardarse|He was going to ask for a rise, but he lost his nerve.
emo|have the nerve to|the nerve to|tener el descaro o el valor de|He arrived an hour late and had the nerve to complain about the food.
emo|burst into tears|burst(ing|s)? into tears|romper a llorar|When she saw the letter, she burst into tears.
emo|burst out laughing|burst(ing|s)? out laughing|echarse a reír|We looked at each other and burst out laughing.
emo|your heart sinks|hearts? (sank|sink|sinks|sinking)|caérsele a uno el alma a los pies|My heart sank when I saw the queue.
emo|be beside yourself|beside (him|her|my|your|them)sel(f|ves)|estar fuera de sí|She was beside herself with worry until he called.
emo|in a good mood|in (a|an|such a|a very) (good|bad|foul|better|terrible|great) mood|de buen humor (bad: de malo)|Ask him today: he's in a good mood.
emo|in high spirits|in (very )?high spirits|muy animado|The team was in high spirits after the match.
emo|pull yourself together|pull(ed|ing)? (your|him|her|my|them)sel(f|ves) together|calmarse, recobrar la compostura|Stop crying and pull yourself together. We need a plan.
emo|get cold feet|cold feet|echarse atrás por miedo|He got cold feet the night before the wedding.
emo|can't stand|(can't|cannot|couldn't) stand|no soportar|I can't stand people who talk in the cinema.
emo|can't help|(can't|cannot|couldn't) help( \w+ing)?|no poder evitar|I couldn't help laughing when he fell into the pool.
emo|can't wait|(can't|cannot|couldn't) wait|tener muchas ganas de|I can't wait to see you all at Christmas.
emo|over the moon|over the moon|contentísimo|They were over the moon when they passed the exam.
emo|hit the roof|hit the (roof|ceiling)|ponerse furioso|My father will hit the roof when he sees the car.
emo|out of your wits|out of ~ wits|(asustado) de muerte|That noise scared me out of my wits.
cue|catch someone's eye|(catch|caught|catching|catches) (\S+ )?\S+ eyes?|llamar la atención; cruzar la mirada|A small red dress in the window caught my eye.
cue|keep an eye on|an eye on|vigilar, echar un ojo a|Could you keep an eye on my bag for a minute?
cue|raise your eyebrows|rais(e|ed|ing) (~|an|one) eyebrows?|arquear las cejas, por sorpresa o duda|She raised her eyebrows when I told her the price.
cue|roll your eyes|roll(ed|ing|s)? ~ eyes|poner los ojos en blanco|He rolled his eyes and said nothing.
cue|clear your throat|clear(ed|ing|s)? ~ throats?|aclararse la garganta|The speaker cleared his throat and began.
cue|shrug your shoulders|shrug(ged|ging|s)?( ~ shoulders)?|encogerse de hombros|I asked her why, but she just shrugged.
cue|shake your head|(shake|shakes|shook|shaking) ~ heads?|negar con la cabeza|He shook his head: the answer was no.
cue|hold your breath|(hold|holds|held|holding) ~ breath|contener la respiración|We held our breath as she jumped.
cue|catch your breath|(catch|caught|catching) ~ breath|recobrar el aliento|Let me catch my breath: I ran all the way.
cue|out of breath|out of breath|sin aliento|He arrived out of breath and sat down.
cue|under your breath|under ~ breath|en voz baja, entre dientes|She said something under her breath that I didn't hear.
cue|hold your tongue|(hold|held|holding) ~ tongues?|morderse la lengua, callar|I wanted to argue, but I held my tongue.
cue|on the tip of your tongue|tip of ~ tongue|en la punta de la lengua|Her name is on the tip of my tongue.
cue|give someone a hand|(give|gave|giving|given|lend|lent) (\S+ )?a hand|echar una mano|Can you give me a hand with these boxes?
cue|turn pale|(turn|turned|turning|went|go|gone|going) (\w+ )?(pale|white)|palidecer|He turned pale when he read the message.
cue|from head to foot|from head to (foot|toe)|de pies a cabeza|The children were covered in mud from head to foot.
cue|fast asleep|fast asleep|profundamente dormido|The baby was fast asleep in the car.
cue|wide awake|wide awake|completamente despierto|It was three in the morning, and I was wide awake.
cue|keep a straight face|straight face|aguantar la risa|It was so silly that I couldn't keep a straight face.
cue|look down your nose at|down ~ (\w+ )?nose|mirar por encima del hombro|She looks down her nose at people who don't have a degree.
dec|tell the truth|(tell|tells|told|telling) (\S+ )?the truth|decir la verdad|Tell me the truth: did you break it?
dec|tell the difference|(tell|told) the difference|distinguir|I can't tell the difference between the twins.
dec|never mind|never mind|no importa, da igual|Never mind the mess. Come in!
dec|what on earth|(what|how|why|where|who) on earth|qué demonios, cómo demonios|What on earth are you doing up there?
dec|no wonder|no wonder|no me extraña|You didn't sleep? No wonder you're tired.
dec|by the way|by the way|por cierto|By the way, your sister rang this morning.
dec|as a matter of fact|as a matter of fact|de hecho|I'm not busy. As a matter of fact, I was about to call you.
dec|it serves you right|serves? \S+ right|te está bien empleado|You ate six cakes. It serves you right if you feel sick!
dec|have a point|(have|has|had|got) a point|tener razón en algo|You have a point: it is too expensive.
dec|have a word with|(have|has|had|having) a (quick |little |private )?word|hablar un momento con|Could I have a word with you after the meeting?
dec|mind your own business|own business|métete en tus asuntos|I asked who had called, and she told me to mind my own business.
dec|none of your business|(none|any) of \S+ business|no es asunto tuyo|How much I earn is none of your business.
dec|take someone's word for it|(take|took|taking) \S+ word( for it)?|creer lo que alguien dice|I haven't seen the report, but I'll take your word for it.
dec|keep your word|(keep|keeps|kept|keeping) ~ word|cumplir lo prometido|He said he would help, and he kept his word.
dec|keep your mouth shut|(keep|kept|keeping) ~ (\w+ )?mouths? shut|no decir nada|It's a surprise, so keep your mouth shut.
dec|beat about the bush|the bush|andarse con rodeos|Don't beat about the bush. What do you want?
dec|pull someone's leg|pull(ed|ing)? \S+ leg|tomar el pelo|Are you pulling my leg, or did you really win?
dec|spill the beans|spill(ed|ing)? the beans|descubrir el secreto|Who spilled the beans about the party?
dec|good riddance|good riddance|¡qué alivio que se vaya!|He's left the company, and good riddance!
dec|make a fuss|(make|made|making) (such |no )?a? ?fuss|armar un escándalo por poco|He made a fuss because his soup was cold.
dec|think highly of|(think|thinks|thought) (very |so )?highly of|tener muy buena opinión de|Her boss thinks highly of her.
tie|at once|at once|enseguida; a la vez|Come here at once! / I can't do two things at once.
tie|at last|at last|por fin|At last! I've been waiting for an hour.
tie|in the end|in the end|al final, después de todo|We looked at ten flats and, in the end, we took the first.
tie|all of a sudden|all of a sudden|de repente|All of a sudden, the lights went out.
tie|every now and then|now and (then|again)|de vez en cuando|Every now and then we have lunch together.
tie|from time to time|from time to time|de vez en cuando|I still think about that town from time to time.
tie|sooner or later|sooner or later|tarde o temprano|Sooner or later, you'll have to tell them.
tie|in no time|in no time|en un santiamén|With two of us cooking, dinner will be ready in no time.
tie|for good|for good(?! (reason|measure|behaviour|behavior|luck|marks|work))|para siempre|She has left Quito for good.
tie|for the time being|for the time being|por ahora|You can stay with us for the time being.
tie|the other day|the other day|el otro día|I saw your brother the other day.
tie|so far|so far(?! (as|away|from|that|apart))|hasta ahora|So far, we've had no problems.
tie|once and for all|once and for all|de una vez por todas|Let's settle this once and for all.
tie|in a row|in a row|seguidos; en fila|It has rained for five days in a row.
tie|at the last minute|(at )?the last (minute|moment)|en el último momento|They cancelled the trip at the last minute.
tie|a matter of time|matter of time|cuestión de tiempo|It's only a matter of time before he finds out.
tie|in a hurry|in (a|such a|too much of a) hurry|con prisa|Sorry, I'm in a hurry. Can we talk later?
tie|get a move on|(get|gets|got|getting) a move on|darse prisa|Get a move on, or we'll miss the bus!
tie|take your time|(take|took|taking) ~ time|tomarse el tiempo que haga falta|There's no hurry. Take your time.
tie|be about to|(am|is|are|was|were|'m|'s|'re) (just )?about to|estar a punto de|I was about to leave when the phone rang.
sit|in trouble|in (serious |big |terrible |real )?trouble|en apuros|If she doesn't pay, she'll be in trouble.
sit|get into trouble|(get|gets|got|getting) (\S+ )?into (\w+ )?trouble|meterse en líos|He got into trouble for arriving late.
sit|get rid of|(get|gets|got|getting) rid of|deshacerse de|We need to get rid of these old chairs.
sit|get away with|(get|gets|got|getting) away with|salirse con la suya sin castigo|He cheated in the exam and got away with it.
sit|go wrong|(go|goes|went|gone|going) (\w+ )?wrong|salir mal|Everything went wrong on the first day.
sit|stand a chance|(stand|stood|stands) a chance|tener posibilidades|Without practice, we don't stand a chance.
sit|do your best|(do|does|did|doing|done) ~ (very )?best|hacer todo lo posible|I can't promise anything, but I'll do my best.
sit|have a go|(have|has|had|having) (a|another) go|intentarlo|I've never skied, but I'd like to have a go.
sit|in charge of|in charge( of)?|al mando de, responsable de|Who is in charge of the kitchen?
sit|be bound to|(is|are|was|were|be|'s|'re) bound to|ser seguro que|You've worked so hard that you're bound to pass.
sit|be supposed to|supposed to|se supone que debe|You're supposed to wear a helmet here.
sit|be better off|better off|estar mejor, salir ganando|You'd be better off taking the train.
sit|on the verge of|on the verge of|al borde de|The company is on the verge of closing.
sit|out of the question|out of the question|imposible, ni hablar|A new car is out of the question this year.
sit|out of control|out of control|fuera de control|The fire was soon out of control.
sit|out of order|out of order|averiado; fuera de lugar|The lift is out of order again.
sit|out of place|out of place|fuera de lugar|I felt out of place at such an elegant party.
sit|a narrow escape|narrow escapes?|salvarse por poco|The driver had a narrow escape when the tree fell.
sit|a waste of time|waste of (\w+ )?time|una pérdida de tiempo|That meeting was a complete waste of time.
sit|a piece of cake|piece of cake|pan comido|The first exercise was a piece of cake.
sit|a pain in the neck|pain in the (neck|backside)|un pesado, un fastidio|Filling in these forms is a pain in the neck.
sit|have a lot on your plate|on ~ plate|tener mucho entre manos|Don't ask her now: she has a lot on her plate.
sit|cost an arm and a leg|arm and a leg|costar un ojo de la cara|The repairs cost an arm and a leg.
sit|turn a blind eye|a blind eye|hacer la vista gorda|The teacher turned a blind eye to the noise.
sit|have nothing to do with|nothing to do with|no tener nada que ver con|My decision has nothing to do with money.
sit|wash your hands of|wash(ed|ing)? ~ hands of|desentenderse de|After the argument, he washed his hands of the project.
sit|learn your lesson|(learn|learned|learnt) ~ lesson|escarmentar|I lent him money once. I've learned my lesson.
mod|on purpose|on purpose|a propósito|I'm sure he broke it on purpose.
mod|by mistake|by mistake|por error|I took your coat by mistake.
mod|by accident|by accident|sin querer, por casualidad|We met by accident in the airport.
mod|on your own|on ~ own|solo, sin ayuda|She built the table on her own.
mod|in vain|in vain|en vano|They searched in vain for the keys.
mod|on the whole|on the whole|en general|On the whole, it was a good year.
mod|let alone|let alone|y mucho menos|He can't boil an egg, let alone cook dinner for ten.
mod|no matter|no matter (what|how|where|who|when|which)|por más que, da igual|No matter how hard I push, it won't open.
mod|upside down|upside.down|al revés, boca abajo|You've hung the picture upside down.
mod|inside out|inside out|del revés; al dedillo|Your T-shirt is inside out.
mod|side by side|side by side|uno al lado del otro|They walked side by side without talking.
mod|in full swing|in full swing|en pleno apogeo|When we arrived, the party was in full swing.
mod|in broad daylight|broad daylight|a plena luz del día|The thieves broke in in broad daylight.
mod|as good as|as good as|casi, prácticamente; tan bueno como|The work is as good as finished.
mod|had better|(had|'d) better|más vale que|You'd better take an umbrella.
mod|would rather|(would|'d) rather|preferir|I'd rather stay at home tonight.`;
const POS="(?:my|your|his|her|its|our|their|one's)";
export const GROUPS={men:'Pensar y decidir',emo:'Emociones',cue:'Gestos y cuerpo',dec:'Hablar',tie:'Tiempo',sit:'Situaciones',mod:'Cómo ocurre algo'};
export const EXPR=RAW.trim().split('\n').map(l=>{const p=l.split('|'),g=p[0],n=p[1],ex=p.at(-1),es=p.at(-2),rx=p.slice(2,-2).join('|');return{g,n,rx:rx.replaceAll('~',POS).replaceAll('\\S+',"[\\w'-]+"),es,ex}});
// Phrasal verbs muy frecuentes en novelas, con el sentido que suelen tener al narrar. S: el objeto puede ir en medio.
const NAR=String.raw`
set off S salir, ponerse en camino; hacer estallar o sonar
pull out S sacar de un tirón
hold out S extender, tender (la mano)
hold up S levantar en alto; retrasar
let out S soltar (un grito, un suspiro); dejar salir
turn away I apartarse, volver la cara
turn back I darse la vuelta, regresar
turn round I darse la vuelta
turn around I darse la vuelta
turn to N volverse hacia; recurrir a
look up S alzar la vista; buscar un dato
look around I mirar alrededor
look round I mirar alrededor
look back I mirar atrás
look down I bajar la vista
stand up I ponerse de pie
stand back I apartarse, retroceder
sit up I incorporarse
sit down I sentarse
lie down I tumbarse
bend down I agacharse
bend over I inclinarse
back away I retroceder, apartarse con miedo
step forward I dar un paso adelante
step back I dar un paso atrás
lean over I inclinarse
lean back I reclinarse
lean forward I inclinarse hacia delante
hurry up I darse prisa
hurry off I marcharse a toda prisa
run off I salir corriendo
walk off I marcharse
stride off I alejarse a zancadas
burst out I exclamar de pronto; echarse a
blurt out S soltar algo sin pensar
cry out I gritar
call out S llamar a voces
speak up I hablar más alto; dar la cara
whisper to N susurrar a
point out S señalar, hacer notar
point at N señalar con el dedo
stare at N mirar fijamente
glare at N fulminar con la mirada
glance at N echar una mirada a
peer at N escudriñar
wink at N guiñar el ojo a
grin at N sonreír de oreja a oreja a
snap at N contestar de mal modo a
yell at N gritarle a
make out S distinguir con dificultad
stick out S sobresalir; sacar (la lengua)
snatch up S agarrar de golpe
pick up S recoger, coger
put down S dejar, soltar
throw away S tirar a la basura
knock over S tirar, volcar de un golpe
knock out S dejar sin sentido
trip over N tropezar con
fall over I caerse
fall off N caerse de
climb out I salir trepando
crawl out I salir arrastrándose
slip away I escabullirse
sneak out I salir a escondidas
sneak off I escabullirse
break into N entrar por la fuerza; echarse a
break out I estallar; escaparse
break off S interrumpirse, callarse de golpe; romper
trail off I apagarse (la voz)
die away I apagarse poco a poco (un sonido)
fade away I desvanecerse
go off I sonar, estallar; irse
go on I continuar; ocurrir
carry on I continuar
go out I salir; apagarse
light up S iluminar; encenderse
hang on I esperar; agarrarse
hold on I esperar; agarrarse
come over I acercarse
come up to N acercarse a
come across N encontrar por casualidad
catch up with N alcanzar a
keep up with N seguir el ritmo de
run into N toparse con; chocar con
bump into N chocar con; encontrarse con
get up I levantarse
get out of N salir de; librarse de
get back I volver; recuperar
get past N lograr pasar
get through N superar; atravesar
find out S averiguar
work out S deducir, resolver
sort out S resolver, organizar
turn out I resultar
turn up I aparecer
turn into N convertirse en
end up I acabar
give up S rendirse; dejar
give in I ceder
let go of N soltar
put up with N soportar
stick to N ceñirse a; pegarse a
stick up for N defender a
stand up for N defender
look after N cuidar de
look forward to N esperar con ganas
look for N buscar
look out I tener cuidado
watch out I tener cuidado
wake up S despertar
cheer up S animar(se)
calm down S calmar(se)
settle down I acomodarse; calmarse
shut up I callarse
wear off I pasarse (un efecto)
make for N dirigirse a
head for N dirigirse a
hand over S entregar
hand out S repartir
pass out I desmayarse
throw up S vomitar; lanzar al aire
show off S presumir
tell off S regañar
own up I confesar
chuck out S echar (coloquial)
mess up S estropear; desordenar
mix up S confundir
cover up S tapar; encubrir
blow up S volar por los aires; inflar
burn down S quemarse por completo
close in I acercarse por todos lados
set out I ponerse en camino; proponerse
set up S montar; tender una trampa
take off S quitarse; despegar
take over S tomar el control
take in S asimilar; engañar
put on S ponerse
put out S apagar; alargar (la mano)
pull off S quitar tirando; lograr
pull up S tirar hacia arriba; detenerse (un vehículo)
curl up I acurrucarse
nod off I quedarse dormido
drop off I quedarse dormido
doze off I quedarse dormido
stay up I quedarse despierto
grow up I crecer, criarse`;
export const NARR=NAR.trim().split('\n').map(l=>{const m=/^(.+?) ([SNI]) (.+)$/.exec(l);return{n:m[1],t:m[2],es:m[3]}});
