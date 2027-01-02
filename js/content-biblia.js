// Biblia y teología. Los textos están en data/b1 y son de dominio público: King James Version (1611; texto corriente de 1769), Isaac Watts (1719) y John Bunyan (1678).
// Notas, definiciones y ejemplos modernos propios. Las citas bíblicas son literales de la King James Version: tools/biblia.py las comprueba.
// LIBROS: id del registro, archivo, título, autor, año, grupo, dificultad, presentación, consejo.
export const LIBROS=[
{id:'b-proverbs',f:'proverbs',n:'Proverbs',a:'Berean Standard Bible y King James',y:'Antiguo Testamento',d:1,es:'Dichos breves de sabiduría sobre el trabajo, las palabras, el dinero y el temor de Dios.',tip:'Empieza por aquí. Cada versículo se entiende solo, así que puedes parar donde quieras.',s:'Proverbs'},
{id:'b-psalms',f:'psalms',n:'Psalms',a:'Berean Standard Bible y King James',y:'Antiguo Testamento',d:2,es:'150 oraciones y cantos: alabanza, lamento, confianza y arrepentimiento.',tip:'Lee primero los salmos 1, 23, 32, 51, 103 y 121. El paralelismo ayuda: la segunda línea suele repetir la idea con otras palabras.',s:'Psalm'},
{id:'b-romans',f:'romans',n:'Romans',a:'Berean Standard Bible y King James',y:'Nuevo Testamento',d:3,es:'La carta de Pablo a los creyentes de Roma: pecado, justificación por la fe, vida en el Espíritu y vida práctica.',tip:'Es un argumento largo. Fíjate en los conectores: therefore, for, but now, what shall we say then?',s:'Romans'},
{id:'b-pilgrim',f:'pilgrim',n:'The Pilgrim’s Progress',a:'John Bunyan',y:'Alegoría, 1678',d:3,es:'El viaje de Cristiano desde la Ciudad de Destrucción hasta la Ciudad Celestial. Cada personaje y lugar representa una idea.',tip:'Los nombres son la clave: Obstinate, Pliable, Mr. Worldly-wiseman. Tradúcelos y entenderás la escena.'},
{id:'b-watts',f:'watts',n:'The Psalms of David',a:'Isaac Watts',y:'Himnos, 1719',d:4,es:'Los salmos en verso para cantar, leídos a la luz del Nuevo Testamento. De aquí sale «Joy to the World» (salmo 98).',tip:'Léelo después del mismo salmo en la King James y compara. Algunos himnos hablan de la política inglesa de su época.',s:'Psalm'}];
export const NIV=['','Más fácil','Intermedio','Exigente','Muy exigente'];
// Los cinco libros en que se divide el Salterio.
export const SALT=[[1,41,'Libro I'],[42,72,'Libro II'],[73,89,'Libro III'],[90,106,'Libro IV'],[107,150,'Libro V']];
// Palabras antiguas: [inglés de hoy, español, nota]
export const OLD={thou:['you','tú','Sujeto, una persona'],thee:['you','te, a ti','Complemento, una persona'],thy:['your','tu','Delante de consonante'],thine:['your, yours','tu, tuyo','Delante de vocal o solo'],ye:['you','vosotros, ustedes','Sujeto, varias personas'],thyself:['yourself','tú mismo'],hath:['has','ha, tiene'],hast:['have','has, tienes','Con thou'],doth:['does','hace; auxiliar'],dost:['do','haces; auxiliar','Con thou'],saith:['says','dice','Se pronuncia /sɛθ/'],shalt:['shall, will','auxiliar de futuro o mandato','Con thou'],wilt:['will','auxiliar de futuro; quieres','Con thou'],canst:['can','puedes','Con thou'],wast:['were','eras, estabas','Con thou'],wert:['were','fueras; eras','Con thou'],hadst:['had','tenías; habías','Con thou'],didst:['did','hiciste; auxiliar','Con thou'],
unto:['to','a, hacia'],wherefore:['why; therefore','por qué; por tanto'],whence:['from where','de donde'],whither:['where','adónde'],thither:['there','hacia allá'],hither:['here','hacia acá'],yea:['yes, indeed','sí; más aún'],nay:['no','no; más bien'],verily:['truly','de cierto'],lo:['look','he aquí'],behold:['look, see','he aquí; mira','Todavía se usa en textos literarios'],spake:['spoke','habló'],brake:['broke','quebró'],sware:['swore','juró'],begat:['was the father of','engendró'],ere:['before','antes de que'],oft:['often','a menudo'],nigh:['near','cerca'],betwixt:['between','entre'],peradventure:['perhaps','quizá'],howbeit:['however','sin embargo'],forasmuch:['since','ya que'],insomuch:['so much','hasta tal punto'],whosoever:['whoever','cualquiera que'],whoso:['whoever','quien'],whatsoever:['whatever','todo lo que'],thereof:['of it','de ello'],therein:['in it','en ello'],wherein:['in which','en lo cual'],whereby:['by which','por lo cual'],whereof:['of which','de lo cual'],shew:['show','mostrar','Se pronuncia igual que show'],shewed:['showed','mostró'],sheweth:['shows','muestra'],twain:['two','dos'],raiment:['clothes','vestido, ropa'],wont:['used to, accustomed','acostumbrado a','No es won’t'],methinks:['I think','me parece'],trow:['think, believe','creo, supongo'],quoth:['said','dijo'],aught:['anything','algo'],nought:['nothing','nada'],lieth:['lies','yace, está']};
// Siguen vivas, pero en la King James significan otra cosa. [palabra, en la KJV, hoy, cita, referencia]
export const CAMBIO=[
['conversation','conducta, modo de vivir','conversación','to him that ordereth his conversation aright will I shew the salvation of God','psalms 50:23'],
['prevent','ir delante, anticiparse','impedir','I prevented the dawning of the morning, and cried','psalms 119:147'],
['let','impedir, estorbar','dejar, permitir','oftentimes I purposed to come unto you, (but was let hitherto,)','romans 1:13'],
['suffer','permitir','sufrir','He suffered no man to do them wrong','psalms 105:14'],
['meat','comida en general','carne','giveth meat to her household','proverbs 31:15'],
['quicken','dar vida','acelerar','quicken thou me according to thy word','psalms 119:25'],
['instant','constante, perseverante','un instante; inmediato','continuing instant in prayer','romans 12:12'],
['peculiar','propio, que pertenece a alguien','raro, peculiar','Israel for his peculiar treasure','psalms 135:4'],
['meet','adecuado, justo','encontrarse; conocer','there is that withholdeth more than is meet','proverbs 11:24'],
['vain','vacío, inútil','vanidoso; en vano','the people imagine a vain thing','psalms 2:1']];
// Cinco claves para leer inglés de 1600. [título, explicación, [cita, referencia, hoy]…]
export const CLAVES=[
['Thou y ye: dos formas de «you»','Thou, thee, thy y thine hablan a una sola persona. Ye habla a varias. En la King James, tratar a Dios de thou no es una fórmula solemne: es el singular.',[['The LORD is my shepherd; I shall not want.','psalms 23:1','The Lord is my shepherd; I will lack nothing.'],['for thou art with me; thy rod and thy staff they comfort me.','psalms 23:4','for you are with me; your rod and your staff comfort me.']]],
['Verbos en -eth y -est','-eth es la -s de tercera persona: walketh es walks. -est va con thou: thou preparest es you prepare.',[['He maketh me to lie down in green pastures','psalms 23:2','He makes me lie down in green pastures'],['Thou preparest a table before me','psalms 23:5','You prepare a table before me']]],
['Negar sin do','El not va detrás del verbo. Hoy necesitas don’t, doesn’t o didn’t.',[['And be not conformed to this world','romans 12:2','And do not conform to this world'],['My son, forget not my law','proverbs 3:1','My son, do not forget my law']]],
['Preguntar sin do','El verbo se pone delante del sujeto.',[['Why standest thou afar off, O LORD?','psalms 10:1','Why do you stand far away, O Lord?'],['O wretched man that I am! who shall deliver me from the body of this death?','romans 7:24','What a wretched man I am! Who will rescue me from this body of death?']]],
['Frases con shall, lest y for','Shall expresa promesa o mandato. Lest es «no sea que». For al empezar significa «porque».',[['For the wages of sin is death','romans 6:23','Because the payment for sin is death'],['Reprove not a scorner, lest he hate thee','proverbs 9:8','Do not correct a mocker, or he will hate you']]]];
// Vocabulario teológico. [inglés, español, definición sencilla, cita, referencia, ejemplo de hoy]
export const TEO=[
['dios','Dios y su carácter',[
['holy','santo','set apart; completely pure','Exalt the LORD our God, and worship at his holy hill','psalms 99:9','They believe that God is holy and just.'],
['mercy','misericordia','kindness to someone who deserves punishment','his mercy endureth for ever','psalms 136:1','The prisoner begged for mercy.'],
['grace','gracia','a gift from God that nobody earns','where sin abounded, grace did much more abound','romans 5:20','Salvation, he said, is by grace alone.'],
['righteousness','justicia, rectitud','being and doing what is right before God','Abraham believed God, and it was counted unto him for righteousness','romans 4:3','The sermon was about the righteousness of God.'],
['wrath','ira','strong and just anger','the wrath of God is revealed from heaven against all ungodliness','romans 1:18','The prophets warned of God’s wrath.'],
['glory','gloria','greatness that deserves praise','The heavens declare the glory of God','psalms 19:1','They sang to the glory of God.'],
['almighty','todopoderoso','having all power','shall abide under the shadow of the Almighty','psalms 91:1','The prayer begins with “Almighty God”.'],
['wisdom','sabiduría','the ability to live and judge well','the LORD giveth wisdom','proverbs 2:6','She asked God for wisdom before deciding.']]],
['salvacion','Pecado y salvación',[
['sin','pecado; pecar','breaking God’s law; falling short of it','all have sinned, and come short of the glory of God','romans 3:23','He confessed his sins.'],
['transgression','transgresión','the act of breaking a law or command','Blessed is he whose transgression is forgiven','psalms 32:1','Every transgression has consequences.'],
['repentance','arrepentimiento','turning away from sin and towards God','the goodness of God leadeth thee to repentance','romans 2:4','True repentance changes the way you live.'],
['forgive','perdonar','to stop holding a wrong against someone','good, and ready to forgive','psalms 86:5','It took her years to forgive him.'],
['redemption','redención','being set free because a price was paid','the redemption that is in Christ Jesus','romans 3:24','The film is a story of guilt and redemption.'],
['justify','justificar; declarar justo','to declare someone righteous before God','being justified by faith, we have peace with God','romans 5:1','Luther taught that we are justified by faith.'],
['propitiation','propiciación','a sacrifice that turns away wrath','Whom God hath set forth to be a propitiation through faith in his blood','romans 3:25','“Propitiation” is a technical term in theology.'],
['salvation','salvación','being saved from sin and its results','it is the power of God unto salvation to every one that believeth','romans 1:16','The preacher spoke about salvation.']]],
['vida','Fe y vida cristiana',[
['faith','fe','trust in God and in what he has said','The just shall live by faith','romans 1:17','Her faith helped her through a hard year.'],
['hope','esperanza','confident expectation of something good','hope maketh not ashamed','romans 5:5','They never lost hope.'],
['pray','orar, rezar','to speak to God','Pray for the peace of Jerusalem','psalms 122:6','They pray together every evening.'],
['obedience','obediencia','doing what you have been told to do','for obedience to the faith among all nations','romans 1:5','He saw obedience as an answer to grace.'],
['humility','humildad','not thinking too highly of yourself','before honour is humility','proverbs 15:33','Real humility listens before it speaks.'],
['temptation','tentación','something that makes you want to do wrong','as in the day of temptation in the wilderness','psalms 95:8','He resisted the temptation to lie.'],
['sanctify','santificar','to make holy; to set apart for God','being sanctified by the Holy Ghost','romans 15:16','The verb “sanctify” comes from the Latin word for holy.'],
['bless','bendecir','to ask for or give God’s favour; to praise','Bless the LORD, O my soul','psalms 103:1','The minister blessed the couple.']]],
['pueblo','Iglesia y doctrina',[
['covenant','pacto','a solemn promise that binds two sides','He hath remembered his covenant for ever','psalms 105:8','Marriage is often described as a covenant.'],
['worship','adoración; adorar','to show love and honour to God','O come, let us worship and bow down','psalms 95:6','Sunday worship starts at ten.'],
['gospel','evangelio','the good news about Jesus Christ','I am not ashamed of the gospel of Christ','romans 1:16','He preached the gospel in several countries.'],
['preach','predicar','to give a religious talk in public','how shall they hear without a preacher?','romans 10:14','She has heard him preach many times.'],
['congregation','congregación','the people who meet to worship','in the midst of the congregation will I praise thee','psalms 22:22','The congregation stood up to sing.'],
['statute','estatuto','a written law or rule','The statutes of the LORD are right','psalms 19:8','The statute came into force in May.'],
['predestinate','predestinar','to decide beforehand; today, predestine','whom he did predestinate, them he also called','romans 8:30','Calvin wrote about how God predestines his people.'],
['election','elección','God’s choice of his people; also, a vote','that the purpose of God according to election might stand','romans 9:11','In theology, “election” has nothing to do with voting.']]]];
// Expresiones que el inglés de hoy tomó de estos libros. [expresión, significado, cita, referencia, ejemplo de hoy]
export const EXB=[
['pride goes before a fall','la soberbia precede a la caída','Pride goeth before destruction, and an haughty spirit before a fall','proverbs 16:18','He boasted all week and then lost. Pride goes before a fall.'],
['spare the rod and spoil the child','sin disciplina, el niño se malcría','He that spareth his rod hateth his son','proverbs 13:24','My grandfather used to say, “Spare the rod and spoil the child.”'],
['iron sharpens iron','las personas se mejoran unas a otras','Iron sharpeneth iron','proverbs 27:17','Train with better players: iron sharpens iron.'],
['a soft answer turns away wrath','una respuesta suave calma el enfado','A soft answer turneth away wrath','proverbs 15:1','Stay calm with that client. A soft answer turns away wrath.'],
['heap coals of fire on someone’s head','avergonzar a alguien respondiendo bien por mal','thou shalt heap coals of fire on his head','romans 12:20','She helped the man who had insulted her, heaping coals of fire on his head.'],
['a law unto yourself','hacer lo que uno quiere, sin atender a normas','these, having not the law, are a law unto themselves','romans 2:14','The new manager is a law unto himself.'],
['the powers that be','los que mandan, las autoridades','the powers that be are ordained of God','romans 13:1','The powers that be have decided to close the office.'],
['the wages of sin','las consecuencias de obrar mal','the wages of sin is death','romans 6:23','“I’ve got a terrible headache.” “The wages of sin!”'],
['all things work together for good','todo acaba sirviendo para bien','all things work together for good to them that love God','romans 8:28','She quoted Romans: all things work together for good.'],
['the apple of someone’s eye','la niña de sus ojos, lo más querido','Keep me as the apple of the eye','psalms 17:8','His granddaughter is the apple of his eye.'],
['at your wits’ end','desesperado, sin saber qué hacer','and are at their wit’s end','psalms 107:27','I’m at my wits’ end with this computer.'],
['out of the mouths of babes','los niños dicen grandes verdades','Out of the mouth of babes and sucklings','psalms 8:2','“Why don’t you just say sorry?” Out of the mouths of babes!'],
['my cup runneth over','tengo más de lo que necesito','my cup runneth over','psalms 23:5','Two job offers in a week: my cup runneth over.'],
['the valley of the shadow of death','un momento de peligro o dolor extremo','though I walk through the valley of the shadow of death','psalms 23:4','The song describes a walk through the valley of the shadow of death.'],
['green pastures','un lugar mejor, con más oportunidades','He maketh me to lie down in green pastures','psalms 23:2','He left the firm for greener pastures.'],
['from strength to strength','cada vez mejor','They go from strength to strength','psalms 84:7','The company has gone from strength to strength.'],
['a broken heart','un corazón roto, una gran pena','Reproach hath broken my heart','psalms 69:20','He never recovered from a broken heart.'],
['Vanity Fair','un mundo de lujo y apariencias','the name of that town is Vanity','pilgrim','Thackeray called his novel Vanity Fair after Bunyan’s town.'],
['the slough of despond','un estado de desánimo profundo','The name of the slough was Despond','pilgrim','After the defeat, the team sank into a slough of despond.']];
// En estos textos, algunas palabras del vocabulario B2 tienen un sentido distinto del general.
export const SENT={equity:'rectitud, justicia',counsel:'consejo',consent:'consentir, ceder',mock:'burlarse de',substance:'bienes, riqueza',froward:'perverso, torcido',heathen:'paganos, las naciones',hail:'saludar; llamar',countenance:'rostro, semblante',reprove:'reprender',scorn:'desprecio; despreciar',vessel:'vasija',ordain:'establecer, disponer',render:'dar, devolver',abide:'permanecer, morar',cleave:'aferrarse; partir',haste:'prisa',sore:'muy, gravemente; herida',vex:'afligir, angustiar',travail:'dolores de parto; fatiga'};
export const SENTP={'cut off':'en estos textos, destruir o excluir','put out':'apagar','put away':'apartar, quitar','set up':'levantar, establecer','take up':'alzar, tomar','bring up':'hacer subir; criar'};
// Generado con los textos de data/b1: tramos de cada capítulo, títulos de Bunyan (propios) y salmos que versificó Watts.
export const TRAMOS={"proverbs":[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],"psalms":[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,4,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],"romans":[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],"pilgrim":[1,1,4,8,1,1,7,2,4,16,10,1,7,12,2,1],"watts":[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,4,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1]};
export const TIT=["The dream begins","The Wicket Gate is shown","The Slough of Despond","The Wicket Gate and the Interpreter’s House","The Cross","Simple, Sloth and Presumption","The Hill Difficulty and the Palace Beautiful","The Valley of Humiliation","Apollyon and the Valley of the Shadow of Death","Faithful, Talkative and Vanity Fair","Hopeful, By-ends and Doubting Castle","The Delectable Mountains","Ignorance, Little-Faith and the Flatterer","The Enchanted Ground and Beulah","The River and the Celestial City","The author’s conclusion"],WSAL='1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 29 30 31 32 33 34 35 36 37 38 39 40 41 42 44 45 46 47 48 49 50 51 53 55 56 57 58 60 61 62 63 65 66 67 68 69 71 72 73 74 75 76 77 78 80 81 82 83 84 85 86 87 89 90 91 92 93 94 95 96 97 98 99 100 101 102 103 104 105 106 107 109 110 111 112 113 114 115 116 117 118 119 120 121 122 123 124 125 126 127 128 129 130 131 132 133 134 135 136 138 139 141 142 143 144 145 146 147 148 149 150'.split(' ').map(Number);
