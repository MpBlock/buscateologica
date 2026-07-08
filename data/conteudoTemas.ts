type ConteudoTema = {
  titulo: string;
  texto: string[];
  referencias?: string[];
};

export const conteudoTemas: Record<string, ConteudoTema> = {
  "divindade-de-cristo": {
    titulo: "Divindade de Cristo",
    texto: [
      "O Concílio de Niceia (325) definiu dogmaticamente a plena divindade de Jesus Cristo por meio do Símbolo Niceno. Nele, o Filho é confessado como 'Deus de Deus, Luz da Luz, Deus verdadeiro de Deus verdadeiro', 'gerado, não criado' e 'consubstancial ao Pai', por meio de quem todas as coisas vieram a existir.",
    
      "Com essas formulações, o concílio declarou que o Filho possui a mesma essência (substância) divina do Pai (homoousios), sendo eterno e verdadeiro Deus. A intenção do concílio não foi introduzir uma nova doutrina, mas definir oficialmente a fé da Igreja diante da controvérsia ariana.",

      "A definição foi formulada em resposta aos ensinamentos de Ário, presbítero de Alexandria, que afirmava que o Filho havia sido criado pelo Pai e, portanto, não era eterno nem possuía a mesma natureza divina.",

      "Trecho do Símbolo Niceno:",

      "E em um só Senhor Jesus Cristo,",
      "o Filho de Deus,",
      "gerado do Pai,",
      "unigênito,",
      "isto é, da substância do Pai,",
      "Deus de Deus,",
      "Luz da Luz,",
      "Deus verdadeiro de Deus verdadeiro,",
      "gerado, não criado,",
      "consubstancial ao Pai,",
      "por meio de quem todas as coisas vieram a existir.",

      "O termo 'consubstancial' (homoousios) significa que o Filho possui a mesma essência ou natureza divina do Pai, distinguindo-se das criaturas e afirmando sua plena divindade."
    ],
    referencias: [
      "Concílio de Niceia I (325). Símbolo Niceno.",
      "TANNER, Norman P., SJ (ed.). Decrees of the Ecumenical Councils. Vol. 1: Nicaea I to Lateran V.",
      "João 1:1-3.",
      "João 8:58.",
      "Colossenses 1:15-17.",
      "Hebreus 1:3.",
      "Hebreus 1:8.",
      "Filipenses 2:6-11.",
      "Tito 2:13."
    ]
    
  },

  "combate-ao-arianismo": {
    titulo: "Combate ao Arianismo",
    texto: [
      "O Concílio de Niceia (325) respondeu à controvérsia ariana definindo a plena divindade do Filho no Símbolo Niceno e condenando formalmente os ensinamentos de Ário por meio de seus anátemas.",

      "Ário, presbítero de Alexandria, ensinava que o Filho havia sido criado pelo Pai e, portanto, não era eterno nem possuía a mesma natureza divina. Em resposta, o concílio declarou que o Filho é 'gerado, não criado' e 'consubstancial (homoousios) ao Pai', afirmando que compartilha da mesma essência divina.",

      "Os anátemas do Concílio de Niceia rejeitam explicitamente as afirmações de que o Filho teria tido um início no tempo, teria sido criado a partir do nada, possuiria natureza diferente da do Pai ou estaria sujeito à mudança. Essas proposições foram condenadas como incompatíveis com a fé cristã professada pela Igreja.",

      "Os anátemas fazem parte do texto original do Símbolo Niceno de 325 e não foram mantidos na redação do Credo Niceno-Constantinopolitano promulgado no Concílio de Constantinopla (381).",

      "Trecho dos anátemas:",

      "Quanto àqueles que dizem:",
      "'Houve um tempo em que ele não existia',",
      "'Antes de ser gerado, ele não existia',",
      "'Ele veio à existência a partir do nada',",
      "'O Filho de Deus é de outra hipóstase ou substância',",
      "'O Filho está sujeito à alteração ou mudança' —",
      "a Igreja católica e apostólica os anatematiza."
    ],
    referencias: [
      "Concílio de Niceia I (325). Símbolo Niceno: Anátemas contra o arianismo.",
      "TANNER, Norman P., SJ (ed.). Decrees of the Ecumenical Councils. Vol. 1: Nicaea I to Lateran V.",
      "João 1:1-3.",
      "João 10:30.",
      "Colossenses 1:15-17.",
      "Hebreus 1:3.",
      "Hebreus 1:8."
    ]
  },

  "formulacao-do-credo-niceno": {
    titulo: "Formulação do Credo Niceno",
    texto: [
      "O Símbolo Niceno foi promulgado pelo Primeiro Concílio de Niceia em 325 como a declaração oficial da fé cristã diante da controvérsia ariana. Este é o texto original de 325 e não a versão ampliada posteriormente no Concílio de Constantinopla (381).",

      "O Concílio de Constantinopla ampliou principalmente a seção referente ao Espírito Santo e suprimiu os anátemas finais, dando origem ao texto atualmente conhecido como Credo Niceno-Constantinopolitano.",

      "Trecho do Símbolo Niceno (325):",

      "Cremos em um só Deus,",
      "o Pai todo-poderoso,",
      "criador de todas as coisas visíveis e invisíveis.",
      "E em um só Senhor Jesus Cristo,",
      "o Filho de Deus,",
      "gerado do Pai,",
      "unigênito,",
      "isto é, da substância do Pai,",
      "Deus de Deus,",
      "Luz da Luz,",
      "Deus verdadeiro de Deus verdadeiro,",
      "gerado, não criado,",
      "consubstancial ao Pai,",
      "por meio de quem todas as coisas vieram a existir,",
      "as que estão no céu e as que estão na terra;",
      "o qual, por nós, homens, e para a nossa salvação,",
      "desceu,",
      "e se encarnou,",
      "fez-se homem,",
      "padeceu,",
      "e ressuscitou ao terceiro dia,",
      "subiu aos céus,",
      "e virá julgar os vivos e os mortos.",
      "E no Espírito Santo.",

      "Anátemas do Concílio de Niceia:",

      "Quanto àqueles que dizem: 'Houve um tempo em que ele não existia',",
      "'Antes de ser gerado, ele não existia',",
      "'Ele veio à existência a partir do nada',",
      "'O Filho de Deus é de outra hipóstase ou substância',",
      "'O Filho está sujeito à alteração ou mudança' —",
      "a Igreja católica e apostólica os anatematiza.",

      "No contexto do século IV, a expressão 'Igreja católica e apostólica' significa a Igreja universal que preservava a fé apostólica, e não uma referência exclusiva à atual Igreja Católica Romana."
    ],
    referencias: [
      "Concílio de Niceia I (325). Símbolo Niceno.",
      "Concílio de Constantinopla I (381). Credo Niceno-Constantinopolitano.",
      "TANNER, Norman P., SJ (ed.). Decrees of the Ecumenical Councils. Vol. 1: Nicaea I to Lateran V."
    ]
  },

  "regras-disciplinares-da-igreja": {
    titulo: "Regras disciplinares da Igreja",
    texto: [
      "Além da definição doutrinária sobre a divindade de Cristo, o Concílio de Niceia (325) promulgou vinte cânones disciplinares destinados à organização da vida eclesiástica. Esses cânones tratam da disciplina do clero, ordenações, jurisdição episcopal, penitência e prática litúrgica. A seguir apresenta-se um resumo de seu conteúdo.",

      "Cânone 1 — Autocastração",
      "Clérigos que foram castrados por necessidade médica ou por violência poderiam permanecer no ministério. Entretanto, quem praticasse a autocastração voluntariamente seria afastado do clero.",

      "Cânone 2 — Ordenação de neófitos",
      "Recém-convertidos não deveriam ser elevados rapidamente ao episcopado ou ao ministério, sendo necessário um período adequado de instrução, amadurecimento e prova de conduta, conforme 1 Timóteo 3:6.",

      "Cânone 3 — Convivência com mulheres",
      "Bispos, presbíteros e diáconos não deveriam residir com mulheres, exceto parentes próximos ou pessoas que estivessem acima de qualquer suspeita moral.",

      "Cânone 4 — Ordenação episcopal",
      "Um bispo deveria ser ordenado por todos os bispos da província ou, quando isso não fosse possível, por pelo menos três, com o consentimento dos demais e confirmação do metropolita.",

      "Cânone 5 — Excomunhão e reconciliação",
      "As decisões de excomunhão deveriam ser respeitadas por todas as igrejas, garantindo-se, contudo, a revisão dos casos para evitar injustiças.",

      "Cânone 6 — Jurisdição das sedes antigas",
      "O concílio confirmou os antigos costumes segundo os quais o bispo de Alexandria exercia jurisdição sobre o Egito, a Líbia e a Pentápolis, de maneira semelhante aos privilégios tradicionalmente reconhecidos ao bispo de Roma. Também preservou os direitos da Igreja de Antioquia e das demais províncias.",

      "Cânone 7 — Honra a Jerusalém",
      "Reconheceu ao bispo de Jerusalém uma posição especial de honra, preservando-se, porém, a autoridade do metropolita da província.",

      "Cânone 8 — Recepção dos novacianos",
      "Os novacianos que retornassem à Igreja deveriam professar sua adesão à fé da Igreja e poderiam permanecer no clero, quando considerados aptos.",

      "Cânone 9 — Ordenações irregulares",
      "Ordenações realizadas sem investigação adequada ou envolvendo pessoas impedidas por faltas graves deveriam ser consideradas inválidas.",

      "Cânone 10 — Clérigos que haviam negado a fé",
      "Quem tivesse negado a fé durante as perseguições e posteriormente fosse ordenado deveria ser removido do clero.",

      "Cânone 11 — Penitência dos lapsos",
      "Cristãos que abandonaram a fé durante as perseguições poderiam ser reconciliados mediante um período determinado de penitência.",

      "Cânone 12 — Retorno ao serviço militar",
      "Aqueles que abandonaram o serviço militar por motivos religiosos, mas retornaram por interesse próprio, deveriam cumprir penitência antes da plena reconciliação.",

      "Cânone 13 — Comunhão aos moribundos",
      "Nenhum cristão em perigo de morte deveria ser privado da comunhão (viático), mesmo que estivesse cumprindo penitência.",

      "Cânone 14 — Catecúmenos",
      "Catecúmenos que abandonaram a fé deveriam permanecer durante determinado período entre os ouvintes antes de serem readmitidos ao processo de preparação para o batismo.",

      "Cânone 15 — Transferência de clérigos",
      "Bispos, presbíteros e diáconos não deveriam transferir-se de uma cidade para outra sem autorização, evitando desordens na organização eclesiástica.",

      "Cânone 16 — Clérigos fugitivos",
      "Clérigos que abandonassem sua igreja local não deveriam ser recebidos em outra comunidade sem a devida autorização.",

      "Cânone 17 — Usura",
      "Clérigos que cobrassem juros ou praticassem usura deveriam ser depostos do ministério.",

      "Cânone 18 — Funções dos diáconos",
      "Os diáconos não deveriam distribuir a Eucaristia aos presbíteros nem assumir funções próprias dos bispos ou presbíteros.",

      "Cânone 19 — Paulianistas",
      "Os seguidores de Paulo de Samósata, ao ingressarem na Igreja, deveriam ser batizados e, quando necessário, receber nova ordenação segundo as normas da Igreja.",

      "Cânone 20 — Postura litúrgica",
      "Foi determinado que as orações públicas aos domingos e durante o período pascal fossem realizadas de pé, como expressão da alegria da ressurreição.",

      "Observação: Os vinte cânones de Niceia tratam de questões disciplinares e administrativas da Igreja. Eles regulamentam a organização e a prática eclesiástica, distinguindo-se das definições doutrinárias expressas no Símbolo Niceno."
    ],
    referencias: [
      "Concílio de Niceia I (325). Cânones disciplinares.",
      "TANNER, Norman P., SJ (ed.). Decrees of the Ecumenical Councils. Vol. 1: Nicaea I to Lateran V.",
      "SCHAFF, Philip (ed.). Nicene and Post-Nicene Fathers. Series II, Vol. XIV.",
      "HEFELE, Karl Joseph von. A History of the Councils of the Church.",
      "1 Timóteo 3:6."
    ]
  },

  "data-da-pascoa": {
    titulo: "Data da Páscoa",
    texto: [
      "O Concílio de Niceia (325) decidiu que a celebração da Páscoa deveria ocorrer em uma única data para toda a Igreja. Embora essa decisão tenha sido tomada pelo concílio, nenhum cânone específico sobre o assunto foi preservado entre os vinte cânones disciplinares.",

      "O conhecimento dessa decisão provém principalmente da carta do imperador Constantino aos bispos que não participaram do concílio, bem como dos relatos de historiadores eclesiásticos como Eusébio de Cesareia.",

      "Segundo a carta de Constantino:",

      "“Também foi decidido, a respeito da santíssima festa da Páscoa, que ela fosse celebrada por todos em um único e mesmo dia.”",

      "A carta explica que os bispos consideraram inadequado que diferentes igrejas celebrassem a Páscoa em datas distintas e defenderam uma celebração comum em toda a cristandade. Ela também utiliza linguagem crítica em relação aos judeus, característica do contexto histórico e da retórica do século IV.",

      "A partir dessa decisão, buscou-se estabelecer uma celebração unificada da Páscoa entre as igrejas cristãs, rompendo com a prática de algumas comunidades que seguiam o calendário judaico para determinar a data da festa."
    ],
    referencias: [
      "CONSTANTINO I. Carta aos bispos sobre a celebração da Páscoa (325).",
      "EUSÉBIO DE CESAREIA. Vida de Constantino, Livro III.",
      "TANNER, Norman P., SJ (ed.). Decrees of the Ecumenical Councils. Vol. 1: Nicaea I to Lateran V.",
      "SCHAFF, Philip (ed.). Nicene and Post-Nicene Fathers. Series II."
    ]
  },

  // CONCÍLIO DE CONSTANTINOPLA I (381)
  "divindade-do-espirito-santo": {
    titulo: "Divindade do Espírito Santo",
    texto: [
      "O Concílio de Constantinopla I (381) reafirmou a fé definida em Niceia e ampliou o Símbolo Niceno com uma declaração mais completa sobre o Espírito Santo.",

      "O concílio respondeu especialmente aos macedonianos (também chamados pneumatômacos), que negavam ou diminuíam a plena divindade do Espírito Santo.",

      "O Credo Niceno-Constantinopolitano declara:",

      "\"E no Espírito Santo, Senhor e vivificador, que procede do Pai, que com o Pai e o Filho é adorado e glorificado, e que falou pelos profetas.\"", 

      "Ao confessar o Espírito Santo como 'Senhor' e afirmar que recebe a mesma adoração e glória tributadas ao Pai e ao Filho, o concílio declarou sua plena divindade e personalidade, rejeitando qualquer entendimento de que fosse uma criatura ou um ser inferior.",

      "Essa formulação tornou-se um dos pilares da doutrina cristã da Trindade."
    ],
    referencias: [
      "Concílio de Constantinopla I (381). Credo Niceno-Constantinopolitano.",
      "TANNER, Norman P., SJ (ed.). Decrees of the Ecumenical Councils. Vol. 1: Nicaea I to Lateran V.",
      "Atos 5:3-4.",
      "2 Coríntios 13:14.",
      "Mateus 28:19."
    ]
  },

  "forma-final-do-credo-niceno-constantinopolitano": {
    titulo: "Forma final do Credo Niceno-Constantinopolitano",
    texto: [
      "O Concílio de Constantinopla I (381) não criou um novo credo, mas aprofundou e ampliou a confissão do Concílio de Niceia (325) para incluir uma cristologia mais detalhada e uma definição clara da divindade do Espírito Santo.",
      "A forma completa é:",
      "Cremos em um só Deus, o Pai todo-poderoso, criador de todas as coisas visíveis e invisíveis.",
      "E em um só Senhor Jesus Cristo, o Filho unigênito de Deus, gerado pelo Pai antes de todos os séculos; Luz da Luz, Deus verdadeiro de Deus verdadeiro; gerado, não criado, consubstancial ao Pai, por meio do qual todas as coisas foram feitas.",
      "Por nós, homens, e para a nossa salvação, desceu dos céus; se encarnou pelo Espírito Santo em Maria Virgem; e se fez homem.",
      "Foi crucificado por nós sob Pôncio Pilatos, padeceu e foi sepultado.",
      "Ressuscitou ao terceiro dia, conforme as Escrituras.",
      "Subiu aos céus e está assentado à direita do Pai.",
      "E de novo virá com glória para julgar os vivos e os mortos; o seu reino não terá fim.",
      "E no Espírito Santo, Senhor, vivificador, que procede do Pai; e com o Pai e o Filho deve ser adorado e glorificado; que foi falado pelos profetas.",
      "Na Santa Igreja Católica e Apostólica. Reconhecemos um só batismo para a remissão dos pecados. E esperamos a ressurreição dos mortos e a vida do mundo futuro. Amém.",
      "Este credo permanece como a confissão comum das principais tradições cristãs até os dias de hoje."
    ],
    referencias: [
      "Concílio de Constantinopla I (381). Credo Niceno-Constantinopolitano.",
      "In: TANNER, Norman P., SJ (ed.). Decrees of the Ecumenical Councils. Vol. 1: Nicaea I to Lateran V."
    ]
  },

  "confirmacao-da-condenacao-do-arianismo": {
    titulo: "Confirmação da Condenação do Arianismo",
    texto: [
      "O Concílio de Constantinopla I (381) reafirmou integralmente a fé proclamada pelo Concílio de Niceia (325) e confirmou a condenação das doutrinas arianas.",

      "No Cânone 1, o concílio declarou que a fé dos 318 padres reunidos em Niceia deveria permanecer inalterada e condenou diversas heresias que continuavam dividindo a Igreja, entre elas o arianismo, o semi-arianismo, o macedonianismo, o sabelianismo, o marcelianismo e o apolinarismo.",

      "Ao ampliar o Credo Niceno com uma declaração mais desenvolvida sobre o Espírito Santo, o concílio fortaleceu a doutrina trinitária e consolidou a ortodoxia nicena.",

      "Com essa decisão, Constantinopla I confirmou a plena igualdade do Pai, do Filho e do Espírito Santo na única essência divina."
    ],
    referencias: [
      "Concílio de Constantinopla I (381). Cânone 1.",
      "TANNER, Norman P., SJ (ed.). Decrees of the Ecumenical Councils. Vol. 1: Nicaea I to Lateran V."
    ]
  },

  "questoes-disciplinares-e-administrativas": {
    titulo: "Questões Disciplinares e Administrativas",
    texto: [
      "Além das definições doutrinárias, o Concílio de Constantinopla I promulgou sete cânones destinados à organização da Igreja.",
      "Cânone 1 — Confirmou a fé definida em Niceia e condenou diversas heresias, incluindo o arianismo, o macedonianismo, o sabelianismo, o marcelianismo e o apolinarismo.",
      "Cânone 2 — Determinou que cada bispo exercesse autoridade apenas sobre sua própria diocese ou província, evitando interferências entre igrejas locais.",
      "Cânone 3 — Estabeleceu que o bispo de Constantinopla teria a precedência de honra imediatamente após o bispo de Roma, por ser Constantinopla a 'Nova Roma'.",
      "Cânone 4 — Declarou inválida a ordenação de Máximo, o Cínico, como bispo de Constantinopla.",
      "Os demais cânones tratam de questões administrativas e da comunhão entre diferentes igrejas, buscando preservar a unidade e a ordem eclesiástica."
    ],
    referencias: [
      "Concílio de Constantinopla I (381). Cânones.",
      "TANNER, Norman P., SJ (ed.). Decrees of the Ecumenical Councils. Vol. 1: Nicaea I to Lateran V.",
      "HEFELE, Karl Joseph von. A History of the Councils of the Church."
    ]
  },
  
  "questoes-disciplinares-e-administrativas-constantinopla": {
    titulo: "Questões Disciplinares e Administrativas",
    texto: [
      "Além das definições doutrinárias, o Concílio de Constantinopla I promulgou sete cânones destinados à organização da Igreja.",

      "Cânone 1 — Confirmou a fé definida em Niceia e condenou diversas heresias, incluindo o arianismo, o macedonianismo, o sabelianismo, o marcelianismo e o apolinarismo.",

      "Cânone 2 — Determinou que cada bispo exercesse autoridade apenas sobre sua própria diocese ou província, evitando interferências entre igrejas locais.",

      "Cânone 3 — Estabeleceu que o bispo de Constantinopla teria a precedência de honra imediatamente após o bispo de Roma, por ser Constantinopla a 'Nova Roma'.",

      "Cânone 4 — Declarou inválida a ordenação de Máximo, o Cínico, como bispo de Constantinopla.",

      "Os demais cânones tratam de questões administrativas e da comunhão entre diferentes igrejas, buscando preservar a unidade e a ordem eclesiástica."
    ],
    referencias: [
      "Concílio de Constantinopla I (381). Cânones.",
      "TANNER, Norman P., SJ (ed.). Decrees of the Ecumenical Councils. Vol. 1: Nicaea I to Lateran V.",
      "HEFELE, Karl Joseph von. A History of the Councils of the Church."
    ]
  },

  "unidade-e-ortodoxia-da-igreja": {
    titulo: "Unidade e Ortodoxia da Igreja",
    texto: [
      "O Concílio de Constantinopla I (381) teve como principal objetivo restaurar a unidade da Igreja após décadas de controvérsias doutrinárias iniciadas pelo arianismo.",

      "Para isso, reafirmou a autoridade do Concílio de Niceia (325), confirmou a doutrina da plena divindade do Filho e declarou explicitamente a plena divindade do Espírito Santo.",

      "O concílio condenou diversas heresias que continuavam dividindo a Igreja e fortaleceu a doutrina da Trindade, tornando o Credo Niceno-Constantinopolitano a principal profissão de fé da ortodoxia cristã.",

      "A partir desse concílio, a fé nicena consolidou-se progressivamente como a expressão oficial da doutrina trinitária nas principais igrejas cristãs do Oriente e do Ocidente."
    ],
    referencias: [
      "Concílio de Constantinopla I (381).",
      "TANNER, Norman P., SJ (ed.). Decrees of the Ecumenical Councils. Vol. 1: Nicaea I to Lateran V.",
      "HEFELE, Karl Joseph von. A History of the Councils of the Church.",
      "SCHAFF, Philip (ed.). Nicene and Post-Nicene Fathers."
    ]
  },

  // CONCÍLIO DE ÉFESO (431)
  "maria-como-theotokos-mae-de-deus": {
    titulo: "Maria como Theotokos (Mãe de Deus)",
    texto: [
      "O Concílio de Éfeso (431) afirmou dogmaticamente que Maria é verdadeiramente Theotokos (Mãe de Deus), rejeitando a posição de Nestório, que preferia o título Christotokos (Mãe de Cristo).",
      "O concílio declarou:",
      "Se alguém não confessar que o Emmanuel é verdadeiramente Deus e que, por isso, a Santa Virgem é Theotokos, pois gerou segundo a carne o Verbo de Deus feito carne, seja anátema.", 
      "O título Theotokos não pretende exaltar Maria acima de sua condição humana nem atribuir-lhe origem da natureza divina. Seu objetivo é afirmar que aquele que nasceu dela é o próprio Verbo eterno de Deus encarnado.",
      "Assim, o concílio protegeu a doutrina da união hipostática, confessando que Jesus Cristo é uma única pessoa divina que assumiu plenamente a natureza humana.",
      "A definição de Éfeso tornou-se um marco fundamental da cristologia, preservando a unidade da pessoa de Cristo contra as interpretações nestorianas."
    ],
    referencias: [
      "Concílio de Éfeso (431). Primeiro Anátema de Cirilo de Alexandria.",
      "TANNER, Norman P., SJ (ed.). Decrees of the Ecumenical Councils. Vol. 1: Nicaea I to Lateran V.",
      "Lucas 1:43.",
      "João 1:14."
    ]
  },

  "maria-theotokos": {
    titulo: "Maria como Theotokos (Mãe de Deus)",
    texto: [
      "O Concílio de Éfeso (431) afirmou dogmaticamente que Maria é verdadeiramente Theotokos (Mãe de Deus), rejeitando a posição de Nestório, que preferia o título Christotokos (Mãe de Cristo).",

      "O concílio declarou:",

      "Se alguém não confessar que o Emmanuel é verdadeiramente Deus e que, por isso, a Santa Virgem é Theotokos, pois gerou segundo a carne o Verbo de Deus feito carne, seja anátema.", 

      "O título Theotokos não pretende exaltar Maria acima de sua condição humana nem atribuir-lhe origem da natureza divina. Seu objetivo é afirmar que aquele que nasceu dela é o próprio Verbo eterno de Deus encarnado.",

      "Assim, o concílio protegeu a doutrina da união hipostática, confessando que Jesus Cristo é uma única pessoa divina que assumiu plenamente a natureza humana.",

      "A definição de Éfeso tornou-se um marco fundamental da cristologia, preservando a unidade da pessoa de Cristo contra as interpretações nestorianas."
    ],
    referencias: [
      "Concílio de Éfeso (431). Primeiro Anátema de Cirilo de Alexandria.",
      "TANNER, Norman P., SJ (ed.). Decrees of the Ecumenical Councils. Vol. 1: Nicaea I to Lateran V.",
      "Lucas 1:43.",
      "João 1:14."
    ]
  },

  "condenacao-do-nestorianismo": {
    titulo: "Condenação do Nestorianismo",
    texto: [
      "O Concílio condenou a doutrina atribuída a Nestório, segundo a qual Cristo estaria dividido em duas pessoas ou sujeitos distintos.",
      "Nestório, Patriarca de Constantinopla, havia ensinado que em Cristo há uma conjunção (synapheia) contingente de duas pessoas — a Pessoa divina do Logos e a pessoa humana de Jesus — mas não uma verdadeira união pessoal.",
      "Isso implicava que Maria teria dado à luz apenas ao homem Jesus, não ao Logos divino, e portanto não seria a Mãe de Deus.",
      "Os Anátemas de Cirilo, lidos e confirmados pelo Concílio, condenam a heresia em várias frentes:",
      "Anatematismo 1: 'Se alguém não confessar que o Emmanuel é verdadeiramente Deus... seja anátema.'",
      "Anatematismo 3: 'Se alguém distribui entre duas pessoas ou hipóstases a expressão contida no evangelho e nos apóstolos... e aplicar parte delas somente aos homens... seja anátema.'",
      "Anatematismo 5: 'Se alguém ousa dizer que Cristo é um homem que traz Deus, mas não crê que o Logos é Deus em verdade, já que o Logos se fez carne... seja anátema.'",
      "O Concílio reafirmou que há uma única pessoa em Cristo e uma verdadeira união entre o divino e o humano, não meramente uma proximidade ou conjunção superficial."
    ],
    referencias: [
      "Concílio de Éfeso (431). Anátemas de Cirilo de Alexandria (12 anátemas).",
      "In: TANNER, Norman P., SJ (ed.). Decrees of the Ecumenical Councils. Vol. 1: Nicaea I to Lateran V."
    ]
  },

  "confirmacao-dos-concilios-anteriores": {
    titulo: "Confirmação dos Concílios Anteriores",
    texto: [
      "O Concílio de Éfeso (431) reafirmou solenemente a autoridade da fé definida pelo Concílio de Niceia (325), reconhecendo-a como a expressão normativa da doutrina cristã.",

      "Na primeira sessão do concílio foi lido o Símbolo Niceno, e os bispos declararam que essa profissão de fé permanecia suficiente para refutar os erros doutrinários então existentes.",

      "O concílio também proibiu a elaboração de qualquer nova profissão de fé destinada a substituir ou alterar o Símbolo Niceno.",

      "Essa decisão visava preservar a continuidade da fé recebida dos Padres reunidos em Niceia e impedir que novas formulações contradissessem a doutrina já definida sobre Cristo e a Trindade.",

      "Embora tenha reafirmado a fé nicena, o Concílio de Éfeso desenvolveu sua reflexão principalmente sobre a unidade da pessoa de Cristo e sobre o título de Maria como Theotokos."
    ],
    referencias: [
      "Concílio de Éfeso (431). Sessão I.",
      "Concílio de Éfeso (431). Cânone VII.",
      "TANNER, Norman P., SJ (ed.). Decrees of the Ecumenical Councils. Vol. 1: Nicaea I to Lateran V."
    ]
  },

  // CONCÍLIO DE CALCEDÔNIA (451)
  "cristo-verdadeiro-deus-e-verdadeiro-homem": {
    titulo: "Cristo Verdadeiro Deus e Verdadeiro Homem",
    texto: [
      "O Concílio de Calcedônia (451) definiu dogmaticamente que Jesus Cristo é verdadeiro Deus e verdadeiro homem, possuindo duas naturezas completas, sem confusão, sem mudança, sem divisão e sem separação, unidas em uma única pessoa (hipóstase).",
      "A Definição de Calcedônia declara: 'Ensinamos unanimemente que em um único e mesmo Cristo, Nosso Senhor Jesus Cristo, Filho único, deve ser confessado: perfeito em sua divindade e perfeito em sua humanidade, verdadeiramente Deus e verdadeiramente homem.'",
      "Cristo é confessado como possuindo:",
      "— Uma divindade perfeita e completa segundo a qual é coessencial (homoousios) ao Pai;",
      "— Uma humanidade perfeita e completa, como a nossa, mas sem pecado, segundo a qual é coessencial (homoousios) a nós.",
      "A Definição claramente afirma: 'Em um só e mesmo Cristo, nosso Senhor, numa só pessoa e numa só hipóstase, nós reconhecemos duas naturezas — a saber, natureza divina e natureza humana —, encontrando-se nele essas duas naturezas sem confusão, sem mudança, sem divisão e sem separação.'",
      "Essa definição protege contra as interpretações atribuídas a Eutiques (eutiquianismo) e contra o nestorianismo.",
      "A verdade encarnacional exige ambas as realidades: que Cristo seja completamente divino (pois de outra forma não poderia salvar-nos) e completamente humano (pois de outra forma não seria verdadeiramente um redentor da nossa natureza)."
    ],
    referencias: [
      "Concílio de Calcedônia (451). Definição de Calcedônia.",
      "In: TANNER, Norman P., SJ (ed.). Decrees of the Ecumenical Councils. Vol. 1: Nicaea I to Lateran V."
    ]
  },

  "uniao-hipostatica": {
    titulo: "União Hipostática",
    texto: [
      "O Concílio de Calcedônia (451) estabeleceu o conceito teológico da união hipostática como a maneira pela qual as duas naturezas em Cristo — divina e humana — estão unidas sem confusão, sem mudança, sem divisão e sem separação.",
      "A Definição de Calcedônia expõe os quatro adjetivos que descrevem essa união única:",
      "Sem confusão — As duas naturezas não se misturam nem formam uma terceira natureza.",
      "Sem mudança — Nenhuma natureza é transformada na outra.",
      "Sem divisão — Cristo não está dividido em duas pessoas.",
      "Sem separação — As duas naturezas permanecem inseparavelmente unidas na única pessoa do Filho.",
      "Em suma: há dois elementos reais (natureza divina e natureza humana), mas eles existem numa única realidade pessoal (hipóstase). A doutrina evita tanto a fusão quanto a divisão.",
      "A relevância soteriológica da união hipostática está em que, sendo uma pessoa única, as ações de Cristo na história têm valor infinito e redentor para toda a humanidade."
    ],
    referencias: [
      "Concílio de Calcedônia (451). Definição de Calcedônia.",
      "In: TANNER, Norman P., SJ (ed.). Decrees of the Ecumenical Councils. Vol. 1: Nicaea I to Lateran V."
    ]
  },

  "condenacao-do-monofisismo": {
    titulo: "Condenação do Monofisismo",
    texto: [
      "O Concílio de Calcedônia (451) condenou formalmente o monofisismo, a heresia que afirmava que Cristo possui apenas uma natureza — a natureza divina — e não uma verdadeira natureza humana completa.",
      "Os monofisitas, segundo a interpretação atribuída a Eutiques, após a encarnação Cristo possuía apenas uma natureza, de modo que sua humanidade deixava de permanecer distinta.",
      "Essa heresia foi rejeitada pelo Concílio em vários pontos de sua Definição:",
      "A Definição enfatiza: 'Confessamos um só Cristo... perfeito em sua divindade e perfeito em sua humanidade, verdadeiramente Deus e verdadeiramente homem.'",
      "E mais claramente: 'Reconhecemos em uma só pessoa e uma só hipóstase duas naturezas — a saber, natureza divina e natureza humana — encontrando-se nele essas duas naturezas sem confusão, sem mudança.'",
      "O Concílio exigiu a confissão de duas naturezas intactas, uma humanidade completa e verdadeira em Cristo.",
      "A rejeição do monofisismo protege tanto a transcendência divina (a Divindade não sofre mudança) quanto a realidade e valor da redenção humana (Cristo verdadeiramente assumiu a natureza humana a fim de salvá-la).",
      "A sentença do Concílio contra Eutiques e seus seguidores os declara anátema e os afasta da comunhão da Igreja."
    ],
    referencias: [
      "Concílio de Calcedônia (451). Definição de Calcedônia; Condenação de Eutiques.",
      "In: TANNER, Norman P., SJ (ed.). Decrees of the Ecumenical Councils. Vol. 1: Nicaea I to Lateran V."
    ]
  },

  "confirmacao-dos-concilios-anteriores-calcedonia": {
    titulo: "Confirmação dos Concílios Anteriores Calcedônia",
    texto: [
      "O Concílio de Calcedônia (451) confirmou e reafirmou as decisões dos três concílios ecumênicos anteriores: Niceia (325), Constantinopla (381) e Éfeso (431).",
      "A Definição de Calcedônia começa afirmando: 'Os trezentos e dezoito padres do Concílio reunido em Niceia... estabeleceram o símbolo correto, destruindo toda heresia; igualmente, acrescentou-se, em Constantinopla, pela confirmação do mesmo símbolo, o conoeimento da natureza do Espírito Santo.'",
      "O Concílio reconhece também o Concílio de Éfeso: 'E tanto quanto foi necessário para os combates contra as heresias que então rebentavam, a primeira assembleia geral... e a segunda grande assembleia geral proclamaram suas definições a respeito de Jesus Cristo nosso Senhor.'",
      "Essa continuidade demonstra que a Igreja uno um corpo de doutrina coerente através dos séculos, e que cada concílio esclarecia ou aprofundava verdades já implícitas nas confissões anteriores.",
      "A Definição de Calcedônia deu formulação clássica à doutrina cristológica iniciada em Niceia, aprofundado em Constantinopla e aplicado contra o nestorianismo em Éfeso ao finalmente estabelecer com precisão o relacionamento das duas naturezas em Cristo.",
      "Calcedônia fez questão de sublinhar: nenhuma das definições anteriores seria negada ou modificada, mas sim conservada e confirmada integralmente."
    ],
    referencias: [
      "Concílio de Calcedônia (451). Definição de Calcedônia; Confirmação dos Concílios anteriores.",
      "In: TANNER, Norman P., SJ (ed.). Decrees of the Ecumenical Councils. Vol. 1: Nicaea I to Lateran V."
    ]
  },

  "definicao-de-calcedonia": {
    titulo: "Definição de Calcedônia",

    texto: [
      "A Definição de Calcedônia, promulgada pelo Concílio de Calcedônia (451), tornou-se a formulação clássica da cristologia ortodoxa. Seu objetivo foi esclarecer como as naturezas divina e humana coexistem em Jesus Cristo, respondendo tanto ao nestorianismo quanto à doutrina atribuída a Eutiques.",

      "Seguindo o ensinamento das Escrituras e a tradição dos Concílios de Niceia (325), Constantinopla (381) e Éfeso (431), os Padres reunidos em Calcedônia declararam:",

      "\"Seguindo, pois, os santos Padres, todos unanimemente ensinamos a confessar um só e mesmo Filho, nosso Senhor Jesus Cristo, perfeito na divindade e perfeito na humanidade; verdadeiramente Deus e verdadeiramente homem; consubstancial ao Pai segundo a divindade e consubstancial a nós segundo a humanidade, semelhante a nós em tudo, exceto no pecado.\"", 

      "\"Gerado do Pai antes de todos os séculos segundo a divindade e, nos últimos dias, por nós e para nossa salvação, nascido da Virgem Maria, Mãe de Deus (Theotokos), segundo a humanidade.\"", 

      "\"Reconhecemos um só e mesmo Cristo, Filho, Senhor, Unigênito, em duas naturezas, sem confusão, sem mudança, sem divisão e sem separação; a diferença das naturezas jamais é anulada por causa da união, mas as propriedades de cada natureza permanecem preservadas, concorrendo para formar uma única pessoa e uma única hipóstase.\"", 

      "Esses quatro princípios — sem confusão, sem mudança, sem divisão e sem separação — tornaram-se conhecidos como os quatro advérbios calcedonenses e constituem o núcleo da doutrina cristológica definida pelo concílio.",

      "A Definição de Calcedônia permanece como uma das mais importantes declarações de fé da história do cristianismo e é aceita pela Igreja Católica, pela Igreja Ortodoxa Oriental e pela maioria das tradições protestantes históricas."
    ],

    referencias: [
      "Concílio de Calcedônia (451). Definição de Calcedônia.",
      "TANNER, Norman P., SJ (ed.). Decrees of the Ecumenical Councils. Vol. 1: Nicaea I to Lateran V.",
      "SCHAFF, Philip (ed.). Nicene and Post-Nicene Fathers. Series II, Vol. XIV.",
      "HEFELE, Karl Joseph von. A History of the Councils of the Church."
    ]
  },

  "os-quatro-adverbios-de-calcedonia": {
  titulo: "Os Quatro Advérbios de Calcedônia",
  texto: [
    "Na Definição de Calcedônia (451), os Padres conciliares descreveram a união das naturezas divina e humana em Cristo por meio de quatro expressões que se tornaram conhecidas como os 'quatro advérbios calcedonenses'. Esses princípios delimitam a compreensão ortodoxa da pessoa de Jesus Cristo e evitam interpretações consideradas heréticas.",

      "Sem confusão (asyngchytōs): a natureza divina e a natureza humana não se misturam nem se fundem em uma terceira natureza. Cada uma permanece íntegra, conservando suas propriedades.",

      "Sem mudança (atreptōs): a união das duas naturezas não altera nem transforma uma na outra. A divindade não deixa de ser divina, e a humanidade não deixa de ser humana.",

      "Sem divisão (adiairetōs): Cristo não está dividido em duas pessoas ou dois sujeitos distintos. Existe um único Filho, um único Senhor e uma única pessoa (hipóstase).",

      "Sem separação (achōristōs): embora distintas, as duas naturezas nunca podem ser consideradas independentes ou separadas após a encarnação. Elas permanecem inseparavelmente unidas na única pessoa de Cristo.",

      "Esses quatro princípios preservam simultaneamente a plena divindade e a plena humanidade de Cristo, evitando tanto a confusão das naturezas, atribuída por seus opositores a Eutiques, quanto a separação das naturezas, atribuída a Nestório.",

      "A fórmula 'sem confusão, sem mudança, sem divisão e sem separação' tornou-se a síntese clássica da cristologia calcedonense e permanece como referência para a maioria das tradições cristãs históricas."
  ],
    referencias: [
      "Concílio de Calcedônia (451). Definição de Calcedônia.",
      "TANNER, Norman P., SJ (ed.). Decrees of the Ecumenical Councils. Vol. 1: Nicaea I to Lateran V.",
      "LEO I (Leão Magno). Tomo a Flaviano.",
      "SCHAFF, Philip (ed.). Nicene and Post-Nicene Fathers. Series II, Vol. XIV.",
      "HEFELE, Karl Joseph von. A History of the Councils of the Church."
    ]
  },

  "quatro-adverbios-de-calcedonia": {
  titulo: "Os Quatro Advérbios de Calcedônia",

    texto: [
      "Na Definição de Calcedônia (451), os Padres conciliares descreveram a união das naturezas divina e humana em Cristo por meio de quatro expressões que se tornaram conhecidas como os 'quatro advérbios calcedonenses'. Esses princípios delimitam a compreensão ortodoxa da pessoa de Jesus Cristo e evitam interpretações consideradas heréticas.",

      "Sem confusão (asyngchytōs): a natureza divina e a natureza humana não se misturam nem se fundem em uma terceira natureza. Cada uma permanece íntegra, conservando suas propriedades.",

      "Sem mudança (atreptōs): a união das duas naturezas não altera nem transforma uma na outra. A divindade não deixa de ser divina, e a humanidade não deixa de ser humana.",

      "Sem divisão (adiairetōs): Cristo não está dividido em duas pessoas ou dois sujeitos distintos. Existe um único Filho, um único Senhor e uma única pessoa (hipóstase).",

      "Sem separação (achōristōs): embora distintas, as duas naturezas nunca podem ser consideradas independentes ou separadas após a encarnação. Elas permanecem inseparavelmente unidas na única pessoa de Cristo.",

      "Esses quatro princípios preservam simultaneamente a plena divindade e a plena humanidade de Cristo, evitando tanto a confusão das naturezas, atribuída por seus opositores a Eutiques, quanto a separação das naturezas, atribuída a Nestório.",

      "A fórmula 'sem confusão, sem mudança, sem divisão e sem separação' tornou-se a síntese clássica da cristologia calcedonense e permanece como referência para a maioria das tradições cristãs históricas."
    ],

    referencias: [
      "Concílio de Calcedônia (451). Definição de Calcedônia.",
      "TANNER, Norman P., SJ (ed.). Decrees of the Ecumenical Councils. Vol. 1: Nicaea I to Lateran V.",
      "LEO I (Leão Magno). Tomo a Flaviano.",
      "SCHAFF, Philip (ed.). Nicene and Post-Nicene Fathers. Series II, Vol. XIV.",
      "HEFELE, Karl Joseph von. A History of the Councils of the Church."
    ]
  },

  "o-tomo-de-leao": {
  titulo: "O Tomo de Leão",
  texto: [
      "O Tomo de Leão (449), também conhecido como Carta de Leão a Flaviano, foi escrito por Leão I, bispo de Roma, para esclarecer a doutrina cristológica durante a controvérsia envolvendo Eutiques. O documento tornou-se uma das principais bases teológicas da Definição de Calcedônia (451).",

      "Leão ensinou que Jesus Cristo é uma única pessoa (hipóstase), na qual subsistem duas naturezas completas e perfeitas: a divina e a humana. Cada natureza conserva integralmente suas propriedades, sem confusão ou transformação.",

      "O Tomo afirma:",

      "\"Cada natureza realiza, em comunhão com a outra, aquilo que lhe é próprio: o Verbo realiza o que pertence ao Verbo, e a carne executa o que pertence à carne. Uma delas resplandece pelos milagres; a outra sucumbe aos ultrajes.\"", 

      "Essa formulação preserva simultaneamente a plena divindade e a plena humanidade de Cristo, evitando tanto a separação das naturezas quanto sua fusão em uma única natureza.",

      "Durante a quarta sessão do Concílio de Calcedônia, após a leitura do Tomo, muitos bispos reconheceram sua conformidade com a fé de Niceia e de Éfeso e proclamaram:",

      "\"Esta é a fé dos Padres. Pedro falou por meio de Leão. Assim ensinaram os Apóstolos.\"", 

      "Após exame cuidadoso, o concílio declarou que o Tomo de Leão estava em plena concordância com a fé apostólica e o utilizou como uma das principais referências para a redação da Definição de Calcedônia."
    ],
    referencias: [
      "LEÃO I. Tomo a Flaviano (Epístola 28).",
      "Concílio de Calcedônia (451). Atas da IV Sessão.",
      "TANNER, Norman P., SJ (ed.). Decrees of the Ecumenical Councils. Vol. 1: Nicaea I to Lateran V.",
      "SCHAFF, Philip (ed.). Nicene and Post-Nicene Fathers. Series II, Vol. XII.",
      "HEFELE, Karl Joseph von. A History of the Councils of the Church."
    ]
  },
  
  "tomo-de-leao": {
  titulo: "O Tomo de Leão",

    texto: [
      "O Tomo de Leão (449), também conhecido como Carta de Leão a Flaviano, foi escrito por Leão I, bispo de Roma, para esclarecer a doutrina cristológica durante a controvérsia envolvendo Eutiques. O documento tornou-se uma das principais bases teológicas da Definição de Calcedônia (451).",

      "Leão ensinou que Jesus Cristo é uma única pessoa (hipóstase), na qual subsistem duas naturezas completas e perfeitas: a divina e a humana. Cada natureza conserva integralmente suas propriedades, sem confusão ou transformação.",

      "O Tomo afirma:",

      "\"Cada natureza realiza, em comunhão com a outra, aquilo que lhe é próprio: o Verbo realiza o que pertence ao Verbo, e a carne executa o que pertence à carne. Uma delas resplandece pelos milagres; a outra sucumbe aos ultrajes.\"", 

      "Essa formulação preserva simultaneamente a plena divindade e a plena humanidade de Cristo, evitando tanto a separação das naturezas quanto sua fusão em uma única natureza.",

      "Durante a quarta sessão do Concílio de Calcedônia, após a leitura do Tomo, muitos bispos reconheceram sua conformidade com a fé de Niceia e de Éfeso e proclamaram:",

      "\"Esta é a fé dos Padres. Pedro falou por meio de Leão. Assim ensinaram os Apóstolos.\"", 

      "Após exame cuidadoso, o concílio declarou que o Tomo de Leão estava em plena concordância com a fé apostólica e o utilizou como uma das principais referências para a redação da Definição de Calcedônia."
    ],

    referencias: [
      "LEÃO I. Tomo a Flaviano (Epístola 28).",
      "Concílio de Calcedônia (451). Atas da IV Sessão.",
      "TANNER, Norman P., SJ (ed.). Decrees of the Ecumenical Councils. Vol. 1: Nicaea I to Lateran V.",
      "SCHAFF, Philip (ed.). Nicene and Post-Nicene Fathers. Series II, Vol. XII.",
      "HEFELE, Karl Joseph von. A History of the Councils of the Church."
    ]
  },

  // II CONCÍLIO DE CONSTANTINOPLA (553)
  "questoes-cristologicas": {
    titulo: "Questões Cristológicas",
    texto: [
      "O II Concílio de Constantinopla (553) teve como principal objetivo esclarecer a interpretação da cristologia definida pelo Concílio de Calcedônia (451) e preservar a unidade da pessoa de Cristo contra interpretações consideradas incompatíveis com a fé da Igreja.",
      "O concílio concentrou-se na chamada Controvérsia dos Três Capítulos, condenando:",
      "• Os escritos e a pessoa de Teodoro de Mopsuéstia;",
      "• Certos escritos de Teodoreto de Ciro dirigidos contra Cirilo de Alexandria e o Concílio de Éfeso;",
      "• A carta de Ibas de Edessa dirigida a Maris, considerada favorável ao nestorianismo.",
      "Segundo o concílio, esses escritos continham formulações incompatíveis com a unidade da pessoa de Cristo e poderiam favorecer interpretações de caráter nestoriano.",
      "Ao condenar os Três Capítulos, o concílio reafirmou a doutrina de que Jesus Cristo é uma única pessoa (hipóstase), verdadeiro Deus e verdadeiro homem, conforme definido em Calcedônia.",
      "Também reafirmou a legitimidade do título Theotokos (Mãe de Deus) para Maria, em continuidade com o Concílio de Éfeso (431)."
    ],
    referencias: [
      "II Concílio de Constantinopla (553). Decretos sobre os Três Capítulos.",
      "TANNER, Norman P., SJ (ed.). Decrees of the Ecumenical Councils. Vol. 1: Nicaea I to Lateran V.",
      "HEFELE, Karl Joseph von. A History of the Councils of the Church."
    ]
  },

  "questoes-cristologicas-553": {
    titulo: "Questões Cristológicas",
    texto: [
      "O II Concílio de Constantinopla (553) teve como principal objetivo esclarecer a interpretação da cristologia definida pelo Concílio de Calcedônia (451) e preservar a unidade da pessoa de Cristo contra interpretações consideradas incompatíveis com a fé da Igreja.",

      "O concílio concentrou-se na chamada Controvérsia dos Três Capítulos, condenando:",

      "• Os escritos e a pessoa de Teodoro de Mopsuéstia;",
      "• Certos escritos de Teodoreto de Ciro dirigidos contra Cirilo de Alexandria e o Concílio de Éfeso;",
      "• A carta de Ibas de Edessa dirigida a Maris, considerada favorável ao nestorianismo.",

      "Segundo o concílio, esses escritos continham formulações incompatíveis com a unidade da pessoa de Cristo e poderiam favorecer interpretações de caráter nestoriano.",

      "Ao condenar os Três Capítulos, o concílio reafirmou a doutrina de que Jesus Cristo é uma única pessoa (hipóstase), verdadeiro Deus e verdadeiro homem, conforme definido em Calcedônia.",

      "Também reafirmou a legitimidade do título Theotokos (Mãe de Deus) para Maria, em continuidade com o Concílio de Éfeso (431)."
    ],
    referencias: [
      "II Concílio de Constantinopla (553). Decretos sobre os Três Capítulos.",
      "TANNER, Norman P., SJ (ed.). Decrees of the Ecumenical Councils. Vol. 1: Nicaea I to Lateran V.",
      "HEFELE, Karl Joseph von. A History of the Councils of the Church."
    ]
  },

  "combate-ao-nestorianismo": {
    titulo: "Combate ao Nestorianismo",
    texto: [
      "O II Concílio de Constantinopla reafirmou a condenação do nestorianismo iniciada pelo Concílio de Éfeso (431) e procurou eliminar interpretações que pudessem sugerir uma divisão da pessoa de Cristo.",
      "O concílio declarou que Jesus Cristo é um único sujeito (hipóstase), o próprio Verbo eterno de Deus encarnado, e rejeitou qualquer interpretação que distinguisse dois sujeitos ou duas pessoas em Cristo.",
      "Ao condenar os Três Capítulos, os padres conciliares buscaram impedir que a linguagem utilizada por alguns autores fosse interpretada como compatível com o nestorianismo.",
      "O concílio reafirmou que todas as ações de Cristo pertencem à única pessoa do Verbo encarnado, embora realizadas segundo suas duas naturezas, divina e humana.",
      "Dessa forma, Constantinopla II preservou a continuidade entre Éfeso e Calcedônia, fortalecendo a doutrina da união hipostática."
    ],
    referencias: [
      "II Concílio de Constantinopla (553). Anátemas cristológicos.",
      "TANNER, Norman P., SJ (ed.). Decrees of the Ecumenical Councils. Vol. 1: Nicaea I to Lateran V."
    ]
  },

  "combate-ao-nestorianismo-553": {
    titulo: "Combate ao Nestorianismo",
    texto: [
      "O II Concílio de Constantinopla reafirmou a condenação do nestorianismo iniciada pelo Concílio de Éfeso (431) e procurou eliminar interpretações que pudessem sugerir uma divisão da pessoa de Cristo.",

      "O concílio declarou que Jesus Cristo é um único sujeito (hipóstase), o próprio Verbo eterno de Deus encarnado, e rejeitou qualquer interpretação que distinguisse dois sujeitos ou duas pessoas em Cristo.",

      "Ao condenar os Três Capítulos, os padres conciliares buscaram impedir que a linguagem utilizada por alguns autores fosse interpretada como compatível com o nestorianismo.",

      "O concílio reafirmou que todas as ações de Cristo pertencem à única pessoa do Verbo encarnado, embora realizadas segundo suas duas naturezas, divina e humana.",

      "Dessa forma, Constantinopla II preservou a continuidade entre Éfeso e Calcedônia, fortalecendo a doutrina da união hipostática."
    ],
    referencias: [
      "II Concílio de Constantinopla (553). Anátemas cristológicos.",
      "TANNER, Norman P., SJ (ed.). Decrees of the Ecumenical Councils. Vol. 1: Nicaea I to Lateran V."
    ]
  },

  "reafirmacao-do-concilio-de-calcedonia": {
    titulo: "Reafirmação do Concílio de Calcedônia",
    texto: [
      "O II Concílio de Constantinopla (553) reafirmou integralmente a autoridade doutrinária do Concílio de Calcedônia (451), esclarecendo que sua definição cristológica deveria ser interpretada em continuidade com os ensinamentos de Niceia, Constantinopla I e Éfeso.",

      "Os padres conciliares rejeitaram a ideia de que a expressão 'em duas naturezas', utilizada por Calcedônia, pudesse significar dois sujeitos ou duas pessoas em Cristo.",

      "O concílio explicou que a Definição de Calcedônia ensina uma única pessoa (hipóstase), na qual subsistem inseparavelmente as naturezas divina e humana.",

      "Ao condenar os Três Capítulos, Constantinopla II procurou demonstrar que Calcedônia não favorecia o nestorianismo, mas permanecia plenamente coerente com a fé professada pelos concílios ecumênicos anteriores.",

      "Assim, o concílio preservou a continuidade da tradição cristológica da Igreja, reafirmando simultaneamente as decisões de Niceia (325), Constantinopla I (381), Éfeso (431) e Calcedônia (451)."
    ],
    referencias: [
      "II Concílio de Constantinopla (553). Atos e Anátemas.",
      "TANNER, Norman P., SJ (ed.). Decrees of the Ecumenical Councils. Vol. 1: Nicaea I to Lateran V.",
      "SCHAFF, Philip (ed.). Nicene and Post-Nicene Fathers."
    ]
  },

  "condenacao-dos-tres-capitulos": {
  titulo: "Condenação dos Três Capítulos",

    texto: [
      "O principal tema do II Concílio de Constantinopla (553) foi a chamada Controvérsia dos Três Capítulos. A expressão 'Três Capítulos' refere-se a escritos e autores considerados pelos padres conciliares incompatíveis com a cristologia definida pelos Concílios de Éfeso (431) e Calcedônia (451).",

      "O concílio condenou especificamente:",

      "• Teodoro de Mopsuéstia, especialmente seus escritos cristológicos, considerados favoráveis à separação entre a divindade e a humanidade de Cristo.",

      "• Certos escritos de Teodoreto de Ciro dirigidos contra Cirilo de Alexandria e contra o Concílio de Éfeso, por serem considerados favoráveis ao nestorianismo.",

      "• A carta de Ibas de Edessa dirigida a Maris, na qual eram encontradas afirmações entendidas como incompatíveis com a unidade da pessoa de Cristo.",

      "A condenação dos Três Capítulos não pretendia revogar o Concílio de Calcedônia, mas esclarecer que sua doutrina sobre as duas naturezas de Cristo não deveria ser interpretada em sentido nestoriano.",

      "Com essa decisão, o concílio reafirmou que Jesus Cristo é uma única pessoa (hipóstase), verdadeiro Deus e verdadeiro homem, no qual as naturezas divina e humana permanecem unidas sem confusão, sem mudança, sem divisão e sem separação.",

      "A controvérsia provocou forte oposição em diversas igrejas do Ocidente, que inicialmente interpretaram a condenação dos Três Capítulos como uma possível rejeição do Concílio de Calcedônia. O concílio, porém, declarou expressamente sua fidelidade às definições de Niceia (325), Constantinopla I (381), Éfeso (431) e Calcedônia (451)."
    ],

    referencias: [
      "II Concílio de Constantinopla (553). Decretos sobre os Três Capítulos.",
      "II Concílio de Constantinopla (553). Anátemas.",
      "TANNER, Norman P., SJ (ed.). Decrees of the Ecumenical Councils. Vol. 1: Nicaea I to Lateran V.",
      "HEFELE, Karl Joseph von. A History of the Councils of the Church.",
      "SCHAFF, Philip (ed.). Nicene and Post-Nicene Fathers. Series II."
    ]
  },

  "quem-foram-os-tres-capitulos": {
  titulo: "Quem foram os Três Capítulos",

    texto: [
      "A expressão 'Três Capítulos' não se refere a capítulos de um livro, mas a três conjuntos de escritos que se tornaram objeto de controvérsia teológica no século VI. Esses escritos foram condenados pelo II Concílio de Constantinopla (553) por serem considerados incompatíveis com a doutrina cristológica afirmada pelos Concílios de Éfeso (431) e Calcedônia (451).",

      "1. Teodoro de Mopsuéstia (c. 350–428): bispo e teólogo da Escola de Antioquia. Seus escritos enfatizavam fortemente a distinção entre as naturezas divina e humana de Cristo. Após sua morte, o concílio condenou sua pessoa e seus escritos, entendendo que favoreciam interpretações próximas ao nestorianismo.",

      "2. Teodoreto de Ciro (c. 393–c. 466): bispo e importante exegeta. O concílio não condenou toda a sua obra, mas especificamente os escritos dirigidos contra Cirilo de Alexandria e contra o Concílio de Éfeso, por considerar que continham argumentos favoráveis ao nestorianismo. Teodoreto havia sido reconciliado com a Igreja durante o Concílio de Calcedônia (451).",

      "3. Ibas de Edessa (falecido em 457): bispo de Edessa. O concílio condenou sua carta dirigida ao persa Maris, na qual eram encontradas críticas a Cirilo de Alexandria e afirmações consideradas incompatíveis com a unidade da pessoa de Cristo. A condenação recaiu sobre a carta, e não sobre toda a sua atuação episcopal.",

      "A condenação dos Três Capítulos teve como objetivo demonstrar que a doutrina definida em Calcedônia não apoiava interpretações nestorianas e permanecia em plena continuidade com a fé professada em Niceia (325), Constantinopla I (381) e Éfeso (431).",

      "A controvérsia gerou forte resistência em parte das Igrejas do Ocidente, pois muitos temiam que a condenação enfraquecesse a autoridade do Concílio de Calcedônia. O II Concílio de Constantinopla respondeu reafirmando expressamente a validade e a autoridade de Calcedônia, esclarecendo apenas sua correta interpretação cristológica."
    ],

    referencias: [
      "II Concílio de Constantinopla (553). Decretos sobre os Três Capítulos.",
      "TANNER, Norman P., SJ (ed.). Decrees of the Ecumenical Councils. Vol. 1: Nicaea I to Lateran V.",
      "HEFELE, Karl Joseph von. A History of the Councils of the Church.",
      "DAVIS, Leo Donald. The First Seven Ecumenical Councils (325–787): Their History and Theology.",
      "SCHAFF, Philip (ed.). Nicene and Post-Nicene Fathers. Series II."
    ]
  },

  "os-anatemas-do-ii-concilio-de-constantinopla": {
    titulo: "Os Anátemas do II Concílio de Constantinopla",
    texto: [
      "Além da condenação dos Três Capítulos, o II Concílio de Constantinopla (553) promulgou uma série de anátemas destinados a proteger a doutrina cristológica definida pelos concílios ecumênicos anteriores. Esses anátemas reafirmam a unidade da pessoa de Cristo, a plena divindade e humanidade do Verbo encarnado e rejeitam interpretações consideradas incompatíveis com essa fé.",

      "Entre os principais ensinamentos reafirmados pelo concílio destacam-se:",

      "• Há um só Deus em três pessoas: Pai, Filho e Espírito Santo, consubstanciais e coeternos.",

      "• O Verbo eterno de Deus, segunda pessoa da Trindade, encarnou-se verdadeiramente e tornou-se homem sem deixar de ser Deus.",

      "• Jesus Cristo é uma única pessoa (hipóstase), na qual subsistem inseparavelmente as naturezas divina e humana.",

      "• Maria deve ser confessada como Theotokos (Mãe de Deus), porque deu à luz, segundo a humanidade, o próprio Verbo de Deus encarnado.",

      "• Quem divide Cristo em dois sujeitos, duas pessoas ou duas hipóstases incorre no erro atribuído ao nestorianismo.",

      "• Quem afirma que, após a encarnação, existe apenas uma natureza em Cristo, confundindo ou absorvendo sua humanidade, incorre no erro atribuído ao eutiquianismo.",

      "• Os escritos conhecidos como Três Capítulos são condenados por serem considerados incompatíveis com a fé professada pela Igreja.",

      "• O concílio reafirma integralmente a autoridade dos Concílios de Niceia (325), Constantinopla I (381), Éfeso (431) e Calcedônia (451), declarando que suas definições permanecem normativas para a Igreja.",

      "Os anátemas demonstram que o objetivo do concílio não foi modificar a fé cristológica recebida, mas preservar a correta interpretação da união hipostática contra diferentes formas de erro doutrinário."
    ],
    referencias: [
      "II Concílio de Constantinopla (553). Quatorze Anátemas.",
      "TANNER, Norman P., SJ (ed.). Decrees of the Ecumenical Councils. Vol. 1: Nicaea I to Lateran V.",
      "DAVIS, Leo Donald. The First Seven Ecumenical Councils (325–787): Their History and Theology.",
      "HEFELE, Karl Joseph von. A History of the Councils of the Church.",
      "SCHAFF, Philip (ed.). Nicene and Post-Nicene Fathers. Series II."
    ]
  },

  "anatemas-do-ii-concilio-de-constantinopla": {
    titulo: "Os Anátemas do II Concílio de Constantinopla",

    texto: [
      "Além da condenação dos Três Capítulos, o II Concílio de Constantinopla (553) promulgou uma série de anátemas destinados a proteger a doutrina cristológica definida pelos concílios ecumênicos anteriores. Esses anátemas reafirmam a unidade da pessoa de Cristo, a plena divindade e humanidade do Verbo encarnado e rejeitam interpretações consideradas incompatíveis com essa fé.",

      "Entre os principais ensinamentos reafirmados pelo concílio destacam-se:",

      "• Há um só Deus em três pessoas: Pai, Filho e Espírito Santo, consubstanciais e coeternos.",

      "• O Verbo eterno de Deus, segunda pessoa da Trindade, encarnou-se verdadeiramente e tornou-se homem sem deixar de ser Deus.",

      "• Jesus Cristo é uma única pessoa (hipóstase), na qual subsistem inseparavelmente as naturezas divina e humana.",

      "• Maria deve ser confessada como Theotokos (Mãe de Deus), porque deu à luz, segundo a humanidade, o próprio Verbo de Deus encarnado.",

      "• Quem divide Cristo em dois sujeitos, duas pessoas ou duas hipóstases incorre no erro atribuído ao nestorianismo.",

      "• Quem afirma que, após a encarnação, existe apenas uma natureza em Cristo, confundindo ou absorvendo sua humanidade, incorre no erro atribuído ao eutiquianismo.",

      "• Os escritos conhecidos como Três Capítulos são condenados por serem considerados incompatíveis com a fé professada pela Igreja.",

      "• O concílio reafirma integralmente a autoridade dos Concílios de Niceia (325), Constantinopla I (381), Éfeso (431) e Calcedônia (451), declarando que suas definições permanecem normativas para a Igreja.",

      "Os anátemas demonstram que o objetivo do concílio não foi modificar a fé cristológica recebida, mas preservar a correta interpretação da união hipostática contra diferentes formas de erro doutrinário."
    ],

    referencias: [
      "II Concílio de Constantinopla (553). Quatorze Anátemas.",
      "TANNER, Norman P., SJ (ed.). Decrees of the Ecumenical Councils. Vol. 1: Nicaea I to Lateran V.",
      "DAVIS, Leo Donald. The First Seven Ecumenical Councils (325–787): Their History and Theology.",
      "HEFELE, Karl Joseph von. A History of the Councils of the Church.",
      "SCHAFF, Philip (ed.). Nicene and Post-Nicene Fathers. Series II."
    ]
  },

  // III CONCÍLIO DE CONSTANTINOPLA (680–681)
  "cristo-possui-duas-vontades-divina-e-humana": {
    titulo: "Cristo Possui Duas Vontades (Divina e Humana)",
    texto: [
      "O III Concílio de Constantinopla (680) definiu dogmaticamente que Jesus Cristo possui duas vontades naturais e duas operações naturais, pertencentes às duas naturezas de Cristo, sempre em perfeita concordância e submissão da vontade humana à vontade divina.",
      "O Concílio declarou: 'Confessamos que nosso Senhor Jesus Cristo, o Salvador, é perfeito em divindade e perfeito em humanidade... e que Ele possui duas vontades naturais... uma vontade divina e uma vontade humana, sem confusão, sem mudança, sem divisão, sem separação.'",
      "A vontade divina e a vontade humana em Cristo não entram em conflito, mas cooperam em harmonia perfeita. A vontade humana não se opõe à vontade divina; ambas convergem para o mesmo fim.",
      "Esta definição foi formulada contra o monotelismo (monoenergismo), que ensinava que Cristo tinha apenas uma vontade ou uma operação.",
      "A razão teológica para duas vontades é que Cristo é verdadeiramente homem e verdadeiramente Deus. Uma vontade humana verdadeira é parte essencial de uma humanidade verdadeira.",
      "Exemplos escriturísticos mencionados pelo Concílio incluem a agonia no Jardim do Getsêmani, quando Jesus disse: 'Pai, se for possível, passe este cálice de mim; contudo, não se faça a minha vontade, mas a tua' (Mt 26:39).",
      "Embora houvesse duas vontades distintas em Cristo, elas operavam juntas na perfeita submissão e harmonia, demonstrando que uma humanidade completa inclui uma vontade verdadeira que pode às vezes enfrentar certos temores ou preferências humanas, mas permanece eternamente unida à vontade divina."
    ],
    referencias: [
      "III Concílio de Constantinopla (680). Definição sobre as duas vontades de Cristo.",
      "In: TANNER, Norman P., SJ (ed.). Decrees of the Ecumenical Councils. Vol. 1: Nicaea I to Lateran V."
    ]
  },
  
  "cristo-duas-vontades": {
    titulo: "Cristo Possui Duas Vontades (Divina e Humana)",
    texto: [
      "O III Concílio de Constantinopla (680) definiu dogmaticamente que Jesus Cristo possui duas vontades naturais e duas operações naturais, pertencentes às duas naturezas de Cristo, sempre em perfeita concordância e submissão da vontade humana à vontade divina.",
      "O Concílio declarou: 'Confessamos que nosso Senhor Jesus Cristo, o Salvador, é perfeito em divindade e perfeito em humanidade... e que Ele possui duas vontades naturais... uma vontade divina e uma vontade humana, sem confusão, sem mudança, sem divisão, sem separação.'",
      "A vontade divina e a vontade humana em Cristo não entram em conflito, mas cooperam em harmonia perfeita. A vontade humana não se opõe à vontade divina; ambas convergem para o mesmo fim.",
      "Esta definição foi formulada contra o monotelismo (monoenergismo), que ensinava que Cristo tinha apenas uma vontade ou uma operação.",
      "A razão teológica para duas vontades é que Cristo é verdadeiramente homem e verdadeiramente Deus. Uma vontade humana verdadeira é parte essencial de uma humanidade verdadeira.",
      "Exemplos escriturísticos mencionados pelo Concílio incluem a agonia no Jardim do Getsêmani, quando Jesus disse: 'Pai, se for possível, passe este cálice de mim; contudo, não se faça a minha vontade, mas a tua' (Mt 26:39).",
      "Embora houvesse duas vontades distintas em Cristo, elas operavam juntas na perfeita submissão e harmonia, demonstrando que uma humanidade completa inclui uma vontade verdadeira que pode às vezes enfrentar certos temores ou preferências humanas, mas permanece eternamente unida à vontade divina."
    ],
    referencias: [
      "III Concílio de Constantinopla (680). Definição sobre as duas vontades de Cristo.",
      "In: TANNER, Norman P., SJ (ed.). Decrees of the Ecumenical Councils. Vol. 1: Nicaea I to Lateran V."
    ]
  },

  "condenacao-do-monotelismo": {
    titulo: "Condenação do Monotelismo",
    texto: [
      "O III Concílio de Constantinopla (680) condenou formalmente o monotelismo (e o monoenergismo relacionado), a heresia que ensinava que Cristo possui apenas uma vontade ou uma única operação (energeia).",
      "O concílio declarou que a vontade humana de Cristo jamais resistiu ou se opôs à vontade divina, mas lhe era livremente subordinada.",
      "O monotelismo havia surgido como uma tentativa de reconciliar os monofisitas (que negavam a humanidade de Cristo) com a ortodoxia calcedoniana, propondo que, embora Cristo tivesse duas naturezas, teria apenas uma vontade — a vontade divina.",
      "Líderes monotelitas como o Patriarca Sérgio de Constantinopla e, inicialmente, o Papa Honório I tentaram promover essa visão como um compromisso.",
      "O Concílio rejeitou essa proposta porque:",
      "Ela contradizia a definição de Calcedônia de duas naturezas completas em uma pessoa;",
      "Uma humanidade verdadeira necessariamente possui uma vontade humana verdadeira;",
      "A Escritura testa vontade em Cristo: 'Não seja feita a minha vontade, mas a tua' (Lc 22:42);",
      "Negar a vontade humana em Cristo equivaleria a negar parte of sua humanidade.",
      "O Concílio anatematizou o monotelismo e todos os seus defensores, incluindo aqueles que foram até então considerados como santos.",
      "Esta decisão foi crucial para preservar a integridade da cristologia ortodoxa, pois o reconhecimento de duas vontades em Cristo garante a verdade de sua humanidade completa."
    ],
    referencias: [
      "III Concílio de Constantinopla (680). Condenação do monotelismo (monoenergismo).",
      "In: TANNER, Norman P., SJ (ed.). Decrees of the Ecumenical Councils. Vol. 1: Nicaea I to Lateran V."
    ]
  },

  "condenacoes-importantes-680": {
    titulo: "Condenações Importantes",
    texto: [
      "O III Concílio de Constantinopla (680) promulgou importante anátemas contra os promotores do monotelismo e monoenergismo.",
      "Foi especialmente notável que o Concílio declarasse nulo e não-vinculante o Ekthesis (638), que havia tentado impor uma fórmula monoenergista e posteriormente monotelista à Igreja para restaurar a usunião com os monofisitas.",
      "O Concílio também condenou notavelmente o Papa Honório I (625-638), foi condenado porque suas cartas foram consideradas favoráveis ao monotelismo e porque não combateu adequadamente o erro.",
      "Foram condenadas as obras de Sérgio de Constantinopla, Ciro de Alexandria e outros promotores do monoenergismo.",
      "O Concílio reafirmou que aqueles que ensinam uma única vontade ou operação em Cristo, sem confissão clara de duas vontades e duas operações naturais operando em harmonia, estão em erro herética grave.",
      "Essas condenações demonstravam a determinação do Concílio de proteger a ortodoxia cristológica contra qualquer forma de monismo que pudesse comprometer a realidade da assunção humana por parte do Logos.",
      "As condenações incluíram também autoridades que tentaram apoiar e propagar essas heresias, demonstrando que nem sempre a autoridade temporal ou até certos ofícios garantiam a proteção contra o erro doutrinário."
    ],
    referencias: [
      "III Concílio de Constantinopla (680). Anátemas e condenações.",
      "In: TANNER, Norman P., SJ (ed.). Decrees of the Ecumenical Councils. Vol. 1: Nicaea I to Lateran V."
    ]
  },

  "definicao-dogmatica-das-duas-vontades": {
  titulo: "Definição Dogmática das Duas Vontades",

    texto: [
      "Na Definição Dogmática promulgada pelo III Concílio de Constantinopla (680–681), a Igreja declarou que Jesus Cristo possui duas vontades naturais, correspondentes às suas duas naturezas — divina e humana — em perfeita unidade na única pessoa (hipóstase) do Verbo encarnado.",

      "O concílio afirmou:",

      "\"Confessamos igualmente, segundo o ensinamento dos santos Padres, duas vontades naturais e duas operações naturais em nosso Senhor Jesus Cristo, sem divisão, sem mudança, sem separação e sem confusão.\"", 

      "\"Essas duas vontades naturais não são contrárias uma à outra, como afirmavam os hereges; ao contrário, sua vontade humana segue, sem resistência nem oposição, estando antes subordinada à sua vontade divina e onipotente.\"", 

      "O concílio explicou que a vontade humana pertence verdadeiramente à natureza humana assumida pelo Verbo. Assim, negar uma vontade humana em Cristo implicaria negar a plenitude de sua humanidade.",

      "Ao mesmo tempo, a vontade humana de Cristo nunca age de forma independente ou contrária à vontade divina, mas permanece em perfeita obediência e harmonia com ela.",

      "Essa definição preserva integralmente a doutrina estabelecida em Calcedônia (451): uma única pessoa (hipóstase) em duas naturezas completas, cada uma conservando suas propriedades naturais."
    ],

    referencias: [
      "III Concílio de Constantinopla (680–681). Definição Dogmática.",
      "TANNER, Norman P., SJ (ed.). Decrees of the Ecumenical Councils. Vol. 1: Nicaea I to Lateran V.",
      "SCHAFF, Philip (ed.). Nicene and Post-Nicene Fathers. Series II.",
      "DAVIS, Leo Donald. The First Seven Ecumenical Councils (325–787)."
    ]
  },

  "as-duas-operacoes-de-cristo": {
  titulo: "As Duas Operações de Cristo",
  texto: [
      "Além de definir que Cristo possui duas vontades naturais, o III Concílio de Constantinopla (680–681) declarou que Ele também possui duas operações naturais (energias), correspondentes às suas duas naturezas: divina e humana.",

      "Na linguagem teológica dos Padres, 'operação' (energeia) refere-se ao modo pelo qual uma natureza exerce suas ações próprias. Assim, cada natureza de Cristo atua segundo aquilo que lhe é próprio, permanecendo unida na única pessoa do Verbo encarnado.",

      "A Definição Dogmática afirma:",

      "\"Proclamamos igualmente duas operações naturais, sem divisão, sem mudança, sem separação e sem confusão, conforme o ensinamento dos santos Padres.\"", 

      "\"As duas operações naturais não são opostas entre si; a operação humana não age independentemente da divina, mas ambas pertencem ao único e mesmo Senhor Jesus Cristo.\"", 

      "A natureza divina realiza aquilo que é próprio da divindade, como perdoar pecados, operar milagres e sustentar toda a criação. A natureza humana realiza aquilo que é próprio da humanidade, como nascer, crescer, sofrer, sentir fome, cansar-se, morrer e ressuscitar.",

      "Embora distintas, essas operações pertencem sempre ao mesmo sujeito: o Filho eterno de Deus encarnado. Não existem dois Cristos atuando separadamente, mas um único Senhor que age segundo ambas as naturezas.",

      "Ao afirmar duas operações naturais, o concílio rejeitou o monoenergismo, que sustentava existir apenas uma única operação em Cristo, preservando assim a integridade tanto da natureza divina quanto da natureza humana."
    ],
    referencias: [
      "III Concílio de Constantinopla (680–681). Definição Dogmática.",
      "TANNER, Norman P., SJ (ed.). Decrees of the Ecumenical Councils. Vol. 1: Nicaea I to Lateran V.",
      "HEFELE, Karl Joseph von. A History of the Councils of the Church.",
      "DAVIS, Leo Donald. The First Seven Ecumenical Councils (325–787)."
    ]
  },
  
  "duas-operacoes-de-cristo": {
  titulo: "As Duas Operações de Cristo",

    texto: [
      "Além de definir que Cristo possui duas vontades naturais, o III Concílio de Constantinopla (680–681) declarou que Ele também possui duas operações naturais (energias), correspondentes às suas duas naturezas: divina e humana.",

      "Na linguagem teológica dos Padres, 'operação' (energeia) refere-se ao modo pelo qual uma natureza exerce suas ações próprias. Assim, cada natureza de Cristo atua segundo aquilo que lhe é próprio, permanecendo unida na única pessoa do Verbo encarnado.",

      "A Definição Dogmática afirma:",

      "\"Proclamamos igualmente duas operações naturais, sem divisão, sem mudança, sem separação e sem confusão, conforme o ensinamento dos santos Padres.\"", 

      "\"As duas operações naturais não são opostas entre si; a operação humana não age independentemente da divina, mas ambas pertencem ao único e mesmo Senhor Jesus Cristo.\"", 

      "A natureza divina realiza aquilo que é próprio da divindade, como perdoar pecados, operar milagres e sustentar toda a criação. A natureza humana realiza aquilo que é próprio da humanidade, como nascer, crescer, sofrer, sentir fome, cansar-se, morrer e ressuscitar.",

      "Embora distintas, essas operações pertencem sempre ao mesmo sujeito: o Filho eterno de Deus encarnado. Não existem dois Cristos atuando separadamente, mas um único Senhor que age segundo ambas as naturezas.",

      "Ao afirmar duas operações naturais, o concílio rejeitou o monoenergismo, que sustentava existir apenas uma única operação em Cristo, preservando assim a integridade tanto da natureza divina quanto da natureza humana."
    ],

    referencias: [
      "III Concílio de Constantinopla (680–681). Definição Dogmática.",
      "TANNER, Norman P., SJ (ed.). Decrees of the Ecumenical Councils. Vol. 1: Nicaea I to Lateran V.",
      "HEFELE, Karl Joseph von. A History of the Councils of the Church.",
      "DAVIS, Leo Donald. The First Seven Ecumenical Councils (325–787)."
    ]
  },

  // II CONCÍLIO DE NICEIA (787)
  "veneracao-x-adoracao": {
    titulo: "Veneração x Adoração",
    texto: [
      "O II Concílio de Niceia (787) estabeleceu uma distinção teológica crucial entre veneração (proskynesis) e adoração (latreia), permitindo a veneração dos ícones enquanto permanecia claro que apenas Deus merecia adoração absoluta.",
      "O Concílio declarou: 'Nós decretamos que... a veneração das imagens é permitida... Porém, aquela adoração que é propriamente dita (latreia) é de fé nossa dirigida somente ao Deus Uno e Trino, e não a criatura alguma.'",
      "A veneração dos ícones é um ato de honra e respeito (dulia), similar àquele oferecido aos santos e aos mártires, e serve como um auxílio à contemplação espiritual e à lembrança.",
      "A adoração (latreia) é um culto reservado exclusivamente a Deus e não pode ser oferecida a nenhuma criatura, nem mesmo aos santos, muito menos aos ícones ou imagens.",
      "O Concílio ensina que quando se venera uma imagem, a honra prestada à imagem passa ao protótipo. Assim, quando olhamos para um ícone de Cristo, nossa veneração é manifestação de nossa fé naquele que Cristo representa.",
      "Esta distinção foi crucial para evitar idolatria enquanto permitia o uso legitimo de imagens na devoção cristã.",
      "O Concílio afirmou que essa prática estava em harmonia com a Tradição Apostólica e com a verdade da encarnação, pois o fato de Deus se tornar visível em Cristo (o Logos encarnado) abre a possibilidade de representação material sem cair em idolatria."
    ],
    referencias: [
      "II Concílio de Niceia (787). Decreto sobre os ícones.",
      "In: TANNER, Norman P., SJ (ed.). Decrees of the Ecumenical Councils. Vol. 1: Nicaea I to Lateran V."
    ]
  },

  "condenacao-do-iconoclasmo": {
    titulo: "Condenação do Iconoclasmo",
    texto: [
      "O II Concílio de Niceia (787) condenou formalmente o iconoclasmo (literalmente, 'destruição de imagens'), a heresia que negava a validez e apropriação do uso cristão de ícones e imagens sagradas.",
      "Os iconoclastas argumentavam que o uso de imagens violava o mandamiento bíblico contra ídolos e qualquer representação visual de Deus era considerada uma forma de idolatria.",
      "O Concílio repudiou essas argumentações, afirmando que os iconoclastas não compreendiam a evolução da verdade revelada na história da salvação.",
      "Diferentemente de antes da encarnação, quando Deus era incorpóreo e todo tipo de representação visual era de fato inadequado e idolátrico, o Filho de Deus assumiu verdadeiramente a natureza humana e tornou-se visível na encarnação.",
      "Consequentemente, é legítimo produzir e venerar imagens (ícones) do Logos encarnado, do Cristo, dos santos e dos mártires, desde que se mantenha a distinção entre veneração das imagens e adoração de Deus sozinho.",
      "Foram condenados especialmente o Imperador Constantino V e seu sucessor Leão IV, assim como os pseudos-concílios que tinha tentado reforçar o iconoclasmo.",
      "O Concílio qualificou o iconoclasmo como heresia grave que oferecia uma visão deformada da encarnação e privava os fiéis de um auxílio legítimo a sua oração e veneração.",
      "A condenação nítida do iconoclasmo marcava o fim de um período turbulento na história da Igreja (Querela dos Ícones, aprox. 726-843)."
    ],
    referencias: [
      "II Concílio de Niceia (787). Condenação do iconoclasmo.",
      "In: TANNER, Norman P., SJ (ed.). Decrees of the Ecumenical Councils. Vol. 1: Nicaea I to Lateran V."
    ]
  },

  "fundamento-teologico-das-imagens": {
    titulo: "Fundamento Teológico das Imagens",
    texto: [
      "O II Concílio de Niceia (787) forneceu o fundamento teológico para o uso legítimo de imagens na tradição cristã, baseando-se na Encarnação e na Tradição Apostólica.",
      "O Concílio afirmou que o Logos divino, que é incorpóreo e invisível por natureza, se tornou corporeal e visível na pessoa de Jesus Cristo. Conseqüentemente, o Logos encarnado pode ser representado e retratado.",
      "O Concílio também apontou para a Tradição da Igreja, citando Theodoro e outros padres que reconheciam o valor espiritual das imagens para a instrução, edificação e consolação dos fiéis.",
      "As imagens servem a múltiplos propósitos:",
      "— Instrução: para aqueles que não podem ler, as imagens apresentam a história e a verdade salvífica;",
      "— Devoção: facilitam a contemplação e oração do povo cristão;",
      "— Comemoração: preservam a memória dos santos e dos mártires;",
      "— Confirmação da Encarnação: testemunham que o Logos verdadeiramente se tornou carne visível.",
      "O Concílio citou a Escritura: 'Nós vemos agora por espelho em enigma' (1 Cor 13:12), sugerindo que as imagens participam de certa forma na realidade que representam.",
      "A veneração das imagens não é idolatria porque não repousa nas imagens em si, mas em Deus e naqueles que as imagens representam.",
      "Este fundamento teológico assegurou que a prática de honrar os ícones ficasse integrada na compreensão ortodoxa da encarnação e da economia salvífica."
    ],
    referencias: [
      "II Concílio de Niceia (787). Decreto teológico sobre os ícones.",
      "In: TANNER, Norman P., SJ (ed.). Decrees of the Ecumenical Councils. Vol. 1: Nicaea I to Lateran V."
    ]
  },

  "restabelecimento-do-culto-aos-icones": {
    titulo: "Restabelecimento do Culto aos Ícones",
    texto: [
      "O II Concílio de Niceia (787) restaurou oficialmente a veneração dos ícones na Igreja cristã após décadas de supressão durante o período iconoclasta.",
      "O período da Querela dos Ícones (aproximadamente 726-843) havia visto destruição massiva de obras de arte religiosa e perseguição de monges e cristãos que defendiam os ícones.",
      "Em sua sessão conclusiva, o Concílio decretou: 'Permitimos que sejam feitas e honradas imagens dos santos, assim como do Senhor Jesus Cristo, consoante a qualidade do natural e com aquela veneração que é apropriada e devida.'",
      "Os fiéis foram instruídos a prestar honra, prostrar-se diante deles (como sinal de respeito espiritual) e fazer procissões com eles, contanto que permanecessem claros que essa prática não constituía adoração ou idolatria.",
      "O Concílio repudiou as posições iconoclastas que haviam prevalecido nos conciliábulos anteriores (como o Sínodo de Hiereia, 754) e declarou essas reuniões como nulas e não-vinculantes.",
      "A restauração do culto aos ícones significava também a restauração de grande parte do patrimônio artístico e espiritual da Igreja, que havia sido destruído durante o iconoclasmo.",
      "Essa decisão teve profundas consequências: validou a arte cristã como categoria legítima, preservou a continuidade da tradição iconográfica ortodoxa até los dias atuais, e afirmou que a Encarnação justifica a representação visível do divino.",
      "O restabelecimento também marcou um triunfo da Tradição Apostólica sobre as interpretações puramente racionais da Escritura que desprezavam as imagens."
    ],
    referencias: [
      "II Concílio de Niceia (787). Restauração do culto aos ícones.",
      "In: TANNER, Norman P., SJ (ed.). Decrees of the Ecumenical Councils. Vol. 1: Nicaea I to Lateran V."
    ]
  },

  "decreto-dogmatico-sobre-os-icones": {
  titulo: "Decreto Dogmático sobre os Ícones",
    texto: [
      "O II Concílio de Niceia (787) promulgou um decreto dogmático que restaurou oficialmente a veneração dos ícones na Igreja, após o período de controvérsia iconoclasta iniciado no século VIII.",

      "O Concílio ensinou que as imagens de Cristo, da Santa Mãe de Deus, dos anjos e dos santos podem ser legitimamente produzidas e veneradas, pois a honra prestada à imagem não é dirigida ao material da imagem, mas à pessoa representada por ela.",

      "O decreto estabeleceu uma distinção fundamental entre veneração (proskynesis) e adoração (latreia):",

      "A veneração (proskynesis) é uma honra relativa oferecida aos ícones como representação daqueles que eles apresentam.",

      "A adoração (latreia) pertence exclusivamente ao Deus único e verdadeiro — Pai, Filho e Espírito Santo — e jamais deve ser oferecida a uma criatura ou objeto material.",

      "O Concílio declarou: 'Quanto mais frequentemente vemos as representações dos santos nos ícones, tanto mais aqueles que contemplam essas imagens são conduzidos à memória dos próprios protótipos e ao desejo de imitá-los, prestando-lhes veneração honrosa, não verdadeira adoração segundo a nossa fé, que pertence somente à natureza divina.'",

      "A fundamentação teológica do decreto está diretamente ligada ao mistério da Encarnação. Como o Filho eterno de Deus assumiu uma natureza humana verdadeira e tornou-se visível em Jesus Cristo, a representação de sua humanidade não contradiz a fé cristã, mas testemunha a realidade da encarnação.",

      "Assim, o II Concílio de Niceia afirmou que a defesa dos ícones está inseparavelmente ligada à confissão de que Jesus Cristo é verdadeiramente Deus e verdadeiramente homem."
    ],

    referencias: [
      "II Concílio de Niceia (787). Definição dogmática sobre os santos ícones.",
      "TANNER, Norman P., SJ (ed.). Decrees of the Ecumenical Councils. Vol. 1: Nicaea I to Lateran V.",
      "PRICE, Richard. The Acts of the Second Council of Nicaea (787)."
    ]
  },


  "o-que-e-um-icone": {
    titulo: "O Que é um Ícone?",
    texto: [
      "No contexto da tradição cristã oriental, um ícone não é entendido simplesmente como uma obra artística ou uma decoração religiosa, mas como uma representação visual que aponta para uma realidade espiritual maior.",

      "A palavra grega εἰκών (eikón) significa 'imagem' ou 'representação'. O conceito possui fundamento bíblico, especialmente na afirmação de que Cristo é 'a imagem do Deus invisível' (Cl 1:15).",

      "O II Concílio de Niceia argumentou que a possibilidade de representar Cristo está fundamentada na Encarnação: o Filho de Deus invisível tornou-se visível ao assumir uma verdadeira natureza humana.",

      "O ícone não representa a essência divina invisível, mas a pessoa do Filho encarnado ou daqueles que participaram da graça de Deus como os santos.",

      "A finalidade do ícone é conduzir o fiel à contemplação da realidade representada, servindo como memória visual da história da salvação e como auxílio à oração.",

      "O Concílio rejeitou a acusação de idolatria afirmando que os cristãos não adoram madeira, tinta ou matéria, mas prestam honra à pessoa representada.",

      "Dessa forma, a teologia do ícone está ligada à cristologia: negar toda representação de Cristo poderia implicar negar que o Verbo realmente assumiu uma humanidade visível e concreta."
    ],

    referencias: [
      "II Concílio de Niceia (787). Definição sobre a veneração das imagens.",
      "TANNER, Norman P., SJ (ed.). Decrees of the Ecumenical Councils. Vol. 1: Nicaea I to Lateran V.",
      "BESANÇON, Alain. A Imagem Proibida: Uma História Intelectual da Iconoclastia."
    ]
  },


  "o-sinodo-de-hiereia": {
    titulo: "O Sínodo de Hiereia (754)",
    texto: [
      "Antes do II Concílio de Niceia (787), os defensores do iconoclasmo realizaram um sínodo em Hiereia, próximo a Constantinopla, no ano de 754, sob apoio do imperador Constantino V.",

      "Esse sínodo condenou oficialmente o uso e a veneração dos ícones, afirmando que as imagens religiosas poderiam conduzir à idolatria e comprometer a verdadeira fé cristológica.",

      "Os iconoclastas argumentavam que representar Cristo era problemático porque sua divindade é invisível e sua humanidade não poderia ser separada da divindade. Para eles, uma imagem de Cristo poderia dividir ou confundir suas naturezas.",

      "O II Concílio de Niceia rejeitou essa argumentação afirmando que ela não compreendia corretamente o mistério da Encarnação.",

      "Segundo Niceia II, se o Filho de Deus realmente assumiu uma natureza humana visível, então sua humanidade histórica pode ser representada. Negar essa possibilidade poderia enfraquecer a realidade da encarnação.",

      "O Concílio de Hiereia também declarou-se ecumênico, mas essa reivindicação foi posteriormente rejeitada pelo II Concílio de Niceia, que considerou suas decisões inválidas por não representar a fé universal da Igreja.",

      "A controvérsia entre Hiereia (754) e Niceia II (787) tornou-se o centro da chamada Querela Iconoclasta, uma das maiores disputas teológicas do período bizantino."
    ],

    referencias: [
      "Sínodo de Hiereia (754). Atas e definições iconoclastas.",
      "II Concílio de Niceia (787). Condenação do iconoclasmo.",
      "TANNER, Norman P., SJ (ed.). Decrees of the Ecumenical Councils. Vol. 1: Nicaea I to Lateran V."
    ]
  },

};

