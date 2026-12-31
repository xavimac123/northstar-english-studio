// mazo | frase con hueco | respuesta | pista en español | nota
const T=`
col|I need to ___ a decision by Friday.|make|tomar una decisión|Make a decision. Nunca «take» en inglés británico habitual.
col|Could you ___ me a favour?|do|hacer un favor|Do someone a favour.
col|We should ___ advantage of the good weather.|take|aprovechar|Take advantage of.
col|She ___ a great effort to finish on time.|made|se esforzó|Make an effort.
col|I'd like to ___ a complaint about the service.|make|presentar una queja|Make a complaint.
col|He always ___ attention in class.|pays|presta atención|Pay attention to.
col|The new law will ___ into effect in May.|come|entrar en vigor|Come into effect.
col|Regular exercise ___ a difference to your mood.|makes|influye|Make a difference to.
col|They ___ a conversation about politics.|had|tuvieron una conversación|Have a conversation.
col|We ___ great fun at the beach.|had|nos divertimos|Have fun. «Fun» es incontable.
col|I can't ___ the difference between them.|tell|distinguir|Tell the difference.
col|You should ___ the truth.|tell|decir la verdad|Tell the truth, tell a lie.
col|He ___ an important role in the project.|played|tuvo un papel|Play a role in.
col|She ___ in touch with her old friends.|keeps|se mantiene en contacto|Keep in touch with.
col|The company ___ a profit last year.|made|obtuvo ganancias|Make a profit.
col|It's important to ___ a balance between work and rest.|strike|lograr un equilibrio|Strike a balance.
col|He ___ responsibility for the mistake.|took|asumió la responsabilidad|Take responsibility for.
col|I'm afraid we've ___ out of time.|run|se nos acabó|Run out of.
col|They ___ the conclusion that it was too risky.|reached|llegaron a la conclusión|Reach a conclusion.
col|It's a ___ of time.|waste|pérdida de tiempo|A waste of time / money.
pre|She's responsible ___ training new staff.|for|responsable de|Responsible for + -ing.
pre|I'm really interested ___ learning more.|in|interesado en|Interested in + -ing.
pre|It depends ___ the weather.|on|depende de|Depend on. Nunca «depend of».
pre|He apologised ___ being late.|for|se disculpó por|Apologise to someone for something.
pre|They succeeded ___ finding a solution.|in|lograron|Succeed in + -ing.
pre|I'm used ___ getting up early.|to|acostumbrado a|Be used to + -ing.
pre|What's the difference ___ these two?|between|entre|Difference between.
pre|She's very good ___ solving problems.|at|buena para|Good at + -ing.
pre|This reminds me ___ my childhood.|of|me recuerda a|Remind someone of.
pre|We arrived ___ the airport two hours early.|at|llegamos a|Arrive at un lugar; arrive in una ciudad. Nunca «arrive to».
pre|I'm thinking ___ changing my job.|of / about|pensando en|Think of / about + -ing.
pre|He was accused ___ stealing the money.|of|acusado de|Accuse someone of.
pre|They prevented us ___ entering.|from|nos impidieron|Prevent someone from + -ing.
pre|She's married ___ a doctor.|to|casada con|Married to. Nunca «with».
pre|I haven't seen him ___ Christmas.|since|desde|Since + punto de inicio; for + duración.
pre|The increase ___ prices surprised everyone.|in|aumento de|An increase in.
pre|He insisted ___ paying for dinner.|on|insistió en|Insist on + -ing.
pre|What are you listening ___?|to|escuchando|Listen to.
pre|I look forward to hearing ___ you.|from|tener noticias tuyas|Hear from = recibir noticias.
pre|You can't blame me ___ the weather.|for|culpar de|Blame someone for.
art|She works as ___ lawyer.|a|es abogada|Con profesiones en singular hace falta a / an.
art|___ life is full of surprises.|(sin artículo)|la vida|Ideas generales: sin «the».
art|I go to ___ work by bus.|(sin artículo)|al trabajo|Go to work, go to school: sin artículo.
art|He gave me some useful ___.|advice|consejos|Advice es incontable. Nunca «advices».
art|It took me ___ hour to get there.|an|una hora|An ante sonido vocálico: an hour, a university.
art|What ___ beautiful day!|a|qué día tan…|What a + adjetivo + sustantivo singular.
art|___ people think that English is difficult.|(sin artículo)|la gente|People en general: sin «the» y con verbo plural.
art|I'd like some ___ about the course.|information|información|Incontable. Nunca «informations».
art|She plays ___ piano beautifully.|the|toca el piano|Instrumentos con «the»; deportes sin artículo.
art|It's ___ best film I've ever seen.|the|la mejor|Superlativos con «the».
ver|I enjoy ___ in the morning. (run)|running|me gusta correr|Enjoy + -ing.
ver|She suggested ___ a taxi. (take)|taking|sugirió tomar|Suggest + -ing. Nunca «suggest to».
ver|He agreed ___ us. (help)|to help|aceptó ayudarnos|Agree + to.
ver|I'd rather ___ at home. (stay)|stay|preferiría|Would rather + verbo sin «to».
ver|You'd better ___ now. (leave)|leave|más vale que|Had better + verbo sin «to».
ver|She made me ___ the whole story again. (tell)|tell|me hizo contar|Make + persona + verbo sin «to».
ver|I'm not used to ___ on the left. (drive)|driving|conducir|«To» es preposición: + -ing.
ver|If I ___ more time, I'd learn to paint. (have)|had|si tuviera|Segundo condicional.
ver|I wish I ___ harder at school. (study)|had studied|ojalá hubiera estudiado|Wish + past perfect para el pasado.
ver|By the time we arrived, the film ___. (start)|had started|ya había empezado|Past perfect para lo anterior.
ver|This is the first time I ___ sushi. (try)|have tried|es la primera vez que pruebo|This is the first time + present perfect.
ver|I ___ here for five years. (live)|have lived|vivo aquí desde hace|Acción que continúa: present perfect, nunca presente.
ver|People ___ kind here. (be)|are|la gente es|People lleva verbo plural.
ver|He told me that he ___ tired. (be)|was|que estaba|Estilo indirecto: un tiempo atrás.
ver|I need to have my car ___. (repair)|repaired|que me reparen|Have something done.
ver|It's worth ___ the castle. (visit)|visiting|vale la pena|Be worth + -ing.
ver|Remember ___ the door when you leave. (lock)|to lock|acuérdate de|Remember to = no olvidar; remember -ing = recordar haberlo hecho.
ver|He stopped ___ a coffee, then drove on. (have)|to have|paró para|Stop to = parar para; stop -ing = dejar de.
con|___ it was raining, we went out.|Although|aunque|Although + oración.
con|___ the rain, we went out.|Despite|a pesar de|Despite + sustantivo o -ing, sin «of».
con|I'll take an umbrella ___ case it rains.|in|por si acaso|In case + presente.
con|You can come ___ long as you're quiet.|as|siempre que|As long as = con la condición de que.
con|She's tired. ___, she keeps working.|However|sin embargo|However va con coma y une dos oraciones.
con|___ of studying, he went to the cinema.|Instead|en lugar de|Instead of + -ing.
con|We won't finish ___ you help us.|unless|a menos que|Unless = if not. El verbo va en afirmativo.
con|He's rich, ___ his brother is poor.|whereas / while|mientras que|Contraste directo entre dos ideas.
con|The match was cancelled ___ to the storm.|due / owing|debido a|Due to / owing to + sustantivo.
con|Not only ___ he late, but he also forgot the keys.|was|no solo|Inversión tras «not only».
con|___ far as I know, the shop is closed.|As|que yo sepa|As far as I know.
con|I'll call you as ___ as I arrive.|soon|en cuanto|As soon as + presente, nunca «will».
fam|Her ___ surprised everyone. (BRAVE)|bravery|valentía|brave, bravely, bravery
fam|The instructions were completely ___. (USE)|useless|inútiles|useful, useless, usefully, misuse
fam|I was impressed by his ___. (GENEROUS)|generosity|generosidad|generous, generously, generosity
fam|There is a ___ that we'll be late. (POSSIBLE)|possibility|posibilidad|possible, impossible, possibly, possibility
fam|He behaved in a very ___ way. (RESPONSIBLE)|irresponsible|irresponsable|responsible, irresponsible, responsibility
fam|She spoke with great ___. (ENTHUSIASTIC)|enthusiasm|entusiasmo|enthusiastic, enthusiastically, enthusiasm
fam|The ___ of the bridge took two years. (CONSTRUCT)|construction|construcción|construct, constructive, construction
fam|It was an ___ mistake. (EXPENSE)|expensive|costoso|expense, expensive, inexpensive
fam|We need to ___ the road. (WIDE)|widen|ensanchar|wide, widely, widen, width
fam|What is the ___ of the box? (WEIGH)|weight|peso|weigh, weight, weightless
fam|The film was very ___. (DISAPPOINT)|disappointing|decepcionante|-ing describe la cosa; -ed, a la persona.
fam|His ___ was obvious. (ANGRY)|anger|enojo|angry, angrily, anger
fam|They ___ the danger. (ESTIMATE)|underestimated|subestimaron|underestimate, overestimate
fam|It's ___ to park here. (LEGAL)|illegal|ilegal|legal, illegal, legally, legalise
fam|Thank you for your ___. (KIND)|kindness|amabilidad|kind, unkind, kindly, kindness
fam|He's a famous ___. (PSYCHOLOGY)|psychologist|psicólogo|psychology, psychological, psychologist
wri|There is no ___ that technology has changed us.|doubt|no hay duda|There is no doubt that…
wri|I would ___ this book to anyone who loves history.|recommend|recomendaría|Recommend something TO someone.
wri|I am writing in ___ to your advertisement.|reply / response|en respuesta a|Carta formal.
wri|To ___ up, I believe both sides are right.|sum|en resumen|To sum up,…
wri|The ___ drawback is the price.|only / main|el único inconveniente|Útil en review.
wri|The aim of this report is ___ describe…|to|el objetivo es|Apertura de report.
wri|On the one hand, it's cheap; on the ___ hand, it's slow.|other|por otro lado|On the one hand… on the other hand…
wri|I'd be ___ if you could send me more details.|grateful|agradecería|Petición formal.
spe|Both pictures ___ people working outdoors.|show|muestran|Apertura de Speaking Part 2.
spe|They look ___ if they are enjoying themselves.|as|parece que|Look as if + oración; look like + sustantivo.
spe|He ___ be waiting for someone.|might / could|puede que|Especular sobre el presente.
spe|I see what you ___, but I'm not convinced.|mean|entiendo, pero|Desacuerdo cortés.
spe|What do you think ___ this idea?|about / of|qué opinas de|Invita a tu compañero en Part 3.
spe|I'm not ___ sure about that.|so|no estoy tan seguro|Matizar una opinión.
spe|It really ___ on the person.|depends|depende de|Gana tiempo y permite desarrollar.
spe|That's a good ___. I hadn't thought of that.|point|buen argumento|Reaccionar a tu compañero.
`;
export const DECKS={dia:'Frases del día a día',jur:'Inglés jurídico',phr:'Phrasal verbs',irr:'Verbos irregulares',err:'Mis errores',col:'Colocaciones',pre:'Preposiciones',art:'Artículos y cantidad',ver:'Formas verbales',con:'Conectores',fam:'Familias de palabras',wri:'Frases de Writing',spe:'Frases de Speaking',voc:'Mi vocabulario',dec:'Frases para decir'};
const hash=s=>{let h=5381;for(const c of s)h=(h*33^c.charCodeAt(0))>>>0;return h.toString(36)};
export const CARDS=T.trim().split('\n').map(l=>{const [deck,front,back,es,note]=l.split('|');return{id:deck+hash(front),deck,front,back,es,note}});
import {PHRASAL} from './content-ref.js';
CARDS.push(...PHRASAL.map(p=>({id:'phr'+hash(p[0]+p[1]),deck:'phr',front:p[1],back:p[0],es:p[3],note:p[2]})));
import {DAILY,IRR} from './content-verbs.js';
DAILY.forEach((g,k)=>g.l.forEach((x,i)=>CARDS.push({id:'dia'+hash(x[0]),deck:'dia',front:x[0],full:1,back:x[0].replace(/[[\]]/g,''),es:x[1],note:x[2],au:`d-${k+1}|${i}`})));
IRR.forEach((g,k)=>g.l.forEach((v,i)=>CARDS.push({id:'irr'+v[0],deck:'irr',front:v[0]+', …, …',back:v.slice(0,3).join(', '),es:v[3],note:v[4],au:`iv-${k+1}|${i*2}`})));
