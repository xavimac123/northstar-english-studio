// Dilo en inglés: historias propias para construir frases en voz alta a partir del español.
// Cada línea: [español, inglés, otras formas correctas, por qué se dice así].
export const DILO=[
{id:'domingo',lv:'B1',t:'Un domingo accidentado',g:'Pasado: lo que ocurría y lo que pasó',r:'narrative',k:['cooking','lights went out','candles','burnt','pizza'],l:[
['Ayer estaba cocinando cuando se fue la luz.','I was cooking yesterday when the lights went out.','…when the power went out.','Lo que estaba en marcha va en was + -ing; lo que interrumpe, en pasado simple.'],
['Mi esposa estaba leyendo y los niños jugaban en el patio.','My wife was reading and the kids were playing outside.','…in the yard.','«Jugaban» aquí es were playing, no played: estaba en marcha.'],
['Busqué unas velas, pero no encontré ninguna.','I looked for some candles, but I couldn’t find any.','…but I didn’t find any.','Couldn’t find suena más natural que didn’t find. En negativo, any.'],
['Mientras buscaba, se quemó el arroz.','While I was looking, the rice burnt.','…the rice burned.','No hace falta «se»: the rice burnt.'],
['Los niños entraron porque tenían hambre.','The kids came in because they were hungry.','','Hambre se «es» en inglés: be hungry.'],
['Así que decidimos pedir una pizza.','So we decided to order a pizza.','','Decide + to + verbo.'],
['Estábamos comiendo cuando volvió la luz.','We were eating when the lights came back on.','…when the power came back.','Volver la luz: come back on.'],
['Al final fue el mejor domingo del mes.','In the end, it was the best Sunday of the month.','','In the end, no «at the end», para el desenlace.']]},
{id:'tiempo',lv:'B1',t:'Cuánto tiempo llevo',g:'Present perfect: lo que empezó antes y sigue',r:'perfect',k:['ten years','three jobs','since March','never','already'],l:[
['Vivo aquí desde hace diez años.','I’ve lived here for ten years.','I’ve been living here for ten years.','«Vivo… desde hace» no va en presente: have + participio + for.'],
['Trabajo en esta oficina desde marzo.','I’ve worked in this office since March.','I’ve been working in this office since March.','Since con el momento en que empezó; for con la duración.'],
['He cambiado de trabajo tres veces.','I’ve changed jobs three times.','','Change jobs, en plural y sin of.'],
['Nunca me he arrepentido.','I’ve never regretted it.','','Regret pide objeto: it.'],
['El año pasado conocí a mi jefe actual.','I met my current boss last year.','','Con last year, pasado simple. «Actual» es current, no actual.'],
['Desde entonces he aprendido mucho.','Since then, I’ve learnt a lot.','I’ve learned a lot since then.','Since then vuelve a pedir have.'],
['Todavía no he terminado el curso de inglés.','I haven’t finished the English course yet.','I still haven’t finished the English course.','Yet va al final; still, delante de haven’t.'],
['Pero ya he hecho lo más difícil.','But I’ve already done the hardest part.','','«Lo más difícil» necesita un nombre: the hardest part.']]},
{id:'llave',lv:'B1',t:'La llave equivocada',g:'Past perfect: lo que había pasado antes',r:'narrative',k:['left my keys','locked','neighbour','spare key','wrong door'],l:[
['Cuando llegué a casa, me di cuenta de que había perdido las llaves.','When I got home, I realised I had lost my keys.','…I’d lost my keys.','Primero las perdí, después llegué: el paso anterior lleva had.'],
['Mi familia ya se había acostado.','My family had already gone to bed.','','Already entre had y el participio.'],
['No quería despertarlos, así que llamé a mi vecino.','I didn’t want to wake them up, so I called my neighbour.','','Wake them up: el pronombre va en medio.'],
['Me había dicho que tenía una llave de repuesto.','He had told me he had a spare key.','','Tell me, say sin persona.'],
['Me la dio, pero no funcionaba.','He gave it to me, but it didn’t work.','','«Funcionar» es work.'],
['Lo intenté durante diez minutos.','I tried for ten minutes.','','For para la duración, nunca during.'],
['Entonces vi que había estado en la puerta equivocada.','Then I saw that I had been at the wrong door.','','At the wrong door: un punto, no un espacio.'],
['Nunca se lo he contado a mi esposa.','I’ve never told my wife.','I’ve never told my wife about it.','Aquí vuelve al presente: I’ve, no I had.']]},
{id:'cuenca',lv:'B1',t:'Un viaje a Cuenca',g:'Futuro: planes, citas y predicciones',r:'future',k:['next Friday','bus leaves','staying with','probably rain','as soon as'],l:[
['El próximo viernes vamos a viajar a Cuenca.','We’re going to travel to Cuenca next Friday.','We’re travelling to Cuenca next Friday.','Plan decidido: going to o presente continuo. Sin on delante de next.'],
['El bus sale a las seis de la mañana.','The bus leaves at six in the morning.','','Los horarios van en presente simple.'],
['Nos vamos a quedar con unos amigos.','We’re staying with some friends.','We’re going to stay with some friends.','Ya está acordado: presente continuo.'],
['Probablemente lloverá, así que llevaré un paraguas.','It’ll probably rain, so I’ll take an umbrella.','','Probably va después de will.'],
['Te llamaré en cuanto lleguemos.','I’ll call you as soon as we arrive.','…as soon as we get there.','Después de as soon as, presente: nunca will.'],
['Si tenemos tiempo, visitaremos el museo.','If we have time, we’ll visit the museum.','','If + presente, resultado con will.'],
['El domingo a esta hora estaremos volviendo a casa.','This time on Sunday, we’ll be driving home.','…we’ll be coming home.','Acción en marcha en un momento futuro: will be + -ing.'],
['¿Quieres venir con nosotros?','Do you want to come with us?','Would you like to come with us?','Come, no go: el movimiento es hacia quien habla.']]},
{id:'oferta',lv:'B1',t:'Una oferta de trabajo',g:'Condicionales: lo posible y lo imaginado',r:'cond12',k:['offer','salary','if I accepted','move','unless'],l:[
['Me han ofrecido un trabajo en otra ciudad.','I’ve been offered a job in another city.','They’ve offered me a job in another city.','La pasiva con la persona delante es muy común en inglés.'],
['Si lo aceptara, ganaría más dinero.','If I accepted it, I’d earn more money.','If I took it, I’d make more money.','Imaginado: if + pasado, would en la otra mitad.'],
['Pero tendríamos que mudarnos.','But we’d have to move.','','Would have to: «tendríamos que».'],
['Si yo fuera tú, hablaría con tu familia.','If I were you, I’d talk to your family.','','Were con todas las personas en este consejo.'],
['No lo aceptaré a menos que me ayuden con la casa.','I won’t accept it unless they help me with the house.','','Unless ya es negativo: sin don’t.'],
['Si no me gusta, siempre puedo volver.','If I don’t like it, I can always come back.','','Posible de verdad: if + presente.'],
['¿Qué harías tú en mi lugar?','What would you do if you were me?','What would you do in my place?','Dos formas; la primera es la más usada.'],
['Necesito decidirlo antes del lunes.','I need to decide by Monday.','I have to decide before Monday.','By es el límite: el lunes como tarde.']]},
{id:'tren',lv:'B2',t:'El tren que perdí',g:'Arrepentirse: third conditional y wish',r:'cond3',k:['alarm','missed','interview','should have','next time'],l:[
['No oí la alarma y perdí el tren.','I didn’t hear the alarm and I missed the train.','','Perder un transporte es miss, no lose.'],
['Si me hubiera acostado antes, lo habría tomado.','If I’d gone to bed earlier, I’d have caught it.','If I had gone to bed earlier, I would have caught it.','If + had + participio; would have + participio.'],
['Ojalá hubiera puesto dos alarmas.','I wish I’d set two alarms.','','Wish + past perfect: pena por algo pasado.'],
['Llegué media hora tarde a la entrevista.','I got to the interview half an hour late.','I arrived at the interview half an hour late.','Get to o arrive at; nunca arrive to.'],
['Debería haberles llamado.','I should have called them.','','Should have + participio: no lo hice.'],
['Si los hubiera llamado, me habrían esperado.','If I’d called them, they would have waited for me.','','Wait for alguien.'],
['Por suerte, me dieron otra oportunidad.','Luckily, they gave me another chance.','','«Oportunidad» aquí es chance.'],
['La próxima vez me levantaré a las cinco.','Next time I’ll get up at five.','','Get up es salir de la cama; wake up, despertarse.']]},
{id:'obras',lv:'B2',t:'La casa en obras',g:'Pasiva y mandar hacer: have something done',r:'passive2',k:['built','repaired','painted','was told','delivered'],l:[
['Nuestra casa fue construida en los años setenta.','Our house was built in the seventies.','','Be en pasado + participio.'],
['El mes pasado mandamos a arreglar el techo.','We had the roof repaired last month.','We had the roof fixed last month.','Have + cosa + participio: lo hizo otra persona.'],
['Ahora están pintando la cocina.','The kitchen is being painted now.','They’re painting the kitchen now.','Pasiva en marcha: is being + participio.'],
['Me dijeron que estaría lista el viernes.','I was told it would be ready on Friday.','They told me it would be ready on Friday.','I was told: «me dijeron» sin decir quién.'],
['Pero la pintura no ha llegado todavía.','But the paint hasn’t arrived yet.','But the paint hasn’t been delivered yet.','Arrive no admite pasiva; deliver sí.'],
['Se dice que esta empresa es la mejor.','This company is said to be the best.','People say this company is the best.','Is said to + verbo: muy útil en Use of English 4.'],
['Hay que limpiar todo antes del fin de semana.','Everything has to be cleaned before the weekend.','Everything must be cleaned before the weekend.','Has to be + participio.'],
['La próxima vez lo haré yo mismo.','Next time I’ll do it myself.','','Myself al final da énfasis.']]},
{id:'llamada',lv:'B1',t:'Lo que me dijo mi jefa',g:'Contar lo que otro dijo',r:'reported',k:['said','asked me if','told me not to','apologised','offered'],l:[
['Mi jefa me llamó y me preguntó si estaba ocupado.','My boss called and asked me if I was busy.','…asked me whether I was busy.','Pregunta indirecta: if + orden normal, sin was I.'],
['Le dije que estaba terminando un informe.','I told her I was finishing a report.','I said I was finishing a report.','Tell her; say sin persona.'],
['Me pidió que se lo enviara esa misma tarde.','She asked me to send it to her that afternoon.','','Ask me to + verbo. «Esta tarde» pasa a that afternoon.'],
['También me dijo que no me preocupara por los errores.','She also told me not to worry about the mistakes.','','La orden negativa es not to + verbo.'],
['Quería saber cuándo tendría los datos.','She wanted to know when I would have the data.','','Otra pregunta indirecta: when I would have, no when would I have.'],
['Me disculpé por el retraso.','I apologised for the delay.','','Apologise for + cosa. Sin «me».'],
['Se ofreció a ayudarme.','She offered to help me.','','Offer to + verbo, sin «se».'],
['Le agradecí que fuera tan paciente.','I thanked her for being so patient.','','Thank alguien for + -ing.']]},
{id:'vecino',lv:'B1',t:'El vecino misterioso',g:'Deducir: must, might, can’t',r:'deduction',k:['must be','can’t be','might','must have','may have'],l:[
['Las luces del vecino están encendidas a las tres de la mañana.','My neighbour’s lights are on at three in the morning.','','Encendidas: on.'],
['Debe de trabajar de noche.','He must work at night.','','Must para lo que das por seguro. Aquí no es obligación.'],
['No puede ser médico: nunca lleva uniforme.','He can’t be a doctor: he never wears a uniform.','','Lo contrario de must al deducir es can’t, no mustn’t.'],
['Puede que sea escritor.','He might be a writer.','He may be a writer. He could be a writer.','Might be, en dos palabras. Maybe es otra cosa.'],
['Ayer oí un ruido extraño en su casa.','Yesterday I heard a strange noise from his house.','…coming from his house.','Ruido: noise. Sound es neutro.'],
['Se le debe de haber caído algo.','He must have dropped something.','','Must have + participio: deducción sobre el pasado. Drop no lleva «se».'],
['No puede haber sido el gato, porque no tiene.','It can’t have been the cat, because he doesn’t have one.','','Can’t have + participio. One sustituye a a cat.'],
['Quizá debería invitarlo a un café y preguntarle.','Maybe I should invite him for a coffee and ask him.','Perhaps I should invite him for a coffee and ask him.','Invite for; ask him sin to.']]},
{id:'correr',lv:'B1',t:'Volver a correr',g:'Used to, gerundio e infinitivo',r:'usedto',k:['used to run','gave up','looking forward to','stopped','get used to'],l:[
['Antes corría todos los días.','I used to run every day.','','Used to + verbo: hábito que ya no existe.'],
['Lo dejé cuando nació mi hija.','I gave it up when my daughter was born.','I stopped when my daughter was born.','Give it up: el pronombre en medio. Nacer: be born.'],
['Echo de menos levantarme temprano.','I miss getting up early.','','Miss + -ing.'],
['El médico me recomendó que hiciera más ejercicio.','The doctor suggested doing more exercise.','The doctor recommended that I do more exercise.','Suggest + -ing, nunca suggest me to.'],
['Así que he vuelto a empezar.','So I’ve started again.','','«Volver a» + verbo es again.'],
['No estoy acostumbrado a correr con este calor.','I’m not used to running in this heat.','','Be used to + -ing: «estar acostumbrado». No es used to.'],
['Ayer tuve que parar para descansar.','Yesterday I had to stop to rest.','','Stop to rest: parar para descansar. Stop resting sería lo contrario.'],
['Tengo muchas ganas de participar en la carrera.','I’m really looking forward to taking part in the race.','','Look forward to + -ing: ese to es preposición.']]}];

