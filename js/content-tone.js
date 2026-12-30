// Reglas de entonación, patrones de acento y uniones. Texto propio.
export const TONE={wh:['Baja al final','Las preguntas con «what», «how», «where»… suelen terminar bajando.'],yn:['Sube al final','Es una pregunta de sí o no: la voz sube desde el golpe principal hasta el final.'],st:['Baja al final','Es una afirmación: la voz cae después del golpe principal y suena terminada.'],alt:['Sube y luego baja','La primera opción sube y la última baja: así se nota que solo hay esas dos.'],fr:['Baja y sube; después baja','La primera mitad queda en el aire y anuncia un «pero». La segunda cierra.'],tag:['Baja al final','Aquí no preguntas de verdad: buscas que te den la razón.'],list:['Sube en cada elemento y baja en el último','Cada subida avisa que falta algo; la bajada cierra la lista.']};
// [título, regla, cómo hacerlo, ejemplos, matiz]
export const RULES=[
['El golpe principal va en la última palabra importante','Cada frase tiene un golpe más fuerte que los demás. Si no hay motivo para otra cosa, cae en la última palabra con contenido: verbo, sustantivo, adjetivo o adverbio. Los pronombres, artículos y preposiciones casi nunca lo llevan.','Alarga esa sílaba y sube la voz en ella. Lo que viene después se dice bajo y rápido.',['back','ask'],'En «Can I ask you something?» el golpe va en «ask», porque «something» no aporta información nueva.'],
['Si mueves el golpe, cambias el mensaje','La misma frase responde a preguntas distintas según dónde golpees. Se usa para corregir o contrastar.','Pregúntate qué palabra es la noticia y golpea solo esa.','foc','En el Speaking sirve para comparar: «The first photo shows a city, but the second one…».'],
['Afirmaciones: la voz baja','Bajar al final indica que terminaste. Si te quedas arriba, parece que dudas o que vas a seguir.','Cae hasta tu nota más grave en la última sílaba.',['think'],'En español también bajamos, pero menos. En inglés la caída suele ser más amplia.'],
['Preguntas con «what», «how», «where»: suele bajar','La palabra interrogativa ya avisa que es una pregunta, así que la voz no necesita subir.','Golpea la última palabra importante y deja caer la voz.',['howsit','upto'],'Si sube, suena más amable o pides que te repitan algo.'],
['Preguntas de sí o no: suele subir','Como la frase puede parecerse a una afirmación, la subida marca que esperas respuesta.','Arranca bajo, golpea la palabra principal y sigue subiendo hasta el final.',['coffee','again'],'También puede bajar cuando el tono es formal o ya imaginas la respuesta.'],
['Opciones y listas: sube, sube y baja','Cada elemento que sube avisa que falta otro. El último baja y cierra.','Haz una pequeña subida en cada elemento y no bajes hasta el último.',['tea','eggs'],'Si «Would you like tea or coffee?» sube al final, das a entender que hay más opciones.'],
['Lo que dejas a medias baja y sube','Una caída seguida de una subida corta anuncia un «pero», una reserva o cortesía.','Golpea «love», baja y vuelve a subir un poco antes de la pausa.',['love'],'Es útil para no sonar brusco al estar en desacuerdo: «I see your point, but…».'],
['Coletillas: baja si confirmas, sube si preguntas','«Isn\'t it?», «don\'t you?» bajan cuando buscas acuerdo y suben cuando de verdad no sabes.','Decide antes de hablar si necesitas la respuesta o solo quieres conversar.',['nice'],'']];
// [clave, título, regla, matiz]
export const PAT=[
['Oo','Dos sílabas, golpe en la primera','La mayoría de los sustantivos y adjetivos de dos sílabas: <b>mo</b>ney, <b>moun</b>tain.'],
['oO','Dos sílabas, golpe en la segunda','Muchos verbos de dos sílabas y palabras que empiezan con a-, de- o e-: de<b>cide</b>, a<b>gree</b>.','Hay excepciones: <b>tra</b>vel, <b>an</b>swer y <b>lis</b>ten también son verbos.'],
['Ooo','Tres sílabas, golpe en la primera','Muchos sustantivos de tres sílabas. Las dos últimas se dicen rápido: <b>hos</b>pital.'],
['oOo','Tres sílabas, golpe en la segunda','Es típico de palabras con prefijo y de las que terminan en -sion o -tion: de<b>ci</b>sion.'],
['ooO','Tres sílabas, golpe en la última','Las terminaciones -eer y -oon atraen el golpe: engi<b>neer</b>, after<b>noon</b>.'],
['oOoo','Cuatro sílabas, golpe en la segunda','Delante de -ity, -graphy y -nomy, y en palabras como ex<b>pe</b>rience: a<b>bi</b>lity, pho<b>to</b>graphy, e<b>co</b>nomy.'],
['ooOo','Cuatro sílabas, golpe en la tercera','Justo antes de -tion, -cian e -ic: infor<b>ma</b>tion, poli<b>ti</b>cian, eco<b>no</b>mic.'],
['sv','Sustantivo o verbo: el golpe decide','Algunas palabras se escriben igual: el sustantivo golpea al principio y el verbo al final.','No ocurre con todas: «answer» y «travel» no cambian.'],
['cp','Palabras compuestas','En un compuesto golpea la primera parte: <b>bus</b> stop. En adjetivo más sustantivo, la segunda: a black <b>bird</b> es cualquier pájaro negro; a <b>black</b>bird, un mirlo.'],
['df','Cambian entre Estados Unidos y Reino Unido','En estas palabras el golpe depende del acento. Cambia el acento arriba y compáralas.','Los diccionarios recogen variantes: algunos hablantes usan la otra forma.']];
// [clave, título, regla, AFI us, AFI uk]
export const LINKS=[
['cv','Consonante más vocal: se unen','La consonante final salta a la palabra siguiente. Es la unión más frecuente y la que más te soltará.','ˈtɜːrnɪɾˈɔf','ˈtɜːnɪtˈɒf'],
['weak','Palabras flojas','«Of», «to», «and», «can», «for» pierden su vocal y pasan a /ə/. Aquí «of» queda en una sola vocal.','ə ˈkʌpə ˈti','ə ˈkʌpə ˈtiː'],
['flap','La t entre vocales','En Estados Unidos es un toque rápido, igual que la r de «pero». En el Reino Unido se mantiene la t.','ˈɡɛɾɪt','ˈɡɛtɪt'],
['dj','d más y: suena /dʒ/','«Did you», «could you», «would you» se funden en un solo sonido, parecido a una y fuerte.','dɪdʒə ˈsiːjɪt','dɪdʒə ˈsiːjɪt'],
['tch','t más y: suena /tʃ/','«Meet you», «want you», «got you» suenan con la ch de «chico».','ˈnaɪs tə ˈmiːtʃu','ˈnaɪs tə ˈmiːtʃuː'],
['w','Vocal más vocal, con w','Tras una vocal de labios redondos nace una w suave.','ɡoʊˈwaʊt','ɡəʊˈwaʊt'],
['j','Vocal más vocal, con i breve','Tras el sonido «i» nace una i breve que evita el corte.','aɪ ˈsiːjɪt','aɪ ˈsiːjɪt'],
['same','Dos consonantes iguales','Se dicen una sola vez, un poco más larga. No las repitas.','ə blækːˈɑr','ə blækːˈɑː'],
['drop','La t o la d que cae','Entre dos consonantes, la t y la d suelen desaparecer: «next week», «last night».','ˈnɛks ˈwik','ˈnɛks ˈwiːk'],
['h','La h que cae','«Him», «her», «his», «have» pierden la h cuando van sin fuerza.','ˈtɛlɪm','ˈtɛlɪm'],
['r','La r entre palabras','El británico no pronuncia la r final, salvo si sigue una vocal. En Estados Unidos suena siempre.','ˌfɑːrəˈweɪ','ˌfɑːrəˈweɪ']];
