// Precisión: errores que cometen quienes estudian inglés. Frases y explicaciones propias de Northstar.
// La última columna indica la entrada y la página que respaldan la regla en el Longman Dictionary of Common Errors (Turton y Heaton). Del libro no se copia ningún texto.
// [frase con [fragmento], respuestas válidas, explicación, tipo de error, entrada, página]. Si la frase está bien, la primera respuesta es OK.
export const LONGMAN='Turton y Heaton, Longman Dictionary of Common Errors';
export const FIX=[
{id:'col',t:'Do, make, have, take',s:'Verbos que en español se dicen de otra manera',q:[
['The team [did a great effort] to finish before Friday.',['made a great effort'],'Con effort va make: make an effort.','col','effort',114],
["We're [making a party] for my mother's birthday on Saturday.",['having a party','holding a party','throwing a party'],'Una fiesta se da con have, hold o throw.','col','party',255],
["You can go out when you've [done your homework].",['OK','done your homework'],'Estaba bien: homework va con do.','col','homework',164],
['Two of the men had already [done several crimes] abroad.',['committed several crimes'],'Un delito se comete: commit a crime.','col','crime',85],
['My cousin is [making research] into how children learn to read.',['doing research','carrying out research','conducting research'],'Se dice do research o, más formal, carry out research. Research no lleva plural.','col','research',286],
['It [took me long time] to find a flat near the office.',['took me a long time'],'En afirmativa se usa take a long time, con a. Take long queda para preguntas y negativas.','gram','long',203],
['After lunch we [gave a walk] along the river.',['went for a walk','took a walk','had a walk'],'«Dar un paseo» es go for a walk.','col','go',148],
['I [made my training] in a small hotel in Quito.',['did my training'],'Con training va do: do your training.','col','training',337]]},
{id:'prep',t:'La preposición exacta',s:'La que pide cada verbo, sustantivo o adjetivo',q:[
['My sister has been [married with] a pilot for ten years.',['married to'],'Married to, aunque en español sea «casada con».','gram','marry',212],
['The course [consists in] twelve lessons and a final project.',['consists of'],'Para decir de qué partes se compone algo: consist of.','gram','consist',79],
['We [arrived to the airport] with only ten minutes to spare.',['arrived at the airport','got to the airport','reached the airport'],'Arrive nunca lleva to. Usa at con edificios y estaciones, e in con ciudades y países.','gram','arrive',34],
['The [demand of] electric bicycles has doubled in two years.',['demand for'],'El sustantivo demand lleva for.','gram','demand',95],
['Her new school is completely [different from] the old one.',['OK','different from'],'Estaba bien. Different from es la opción más segura en un texto formal.','gram','different',99],
['His first novel has been [translated to] eleven languages.',['translated into'],'Se traduce into another language.','gram','translate',337],
['The council plans to [replace the old buses by] electric ones.',['replace the old buses with'],'Replace something with something.','gram','replace',286],
['Nobody explained the [reason of] the delay.',['reason for'],'Reason for, pero cause of.','gram','cause',66]]},
{id:'patron',t:'Qué va detrás del verbo',s:'Con to, con -ing, con objeto o sin nada',q:[
['We [discussed about] the problem for more than an hour.',['discussed','talked about'],'Discuss lleva el objeto directo, sin about.','struct','discuss',101],
['Everyone stood up when the judge [entered to] the room.',['entered','came into','went into'],'Enter a room, sin preposición.','struct','enter',119],
["My parents didn't [let me to go] to the concert.",['let me go'],'Let + persona + verbo sin to. Con allow sí: allow me to go.','struct','let',198],
["I'm really [looking forward to meeting] your family.",['OK','looking forward to meeting'],'Estaba bien. Aquí to es preposición, y por eso sigue -ing.','struct','look forward to',203],
['The guide [suggested us to take] the early bus.',['suggested that we take','suggested that we took','suggested that we should take','suggested we take','suggested we took','suggested we should take','suggested taking'],'Suggest no admite persona + to. Usa suggest (that) + sujeto + verbo, o suggest + -ing.','struct','suggest',315],
['I try to [avoid to drive] at night.',['avoid driving'],'Avoid lleva siempre -ing.','struct','avoid',42],
['Could you [explain me the rules] again, please?',['explain the rules to me','explain to me the rules','explain the rules'],'Explain something to somebody. La persona siempre lleva to.','struct','explain',128],
['They [want that we arrive] before eight.',['want us to arrive','would like us to arrive'],'Want + persona + to + verbo. «Want that» no existe.','struct','want',352]]},
{id:'falsos',t:'Palabras que se confunden',s:'Se parecen entre sí o al español, y significan otra cosa',q:[
['More than two hundred people [assisted to] the meeting.',['attended','went to','were at'],'Asistir a un acto es attend. Assist es ayudar.','voc','assist',38],
['[Actually], she is working in Loja, but next month she is moving to Cuenca. (= en este momento)',['At present','At the moment','Currently','Now','Right now'],'Actually significa «en realidad». Para «actualmente»: at present, at the moment o currently.','voc','actual, actually',8],
['A smaller car would be more [economic] to run.',['economical'],'Economical: que gasta poco. Economic: de la economía de un país.','voc','economic',111],
["Be careful what you say to him. He's very [sensible] and gets upset easily.",['sensitive'],'Sensitive es sensible. Sensible es sensato.','voc','sensible',298],
['When I opened my bag, I [realised] that I had left my keys at home.',['OK','realised','realized'],'Estaba bien. Realise es darse cuenta. Recognise es reconocer algo que ya conocías.','voc','recognize',282],
['Somebody [robbed my phone] while I was on the bus.',['stole my phone'],'Se roba (steal) una cosa, y se roba (rob) a una persona o un banco.','voc','rob',290],
['At weekends he cooks and I do [the homework]: washing, ironing and cleaning.',['the housework','housework'],'Housework son las tareas de la casa. Homework son los deberes.','voc','homework',164],
['I asked him to help me move the table, but he [denied].',['refused','said no'],'Refuse es negarse a hacer algo. Deny es decir que algo no es cierto.','voc','deny',96]]},
{id:'cuenta',t:'Contables y artículos',s:'Un error pequeño que baja la nota de Language',q:[
['My teacher gave me [an useful advice] before the exam.',['some useful advice','useful advice','a useful piece of advice'],'Advice es incontable: some advice o a piece of advice.','gram','advice',10],
['[The furnitures are] too big for such a small room.',['The furniture is'],'Furniture es incontable: sin plural y con verbo en singular.','gram','furniture',145],
["I'm afraid [the news aren't] very good.",["the news isn't",'the news is not'],'News termina en -s, pero va con verbo en singular.','gram','news',231],
['[Most of people] in my office come to work by bus.',['Most people','Most of the people'],'En general, most people. Con un grupo concreto, most of the people.','gram','all',18],
['There are [many kinds of] birds in this forest.',['OK','many kinds of'],'Estaba bien. Tras many, kind va en plural.','gram','kind',190],
['Children who play outside learn to respect [the nature].',['nature'],'Nature, en sentido general, va sin artículo.','gram','nature',227],
["The village doesn't have [a good public transport].",['good public transport'],'Transport es incontable: sin a.','gram','transport',337],
['Learning to dance was hard, but it was [very fun].',['great fun','a lot of fun','good fun','lots of fun','really good fun','very enjoyable','very good fun'],'En inglés cuidado, fun es sustantivo: great fun, a lot of fun.','gram','fun',144]]},
{id:'texto',t:'Para tus textos',s:'Conectores y fórmulas de Writing',q:[
['[Despite of] the rain, hundreds of people came.',['Despite','In spite of'],'Despite va solo; in spite lleva of. Detrás va un sustantivo o -ing.','struct','despite',98],
['The town is noisy and expensive. [On the contrary], it is never boring.',['On the other hand','However'],'On the contrary niega lo anterior. Para añadir el otro lado de un tema, on the other hand.','voc','contrary',80],
["The flat is a long way from the centre. [What's more], the rent is high.",['OK',"What's more",'What is more'],'Estaba bien. What’s more, moreover o furthermore dan más peso a una segunda razón que also.','voc','also',20],
['[In the end], I would like to thank you for your time. (= para terminar la carta)',['Finally'],'Finally anuncia el último punto. In the end cuenta cómo acabó algo.','voc','end',116],
["My wife doesn't enjoy crowds, and I don't enjoy them [also].",['either'],'En una negativa, also y too se cambian por either.','gram','also',20],
['Teachers have an important role in [the society].',['society'],'Society, en sentido general, va sin artículo.','gram','society',306],
['Tourism has grown quickly [in the recent years].',['in recent years','in the last few years','over the last few years','in the past few years'],'In recent years, sin the.','gram','recent',282],
['Many young people [lack of] confidence when they speak in public.',['lack'],'El verbo lack no lleva of. El sustantivo sí: a lack of confidence.','struct','lack',193]]}];
// Taller de párrafos: ejercicios propios. [instrucción, texto, opciones, correcta, explicación, fuente]
const K='Kane, The Oxford Essential Guide to Writing, ',O='Aucoin y otras, IELTS Preparation and Practice (Oxford), ';
export const PAR=[
['Elige la frase que debe abrir el párrafo.','___ They are cheaper to use than cars. They also take up less space: a single full bus can replace dozens of vehicles.',['Better buses would benefit both people and the city.','I took the bus to work yesterday.','There are many different types of transport.'],0,'La primera frase promete una idea y las demás la cumplen. «Many types of transport» promete otro párrafo distinto.',K+'p. 89'],
['¿Qué frase sobra?','(1) Working from home saves a great deal of time. (2) Many employees spend over an hour a day travelling. (3) My office has an excellent canteen. (4) Without that journey, they can start earlier or simply sleep longer.',['Frase 2','Frase 3','Frase 4'],1,'Todo debe servir a la idea de la primera frase. El comedor es un buen dato, pero de otro tema.',K+'p. 95'],
['Elige el conector.','Online courses are usually cheaper than traditional ones. ___, they demand much more self-discipline.',['Therefore','However','For instance'],1,'La segunda frase se opone a la primera. El conector avisa al lector de ese giro.',K+'p. 102'],
['¿Qué palabras enlazan las dos frases sin dejar dudas?','The council has closed two of the three libraries in the area. ___ has made it harder for students to find a quiet place.',['They','This decision','Which'],1,'This + sustantivo recoge toda la frase anterior. They no concuerda con has, y which no puede empezar una oración nueva.',O+'parte 2, unidad 3'],
['¿Qué frase desarrolla mejor la idea?','Learning a practical skill can save you money. ___',['Money is very important in modern life.','Practical skills are useful for everybody.','Someone who can repair a washing machine, for instance, does not have to pay a technician.'],2,'Un ejemplo concreto prueba la afirmación. Las otras dos la repiten o se alejan de ella.',K+'pp. 106-107'],
['¿Qué versión dice lo mismo con menos palabras?','Due to the fact that the museum was closed, we went to the park.',['Because the museum was closed, we went to the park.','Owing to the fact of the museum being closed, we went to the park.','The reason why we went to the park was because the museum was closed.'],0,'Con un máximo de 190 palabras, cada palabra vacía ocupa el sitio de una idea.',K+'pp. 191-192'],
['Elige la conclusión para el tema «Should cars be banned from city centres?».','',['To sum up, parking in the centre is also very expensive.','In conclusion, this is a very interesting topic with many opinions.','To sum up, I would support a ban, but only once public transport has improved.'],2,'La conclusión responde a la pregunta. La primera añade un argumento nuevo y la segunda no toma postura.',O+'parte 3, unidad 5'],
['¿Qué versión une mejor las ideas y varía la estructura?','The hotel is small. It is near the beach. It is very quiet. We loved it.',['The hotel is small and it is near the beach and it is very quiet and we loved it.','Although it is near the beach, the hotel, which is small, is very quiet, and we loved it.','The hotel is small. Also, it is near the beach. Also, it is very quiet. Also, we loved it.'],1,'Combina contraste, relativo y coordinación. Repetir and o also une las frases, pero no muestra cómo se relacionan.',K+'pp. 234-236']];