// Una palabra en español, varias en inglés. l: [inglés, cuándo, ejemplo, traducción]. q: [frase con ___, opciones, correcta, razón].
export const VARIAS=[
{id:'ya',es:'Ya',s:'Afirmar, preguntar, negar y prometer usan palabras distintas.',l:[
['already','ya, antes de lo esperado','I’ve already eaten.','Ya he comido.'],['yet','ya, en preguntas; al final','Have you finished yet?','¿Ya terminaste?'],['anymore','ya no; con el verbo en negativo','I don’t work there anymore.','Ya no trabajo allí.'],['no longer','ya no, formal; con el verbo en afirmativo','He no longer lives here.','Ya no vive aquí.'],['now','ya, ahora mismo','You can come in now.','Ya puedes entrar.']],
 w:'«Ya voy» no lleva ninguna: I’m coming. «Ya lo sé» tampoco: I know.',q:[
['Has the post arrived ___?',['already','yet','anymore'],1,'Pregunta neutra: yet al final. Con already mostrarías sorpresa.'],['We don’t use that system ___.',['anymore','no longer','already'],0,'Con el verbo en negativo, anymore.'],['The shop ___ accepts cash.',['yet','anymore','no longer'],2,'Verbo afirmativo y sentido negativo: no longer.'],['Don’t cook for me. I’ve ___ had dinner.',['yet','already','now'],1,'Algo hecho antes de lo que el otro cree: already.'],['The doctor will see you ___.',['already','yet','now'],2,'En este momento: now.']]},
{id:'hasta',es:'Hasta',s:'Tiempo, límite de cantidad, distancia y sorpresa.',l:[
['until','hasta un momento; la acción dura','I worked until ten.','Trabajé hasta las diez.'],['by','para un momento, como límite','Send it by Friday.','Envíalo hasta el viernes.'],['up to','hasta una cantidad máxima','It holds up to fifty people.','Caben hasta cincuenta personas.'],['as far as','hasta un lugar','Walk as far as the bridge.','Camina hasta el puente.'],['even','hasta, incluso','Even my father laughed.','Hasta mi padre se rio.']],
 w:'«No llegó hasta las nueve» es He didn’t arrive until nine: aquí el inglés también niega.',q:[
['You must return the book ___ Monday, or you’ll pay a fine.',['until','by','up to'],1,'Es un plazo: se devuelve una vez, el lunes como tarde.'],['The museum is open ___ six.',['until','by','as far as'],0,'Estar abierto dura: until.'],['Children can bring ___ two friends.',['until','as far as','up to'],2,'Un número máximo: up to.'],['We drove ___ the border and then turned back.',['until','as far as','up to'],1,'Un punto del camino: as far as.'],['It was so easy that ___ a child could do it.',['even','until','by'],0,'Sorpresa: even.']]},
{id:'por',es:'Por y para',s:'Un error muy común al hablar y en Use of English 2.',l:[
['to + verbo','para hacer algo: propósito','I called to ask a question.','Llamé para hacer una pregunta.'],['for + -ing','para qué sirve una cosa; también por qué se premia o se culpa a alguien','This knife is for cutting bread.','Este cuchillo es para cortar pan.'],['for + nombre','para alguien; por un motivo; durante un tiempo','Thanks for your help.','Gracias por tu ayuda.'],['because of','por, a causa de','We stayed in because of the rain.','Nos quedamos en casa por la lluvia.'],['by','por quién; por qué medio','It was written by a friend.','Lo escribió un amigo.'],['through','por dentro, de un lado a otro','We walked through the park.','Caminamos por el parque.']],
 w:'Nunca for to, ni for + verbo sin -ing. «Para estudiar» es to study.',q:[
['She moved to Quito ___ medicine.',['for study','to study','for studying'],1,'Propósito de una persona: to + verbo.'],['He was fined ___ driving too fast.',['to','by','for'],2,'El motivo de la multa: for + -ing.'],['The match was cancelled ___ the storm.',['because of','because','for to'],0,'Detrás hay un nombre: because of. Because pide una frase.'],['The bridge was designed ___ a young engineer.',['for','by','through'],1,'Quien lo hizo: by. Con for sería para quién.'],['The thief got in ___ the window.',['through','by','for'],0,'De un lado al otro: through.']]},
{id:'pasar',es:'Pasar',s:'Ocurrir, gastar tiempo, entregar, cruzar y superar.',l:[
['happen','ocurrir','What happened last night?','¿Qué pasó anoche?'],['spend','pasar tiempo; con -ing','I spent the day reading.','Pasé el día leyendo.'],['pass','pasar algo; aprobar; transcurrir','Could you pass the salt?','¿Me pasas la sal?'],['go past','pasar por delante','We went past your house.','Pasamos por delante de tu casa.'],['come in','pasar, entrar','Please come in.','Pase, por favor.'],['go through','pasar por una situación difícil','They’re going through a hard time.','Están pasando por un mal momento.']],
 w:'«Pasarlo bien» es have a good time, no pass it well. «¿Qué te pasa?» es What’s the matter?',q:[
['We ___ two weeks in Peru last year.',['passed','spent','happened'],1,'Tiempo que una persona dedica: spend.'],['Nobody knows what ___ to the money.',['passed','went past','happened'],2,'Ocurrir: happen to.'],['The company is ___ a difficult period.',['going through','spending','coming in'],0,'Vivir una dificultad: go through.'],['I ___ the exam at the second attempt.',['spent','passed','happened'],1,'Aprobar: pass.'],['You’ll ___ a bank on your left.',['go past','come in','spend'],0,'Pasar por delante: go past.']]},
{id:'forma',es:'Forma',s:'Manera, figura, tipo y estado físico.',l:[
['way','manera de hacer algo','That’s the best way to learn.','Es la mejor forma de aprender.'],['shape','figura; también estado físico','The table has a strange shape.','La mesa tiene una forma extraña.'],['form','tipo, modalidad; también formulario','Cycling is a form of transport.','La bicicleta es una forma de transporte.'],['so that','de forma que','Speak up so that everyone can hear.','Habla más alto, de forma que todos oigan.']],
 w:'«De todas formas» es anyway. «En forma» es in shape o fit.',q:[
['I don’t like the ___ he talks to his staff.',['form','way','shape'],1,'Manera: the way he talks, sin how.'],['The pool is in the ___ of a heart.',['shape','way','so that'],0,'Figura: in the shape of.'],['Music is a ___ of expression.',['way','shape','form'],2,'Tipo o modalidad: a form of.'],['I go running to stay in ___.',['form','shape','way'],1,'Estado físico: in shape.'],['She wrote it down ___ she wouldn’t forget.',['so that','the way','in shape'],0,'De forma que: so that.']]},
{id:'como',es:'Como',s:'Función, parecido, ejemplo, causa y pregunta.',l:[
['as','en la función de; «como» delante de una frase','I work as a lawyer.','Trabajo como abogado.'],['like','parecido a','He sings like an angel.','Canta como un ángel.'],['such as','como, para dar ejemplos','Cities such as Cuenca are quiet.','Ciudades como Cuenca son tranquilas.'],['since','como, porque; al empezar','Since it was late, we left.','Como era tarde, nos fuimos.'],['as if','como si','He talks as if he knew everything.','Habla como si lo supiera todo.'],['how','cómo, en preguntas','How does it work?','¿Cómo funciona?']],
 w:'«¿Cómo es tu ciudad?» no lleva how: What is your city like? How is… pregunta por el estado.',q:[
['She started her career ___ a teacher.',['like','as','how'],1,'Era su trabajo de verdad: as.'],['It looks ___ it’s going to rain.',['as if','as','such as'],0,'Delante de una frase, apariencia: as if.'],['He treats me ___ a child, and I’m thirty!',['as if','like','such as'],1,'Parecido, sin serlo: like.'],['___ nobody answered, I called again.',['Like','How','Since'],2,'Causa conocida al principio: since.'],['Avoid foods ___ bread and pasta.',['as','such as','how'],1,'Ejemplos: such as.']]},
{id:'saber',es:'Saber',s:'Conocer un dato, tener una habilidad, enterarse y tener sabor.',l:[
['know','saber un dato','I know the answer.','Sé la respuesta.'],['know how to','saber hacer algo','I know how to swim.','Sé nadar.'],['can','saber hacer algo; lo más común al hablar','She can speak three languages.','Sabe hablar tres idiomas.'],['find out','llegar a saber, enterarse','I found out the truth.','Supe la verdad.'],['taste','tener sabor; con adjetivo','This soup tastes strange.','Esta sopa sabe rara.'],['hear from','saber de alguien','Have you heard from Ana?','¿Has sabido algo de Ana?']],
 w:'Nunca I know swim ni I know to swim. «Que yo sepa» es as far as I know.',q:[
['Do you ___ change a tyre?',['know','know how to','find out'],1,'Habilidad aprendida: know how to + verbo.'],['When did you ___ that he was leaving?',['find out','know how to','taste'],0,'El momento de enterarse: find out.'],['This coffee ___ of chocolate.',['knows','tastes','hears from'],1,'Sabor: taste of.'],['I haven’t ___ my cousin for months.',['known','found out','heard from'],2,'Tener noticias: hear from.'],['My son ___ already ride a bike.',['can','knows','finds out'],0,'Con already ride, sin to: can.']]},
{id:'aunque',es:'Aunque',s:'Hecho real, posibilidad y contraste antes de un nombre.',l:[
['although','aunque, con un hecho real; algo formal','Although it was cold, we went out.','Aunque hacía frío, salimos.'],['even though','aunque, con más fuerza','He came even though he was ill.','Vino aunque estaba enfermo.'],['even if','aunque, incluso si: no se sabe','I’ll go even if it rains.','Iré aunque llueva.'],['though','aunque; al final significa «pero»','It’s small. It’s comfortable, though.','Es pequeña. Pero es cómoda.'],['despite','a pesar de; con nombre o -ing','Despite the cold, we went out.','A pesar del frío, salimos.']],
 w:'Si en español usas subjuntivo por algo que no ha pasado («aunque llueva»), casi siempre es even if. Y nunca although… but en la misma frase.',q:[
['___ he studied hard, he failed.',['Even if','Although','Despite'],1,'Estudió de verdad: although.'],['I wouldn’t do it ___ you paid me a million.',['even if','although','despite'],0,'Situación imaginada: even if.'],['___ being tired, she finished the report.',['Although','Even if','Despite'],2,'Detrás hay -ing: despite.'],['The flat is tiny. The view is great, ___.',['although','though','even if'],1,'Al final de la frase solo cabe though.'],['She kept smiling ___ she was furious.',['even though','despite','even if'],0,'Hecho real y sorprendente: even though.']]}];
