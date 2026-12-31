// Matices: grupos de palabras que se traducen casi igual y no son intercambiables. Notas y ejemplos propios de Northstar.
// La selección se contrastó con los diccionarios de sinónimos citados en js/method.js; no se copia texto de ninguno.
// id|en español|categoría|contrarios|aviso   y debajo, una línea por palabra: palabra ~ matiz ~ ejemplo
const RAW=`
ability|capacidad|n|inability|Ability lleva to: the ability to learn. Skill lleva in o at.
ability~poder hacer algo, natural o aprendido~She has the ability to stay calm.
skill~habilidad que se aprende con práctica~Negotiating is a skill you can learn.
talent~facilidad natural, sobre todo artística~He has a real talent for music.
knowledge~lo que sabes, no lo que sabes hacer. Incontable~Her knowledge of history is impressive.
qualification~título o requisito acreditado~You need a teaching qualification.

achieve|lograr|v|fail|Con goal y success se usa achieve. Reach va con agreement y decision.
achieve~conseguir algo tras un esfuerzo~She achieved her goal in two years.
reach~llegar a un punto, nivel o acuerdo~They reached an agreement at midnight.
manage~conseguir hacer algo difícil; lleva to~We managed to catch the last bus.
succeed~tener éxito; lleva in + -ing~He succeeded in changing the law.
fulfil~cumplir un sueño, una promesa o un requisito~The job fulfilled all my dreams.

angry|enfadado|a|calm|Angry with o at una persona, about una cosa.
angry~enfadado, en general~My boss was angry about the delay.
annoyed~molesto; menos intenso que angry~I was annoyed that nobody called.
furious~muy enfadado. No admite very~Dad was absolutely furious.
upset~disgustado y triste a la vez~She was upset by his comments.
irritated~molesto y sin paciencia por algo pequeño~He sounded tired and irritated.

answer|responder|v|ask|Answer the phone, answer the door. Reply y respond necesitan to.
answer~contestar; el objeto va directo, sin to~Please answer my question.
reply~contestar por escrito o de palabra; reply to~He never replied to my email.
respond~reaccionar o contestar, más formal; respond to~The company responded to our complaint.

ask|pedir|v||Ask someone for something. Demand something, sin for.
ask~pedir o preguntar, lo más neutro~Ask her for some help.
request~pedir con formalidad~Passengers are requested to remain seated.
demand~exigir con firmeza~The workers demanded better pay.
beg~suplicar~He begged them not to leave.
enquire~preguntar para informarse, formal~I am writing to enquire about the course.

bad|malo|a|good, excellent|Awful y terrible no admiten very: di really awful.
bad~malo, en general~The weather was bad all week.
awful~malísimo, informal~The food was awful.
poor~de baja calidad o insuficiente~His poor health worried us.
harmful~dañino para la salud o el entorno~Too much sun is harmful to your skin.
disappointing~peor de lo que esperabas~The ending was disappointing.

beautiful|bonito|a|ugly|Handsome se dice sobre todo de hombres.
beautiful~muy bello; personas, lugares, música~What a beautiful beach!
attractive~que gusta o interesa, también una oferta~It is an attractive offer.
handsome~guapo, sobre un hombre~Her grandfather was a handsome man.
pretty~mono, agradable a la vista~They live in a pretty village.
stunning~impresionante~The view from the top is stunning.

begin|empezar|v|end, finish|Una máquina o un auto se pone en marcha con start, nunca con begin.
begin~empezar, algo más formal~The concert begins at eight.
start~empezar; también arrancar una máquina o un negocio~I can't start the car.
set off~empezar un viaje~We set off before dawn.
launch~lanzar un producto o una campaña~They launched a new app.
commence~dar comienzo, muy formal o jurídico~The trial will commence on Monday.

big|grande|a|small, little|Se dice a large number y a great deal, no a big number of.
big~grande; informal y muy general~They live in a big house.
large~grande en tamaño o cantidad, más formal~A large number of people came.
great~grande en importancia o intensidad~It was a great success.
huge~enorme. No admite very~The project was a huge risk.
tall~alto; personas, árboles, edificios~He is tall for his age.
wide~ancho; también wide range~We sell a wide range of tools.

boring|aburrido|a|interesting, exciting|La cosa es boring; tú estás bored.
boring~que aburre~The lecture was long and boring.
dull~sin interés ni vida; también un día gris~It was a dull film.
repetitive~que se repite siempre igual~Factory work can be repetitive.
monotonous~sin cambio de tono o de ritmo~He spoke in a monotonous voice.

careful|cuidadoso|a|careless|Careful with algo que manejas, careful of un peligro.
careful~que presta atención para no fallar~Be careful with that glass.
cautious~que evita riesgos~Investors are cautious this year.
thorough~minucioso, que no deja nada~The police made a thorough search.
sensible~sensato. No es «sensible»~It was a sensible decision.

change|cambiar|v|keep, maintain|Change trains, change your mind: sin artículo.
change~cambiar, en general~The town has changed a lot.
alter~modificar en parte~We had to alter our plans slightly.
adapt~cambiar para encajar en algo nuevo; adapt to~She adapted quickly to city life.
replace~poner otra cosa en su lugar; replace with~They replaced the old bulbs with new ones.
exchange~dar una cosa y recibir otra~Can I exchange this shirt for a bigger one?
transform~cambiar por completo~The park transformed the area.

cheap|barato|a|expensive|Un precio es low, no cheap.
cheap~que cuesta poco, a veces de mala calidad~I bought a cheap umbrella and it broke.
affordable~que te puedes permitir~We need affordable housing.
reasonable~justo para lo que recibes~The menu is good and the prices are reasonable.
economical~que gasta poco; autos, métodos~Small cars are more economical.

choose|elegir|v|reject|Choose es el verbo; choice, el sustantivo.
choose~elegir, en general~Choose any seat you like.
pick~elegir, informal y rápido~Pick a number from one to ten.
select~elegir con criterio, formal~Ten candidates were selected.
opt for~decidirse por una opción~Most students opt for the online course.
elect~elegir por votación~She was elected mayor.

correct|correcto|a|wrong, incorrect|Tener razón es be right, sin have.
correct~sin errores~That is the correct answer.
right~correcto; también justo o adecuado~You were right about him.
accurate~exacto y preciso; datos, descripciones~The report is not accurate.
suitable~adecuado para alguien o algo~This film is not suitable for children.
proper~como debe ser~You need proper boots for the mountain.

dangerous|peligroso|a|safe|El riesgo es risk; correrlo, take a risk.
dangerous~que puede hacer daño~It is dangerous to swim here.
risky~que puede salir mal~Changing jobs now is risky.
harmful~que daña poco a poco~Smoke is harmful to your lungs.
unsafe~que no reúne condiciones de seguridad~The bridge was declared unsafe.

decrease|disminuir|v|increase, rise|Con by se dice cuánto; con to, hasta dónde.
decrease~disminuir, neutro y formal~Sales decreased by ten per cent.
reduce~hacer que algo baje; lleva objeto~We must reduce costs.
fall~bajar; sin objeto~Prices fell last month.
drop~bajar de golpe~The temperature dropped at night.
lower~bajar a propósito; lleva objeto~They lowered the rent.

different|diferente|a|similar, same|Different from es la opción segura.
different~que no es igual; different from~My sister is very different from me.
various~varios y distintos; antes de un plural~There are various reasons for this.
unusual~poco corriente~He has an unusual name.
separate~independiente, aparte~They sleep in separate rooms.
unique~único en su clase~Every fingerprint is unique.

difficult|difícil|a|easy, simple|Have difficulty + -ing: I had difficulty finding it.
difficult~difícil, neutro~It was a difficult exam.
hard~difícil o que cansa; más informal~It is hard to say goodbye.
tough~duro; decisiones, épocas, rivales~We had a tough year.
tricky~con trampa o delicado~That is a tricky question.
demanding~que exige mucho esfuerzo~Nursing is a demanding job.
challenging~difícil pero estimulante~I want a more challenging role.

easy|fácil|a|difficult, hard|Easy es adjetivo; easily, adverbio.
easy~fácil~The recipe is easy to follow.
simple~sin partes complicadas~The rules are simple.
straightforward~claro y sin sorpresas~The process is quite straightforward.
effortless~que parece no costar nada~She makes dancing look effortless.

end|terminar|v|begin, start|Finish + -ing: finish eating. End up acaba en una situación no prevista.
end~acabar; películas, guerras, relaciones~The meeting ended early.
finish~completar lo que estabas haciendo~I finished the book last night.
stop~dejar de hacer; stop + -ing~It stopped raining.
complete~terminar del todo, más formal~Please complete the form.
cease~cesar, muy formal~The company ceased trading in May.

expensive|caro|a|cheap|Un precio es high, no expensive.
expensive~caro~Flights are expensive in July.
costly~que sale caro, también por sus consecuencias~It was a costly mistake.
valuable~que vale mucho, dinero o utilidad~She gave me valuable advice.
luxurious~de lujo~They stayed in a luxurious hotel.

famous|famoso|a|unknown|Famous for algo.
famous~conocido por mucha gente~Ecuador is famous for its roses.
well-known~conocido por bastante gente~He is a well-known lawyer in the city.
popular~que gusta a mucha gente~It is a popular café with students.
notorious~famoso por algo malo~The road is notorious for accidents.
celebrated~admirado por su trabajo~A celebrated writer lived here.

find|encontrar|v|lose|Find out es enterarse de un dato, no encontrar un objeto.
find~encontrar, por azar o buscando~I found my keys under the sofa.
discover~descubrir algo que no se conocía~Scientists discovered a new species.
find out~enterarse~When did you find out the truth?
come across~encontrar por casualidad~I came across an old photo.
locate~localizar, formal~Rescuers located the boat.

frightened|asustado|a|calm, relaxed|Frightened of. La cosa es frightening.
afraid~con miedo. Nunca va delante del nombre~I'm afraid of heights.
frightened~asustado~The frightened child began to cry.
terrified~aterrorizado. No admite very~She was terrified of spiders.
nervous~inquieto antes de algo~I get nervous before exams.
worried~preocupado~We were worried about you.

funny|gracioso|a|serious|Fun es divertido de hacer; funny, que da risa.
funny~que hace reír; también raro~He told us a funny story.
amusing~que hace sonreír, más formal~It was an amusing letter.
hilarious~divertidísimo~The play was hilarious.
witty~ingenioso~She made a witty remark.
fun~que se pasa bien; no hace reír necesariamente~The trip was fun.

get|conseguir|v|lose|En un texto formal, cambia get por obtain, receive o become.
get~conseguir o recibir, informal~Where did you get that coat?
obtain~conseguir con un trámite o esfuerzo, formal~You must obtain a visa first.
gain~ganar poco a poco; experiencia, confianza, peso~I gained a lot of experience there.
receive~recibir~We received your letter on Friday.
acquire~adquirir; conocimientos, empresas~The firm acquired a smaller rival.

give|dar|v|take|Provide someone with something, pero provide something for someone.
give~dar~Give me your hand.
provide~proporcionar lo necesario~The school provides free books.
offer~ofrecer~They offered me the job.
supply~suministrar de forma regular~The river supplies the town with water.
donate~donar~He donated his books to the library.
deliver~entregar a domicilio; también un discurso~They deliver the milk at six.

good|bueno|a|bad, poor|Good es adjetivo; con verbo va well: she sings well.
good~bueno, en general~It's a good idea.
great~muy bueno, informal~We had a great time.
excellent~de gran calidad~She did an excellent job.
useful~que sirve~This is a useful tool.
beneficial~que hace bien, formal~Exercise is beneficial to your health.
effective~que consigue el resultado~The treatment was effective.

happy|contento|a|sad, unhappy|Happy with un resultado, happy for una persona.
happy~feliz~They look happy together.
pleased~contento con algo concreto~I'm pleased with my results.
glad~contento de que algo pase; no va delante del nombre~I'm glad you came.
delighted~encantado. No admite very~We are delighted to invite you.
satisfied~conforme, que no pide más~The client was satisfied with the work.
cheerful~alegre de carácter o aspecto~She is always cheerful in the morning.

help|ayudar|v|prevent|Help someone do o to do. Prevent someone from doing.
help~ayudar~Can you help me move this?
support~apoyar; ideas, personas, familia~My parents supported my decision.
assist~asistir, formal~A nurse assisted the doctor.
encourage~animar; encourage to~He encouraged me to apply.
rescue~salvar de un peligro~Firefighters rescued the family.

hot|caliente|a|cold|El picante es spicy o hot; una sopa caliente, hot.
hot~muy caliente o caluroso~The coffee is too hot.
warm~templado, agradable~It was a warm evening.
boiling~hirviendo, muchísimo calor~It's boiling in here.
mild~suave; clima o sabor~We had a mild winter.

important|importante|a|unimportant, minor|Play an important role, no make.
important~importante~Sleep is important.
essential~imprescindible~Water is essential for life.
vital~de importancia decisiva~It is vital that you arrive on time.
crucial~del que depende el resultado~This is a crucial match.
significant~considerable o con peso; cambios, cifras~There was a significant increase.
major~principal, de los más grandes~Traffic is a major problem.

improve|mejorar|v|worsen|Improve on algo es superarlo.
improve~mejorar~My English has improved.
develop~desarrollar~The course helps you develop new skills.
upgrade~pasar a una versión mejor~We upgraded the system.
enhance~realzar, hacer aún mejor, formal~The garden enhances the building.
recover~recuperarse; recover from~She is recovering from an operation.

increase|aumentar|v|decrease, fall|Rise no lleva objeto; raise, sí.
increase~aumentar, con o sin objeto~The number of visitors has increased.
rise~subir; sin objeto. Rise, rose, risen~Prices rose sharply.
raise~subir o levantar algo; con objeto~They raised the price.
grow~crecer~The company is growing fast.
expand~ampliar o ampliarse~They want to expand into Peru.
extend~alargar; plazos, visitas~The bank extended the deadline.

interesting|interesante|a|boring, dull|La cosa es interesting; tú estás interested in.
interesting~que despierta interés~I read an interesting article.
fascinating~interesantísimo~The museum is fascinating.
exciting~emocionante. No es «excitante»~It was an exciting match.
gripping~que te engancha; libros, películas~It's a gripping thriller.
absorbing~que ocupa toda tu atención~Chess can be absorbing.

job|trabajo|n|unemployment|Work es incontable: no a work ni works.
job~puesto o tarea concreta. Contable~She has a new job.
work~trabajo en general. Incontable~I have a lot of work today.
career~trayectoria profesional~He had a long career in law.
profession~profesión con formación~Teaching is a noble profession.
task~tarea concreta que alguien te da~My first task was to file the letters.
position~puesto, formal~I am applying for the position of manager.

journey|viaje|n||Travel es sobre todo verbo; no digas a travel.
journey~el trayecto de un lugar a otro~The journey takes four hours.
trip~viaje de ida y vuelta, corto~We went on a trip to the coast.
travel~viajar, la actividad. Incontable~Travel broadens the mind.
voyage~viaje largo por mar o por el espacio~The voyage lasted three months.
tour~recorrido con varias paradas~We took a tour of the old town.
excursion~salida organizada de un día~The hotel arranges excursions.

kind|amable|a|unkind, cruel|Es kind of you: it was very kind of you to help.
kind~bueno con los demás~A kind woman lent me her phone.
friendly~simpático, abierto. Es adjetivo~The staff are friendly.
polite~educado, con buenos modales~He is polite to everyone.
generous~que da con gusto~She is generous with her time.
considerate~que piensa en los demás~It was considerate of him to call first.

learn|aprender|v|forget|Enseñar es teach, nunca learn.
learn~aprender~I learned to drive at thirty.
study~estudiar~She studies law.
revise~repasar para un examen, británico~I must revise for Friday's test.
pick up~aprender sin clases~He picked up Italian at work.
master~llegar a dominar~It takes years to master the violin.

leave|irse|v|arrive, stay|Leave for un destino: leave for Quito. Leave Quito, sin from.
leave~irse de un lugar~We left the party early.
depart~salir, formal; trenes, vuelos~The train departs at nine.
abandon~abandonar~They abandoned the car in the snow.
quit~dejar un trabajo o un hábito, informal~He quit his job.
escape~huir; escape from~Two lions escaped from the zoo.

look|mirar|v|ignore|See es percibir; look at, dirigir la vista; watch, seguir algo que se mueve.
look at~mirar con intención~Look at this photo.
see~ver, sin proponértelo~Did you see that bird?
watch~mirar algo que ocurre~We watched the match.
notice~darse cuenta de algo que ves~I noticed a strange smell.
stare~mirar fijamente; stare at~Don't stare at people.
glance~echar un vistazo rápido; glance at~She glanced at the clock.

money|precios y pagos|n||The cost of living, a bus fare, a school fee, a parking fine.
price~lo que cuesta comprar algo~The price of bread went up.
cost~lo que gastas en hacer o mantener algo~The cost of the repairs was high.
fare~precio de un transporte~The bus fare is one dollar.
fee~lo que cobra un profesional o una institución~The lawyer's fee was fair.
fine~multa~He paid a fine for speeding.
bill~cuenta que hay que pagar~The electricity bill arrived.

new|nuevo|a|old|Una noticia es a piece of news, aunque news parezca plural.
new~nuevo~I need new shoes.
modern~actual, de esta época~It is a modern building.
recent~que pasó hace poco~A recent study confirms it.
latest~el último hasta ahora~Have you read her latest novel?
original~distinto de todo lo anterior~What an original idea!
fresh~reciente; comida, aire, ideas~We need a fresh approach.

often|a menudo|r|rarely, seldom|Van antes del verbo principal, pero después de be.
often~a menudo~I often work from home.
frequently~con frecuencia, más formal~The buses run frequently.
regularly~a intervalos fijos~She trains regularly.
constantly~todo el tiempo, a veces molesta~He is constantly complaining.
usually~normalmente~We usually eat at two.

old|viejo|a|new, young|Elderly es la forma respetuosa para personas.
old~viejo o antiguo~This is my old school.
elderly~mayor, sobre personas~An elderly man sat down.
ancient~de hace muchos siglos~We visited an ancient temple.
former~que lo fue antes; antes del nombre~The former president spoke.
old-fashioned~pasado de moda~He has old-fashioned ideas.
outdated~que ya no sirve por antiguo~The law is outdated.

opinion|opinión|n|fact|In my opinion, sin according to me.
opinion~lo que piensas~What is your opinion?
view~punto de vista; view on~She has strong views on education.
belief~convicción~It is my belief that he is honest.
attitude~manera de pensar y actuar; attitude to~I like her attitude to work.
advice~consejo. Incontable: a piece of advice~Let me give you some advice.

poor|pobre|a|rich, wealthy|The poor, con artículo y sin -s, son los pobres.
poor~con poco dinero~They came from a poor family.
broke~sin un centavo, informal~I'm broke until Friday.
needy~necesitado~The charity helps needy families.
deprived~sin lo básico; zonas, infancias~He grew up in a deprived area.

problem|problema|n|solution|Solve a problem; answer a question; deal with an issue.
problem~problema~We have a problem with the car.
issue~asunto que se discute~Housing is a serious issue.
trouble~dificultad, lío. Incontable~I had trouble sleeping.
difficulty~dificultad; have difficulty in~He had difficulty in breathing.
obstacle~lo que impide avanzar; obstacle to~Money was the main obstacle to the plan.
matter~asunto~It is a private matter.

quick|rápido|a|slow|Fast es adjetivo y adverbio: drive fast, nunca fastly.
quick~que dura poco~Let's have a quick coffee.
fast~que se mueve a gran velocidad~He has a fast car.
rapid~rápido; cambios, crecimiento~There has been rapid growth.
sudden~repentino~There was a sudden noise.
brief~breve; visitas, textos~She made a brief speech.
prompt~sin demora~Thank you for your prompt reply.

quiet|silencioso|a|noisy, loud|Quiet es tranquilo; quite, bastante.
quiet~con poco ruido~It is a quiet street.
silent~sin ningún sonido~The house was silent.
calm~sereno~Try to stay calm.
peaceful~apacible~We spent a peaceful afternoon.

realise|darse cuenta|v||Realizar una tarea es carry out, no realise.
realise~darse cuenta~I realised I was lost.
notice~advertir con los sentidos~Nobody noticed his new haircut.
recognise~reconocer a alguien o algo~I didn't recognise your voice.
understand~entender~I don't understand the question.
be aware of~ser consciente de~Are you aware of the risks?

remember|recordar|v|forget|Remember to do es no olvidar hacerlo; remember doing, tener el recuerdo.
remember~acordarse~I remember that day well.
remind~recordar algo a alguien; remind of o to~Remind me to call the bank.
memorise~aprender de memoria~She memorised the poem.
recall~recordar, más formal~I cannot recall his name.

rich|rico|a|poor|The rich, sin -s, son los ricos.
rich~con mucho dinero~He became rich in his thirties.
wealthy~adinerado, más formal~She comes from a wealthy family.
well-off~con buena posición, informal~They are quite well-off.
prosperous~próspero; ciudades, negocios~It is a prosperous town.

sad|triste|a|happy, cheerful|Feel sad, sin adverbio: no feel sadly.
sad~triste~It was a sad film.
unhappy~infeliz o descontento~He was unhappy with the service.
depressed~deprimido~She felt depressed after the move.
miserable~muy triste. No es «miserable»~The rain made us miserable.
disappointed~decepcionado; disappointed with o in~I was disappointed with the hotel.
homesick~que echa de menos su casa~He felt homesick in London.

safe|seguro|a|dangerous, unsafe|Seguro de algo es sure o certain; a salvo, safe.
safe~sin peligro~Is the water safe to drink?
secure~bien protegido o estable~I want a secure job.
sure~convencido; sure of o about~Are you sure about that?
certain~seguro, más formal~It is certain to rain.
reliable~de confianza, que no falla~She has a reliable car.

say|decir|v||Say something to someone; tell someone something.
say~decir unas palabras; no lleva persona directa~He said that he was tired.
tell~contar o decir a alguien~Tell me the truth.
speak~hablar; idiomas o tono formal~Do you speak French?
talk~conversar; talk to, talk about~We talked for hours.
mention~mencionar, sin about~She mentioned your name.
claim~afirmar sin pruebas. No es «reclamar»~He claims to be innocent.

small|pequeño|a|big, large|Little añade cariño o lástima; small solo describe.
small~pequeño~It is a small room.
little~pequeño, con matiz afectivo~What a sweet little dog!
tiny~diminuto. No admite very~There was a tiny hole.
slight~leve~I have a slight headache.
minor~de poca importancia~They made some minor changes.
short~bajo o corto~My uncle is short.

steal|robar|v|return|Steal something from someone; rob someone of something.
steal~robar una cosa~Someone stole my bike.
rob~robar a una persona o a un banco~They robbed a bank.
burgle~robar en una casa~Our house was burgled.
cheat~hacer trampa o engañar~He cheated in the exam.
deceive~engañar, hacer creer algo falso~She deceived her partner.

strange|extraño|a|normal, usual|Un desconocido es a stranger; un extranjero, a foreigner.
strange~extraño~I had a strange dream.
odd~raro, que no encaja~That's odd: the door is open.
unusual~poco corriente~It is unusual to see snow here.
weird~rarísimo, informal~He wears weird hats.
peculiar~raro y propio de alguien o algo~The cheese has a peculiar taste.

strong|fuerte|a|weak|A strong accent, strong coffee, heavy rain.
strong~fuerte~You need strong arms for this.
powerful~con mucho poder o potencia~It has a powerful engine.
tough~resistente~These boots are tough.
heavy~pesado; también lluvia y tráfico~There was heavy traffic.
intense~intenso~The heat was intense.
firm~firme~He gave a firm answer.

suggest|sugerir|v||Suggest doing, suggest that. Nunca suggest me ni suggest to do.
suggest~proponer una idea; suggest + -ing~I suggest taking the train.
recommend~recomendar por experiencia~Can you recommend a hotel?
advise~aconsejar; advise someone to~The doctor advised me to rest.
propose~proponer, formal~He proposed a new plan.
warn~advertir de un peligro; warn about~They warned us about the dogs.

surprised|sorprendido|a||Surprised at o by. La cosa es surprising.
surprised~sorprendido~I was surprised by the news.
amazed~asombrado; amazed at~We were amazed at the size of it.
astonished~estupefacto~She was astonished to see him.
shocked~impactado por algo malo~Everyone was shocked by the accident.
speechless~sin palabras~The gift left me speechless.

take|llevar|v|bring|Bring trae hacia donde estás; take lleva hacia otro sitio.
take~llevar a otro lugar~Take an umbrella with you.
bring~traer hacia aquí~Bring your notes to the meeting.
fetch~ir a buscar y volver~Could you fetch my glasses?
carry~llevar encima o en brazos~He was carrying a heavy box.
wear~llevar puesto~She was wearing a red coat.

thin|delgado|a|fat, thick|Slim es un halago; skinny suele ser crítica.
thin~delgado o fino~Cut a thin slice.
slim~delgado y atractivo~He is tall and slim.
skinny~flaco, informal~The dog was skinny and wet.
slender~esbelto, literario~She has slender hands.

think|pensar|v||Think of una idea u opinión; think about, darle vueltas.
think~pensar~I think it will rain.
believe~creer; believe in~I don't believe in ghosts.
consider~plantearse; consider + -ing~We are considering moving.
suppose~suponer~I suppose you're right.
wonder~preguntarse~I wonder where she is.
doubt~dudar~I doubt he will come.

tired|cansado|a|rested|Tired of es harto; tired from, cansado por.
tired~cansado~I'm too tired to cook.
exhausted~agotado. No admite very~After the race she was exhausted.
sleepy~con sueño~The baby looks sleepy.
fed up~harto; fed up with~I'm fed up with this noise.

try|intentar|v|give up|Try to do es esforzarse; try doing, probar a ver qué pasa.
try~intentar o probar~Try to relax.
attempt~intentar algo difícil, formal~He attempted to climb the wall.
struggle~luchar por hacer algo que cuesta~She struggled to open the door.
aim~tener como objetivo; aim to~We aim to finish by June.

usual|habitual|a|unusual, rare|As usual, sin -ly.
usual~habitual~I sat in my usual seat.
common~frecuente, que se ve mucho~It is a common mistake.
ordinary~corriente, nada especial~It was an ordinary day.
typical~típico; typical of~It is typical of him to be late.
regular~fijo, de siempre~He is a regular customer.

view|vista|n||View es lo que ves desde un punto; sight, lo que merece verse.
view~panorama desde un lugar~The room has a view of the sea.
sight~algo que se ve; en plural, lugares de interés~We saw the sights of Rome.
scenery~paisaje natural. Incontable~The scenery in the Andes is amazing.
landscape~el terreno y su aspecto~The landscape is dry and flat.
scene~escena o lugar de los hechos~Police arrived at the scene.

walk|caminar|v||Go for a walk, dar un paseo.
walk~caminar~I walk to work.
wander~pasear sin rumbo~We wandered around the market.
stroll~pasear con calma~They strolled along the beach.
march~marchar con paso firme~The soldiers marched past.
hike~caminar por la montaña~We hiked for six hours.

want|querer|v|refuse|Want someone to do, nunca want that.
want~querer~I want you to listen.
wish~desear algo irreal o difícil; con pasado~I wish I had more time.
hope~esperar que ocurra~I hope you get the job.
expect~contar con que ocurra~We expect a lot of rain.
look forward to~esperar con ilusión; + -ing~I look forward to meeting you.

weak|débil|a|strong|Un café flojo es weak coffee.
weak~débil~He felt weak after the flu.
fragile~que se rompe con facilidad~Careful, the vase is fragile.
frail~débil por la edad~My frail grandmother needs help.
vulnerable~expuesto a un daño; vulnerable to~Old computers are vulnerable to attack.

win|ganar|v|lose|Win un partido, beat a un rival, earn un sueldo.
win~ganar un premio, partido o guerra~Our team won the match.
beat~vencer a alguien~We beat them three to one.
earn~ganar dinero trabajando~She earns a good salary.
gain~obtener; experiencia, tiempo, peso~You will gain confidence.
defeat~derrotar, más formal~The army was defeated.

work|funcionar y actuar|v||A machine works; a person runs a business.
work~funcionar~The lift doesn't work.
run~dirigir un negocio; también funcionar~She runs a small hotel.
operate~manejar una máquina, formal~Can you operate this crane?
perform~realizar o actuar~The surgeon performed the operation.
carry out~llevar a cabo~They carried out a survey.
`;
export const SYN=RAW.trim().split('\n\n').map(b=>{const [h,...l]=b.split('\n'),[id,es,p,an,tip]=h.split('|');return{id,es,p,an:an?an.split(', '):[],tip,l:l.map(x=>x.split('~'))}});
// Equivalentes de phrasal verbs y expresiones: una palabra o fórmula que podrías poner en su lugar | contrario.
const EQR=`wake up=awake|fall asleep
look at=observe, examine|ignore
look for=search for, seek|find
fall down=collapse, drop|stand up
turn out=prove to be
come back=return|leave
pick up=lift, collect|put down
come in=enter|go out
do without=manage without|need
come close to=almost, nearly
give up=stop, quit|carry on
turn round=rotate
complain about=criticise|praise
walk past=pass
take out=remove, extract|put in
come off=become detached
hold together=keep in one piece|fall apart
put on=wear, dress in|take off
take away=remove|bring back
fall apart=break, disintegrate|hold together
think about=consider|ignore
come to=total, amount to
push back=return
write down=note, record
get out=leave, exit|get in
put right=correct
ask after=ask about someone's health
stay with=be remembered|be forgotten
set out=start, depart|arrive
arrive at=reach|leave
to begin with=firstly, to start with|finally
be over=be finished|begin
think of=consider, regard
sit through=endure
begin with=start with|end with
be about to=be on the point of
have nothing to do with=be unrelated to|be connected with
sign up for=enrol on, register for|drop out of
train for=prepare for
fall off=drop from
apologise for=say sorry for
worry about=be anxious about
live with=accept, tolerate
depend on=rely on|be independent of
hand over=give, surrender|keep
switch on=turn on, activate|switch off
switch off=turn off, deactivate|switch on
come about=happen, occur
take by surprise=surprise, astonish
take part in=participate in|miss
leave out=omit, exclude|include
write back=reply
push in=jump the queue
lead to=cause, result in|result from
compete with=rival
go wrong=fail|go well
get going=start|stop
see coming=expect, anticipate
hear about=learn of
laugh at=mock, ridicule|respect
care about=value|be indifferent to
go on to=proceed to
get to know=become familiar with
bring in=introduce
happen to=affect
get together=meet, gather|split up
do about=solve
be away=be absent|be present
ask for=request|refuse
be in charge of=be responsible for, manage
give up on=abandon|believe in
get to=reach, arrive at|leave
look onto=overlook
come along=accompany
rely on=depend on, trust|distrust
turn to=face
get into=become involved in|get out of
sum up=summarise
agree on=decide jointly|disagree about
slow down=decelerate|speed up
reach for=stretch towards
hear from=receive news from
start with=begin with|end with
meet up=get together
have over=invite
deal with=handle, manage|ignore
put together=assemble, combine|take apart
draw attention to=highlight, point out|hide
pass on=transmit, convey|keep
pay attention to=concentrate on|ignore
bring to an end=conclude, finish|start
take turns=alternate
take over=take control of|hand over
think over=consider carefully
go into detail=elaborate|summarise
get on with=be friends with; continue
get over=recover from
get by=manage, survive
get away with=escape punishment for|be punished for
get rid of=eliminate, throw away|keep
get back=return|leave
get through=survive, complete
get round to=find time for
get along=be friends|argue
get on=board|get off
get off=leave, alight from|get on
get in=enter|get out
get out of=avoid|get into
get up=rise|go to bed
take off=remove; leave the ground|put on; land
take up=start|give up
take after=resemble
take on=accept, employ|refuse; dismiss
take back=return; withdraw
take in=absorb, understand
take to=start to like|take against
look after=take care of, mind|neglect
look forward to=await eagerly|dread
look into=investigate
look up=search, consult
look up to=admire, respect|look down on
look down on=despise|look up to
look through=scan, examine
look out=be careful
put off=postpone, delay|bring forward
put up with=tolerate, bear
put up=build; accommodate|take down
put out=extinguish|light
put away=tidy, store|take out
put forward=propose, suggest|withdraw
put down to=attribute to
put through=connect
put back=return, replace
put down=place; criticise|pick up
go on=continue; happen|stop
go off=explode; go bad
go over=review, check
go through=experience; examine
go up=increase, rise|go down
go for=choose; attack
go without=lack|have
go ahead=proceed|stop
go down with=catch
go out=leave; stop burning|stay in
go back=return
go down=decrease, fall|go up
come across=find by chance
come up with=think of, devise
come up=arise
come out=be published
come round=visit; regain consciousness
come into=inherit
turn up=arrive; increase|turn down
turn down=refuse, reject; lower|accept; turn up
turn into=become
turn on=activate|turn off
turn off=deactivate|turn on
turn back=return|go on
give in=surrender, yield|resist
give away=donate; reveal
give back=return|keep
give out=distribute
give off=emit, release
break down=stop working; collapse|work
break up=separate|get together
break into=enter by force
break out=start suddenly
break off=detach; end
bring up=raise; mention
bring about=cause|prevent
bring back=return; recall
bring forward=advance|put off
set off=depart|arrive
set up=establish, found|close down
set aside=reserve, save
carry on=continue|stop
carry out=perform, conduct
cut down on=reduce|increase
cut off=disconnect; isolate
cut out=eliminate
run out of=have none left
run into=meet by chance; hit
run away=escape, flee
run over=knock down
make up=invent; form
make up for=compensate for
make out=distinguish, perceive
work out=calculate, solve; exercise
work on=develop
keep up with=match|fall behind
keep on=continue|stop
keep up=maintain
hold on=wait
hold up=delay
hold back=restrain
call off=cancel|go ahead with
call for=require, demand
let down=disappoint|satisfy
let in=admit|keep out
let off=excuse|punish
fall out=quarrel|make up
fall behind=make slow progress|keep up
fall through=fail, collapse|go ahead
pick out=choose, identify
pick on=bully
sit down=take a seat|stand up
stand up=rise|sit down
stay up=not go to bed|go to bed
throw away=discard|keep
eat out=go to a restaurant|eat in
grow up=become an adult
calm down=relax|get angry
cheer up=become happier; encourage
hang out=spend time
show up=arrive, appear
find out=discover, learn
point out=indicate, mention
end up=finish, finally be
figure out=understand, solve
move on=progress
fill in=complete
sort out=resolve, organise
check in=register|check out
pay back=repay|borrow
drop off=deliver, leave|pick up
hand in=submit
pull out of=withdraw from|join
in danger of=at risk of|safe from
earn a living=support yourself
make a decision=decide|hesitate
by far=easily, without doubt
far from=not at all
even so=nevertheless, however
here to stay=permanent|temporary
in the end=eventually, finally|at first
miss an opportunity=lose a chance|take an opportunity
to a certain extent=partly|completely
make a difference=have an effect, matter
in advance=beforehand|afterwards
the other way round=the opposite, vice versa
sooner or later=eventually|never
in a hurry=rushed|with plenty of time
drop sharply=plummet|rise sharply
in all honesty=frankly
at last=finally
have no idea=not know
in a row=consecutively
for nothing=free; in vain
from time to time=occasionally, sometimes|constantly
on the other hand=in contrast, however
find an excuse=invent a reason
change your mind=reconsider
can’t stand=hate, detest|love
can’t bear=hate|enjoy
in detail=thoroughly|briefly
have no choice=be obliged
by the way=incidentally
on your own=alone, independently|together
thanks to=because of|in spite of
straight away=immediately|later
be supposed to=be expected to
all sorts of=many kinds of
in return=in exchange
by accident=unintentionally|on purpose
in other words=that is to say
as soon as=the moment, once
regardless of=in spite of, no matter
feel like=want, fancy
in order to=to, so as to
keen on=enthusiastic about|not interested in
ashamed of=embarrassed about|proud of
play a role in=contribute to
a lack of=a shortage of|plenty of
in spite of=despite
at least=not less than|at most
tired of=bored with, fed up with
in the long run=eventually|in the short term
keep a promise=honour your word|break a promise
good at=skilled at|bad at`;
export const EQ=Object.fromEntries(EQR.split('\n').map(l=>{const i=l.indexOf('='),[a,b]=l.slice(i+1).split('|');return[l.slice(0,i),[a,b||'']]}));
