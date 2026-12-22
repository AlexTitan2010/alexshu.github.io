window.LT_DATA = window.LT_DATA || [];
window.LT_DATA.push({
 "order": 60,
 "title": "4A–4E · Ką veiki? Досуг, распорядок дня, поездки и планы",
 "subtitle": "Свободное время, выставка и театр, распорядок дня и часы, поездки и транспорт, планы, месяцы и даты; глаголы досуга и их падежи, предлоги направления и маршрута, прошедшее и будущее время всех глаголов, творительный транспорта, номера автобусов, приставки at-, iš-, nu-, kad с условным наклонением, наречия и частицы.",
 "sections": [
  {
   "id": "u4-laisvalaikis",
   "title": "Ką veiki laisvalaikiu? — свободное время",
   "subtitle": "4A · Чем заняться: спорт, природа, дом, гости — bėgioti, grybauti, tinginiauti.",
   "rule": "<p><i lang=\"lt\">Ką veiki laisvalaikiu?</i> — чем занимаешься в свободное время? (<i lang=\"lt\">laisvalaikis → laisvalaikiu</i>, творительный.) Ответ: <i lang=\"lt\">Laisvalaikiu mėgstu …</i> или <i lang=\"lt\">Man patinka …</i> + инфинитив: <i lang=\"lt\">mėgstu bėgioti</i>.</p><div class=\"table-wrap\"><table lang=\"lt\"><tr><th>Lietuviškai</th><th>По-русски</th></tr><tr><td>bėgioti, plaukioti, slidinėti, važinėti dviračiu, sportuoti</td><td>бегать, плавать, кататься на лыжах, на велосипеде, заниматься спортом</td></tr><tr><td>grybauti, uogauti, žvejoti, keliauti, eiti į žygį</td><td>собирать грибы, ягоды, ловить рыбу, путешествовать, идти в поход</td></tr><tr><td>miegoti, skaityti, rašyti poeziją, tinginiauti, nieko nedaryti, naršyti internete, ruošti valgį</td><td>спать, читать, писать стихи, бездельничать, ничего не делать, сидеть в интернете, готовить еду</td></tr><tr><td>eiti į svečius, eiti pasivaikščioti, eiti apsipirkti, fotografuoti, filmuoti</td><td>идти в гости, погулять, за покупками, фотографировать, снимать видео</td></tr></table></div><p>Как «бежать — бегать»: <i lang=\"lt\">bėgti — bėgioti, plaukti — plaukioti, važiuoti — važinėti, eiti — vaikščioti</i>. Формы на <i lang=\"lt\">-ioti, -inėti</i> — занятие, без определённого направления.</p><p><i lang=\"lt\">-auti</i> от существительного: <i lang=\"lt\">grybas → grybauti</i>, <i lang=\"lt\">uoga → uogauti</i>.</p><p>Ловушки: «кататься на велосипеде» — <i lang=\"lt\">važinėti dviračiu</i> (творительный, без предлога); «сидеть в интернете» — <i lang=\"lt\">naršyti internete</i>.</p><p>Примеры: <i lang=\"lt\">Vasarą uogaujame miške. Laisvalaikiu mėgstu žvejoti.</i></p><p>Что читаем: <i lang=\"lt\">spauda</i> — пресса (<i lang=\"lt\">laikraščiai, žurnalai</i> — газеты, журналы); <i lang=\"lt\">naujienos</i> — новости (мн. ч.); <i lang=\"lt\">reklama</i> — реклама. <i lang=\"lt\">Skaitau žurnalus ir naujienas internete.</i> <i lang=\"lt\">Vaikščioti po miestą</i> — гулять по городу, <i lang=\"lt\">keliauti po Europą</i> — путешествовать по Европе: <i lang=\"lt\">po</i> + винительный.</p>",
   "items": [
    {
     "type": "match",
     "pairs": [
      [
       "bėgioti",
       "бегать"
      ],
      [
       "plaukioti",
       "плавать"
      ],
      [
       "slidinėti",
       "кататься на лыжах"
      ],
      [
       "važinėti dviračiu",
       "кататься на велосипеде"
      ],
      [
       "sportuoti sporto klube",
       "заниматься спортом в спортклубе"
      ]
     ],
     "prompt": "Спорт"
    },
    {
     "type": "match",
     "pairs": [
      [
       "grybauti",
       "собирать грибы"
      ],
      [
       "uogauti",
       "собирать ягоды"
      ],
      [
       "žvejoti",
       "ловить рыбу"
      ],
      [
       "keliauti",
       "путешествовать"
      ],
      [
       "eiti į žygį",
       "идти в поход"
      ]
     ],
     "prompt": "Природа и путешествия"
    },
    {
     "type": "match",
     "pairs": [
      [
       "naršyti internete",
       "сидеть в интернете"
      ],
      [
       "tinginiauti",
       "бездельничать"
      ],
      [
       "ruošti valgį",
       "готовить еду"
      ],
      [
       "miegoti",
       "спать"
      ],
      [
       "rašyti poeziją",
       "писать стихи"
      ]
     ],
     "prompt": "Дома"
    },
    {
     "type": "match",
     "pairs": [
      [
       "eiti į svečius",
       "идти в гости"
      ],
      [
       "eiti pasivaikščioti",
       "идти погулять"
      ],
      [
       "eiti apsipirkti",
       "идти за покупками"
      ],
      [
       "fotografuoti",
       "фотографировать"
      ],
      [
       "filmuoti",
       "снимать видео"
      ]
     ],
     "prompt": "Вне дома"
    },
    {
     "q": "tinginiauti",
     "options": [
      "бездельничать",
      "путешествовать",
      "ловить рыбу"
     ],
     "answer": "бездельничать",
     "note": "tinginiauti — бездельничать, лентяйничать. Путешествовать — keliauti, ловить рыбу — žvejoti.",
     "prompt": "Выбери перевод",
     "optLang": "ru"
    },
    {
     "q": "uogauti",
     "options": [
      "собирать ягоды",
      "собирать грибы",
      "ловить рыбу"
     ],
     "answer": "собирать ягоды",
     "note": "uoga (ягода) → uogauti. Собирать грибы — grybauti (grybas — гриб), ловить рыбу — žvejoti.",
     "prompt": "Выбери перевод",
     "optLang": "ru"
    },
    {
     "q": "eiti apsipirkti",
     "options": [
      "идти за покупками",
      "идти в гости",
      "идти погулять"
     ],
     "answer": "идти за покупками",
     "note": "apsipirkti — сделать покупки (pirkti — покупать). В гости — eiti į svečius, погулять — eiti pasivaikščioti.",
     "prompt": "Выбери перевод",
     "optLang": "ru"
    },
    {
     "q": "кататься на велосипеде",
     "options": [
      "važinėti dviračiu",
      "vaikščioti po parką",
      "važinėti dviratyje"
     ],
     "answer": "važinėti dviračiu",
     "note": "važinėti + творительный без предлога: dviratis → dviračiu. Dviratyje — местный падеж («внутри велосипеда»), так не говорят; vaikščioti po parką — гулять по парку.",
     "prompt": "Как это по-литовски?",
     "lang": "ru"
    },
    {
     "q": "собирать грибы",
     "options": [
      "grybauti",
      "uogauti",
      "žvejoti"
     ],
     "answer": "grybauti",
     "note": "grybas (гриб) → grybauti; uoga (ягода) → uogauti; žvejoti — ловить рыбу.",
     "prompt": "Как это по-литовски?",
     "lang": "ru"
    },
    {
     "q": "идти в гости",
     "options": [
      "eiti į svečius",
      "eiti pasivaikščioti",
      "eiti į žygį"
     ],
     "answer": "eiti į svečius",
     "note": "svečias — гость: eiti į svečius (винительный мн. ч.). Eiti pasivaikščioti — погулять, eiti į žygį — в поход.",
     "prompt": "Как это по-литовски?",
     "lang": "ru"
    },
    {
     "q": "Mano sūnus visą vakarą ___ internete.",
     "options": [
      "naršo",
      "žvejoja",
      "slidinėja"
     ],
     "answer": "naršo",
     "tr": "Мой сын весь вечер сидит в интернете.",
     "note": "naršyti → naršo: naršyti internete — сидеть в интернете. Žvejoti — ловить рыбу, slidinėti — кататься на лыжах."
    },
    {
     "q": "Kiekvieną žiemą Mantas ___ kalnuose.",
     "options": [
      "slidinėja",
      "grybauja",
      "uogauja"
     ],
     "answer": "slidinėja",
     "tr": "Каждую зиму Мантас катается на лыжах в горах.",
     "note": "slidinėti → slidinėja: кататься на лыжах. Грибы и ягоды зимой не собирают."
    },
    {
     "q": "Tėtis labai mėgsta žuvį, todėl dažnai ___ ežere.",
     "options": [
      "žvejoja",
      "grybauja",
      "slidinėja"
     ],
     "answer": "žvejoja",
     "tr": "Папа очень любит рыбу, поэтому часто рыбачит на озере.",
     "note": "žvejoti → žvejoja: ловить рыбу, рыбачить."
    },
    {
     "q": "Turiu daug knygų, nes mėgstu ___.",
     "options": [
      "skaityti",
      "plaukioti",
      "žvejoti"
     ],
     "answer": "skaityti",
     "tr": "У меня много книг, потому что я люблю читать.",
     "note": "mėgstu + инфинитив: skaityti — читать. Plaukioti — плавать, žvejoti — ловить рыбу."
    },
    {
     "q": "Šeštadienį Greta nieko nedaro — ___ visą dieną.",
     "options": [
      "tinginiauja",
      "keliauja",
      "sportuoja"
     ],
     "answer": "tinginiauja",
     "tr": "В субботу Грета ничего не делает — бездельничает весь день.",
     "note": "tinginiauti → tinginiauja, как keliauti → keliauja. Keliauja (путешествует) и sportuoja (занимается спортом) противоречат «nieko nedaro»."
    },
    {
     "type": "match",
     "pairs": [
      [
       "spauda",
       "пресса"
      ],
      [
       "žurnalas",
       "журнал"
      ],
      [
       "naujienos",
       "новости"
      ],
      [
       "reklama",
       "реклама"
      ],
      [
       "knyga",
       "книга"
      ]
     ],
     "prompt": "Что читаем"
    },
    {
     "q": "Kas netinka? Skaitome:",
     "options": [
      "laišką",
      "žurnalą",
      "knygą",
      "muziką"
     ],
     "answer": "muziką",
     "tr": "Что не подходит? Читаем:",
     "note": "Muzikos klausome, а не читаем. Skaitome laišką, žurnalą, knygą.",
     "prompt": "Лишнее слово"
    },
    {
     "q": "Kas netinka? Internete galima:",
     "options": [
      "naršyti",
      "skaityti",
      "apsipirkti",
      "žvejoti"
     ],
     "answer": "žvejoti",
     "tr": "Что не подходит? В интернете можно:",
     "note": "Žvejoti — ловить рыбу: это на озере, а не в интернете. Internete galima naršyti, skaityti naujienas, apsipirkti.",
     "prompt": "Лишнее слово"
    },
    {
     "q": "Vasarą norime ___ po Italiją traukiniu.",
     "options": [
      "keliauti",
      "vaikščioti",
      "bėgioti"
     ],
     "answer": "keliauti",
     "tr": "Летом мы хотим путешествовать по Италии на поезде.",
     "note": "keliauti po + винительный — путешествовать по стране: po Italiją. Vaikščioti (гулять пешком) и bėgioti (бегать) с traukiniu не сочетаются."
    },
    {
     "q": "Aš niekada nebėgioju, tik ramiai ___ po sodą.",
     "options": [
      "vaikščioju",
      "bėgioju",
      "keliauju"
     ],
     "answer": "vaikščioju",
     "tr": "Я никогда не бегаю, только спокойно гуляю по саду.",
     "note": "vaikščioti → vaikščioju: vaikščioti po + винительный — гулять по (саду, парку). Bėgioju противоречит «niekada nebėgioju», а keliauti — о поездках: keliauti po Lietuvą."
    }
   ]
  },
  {
   "id": "u4-paroda",
   "title": "Paroda, teatras, gamta — куда пойти",
   "subtitle": "4A · Выставка, театр и кино, зал и ряд, природа; надписи в музее и театре.",
   "rule": "<p>Куда пойти: <i lang=\"lt\">į muziejų, į parodą</i> (выставка: <i lang=\"lt\">paveikslai, skulptūros, fotografijos</i>), <i lang=\"lt\">į teatrą</i> (<i lang=\"lt\">spektaklis, opera, baletas</i>), <i lang=\"lt\">į kiną</i> (<i lang=\"lt\">kinas</i> = <i lang=\"lt\">kino teatras</i>; там идёт <i lang=\"lt\">filmas</i>), <i lang=\"lt\">į koncertą</i>.</p><p>В театре и кино: <i lang=\"lt\">kasa</i> — касса (там покупают <i lang=\"lt\">bilietus</i>), <i lang=\"lt\">salė</i> — зал, <i lang=\"lt\">eilė</i> — ряд, <i lang=\"lt\">vieta</i> — место. На билете: <i lang=\"lt\">salė 2, eilė 5, vieta 14</i>.</p><div class=\"table-wrap\"><table lang=\"lt\"><tr><th>Надпись</th><th>По-русски</th></tr><tr><td>ĮĖJIMAS / IŠĖJIMAS</td><td>вход / выход</td></tr><tr><td>ĮĖJIMO NĖRA</td><td>входа нет</td></tr><tr><td>ĮĖJIMAS NEMOKAMAS</td><td>вход бесплатный</td></tr><tr><td>BAGAŽO SAUGYKLA</td><td>камера хранения</td></tr><tr><td>FOTOGRAFUOTI DRAUDŽIAMA</td><td>фотографировать запрещено</td></tr><tr><td>NESIREMTI</td><td>не прислоняться</td></tr><tr><td>PRAŠOM NELIESTI EKSPONATŲ</td><td>просьба не трогать экспонаты</td></tr></table></div><p>В надписях знакомая грамматика: <i lang=\"lt\">nėra</i> и отрицание + родительный — <i lang=\"lt\">įėjimo nėra, neliesti eksponatų</i> (2A).</p><p><i lang=\"lt\">Gamta</i> — природа (<i lang=\"lt\">gamtoje</i> — на природе): <i lang=\"lt\">upė, ežeras, jūra, miškas</i>; <i lang=\"lt\">kalnas</i> (м. р.) — гора, <i lang=\"lt\">kalva</i> (ж. р.) — холм, <i lang=\"lt\">takas</i> (м. р.) — тропа: род не как в русском.</p><p>Ловушки: <i lang=\"lt\">paroda</i> — выставка (не «порода» и не «парад»); <i lang=\"lt\">kinas</i> — и кино, и кинотеатр; <i lang=\"lt\">skulptorius, skulptorė</i> — человек, <i lang=\"lt\">skulptūra</i> — его работа.</p><p>Мероприятия: <i lang=\"lt\">renginys</i> — мероприятие (мн. ч. <i lang=\"lt\">renginiai</i>); <i lang=\"lt\">festivalis</i> — фестиваль, <i lang=\"lt\">mugė</i> — ярмарка, <i lang=\"lt\">čempionatas</i> — чемпионат.</p>",
   "items": [
    {
     "type": "match",
     "pairs": [
      [
       "paroda",
       "выставка"
      ],
      [
       "paveikslas",
       "картина"
      ],
      [
       "skulptorius",
       "скульптор"
      ],
      [
       "skulptūra",
       "скульптура"
      ],
      [
       "eksponatas",
       "экспонат"
      ]
     ],
     "prompt": "Выставка"
    },
    {
     "type": "match",
     "pairs": [
      [
       "spektaklis",
       "спектакль"
      ],
      [
       "kasa",
       "касса"
      ],
      [
       "salė",
       "зал"
      ],
      [
       "eilė",
       "ряд"
      ],
      [
       "vieta",
       "место"
      ]
     ],
     "prompt": "Театр и кино"
    },
    {
     "type": "match",
     "pairs": [
      [
       "gamta",
       "природа"
      ],
      [
       "upė",
       "река"
      ],
      [
       "kalva",
       "холм"
      ],
      [
       "takas",
       "тропа"
      ],
      [
       "miškas",
       "лес"
      ]
     ],
     "prompt": "Природа"
    },
    {
     "type": "match",
     "pairs": [
      [
       "ĮĖJIMAS",
       "вход"
      ],
      [
       "IŠĖJIMAS",
       "выход"
      ],
      [
       "ĮĖJIMAS NEMOKAMAS",
       "вход бесплатный"
      ],
      [
       "BAGAŽO SAUGYKLA",
       "камера хранения"
      ],
      [
       "FOTOGRAFUOTI DRAUDŽIAMA",
       "фотографировать запрещено"
      ]
     ],
     "prompt": "Надписи"
    },
    {
     "q": "NESIREMTI!",
     "options": [
      "не прислоняться",
      "не трогать",
      "не садиться"
     ],
     "answer": "не прислоняться",
     "note": "nesiremti ← remtis (опираться): не прислоняться. Не трогать — neliesti, как в PRAŠOM NELIESTI EKSPONATŲ.",
     "prompt": "Что значит надпись?",
     "optLang": "ru"
    },
    {
     "q": "IŠĖJIMO NĖRA",
     "options": [
      "выхода нет",
      "входа нет",
      "выход здесь"
     ],
     "answer": "выхода нет",
     "note": "išėjimas — выход; nėra + родительный: išėjimo nėra. Входа нет — įėjimo nėra.",
     "prompt": "Что значит надпись?",
     "optLang": "ru"
    },
    {
     "q": "PRAŠOM NELIESTI EKSPONATŲ!",
     "options": [
      "просьба не трогать экспонаты",
      "просьба не фотографировать экспонаты",
      "просьба не прислоняться к экспонатам"
     ],
     "answer": "просьба не трогать экспонаты",
     "note": "liesti — трогать; после отрицания — родительный: eksponatai → neliesti eksponatų.",
     "prompt": "Что значит надпись?",
     "optLang": "ru"
    },
    {
     "q": "выставка",
     "options": [
      "paroda",
      "spektaklis",
      "salė"
     ],
     "answer": "paroda",
     "note": "paroda — выставка (не «парад»). Spektaklis — спектакль, salė — зал.",
     "prompt": "Как это по-литовски?",
     "lang": "ru"
    },
    {
     "q": "гора",
     "options": [
      "kalnas",
      "kalva",
      "takas"
     ],
     "answer": "kalnas",
     "note": "kalnas — гора; kalva (ж. р.) — холм, он ниже горы; takas — тропа.",
     "prompt": "Как это по-литовски?",
     "lang": "ru"
    },
    {
     "q": "Bilietus į koncertą perkame ___.",
     "options": [
      "kasoje",
      "salėje",
      "saugykloje"
     ],
     "answer": "kasoje",
     "tr": "Билеты на концерт мы покупаем в кассе.",
     "note": "kasa → kasoje: где? — местный падеж. Salė — зал, saugykla — хранилище (bagažo saugykla — камера хранения)."
    },
    {
     "q": "Mano bilietas: salė 3, ___ 7, vieta 12.",
     "options": [
      "eilė",
      "kasa",
      "paroda"
     ],
     "answer": "eilė",
     "tr": "Мой билет: зал 3, ряд 7, место 12.",
     "note": "На билете: salė — зал, eilė — ряд, vieta — место."
    },
    {
     "q": "Šeštadienį teatre žiūrime ___.",
     "options": [
      "spektaklį",
      "spektaklio",
      "spektaklis"
     ],
     "answer": "spektaklį",
     "tr": "В субботу мы смотрим спектакль в театре.",
     "note": "spektaklis → spektaklį: žiūrėti ką? — винительный. Spektaklio — родительный, только с отрицанием: nežiūrime spektaklio."
    },
    {
     "q": "Prašom nefilmuoti: čia filmuoti ___.",
     "options": [
      "draudžiama",
      "galima",
      "nemokama"
     ],
     "answer": "draudžiama",
     "tr": "Пожалуйста, не снимайте: здесь снимать запрещено.",
     "note": "draudžiama — запрещено (drausti, draudžia — запрещать). Galima (можно) и nemokama (бесплатно) противоречат просьбе «не снимайте»."
    },
    {
     "q": "Per mišką eina siauras ___.",
     "options": [
      "takas",
      "ežeras",
      "kalnas"
     ],
     "answer": "takas",
     "tr": "Через лес идёт узкая тропа.",
     "note": "takas — тропа (м. р.: siauras takas). Ežeras — озеро, kalnas — гора."
    },
    {
     "q": "Savaitgalį mėgstu būti ___, toli nuo miesto.",
     "options": [
      "gamtoje",
      "senamiestyje",
      "centre"
     ],
     "answer": "gamtoje",
     "tr": "В выходные я люблю бывать на природе, далеко от города.",
     "note": "gamta → gamtoje: «на природе» — местный падеж без предлога. Senamiestyje, centre — в городе, а не «далеко от города»."
    },
    {
     "type": "match",
     "pairs": [
      [
       "renginys",
       "мероприятие"
      ],
      [
       "mugė",
       "ярмарка"
      ],
      [
       "čempionatas",
       "чемпионат"
      ],
      [
       "opera",
       "опера"
      ],
      [
       "baletas",
       "балет"
      ]
     ],
     "prompt": "Куда пойти"
    },
    {
     "q": "Kas netinka? Renginiai:",
     "options": [
      "festivalis",
      "spektaklis",
      "paroda",
      "kasa"
     ],
     "answer": "kasa",
     "tr": "Что не подходит? Мероприятия:",
     "note": "Kasa — касса: там покупают билеты, это не мероприятие. Festivalis, spektaklis и paroda — renginiai.",
     "prompt": "Лишнее слово"
    },
    {
     "q": "Į ___ einame ne žiūrėti, o pirkti.",
     "options": [
      "mugę",
      "kiną",
      "spektaklį"
     ],
     "answer": "mugę",
     "tr": "На ярмарку мы идём не смотреть, а покупать.",
     "note": "mugė → mugę: į + винительный. Mugė — ярмарка: туда идут покупать. В кино (į kiną) и на спектакль (į spektaklį) идут смотреть."
    }
   ]
  },
  {
   "id": "u4-zaisti",
   "title": "Žaisti futbolą, groti gitara — глагол и падеж",
   "subtitle": "4A · Настоящее время глаголов досуга; ką, kuo или ko: futbolą, šachmatais, muzikos.",
   "rule": "<div class=\"table-wrap\"><table lang=\"lt\"><tr><th>Глагол</th><th>Вопрос</th><th>Примеры</th></tr><tr><td>žiūrėti (žiūri)</td><td>ką?</td><td>televizorių, filmą, sporto kanalą</td></tr><tr><td>žaisti (žaidžia)</td><td>ką?</td><td>futbolą, krepšinį, tenisą, kompiuterinius žaidimus</td></tr><tr><td>žaisti</td><td>kuo?</td><td>šachmatais, šaškėmis</td></tr><tr><td>groti (groja)</td><td>kuo?</td><td>pianinu, gitara, smuiku</td></tr><tr><td>klausyti (klauso)</td><td>ko?</td><td>muzikos, roko, žinių</td></tr><tr><td>lankyti (lanko)</td><td>ką?</td><td>kursus, šokių studiją, būrelį</td></tr></table></div><p>Не переводи дословно: «играть в футбол» — <i lang=\"lt\">futbolą</i>, но «в шахматы» — <i lang=\"lt\">šachmatais</i>; «играть на гитаре» — <i lang=\"lt\">gitara</i> (творительный, без предлога); «слушать музыку» — <i lang=\"lt\">muzikos</i> (родительный).</p><p><i lang=\"lt\">mėgti (mėgsta) ką?</i> — <i lang=\"lt\">mėgstu operą</i>, но <i lang=\"lt\">man patinka kas?</i> — <i lang=\"lt\">man patinka opera</i>; после обоих бывает и инфинитив: <i lang=\"lt\">mėgstu šokti</i>. <i lang=\"lt\">mokėti (moka)</i> + инфинитив — уметь: <i lang=\"lt\">moku groti</i>.</p><p>Настоящее время — от второй формы: <i lang=\"lt\">žaisti – žaidžia → žaidžiu</i> (основу <i lang=\"lt\">žaidž-</i> по инфинитиву не угадать), <i lang=\"lt\">groti – groja → groju</i>, <i lang=\"lt\">klausyti – klauso → klausau</i>, <i lang=\"lt\">lankyti – lanko → lankau</i>; <i lang=\"lt\">-uoti → sportuoju, -ioti → bėgioju, -inėti → važinėju, -auti → keliauju</i>.</p><p><i lang=\"lt\">klausau</i> (слушаю, <i lang=\"lt\">klausyti</i>) ≠ <i lang=\"lt\">klausiu</i> (спрашиваю, <i lang=\"lt\">klausti – klausia</i>); оба — с родительным.</p><p>Отрицание: винительный → родительный: <i lang=\"lt\">nežiūriu televizoriaus, nežaidžiu teniso</i>; творительный и родительный не меняются: <i lang=\"lt\">negroju smuiku, nežaidžiu šachmatais, neklausau žinių</i>.</p>",
   "items": [
    {
     "type": "match",
     "pairs": [
      [
       "žaisti šachmatais",
       "играть в шахматы"
      ],
      [
       "groti smuiku",
       "играть на скрипке"
      ],
      [
       "klausyti žinių",
       "слушать новости"
      ],
      [
       "lankyti būrelį",
       "ходить в кружок"
      ],
      [
       "žiūrėti sporto kanalą",
       "смотреть спортивный канал"
      ]
     ],
     "prompt": "Глагол и падеж"
    },
    {
     "q": "Aš kiekvieną šeštadienį ___ futbolą.",
     "options": [
      "žaidžiu",
      "žaidu",
      "žaidi"
     ],
     "answer": "žaidžiu",
     "tr": "Я каждую субботу играю в футбол.",
     "note": "žaisti – žaidžia → aš žaidžiu: основа настоящего žaidž-. Žaidi — tu; формы «žaidu» нет."
    },
    {
     "q": "Po darbo mes su kolegomis ___ boulingą.",
     "options": [
      "žaidžiame",
      "žaidžiate",
      "žaidžia"
     ],
     "answer": "žaidžiame",
     "tr": "После работы мы с коллегами играем в боулинг.",
     "note": "žaisti → mes žaidžiame. Žaidžiate — jūs, žaidžia — jis, ji, jie, jos."
    },
    {
     "q": "Ar tu dar ___ ispanų kalbos kursus?",
     "options": [
      "lankai",
      "lankau",
      "lanko"
     ],
     "answer": "lankai",
     "tr": "Ты ещё ходишь на курсы испанского языка?",
     "note": "lankyti – lanko → tu lankai (как žinoti → žinai). Lankau — aš, lanko — jis, ji."
    },
    {
     "q": "Mano sesuo puikiai ___ smuiku.",
     "options": [
      "groja",
      "groju",
      "groji"
     ],
     "answer": "groja",
     "tr": "Моя сестра прекрасно играет на скрипке.",
     "note": "groti – groja → ji groja. Groju — aš, groji — tu."
    },
    {
     "q": "Mama ___ klasikinės muzikos, kai ruošia valgį.",
     "options": [
      "klauso",
      "klausia",
      "klausau"
     ],
     "answer": "klauso",
     "tr": "Мама слушает классическую музыку, когда готовит еду.",
     "note": "klausyti – klauso — слушать; klausti – klausia — спрашивать. Klausau — aš."
    },
    {
     "q": "Mano tėvai kiekvieną rytą ___ parke.",
     "options": [
      "bėgioja",
      "bėgiojame",
      "bėgioji"
     ],
     "answer": "bėgioja",
     "tr": "Мои родители каждое утро бегают в парке.",
     "note": "bėgioti – bėgioja → jie bėgioja: в 3-м лице одна форма для jis, ji, jie, jos."
    },
    {
     "q": "Ieva klauso ___ automobilyje.",
     "options": [
      "žinių",
      "žinias",
      "žiniomis"
     ],
     "answer": "žinių",
     "tr": "Иева слушает новости в машине.",
     "note": "klausyti ko? — родительный: žinios → žinių. По-русски «слушать новости» — винительный, по-литовски — нет."
    },
    {
     "q": "Ar tu dažnai klausai ___?",
     "options": [
      "roko",
      "rokas",
      "roku"
     ],
     "answer": "roko",
     "tr": "Ты часто слушаешь рок?",
     "note": "klausyti ko? — родительный: rokas → roko."
    },
    {
     "q": "Mano kaimynė gerai groja ___.",
     "options": [
      "pianinu",
      "pianiną",
      "pianine"
     ],
     "answer": "pianinu",
     "tr": "Моя соседка хорошо играет на пианино.",
     "note": "groti kuo? — творительный без предлога: pianinas → pianinu. «На пианино» — не местный падеж."
    },
    {
     "q": "Mano broliai kieme žaidžia ___.",
     "options": [
      "krepšinį",
      "krepšiniu",
      "krepšinio"
     ],
     "answer": "krepšinį",
     "tr": "Мои братья играют во дворе в баскетбол.",
     "note": "žaisti ką? — спортивная игра в винительном: krepšinis → krepšinį. Творительный — у шахмат и шашек: šachmatais, šaškėmis."
    },
    {
     "q": "Vakarais su seneliu žaidžiame ___.",
     "options": [
      "šaškėmis",
      "šaškių",
      "šaškės"
     ],
     "answer": "šaškėmis",
     "tr": "По вечерам мы с дедушкой играем в шашки.",
     "note": "žaisti kuo? — шахматы и шашки в творительном: šaškės → šaškėmis."
    },
    {
     "q": "Mano dukra lanko ___ studiją.",
     "options": [
      "šokių",
      "šokius",
      "šokiai"
     ],
     "answer": "šokių",
     "tr": "Моя дочь ходит в студию танцев.",
     "note": "šokių studija — студия танцев: родительный мн. ч. стоит перед словом (šokiai → šokių)."
    },
    {
     "q": "Mano dėdė labai mėgsta ___.",
     "options": [
      "džiazą",
      "džiazas",
      "džiazo"
     ],
     "answer": "džiazą",
     "tr": "Мой дядя очень любит джаз.",
     "note": "mėgti ką? — винительный: džiazas → džiazą. Но: man patinka džiazas (именительный)."
    },
    {
     "q": "Šį vakarą mes nežiūrime ___, einame pasivaikščioti.",
     "options": [
      "filmo",
      "filmą",
      "filmu"
     ],
     "answer": "filmo",
     "tr": "Сегодня вечером мы не смотрим фильм, идём погулять.",
     "note": "filmas → filmo: после отрицания винительный становится родительным (žiūrime filmą → nežiūrime filmo)."
    },
    {
     "q": "Jonas negroja ___, tik pianinu.",
     "options": [
      "gitara",
      "gitaros",
      "gitarą"
     ],
     "answer": "gitara",
     "tr": "Йонас не играет на гитаре, только на пианино.",
     "note": "groti kuo? — творительный (gitara пишется как именительный), и после отрицания он не меняется: negroja gitara, groja pianinu."
    },
    {
     "q": "Sekmadieniais mes su kaimynais ___ tenisą.",
     "options": [
      "žaidžiame",
      "grojame",
      "klausome"
     ],
     "answer": "žaidžiame",
     "tr": "По воскресеньям мы с соседями играем в теннис.",
     "note": "žaisti → žaidžiame: žaisti ką? — tenisą, futbolą. Groti — только на инструменте (groti gitara), klausyti — слушать (muzikos)."
    },
    {
     "q": "Lukas mokosi muzikos mokykloje: jis ___ pianinu.",
     "options": [
      "groja",
      "žaidžia",
      "klauso"
     ],
     "answer": "groja",
     "tr": "Лукас учится в музыкальной школе: он играет на пианино.",
     "note": "groti → groja: на инструменте — groti kuo? (pianinu, gitara). Žaisti — в игру (žaisti tenisą, šachmatais); klausyti требует родительного (muzikos)."
    },
    {
     "q": "Vakarais man patinka ___ senus filmus.",
     "options": [
      "žiūrėti",
      "žiūriu",
      "klausyti"
     ],
     "answer": "žiūrėti",
     "tr": "По вечерам мне нравится смотреть старые фильмы.",
     "note": "žiūrėti ką? — filmus; после man patinka — инфинитив, а не žiūriu. Klausyti требует родительного: klausyti muzikos."
    },
    {
     "q": "Kai bėgioju parke, mėgstu ___ muzikos.",
     "options": [
      "klausyti",
      "klausau",
      "žiūrėti"
     ],
     "answer": "klausyti",
     "tr": "Когда я бегаю в парке, я люблю слушать музыку.",
     "note": "klausyti ko? — muzikos (родительный); после mėgstu — инфинитив, а не klausau. Žiūrėti требует винительного: žiūrėti filmą."
    },
    {
     "q": "Kas netinka? Sportas:",
     "options": [
      "futbolas",
      "tenisas",
      "boulingas",
      "smuikas"
     ],
     "answer": "smuikas",
     "tr": "Что не подходит? Спорт:",
     "note": "Smuikas — скрипка, музыкальный инструмент: groti smuiku. Futbolas, tenisas и boulingas — спорт: žaisti futbolą, tenisą, boulingą.",
     "prompt": "Лишнее слово"
    }
   ]
  },
  {
   "id": "u4-kryptis",
   "title": "Į, pas, prie, po — куда идёшь",
   "subtitle": "4A · Предлоги направления, где и куда, namo; eiti, važiuoti, skristi, vėluoti.",
   "rule": "<p><i lang=\"lt\">Kur?</i> — и «где?», и «куда?». Где — местный падеж без предлога (1B): <i lang=\"lt\">parduotuvėje, Trakuose, namie</i>. Куда — предлог + падеж. Решает глагол: <i lang=\"lt\">būti, gyventi, dirbti, sėdėti</i> → где; <i lang=\"lt\">eiti, važiuoti, skristi, plaukti, bėgti, skubėti, vėluoti</i> → куда.</p><div class=\"table-wrap\"><table lang=\"lt\"><tr><th>Предлог</th><th>Падеж</th><th>Значение</th><th>Пример</th></tr><tr><td>į</td><td>вин.</td><td>в, на (место, город, событие)</td><td>į parduotuvę, į Trakus, į teatrą</td></tr><tr><td>pas</td><td>вин.</td><td>к (человеку)</td><td>pas draugą, pas gydytoją</td></tr><tr><td>prie</td><td>род.</td><td>к воде, к чему-то</td><td>prie jūros, prie ežero</td></tr><tr><td>po</td><td>вин.</td><td>по (туда-сюда)</td><td>po parką, po miestą</td></tr><tr><td>iš</td><td>род.</td><td>из, с, от</td><td>iš darbo, iš Kauno</td></tr><tr><td>—</td><td>—</td><td>домой</td><td>namo</td></tr></table></div><p>Три <i lang=\"lt\">po</i>: <i lang=\"lt\">po parką</i> (вин.) — по парку; <i lang=\"lt\">po stalu</i> (твор., 3C) — под столом; <i lang=\"lt\">po darbo</i> (род.) — после работы.</p><p>Ловушки: «к другу» — <i lang=\"lt\">pas draugą</i>, не <i lang=\"lt\">į draugą</i>; «на море» — <i lang=\"lt\">prie jūros</i> (<i lang=\"lt\">į jūrą</i> — в воду); «по парку» — <i lang=\"lt\">po parką</i>, не дательный; «домой» — <i lang=\"lt\">namo</i>, а «дома» — <i lang=\"lt\">namie</i> (= <i lang=\"lt\">namuose</i>); «направо» — <i lang=\"lt\">į dešinę</i>, а «справа» — <i lang=\"lt\">dešinėje</i> (так же <i lang=\"lt\">į kairę – kairėje</i>); «прямо» — <i lang=\"lt\">tiesiai</i>.</p><p>Глаголы движения: <i lang=\"lt\">eiti – eina</i> (идти), <i lang=\"lt\">važiuoti – važiuoja</i> (ехать), <i lang=\"lt\">skristi – skrenda</i> (лететь), <i lang=\"lt\">plaukti – plaukia</i> (плыть), <i lang=\"lt\">bėgti – bėga</i> (бежать), <i lang=\"lt\">skubėti – skuba</i> (торопиться). <i lang=\"lt\">Kur bėgi? — Į banką. Kur esi? — Banke.</i></p>",
   "items": [
    {
     "type": "match",
     "pairs": [
      [
       "namo",
       "домой"
      ],
      [
       "į dešinę",
       "направо"
      ],
      [
       "į kairę",
       "налево"
      ],
      [
       "tiesiai",
       "прямо"
      ],
      [
       "į svečius",
       "в гости"
      ]
     ],
     "prompt": "Куда?"
    },
    {
     "q": "Šiandien vakare einu ___ seserį.",
     "options": [
      "pas",
      "į",
      "po"
     ],
     "answer": "pas",
     "tr": "Сегодня вечером я иду к сестре.",
     "note": "К человеку — pas + винительный: sesuo → pas seserį. Į — в место, po — по (парку, городу)."
    },
    {
     "q": "Rytoj einu ___ kirpėją.",
     "options": [
      "pas",
      "į",
      "prie"
     ],
     "answer": "pas",
     "tr": "Завтра я иду к парикмахеру.",
     "note": "К человеку — pas: pas kirpėją. Į — в место (į kirpyklą), а после prie был бы родительный."
    },
    {
     "q": "Penktadienį einame ___ džiazo koncertą.",
     "options": [
      "į",
      "pas",
      "po"
     ],
     "answer": "į",
     "tr": "В пятницу мы идём на джазовый концерт.",
     "note": "Куда? — į + винительный: į koncertą («на концерт»). Pas — только к человеку, po — по (парку, городу)."
    },
    {
     "q": "Po pamokų vaikai bėga ___ mokyklos tiesiai į parką.",
     "options": [
      "iš",
      "prie",
      "į"
     ],
     "answer": "iš",
     "tr": "После уроков дети бегут из школы прямо в парк.",
     "note": "Откуда? — iš + родительный: iš mokyklos. Куда — į parką; после į было бы mokyklą."
    },
    {
     "q": "Agnė ilgai vaikščioja po ___.",
     "options": [
      "senamiestį",
      "senamiestyje",
      "senamiesčiui"
     ],
     "answer": "senamiestį",
     "tr": "Агне долго гуляет по старому городу.",
     "note": "po + винительный — «по» (туда-сюда): senamiestis → po senamiestį. Не дательный, как в русском «по городу»."
    },
    {
     "q": "ехать на море",
     "options": [
      "važiuoti prie jūros",
      "važiuoti į jūrą",
      "važiuoti ant jūros"
     ],
     "answer": "važiuoti prie jūros",
     "note": "На море (на берег) — prie + родительный: prie jūros. Į jūrą — в воду, ant jūros — на поверхность воды.",
     "prompt": "Как это по-литовски?",
     "lang": "ru"
    },
    {
     "q": "Kur jūs dabar esate? — ___",
     "options": [
      "Stotyje.",
      "Į stotį.",
      "Stotis."
     ],
     "answer": "Stotyje.",
     "tr": "Где вы сейчас? — На вокзале.",
     "note": "esate — где? — местный падеж: stotis → stotyje. Į stotį — куда?"
    },
    {
     "q": "Kur važiuoji? — ___",
     "options": [
      "Į oro uostą.",
      "Oro uoste.",
      "Oro uostas."
     ],
     "answer": "Į oro uostą.",
     "tr": "Куда едешь? — В аэропорт.",
     "note": "važiuoti — куда? — į + винительный: oro uostas → į oro uostą."
    },
    {
     "q": "Mano brolis dirba ___.",
     "options": [
      "kepyklėlėje",
      "į kepyklėlę",
      "kepyklėlė"
     ],
     "answer": "kepyklėlėje",
     "tr": "Мой брат работает в пекарне.",
     "note": "dirbti — где? — местный падеж: kepyklėlė → kepyklėlėje."
    },
    {
     "q": "Mano teta gyvena ___.",
     "options": [
      "Biržuose",
      "į Biržus",
      "Biržai"
     ],
     "answer": "Biržuose",
     "tr": "Моя тётя живёт в Биржае.",
     "note": "gyventi — где? Biržai (мн. ч.) → Biržuose, как Trakai → Trakuose."
    },
    {
     "q": "Šiandien važiuojame ne namo, o tiesiai ___.",
     "options": [
      "į Kėdainius",
      "Kėdainiuose",
      "Kėdainiai"
     ],
     "answer": "į Kėdainius",
     "tr": "Сегодня мы едем не домой, а прямо в Кедайняй.",
     "note": "Куда? — į + винительный: Kėdainiai (мн. ч.) → į Kėdainius, как Trakai → į Trakus. Kėdainiuose — где?"
    },
    {
     "q": "Kavinė yra ___, prie banko.",
     "options": [
      "dešinėje",
      "dešinę",
      "dešinė"
     ],
     "answer": "dešinėje",
     "tr": "Кафе справа, у банка.",
     "note": "dešinė → dešinėje: yra — где? — справа. Куда? — į dešinę (направо)."
    },
    {
     "q": "Šią vasarą mano tėvai ___ į Klaipėdą.",
     "options": [
      "važiuoja",
      "gyvena",
      "dirba"
     ],
     "answer": "važiuoja",
     "tr": "Этим летом мои родители едут в Клайпеду.",
     "note": "važiuoti → važiuoja: į Klaipėdą — куда? — нужен глагол движения. Gyvena, dirba — где? (Klaipėdoje)."
    },
    {
     "q": "Greičiau, mes ___ į traukinį!",
     "options": [
      "vėluojame",
      "gyvename",
      "sėdime"
     ],
     "answer": "vėluojame",
     "tr": "Быстрее, мы опаздываем на поезд!",
     "note": "vėluoti į ką? — опаздывать на: vėluojame į traukinį. Gyvename, sėdime — где?"
    },
    {
     "q": "Viso gero, aš jau einu ___.",
     "options": [
      "namo",
      "namie",
      "namus"
     ],
     "answer": "namo",
     "tr": "До свидания, я уже иду домой.",
     "note": "Куда? — namo (домой). Namie — дома (где?); namus без предлога здесь не годится."
    },
    {
     "q": "Šiandien nedirbu, todėl ___ namie su sūnumi.",
     "options": [
      "esu",
      "einu",
      "važiuoju"
     ],
     "answer": "esu",
     "tr": "Сегодня я не работаю, поэтому я дома с сыном.",
     "note": "būti → esu: namie — где? Einu, važiuoju — куда? (namo — домой)."
    },
    {
     "q": "Rytoj su vaikais važiuojame pas ___.",
     "options": [
      "Darių",
      "Dariui",
      "Dariaus"
     ],
     "answer": "Darių",
     "tr": "Завтра мы с детьми едем к Дарюсу.",
     "note": "pas + винительный: Darius → Darių. По-русски «к Дарюсу» — дательный, по-литовски — винительный."
    },
    {
     "q": "Po pietų mama eina pas ___ Eglę.",
     "options": [
      "ponią",
      "ponia",
      "poniai"
     ],
     "answer": "ponią",
     "tr": "После обеда мама идёт к госпоже Эгле.",
     "note": "pas + винительный — и титул, и имя: ponia Eglė → pas ponią Eglę."
    },
    {
     "q": "Žiūrėk, virš miesto ___ lėktuvas!",
     "options": [
      "skrenda",
      "plaukia",
      "bėga"
     ],
     "answer": "skrenda",
     "tr": "Смотри, над городом летит самолёт!",
     "note": "skristi – skrenda — лететь. Plaukia — плывёт (laivas), bėga — бежит (žmogus)."
    },
    {
     "q": "Kur taip skubi? — ___",
     "options": [
      "Į paskaitą.",
      "Paskaitoje.",
      "Po paskaitos."
     ],
     "answer": "Į paskaitą.",
     "tr": "Куда ты так спешишь? — На лекцию.",
     "note": "skubėti — куда? — į + винительный: paskaita → į paskaitą. Paskaitoje — где?, po paskaitos — когда? (после лекции).",
     "prompt": "Что ответить?"
    },
    {
     "q": "Kur dabar yra tavo brolis? — ___",
     "options": [
      "Darbe.",
      "Į darbą.",
      "Po darbo."
     ],
     "answer": "Darbe.",
     "tr": "Где сейчас твой брат? — На работе.",
     "note": "yra — где? — местный падеж: darbas → darbe. Į darbą — куда?, po darbo — когда? (после работы).",
     "prompt": "Что ответить?"
    },
    {
     "q": "Kur jūs vaikščiojate sekmadieniais? — ___",
     "options": [
      "Po miestą.",
      "Po pietų.",
      "Taip, kartais."
     ],
     "answer": "Po miestą.",
     "tr": "Где вы гуляете по воскресеньям? — По городу.",
     "note": "vaikščioti po + винительный — гулять по: po miestą. Po pietų (родительный) — «после обеда», ответ на Kada?; Taip — ответ на вопрос с ar.",
     "prompt": "Что ответить?"
    },
    {
     "q": "Atsiprašau, ar kasa dešinėje? — ___",
     "options": [
      "Taip, dešinėje, prie įėjimo.",
      "Taip, su drauge, šeštadienį.",
      "Ne, ačiū, bilietą jau turiu."
     ],
     "answer": "Taip, dešinėje, prie įėjimo.",
     "tr": "Извините, касса справа? — Да, справа, у входа.",
     "note": "Ar kasa dešinėje? — спрашивают, где касса: dešinėje — справа, prie įėjimo — у входа. Su drauge, šeštadienį — с кем и когда, а Ne, ačiū — ответ на предложение.",
     "prompt": "Что ответить?"
    },
    {
     "q": "Ar stotis toli nuo viešbučio? — ___",
     "options": [
      "Ne, netoli.",
      "Ne, iš stoties.",
      "Taip, po pietų."
     ],
     "answer": "Ne, netoli.",
     "tr": "Вокзал далеко от гостиницы? — Нет, недалеко.",
     "note": "Ar toli? — далеко ли: toli — далеко, netoli — недалеко. Iš stoties — откуда?, po pietų — когда?",
     "prompt": "Что ответить?"
    },
    {
     "q": "Ar turgus arti? — ___",
     "options": [
      "Taip, labai arti.",
      "Ne, pas draugą.",
      "Taip, rytoj vakare."
     ],
     "answer": "Taip, labai arti.",
     "tr": "Рынок близко? — Да, очень близко.",
     "note": "Ar arti? — близко ли: arti — близко, toli — далеко. Pas draugą — к кому?, rytoj vakare — когда?",
     "prompt": "Что ответить?"
    }
   ]
  },
  {
   "id": "u4-kada",
   "title": "Kada? Rytą, žiemą, šeštadieniais — когда",
   "subtitle": "4A · Дни недели, время суток, времена года: в субботу и по субботам; užvakar … poryt.",
   "rule": "<p><i lang=\"lt\">Kada?</i> — когда? Без предлога, винительный падеж (повторение 2A): <i lang=\"lt\">pirmadienį, žiemą, rytą</i>. Но «что?» — именительный: <i lang=\"lt\">Šiandien pirmadienis. Jau ruduo.</i></p><div class=\"table-wrap\"><table lang=\"lt\"><tr><th>Kas?</th><th>Kada?</th><th>Kada? — «по», регулярно</th></tr><tr><td>pirmadienis</td><td>pirmadienį — в понедельник</td><td>pirmadieniais — по понедельникам</td></tr><tr><td>savaitgalis</td><td>savaitgalį</td><td>savaitgaliais</td></tr><tr><td>rytas</td><td>rytą / ryte</td><td>rytais</td></tr><tr><td>diena</td><td>dieną</td><td>dienomis</td></tr><tr><td>vakaras</td><td>vakarą / vakare</td><td>vakarais</td></tr><tr><td>naktis</td><td>naktį</td><td>naktimis</td></tr></table></div><p>Утром и вечером — две равные формы: винительный <i lang=\"lt\">rytą, vakarą</i> = местный <i lang=\"lt\">ryte, vakare</i>.</p><p>Времена года: <i lang=\"lt\">žiema → žiemą, pavasaris → pavasarį, vasara → vasarą, ruduo → rudenį</i> (как <i lang=\"lt\">vanduo → vandenį</i>).</p><p>Конкретный день: <i lang=\"lt\">šį</i> (этот), <i lang=\"lt\">kitą</i> (следующий), <i lang=\"lt\">praeitą</i> (прошлый) + винительный: <i lang=\"lt\">šį antradienį, kitą pirmadienį</i>. Регулярно — творительный мн. ч. на <i lang=\"lt\">-ais, -iais, -omis, -imis</i>: <i lang=\"lt\">vakarais, antradieniais, dienomis, naktimis</i>; <i lang=\"lt\">darbo dienomis</i> — по рабочим дням.</p><p><i lang=\"lt\">užvakar</i> — позавчера, <i lang=\"lt\">vakar</i> — вчера, <i lang=\"lt\">šiandien</i> — сегодня, <i lang=\"lt\">rytoj</i> — завтра, <i lang=\"lt\">poryt</i> — послезавтра, <i lang=\"lt\">dabar</i> — сейчас. Вместе: <i lang=\"lt\">šiandien vakare, rytoj po pietų</i> (после обеда), <i lang=\"lt\">šeštadienį ryte</i>.</p><p>Ловушки: «в субботу» — <i lang=\"lt\">šeštadienį</i>, не местный падеж; «по субботам» — <i lang=\"lt\">šeštadieniais</i>, не дательный, как в русском. <i lang=\"lt\">Gero savaitgalio!</i> — пожелание в родительном (1A).</p>",
   "items": [
    {
     "type": "match",
     "pairs": [
      [
       "užvakar",
       "позавчера"
      ],
      [
       "vakar",
       "вчера"
      ],
      [
       "šiandien",
       "сегодня"
      ],
      [
       "rytoj",
       "завтра"
      ],
      [
       "poryt",
       "послезавтра"
      ]
     ],
     "prompt": "Когда? От позавчера до послезавтра"
    },
    {
     "type": "match",
     "pairs": [
      [
       "rytais",
       "по утрам"
      ],
      [
       "vakarais",
       "по вечерам"
      ],
      [
       "naktimis",
       "по ночам"
      ],
      [
       "savaitgaliais",
       "по выходным"
      ],
      [
       "darbo dienomis",
       "по рабочим дням"
      ]
     ],
     "prompt": "Регулярно"
    },
    {
     "q": "Šį ___ einu į parodą.",
     "options": [
      "šeštadienį",
      "šeštadieniais",
      "šeštadienyje"
     ],
     "answer": "šeštadienį",
     "tr": "В эту субботу я иду на выставку.",
     "note": "šį + винительный — конкретный день: šeštadienis → šį šeštadienį. «В» — не местный падеж."
    },
    {
     "q": "Kitą ___ turime daug darbo.",
     "options": [
      "savaitgalį",
      "savaitgaliais",
      "savaitgalis"
     ],
     "answer": "savaitgalį",
     "tr": "В следующие выходные у нас много работы.",
     "note": "kitą + винительный: savaitgalis → kitą savaitgalį. Savaitgaliais — по выходным, регулярно."
    },
    {
     "q": "Praeitą ___ buvau teatre.",
     "options": [
      "sekmadienį",
      "sekmadieniais",
      "sekmadienis"
     ],
     "answer": "sekmadienį",
     "tr": "В прошлое воскресенье я был в театре.",
     "note": "praeitą + винительный: sekmadienis → praeitą sekmadienį."
    },
    {
     "q": "___ Rūta mokosi lietuvių kalbos.",
     "options": [
      "Ketvirtadieniais",
      "Ketvirtadieniams",
      "Ketvirtadienis"
     ],
     "answer": "Ketvirtadieniais",
     "tr": "По четвергам Рута учит литовский язык.",
     "note": "Регулярно — творительный мн. ч.: ketvirtadienis → ketvirtadieniais. Не дательный, как в русском «по четвергам»."
    },
    {
     "q": "Į baseiną einu tik darbo ___.",
     "options": [
      "dienomis",
      "dienoms",
      "dienos"
     ],
     "answer": "dienomis",
     "tr": "В бассейн я хожу только по рабочим дням.",
     "note": "darbo dienos → darbo dienomis (творительный мн. ч.): по рабочим дням."
    },
    {
     "q": "Mes ___ dažnai einame į svečius.",
     "options": [
      "savaitgaliais",
      "savaitgaliams",
      "savaitgalis"
     ],
     "answer": "savaitgaliais",
     "tr": "По выходным мы часто ходим в гости.",
     "note": "savaitgalis → savaitgaliais (творительный мн. ч.): по выходным. Не дательный savaitgaliams."
    },
    {
     "q": "Rytoj po ___ turiu egzaminą.",
     "options": [
      "pietų",
      "pietus",
      "pietums"
     ],
     "answer": "pietų",
     "tr": "Завтра после обеда у меня экзамен.",
     "note": "pietūs → po pietų: «после обеда» — po + родительный, как po darbo. Po + винительный — «по» (po parką); pietums — дательный, как после русского «по»."
    },
    {
     "q": "Vakar ___ buvo labai šalta.",
     "options": [
      "naktį",
      "naktimis",
      "nakties"
     ],
     "answer": "naktį",
     "tr": "Вчера ночью было очень холодно.",
     "note": "naktis → naktį: vakar naktį — вчера ночью. Naktimis — по ночам, регулярно."
    },
    {
     "q": "Mūsų kaimynas ___ dirba, o dienomis miega.",
     "options": [
      "naktimis",
      "naktims",
      "nakties"
     ],
     "answer": "naktimis",
     "tr": "Наш сосед по ночам работает, а днём спит.",
     "note": "naktis → naktimis (творительный мн. ч.): по ночам, регулярно, как dienomis. Не дательный naktims, как в русском «по ночам»."
    },
    {
     "q": "___ mes dažnai grybaujame.",
     "options": [
      "Rudenį",
      "Ruduo",
      "Rudens"
     ],
     "answer": "Rudenį",
     "tr": "Осенью мы часто собираем грибы.",
     "note": "ruduo → rudenį (как vanduo → vandenį): осенью."
    },
    {
     "q": "___ mes daug skaitome namie.",
     "options": [
      "Žiemą",
      "Žiema",
      "Žiemai"
     ],
     "answer": "Žiemą",
     "tr": "Зимой мы много читаем дома.",
     "note": "žiema → žiemą: зимой (винительный без предлога)."
    },
    {
     "q": "___ — gražiausias metų laikas.",
     "options": [
      "Pavasaris",
      "Pavasarį",
      "Pavasario"
     ],
     "answer": "Pavasaris",
     "tr": "Весна — самое красивое время года.",
     "note": "pavasaris — именительный: что? — весна. Pavasarį — «весной» (kada?), pavasario — родительный."
    },
    {
     "q": "Šiandien ___, o poryt jau penktadienis.",
     "options": [
      "trečiadienis",
      "trečiadienį",
      "trečiadieniais"
     ],
     "answer": "trečiadienis",
     "tr": "Сегодня среда, а послезавтра уже пятница.",
     "note": "trečiadienis — именительный: Šiandien (yra) trečiadienis — сегодня среда. Trečiadienį — «в среду» (kada?), trečiadieniais — «по средам»."
    },
    {
     "q": "Šiandien šeštadienis. Užvakar, ___, buvau koncerte.",
     "options": [
      "ketvirtadienį",
      "penktadienį",
      "trečiadienį"
     ],
     "answer": "ketvirtadienį",
     "tr": "Сегодня суббота. Позавчера, в четверг, я был на концерте.",
     "note": "ketvirtadienis → ketvirtadienį (Kada? — винительный). Užvakar — позавчера: суббота − 2 дня = четверг."
    },
    {
     "type": "match",
     "pairs": [
      [
       "pavasaris",
       "весна"
      ],
      [
       "vasara",
       "лето"
      ],
      [
       "ruduo",
       "осень"
      ],
      [
       "žiema",
       "зима"
      ],
      [
       "metų laikas",
       "время года"
      ]
     ],
     "prompt": "Времена года"
    },
    {
     "q": "Kas netinka? Savaitės dienos:",
     "options": [
      "antradienis",
      "trečiadienis",
      "penktadienis",
      "gimtadienis"
     ],
     "answer": "gimtadienis",
     "tr": "Что не подходит? Дни недели:",
     "note": "Gimtadienis — день рождения, а не день недели. Antradienis, trečiadienis, penktadienis — вторник, среда, пятница.",
     "prompt": "Лишнее слово"
    }
   ]
  },
  {
   "id": "u4-daznai",
   "title": "Visada, kartais, niekada — как часто",
   "subtitle": "4A · Наречия частоты, niekada + ne-; вопросы и ответы о свободном времени.",
   "rule": "<p><i lang=\"lt\">Kaip dažnai?</i> — как часто? Шкала от «всегда» до «никогда»:</p><div class=\"table-wrap\"><table lang=\"lt\"><tr><th>Lietuviškai</th><th>По-русски</th></tr><tr><td>visada</td><td>всегда</td></tr><tr><td>beveik visada</td><td>почти всегда</td></tr><tr><td>dažnai</td><td>часто</td></tr><tr><td>kartais</td><td>иногда</td></tr><tr><td>retai</td><td>редко</td></tr><tr><td>beveik niekada</td><td>почти никогда</td></tr><tr><td>niekada</td><td>никогда</td></tr></table></div><p>Ещё: <i lang=\"lt\">nuolat</i> — постоянно; <i lang=\"lt\">dažniausiai</i> — чаще всего; <i lang=\"lt\">paprastai</i> — обычно; <i lang=\"lt\">beveik</i> — почти.</p><p><i lang=\"lt\">niekada</i> требует <i lang=\"lt\">ne-</i> при глаголе, как русское «никогда не»: <i lang=\"lt\">niekada neslidinėju, niekada negroju gitara</i>. После отрицания прямое дополнение — в родительном: <i lang=\"lt\">niekada neskaitau žurnalų</i>.</p><p><i lang=\"lt\">anksti</i> — рано, <i lang=\"lt\">vėlai</i> — поздно. Сравнение: <i lang=\"lt\">anksčiau, vėliau negu …</i> — раньше, позже, чем … (как <i lang=\"lt\">geriau</i>, 3E). «Раньше» в значении «в прошлом» требует прошедшего времени (4B).</p><p>Вопросы о досуге: <i lang=\"lt\">Ką (paprastai, dažniausiai) veiki / darai</i> + время (<i lang=\"lt\">vakarais, savaitgalį</i>)? — <i lang=\"lt\">Paprastai</i> + глагол. <i lang=\"lt\">Ar tau patinka</i> + инфинитив? — <i lang=\"lt\">Taip.</i> / <i lang=\"lt\">Ne, man labiau</i> (больше) <i lang=\"lt\">patinka …</i> <i lang=\"lt\">Ar moki</i> + инфинитив? — <i lang=\"lt\">Šiek tiek.</i> / <i lang=\"lt\">Ne, nemoku.</i></p><p>Ловушки: <i lang=\"lt\">kartais</i> (иногда) ≠ <i lang=\"lt\">kartu</i> (вместе); <i lang=\"lt\">dažnai</i> (часто) ≠ <i lang=\"lt\">dažniausiai</i> (чаще всего).</p>",
   "items": [
    {
     "type": "match",
     "pairs": [
      [
       "visada",
       "всегда"
      ],
      [
       "dažnai",
       "часто"
      ],
      [
       "kartais",
       "иногда"
      ],
      [
       "retai",
       "редко"
      ],
      [
       "niekada",
       "никогда"
      ],
      [
       "paprastai",
       "обычно"
      ]
     ],
     "prompt": "Как часто?"
    },
    {
     "type": "match",
     "pairs": [
      [
       "beveik",
       "почти"
      ],
      [
       "nuolat",
       "постоянно"
      ],
      [
       "dažniausiai",
       "чаще всего"
      ],
      [
       "anksti",
       "рано"
      ],
      [
       "vėlai",
       "поздно"
      ]
     ],
     "prompt": "Ещё наречия"
    },
    {
     "q": "nuolat",
     "options": [
      "постоянно",
      "почти",
      "обычно"
     ],
     "answer": "постоянно",
     "note": "nuolat — постоянно, всё время. Почти — beveik, обычно — paprastai.",
     "prompt": "Выбери перевод",
     "optLang": "ru"
    },
    {
     "q": "retai",
     "options": [
      "редко",
      "рано",
      "часто"
     ],
     "answer": "редко",
     "note": "retai — редко. Рано — anksti, часто — dažnai.",
     "prompt": "Выбери перевод",
     "optLang": "ru"
    },
    {
     "q": "иногда",
     "options": [
      "kartais",
      "kartu",
      "retai"
     ],
     "answer": "kartais",
     "note": "kartais — иногда; kartu — вместе; retai — редко.",
     "prompt": "Как это по-литовски?",
     "lang": "ru"
    },
    {
     "q": "чаще всего",
     "options": [
      "dažniausiai",
      "dažnai",
      "visada"
     ],
     "answer": "dažniausiai",
     "note": "dažniausiai — чаще всего (превосходная степень от dažnai — часто). Visada — всегда.",
     "prompt": "Как это по-литовски?",
     "lang": "ru"
    },
    {
     "q": "Paulius beveik ___ fotografuoja, kai keliauja.",
     "options": [
      "visada",
      "niekada",
      "retai"
     ],
     "answer": "visada",
     "tr": "Паулюс почти всегда фотографирует, когда путешествует.",
     "note": "beveik visada — почти всегда. С niekada глагол был бы с ne-: beveik niekada nefotografuoja; «beveik retai» не говорят."
    },
    {
     "q": "Mano tėtis niekada ___ sporto kanalo.",
     "options": [
      "nežiūri",
      "žiūri",
      "nežiūriu"
     ],
     "answer": "nežiūri",
     "tr": "Мой папа никогда не смотрит спортивный канал.",
     "note": "niekada + ne-: žiūrėti → jis nežiūri. После отрицания — родительный: sporto kanalo."
    },
    {
     "q": "Mes niekada ___ ežere: vanduo per šaltas.",
     "options": [
      "neplaukiojame",
      "plaukiojame",
      "neplaukiojate"
     ],
     "answer": "neplaukiojame",
     "tr": "Мы никогда не плаваем в озере: вода слишком холодная.",
     "note": "niekada + ne-: plaukioti → mes neplaukiojame. Neplaukiojate — jūs."
    },
    {
     "q": "Aš niekada ___ kompiuterinių žaidimų.",
     "options": [
      "nežaidžiu",
      "žaidžiu",
      "nežaidi"
     ],
     "answer": "nežaidžiu",
     "tr": "Я никогда не играю в компьютерные игры.",
     "note": "niekada + ne-: žaisti → aš nežaidžiu. После отрицания — родительный: kompiuterinių žaidimų."
    },
    {
     "q": "Savaitgaliais einu miegoti ___ negu darbo dienomis.",
     "options": [
      "vėliau",
      "vėlai",
      "vėlesnis"
     ],
     "answer": "vėliau",
     "tr": "По выходным я ложусь спать позже, чем по рабочим дням.",
     "note": "Перед negu — сравнительная степень: vėlai → vėliau (как gerai → geriau). Vėlesnis — прилагательное."
    },
    {
     "q": "Ar Tomas moka slidinėti? — ___",
     "options": [
      "Šiek tiek.",
      "Paprastai savaitgalį.",
      "Kitą žiemą."
     ],
     "answer": "Šiek tiek.",
     "tr": "Томас умеет кататься на лыжах? — Немного.",
     "note": "Ar moka …? — «умеет ли?»: Šiek tiek (= truputį, немного) или Ne, nemoka. Другие ответы — на вопрос «когда?».",
     "prompt": "Что ответить?"
    },
    {
     "q": "Ką veikiate vakarais? — ___",
     "options": [
      "Paprastai vaikščiojame po parką.",
      "Šiek tiek, bet ne labai gerai.",
      "Ne, nemoku, bet labai noriu."
     ],
     "answer": "Paprastai vaikščiojame po parką.",
     "tr": "Чем вы занимаетесь по вечерам? — Обычно гуляем по парку.",
     "note": "Ką veikiate? — чем занимаетесь: отвечают глаголом. Šiek tiek и Ne, nemoku — ответы на Ar mokate …?",
     "prompt": "Что ответить?"
    },
    {
     "q": "Ką jūs veikiate per atostogas? — ___",
     "options": [
      "Dažniausiai keliaujame po Lietuvą.",
      "Taip, man labai patinka.",
      "Kitą vasarą, su draugais."
     ],
     "answer": "Dažniausiai keliaujame po Lietuvą.",
     "tr": "Чем вы занимаетесь в отпуске? — Чаще всего путешествуем по Литве.",
     "note": "Ką veikiate? — чем занимаетесь: нужен глагол. Taip отвечает на вопрос с ar, kitą vasarą — на «когда?».",
     "prompt": "Что ответить?"
    },
    {
     "q": "Ar tavo broliui patinka skaityti? — ___",
     "options": [
      "Ne, jam labiau patinka žiūrėti filmus.",
      "Penktadienį vakare, po darbo.",
      "Taip, į biblioteką prie stoties."
     ],
     "answer": "Ne, jam labiau patinka žiūrėti filmus.",
     "tr": "Твоему брату нравится читать? — Нет, ему больше нравится смотреть фильмы.",
     "note": "Jam labiau patinka … — ему больше нравится …: ответ на Ar jam patinka …? «Taip, į biblioteką» отвечает на «куда?», а «Penktadienį vakare» — на «когда?».",
     "prompt": "Что ответить?"
    },
    {
     "q": "Ar jūs dažnai einate į teatrą? — ___",
     "options": [
      "Retai.",
      "Rytoj.",
      "Su draugais."
     ],
     "answer": "Retai.",
     "tr": "Вы часто ходите в театр? — Редко.",
     "note": "Ar dažnai …? — «часто ли?»: отвечают наречием частоты — dažnai, kartais, retai. Rytoj — ответ на Kada?, su draugais — на Su kuo?",
     "prompt": "Что ответить?"
    }
   ]
  },
  {
   "id": "u4-rutina",
   "title": "Mano diena: atsikeliu, pusryčiauju — распорядок дня",
   "subtitle": "4B · Глаголы распорядка дня: atsikeliu, pradedu, baigiu, grįžtu namo; pradėti и prasidėti.",
   "rule": "<p><b>Распорядок дня:</b> <i lang=\"lt\">atsikelti</i> — вставать; <i lang=\"lt\">pusryčiauti, pietauti, vakarieniauti</i> — завтракать, обедать, ужинать; <i lang=\"lt\">išeiti iš namų</i> — выходить из дома; <i lang=\"lt\">pradėti / baigti darbą</i> — начинать / заканчивать работу; <i lang=\"lt\">grįžti namo</i> — возвращаться домой; <i lang=\"lt\">eiti miegoti</i> — идти спать.</p><p>Настоящее время — от второй основной формы (как в 1B): <i lang=\"lt\">jis atsikelia → aš atsikeliu</i>; <i lang=\"lt\">-a → -u, -ia → -iu, -o → -au</i>.</p><div class=\"table-wrap\"><table lang=\"lt\"><tr><th>Инфинитив</th><th>jis, ji</th><th>aš</th></tr><tr><td>atsikelti</td><td>atsikelia</td><td>atsikeliu</td></tr><tr><td>pradėti</td><td>pradeda</td><td>pradedu</td></tr><tr><td>baigti</td><td>baigia</td><td>baigiu</td></tr><tr><td>grįžti</td><td>grįžta</td><td>grįžtu</td></tr><tr><td>išeiti</td><td>išeina</td><td>išeinu</td></tr><tr><td>miegoti</td><td>miega</td><td>miegu</td></tr><tr><td>susitikti</td><td>susitinka</td><td>susitinku</td></tr><tr><td>vežti</td><td>veža</td><td>vežu</td></tr><tr><td>tvarkyti</td><td>tvarko</td><td>tvarkau</td></tr><tr><td>pusryčiauti</td><td>pusryčiauja</td><td>pusryčiauju</td></tr></table></div><p><i lang=\"lt\">pradėti ką?</i> — кто-то начинает что-то: <i lang=\"lt\">Aš pradedu darbą devintą.</i> <i lang=\"lt\">prasidėti</i> — что-то начинается само: <i lang=\"lt\">Darbas prasideda devintą</i> (-si- = русское -ся).</p><p><i lang=\"lt\">namo</i> — домой (куда?): <i lang=\"lt\">grįžtu namo</i>; <i lang=\"lt\">namie, namuose</i> — дома (где?); <i lang=\"lt\">iš namų</i> — из дома. После <i lang=\"lt\">eiti</i> — инфинитив: <i lang=\"lt\">einu miegoti</i>.</p><p><b>Ловушки:</b> <i lang=\"lt\">miegoti → miegu, miegi, miega</i> (не «miegoju»); <i lang=\"lt\">pradėti → pradedu</i> (не «pradėju»); у <i lang=\"lt\">atsikelti</i> -si- стоит после приставки: <i lang=\"lt\">atsikeliu</i>.</p>",
   "items": [
    {
     "type": "match",
     "pairs": [
      [
       "pusryčiauti",
       "завтракать"
      ],
      [
       "pietauti",
       "обедать"
      ],
      [
       "vakarieniauti",
       "ужинать"
      ],
      [
       "miegoti",
       "спать"
      ],
      [
       "eiti miegoti",
       "идти спать"
      ]
     ],
     "prompt": "Еда и сон"
    },
    {
     "type": "match",
     "pairs": [
      [
       "atsikeliu",
       "я встаю"
      ],
      [
       "išeinu iš namų",
       "я выхожу из дома"
      ],
      [
       "pradedu darbą",
       "я начинаю работу"
      ],
      [
       "baigiu paskaitas",
       "я заканчиваю лекции"
      ],
      [
       "grįžtu namo",
       "я возвращаюсь домой"
      ]
     ],
     "prompt": "Утро и вечер"
    },
    {
     "type": "match",
     "pairs": [
      [
       "tvarkyti",
       "убирать"
      ],
      [
       "susitikti su draugais",
       "встречаться с друзьями"
      ],
      [
       "vežti vaikus",
       "везти детей"
      ],
      [
       "papasakoti",
       "рассказать"
      ],
      [
       "studijuoti",
       "учиться в университете"
      ]
     ],
     "prompt": "Ещё дела"
    },
    {
     "q": "Ryte Ieva greitai ___ ir geria kavą.",
     "options": [
      "pusryčiauja",
      "vakarieniauja",
      "pietauja"
     ],
     "answer": "pusryčiauja",
     "tr": "Утром Иева быстро завтракает и пьёт кофе.",
     "note": "Ryte — утром, значит pusryčiauja (pusryčiauti — завтракать). Pietauja — обедает, vakarieniauja — ужинает."
    },
    {
     "q": "Šeštadienį mes ___ butą, o vakare einame į kiną.",
     "options": [
      "tvarkome",
      "pietaujame",
      "miegame"
     ],
     "answer": "tvarkome",
     "tr": "В субботу мы убираем квартиру, а вечером идём в кино.",
     "note": "tvarkyti ką? — убирать: tvarkome butą. Pietauti и miegoti дополнения в винительном не берут."
    },
    {
     "q": "Po paskaitų Mantas ___ namo.",
     "options": [
      "grįžta",
      "pietauja",
      "miega"
     ],
     "answer": "grįžta",
     "tr": "После лекций Мантас возвращается домой.",
     "note": "namo — домой (куда?), нужен глагол движения: grįžti namo → Mantas grįžta namo."
    },
    {
     "q": "Каждое утро я выхожу из дома в десять.",
     "options": [
      "Kiekvieną rytą išeinu iš namų dešimtą.",
      "Kiekvieną rytą grįžtu namo dešimtą.",
      "Kiekvieną rytą atsikeliu dešimtą."
     ],
     "answer": "Kiekvieną rytą išeinu iš namų dešimtą.",
     "note": "išeiti iš namų — выходить из дома; grįžti namo — возвращаться домой; atsikelti — вставать.",
     "prompt": "Как это по-литовски?",
     "lang": "ru"
    },
    {
     "q": "Mes kasdien ___ septintą.",
     "options": [
      "atsikeliame",
      "atsikelame",
      "atsikeliate"
     ],
     "answer": "atsikeliame",
     "tr": "Мы каждый день встаём в семь.",
     "note": "atsikelti → jis atsikelia → mes atsikeliame: -ia- сохраняется. Atsikeliate — «вы встаёте»."
    },
    {
     "q": "Jūs kiekvieną dieną ___ paskaitas devintą, tiesa?",
     "options": [
      "pradedate",
      "pradėjate",
      "pradedame"
     ],
     "answer": "pradedate",
     "tr": "Вы каждый день начинаете лекции в девять, правда?",
     "note": "pradėti → jis pradeda → jūs pradedate: в настоящем -d-, а не -ėj- («pradėjate» — такой формы нет). Pradedame — «мы начинаем»."
    },
    {
     "q": "Rūta, ar tu dar ___? Jau aštunta!",
     "options": [
      "miegi",
      "miegoji",
      "miega"
     ],
     "answer": "miegi",
     "tr": "Рута, ты ещё спишь? Уже восемь!",
     "note": "miegoti → jis miega → tu miegi (не «miegoji»): настоящее время — от второй формы."
    },
    {
     "q": "Penktadieniais po darbo aš ___ su kolegomis.",
     "options": [
      "susitinku",
      "susitiku",
      "susitinka"
     ],
     "answer": "susitinku",
     "tr": "По пятницам после работы я встречаюсь с коллегами.",
     "note": "susitikti → jis susitinka → aš susitinku: в настоящем времени появляется -n-."
    },
    {
     "q": "Darbo dienomis aš ___ sūnų į darželį.",
     "options": [
      "vežu",
      "vežiu",
      "veža"
     ],
     "answer": "vežu",
     "tr": "По рабочим дням я вожу сына в детский сад.",
     "note": "vežti → jis veža → aš vežu: -a → -u, без i."
    },
    {
     "q": "Trečiadieniais šokių pamoka ___ šeštą.",
     "options": [
      "prasideda",
      "pradeda",
      "pradedu"
     ],
     "answer": "prasideda",
     "tr": "По средам урок танцев начинается в шесть.",
     "note": "Урок начинается сам — prasidėti (-si- = -ся): pamoka prasideda. У pradėti есть тот, кто начинает, и то, что он начинает."
    },
    {
     "q": "Tomas kasdien ___ darbą septintą.",
     "options": [
      "pradeda",
      "prasideda",
      "pradedi"
     ],
     "answer": "pradeda",
     "tr": "Томас каждый день начинает работу в семь.",
     "note": "Кто и что начинает? Tomas — darbą: pradėti ką → Tomas pradeda darbą. Prasideda — «начинается», без дополнения."
    },
    {
     "q": "Jono darbas prasideda šeštą ryto, todėl jis atsikelia labai ___.",
     "options": [
      "anksti",
      "vėlai",
      "retai"
     ],
     "answer": "anksti",
     "tr": "Работа Йонаса начинается в шесть утра, поэтому он встаёт очень рано.",
     "note": "anksti — рано, vėlai — поздно, retai — редко. В шесть утра встают рано."
    },
    {
     "q": "Mūsų sūnus eina ___ po vakarienės.",
     "options": [
      "miegoti",
      "miega",
      "miegu"
     ],
     "answer": "miegoti",
     "tr": "Наш сын идёт спать после ужина.",
     "note": "eiti miegoti — идти спать: после eiti инфинитив, как в русском."
    }
   ]
  },
  {
   "id": "u4-valandos",
   "title": "Kiek valandų? Kelinta valanda? — который час",
   "subtitle": "4B · Который час: dvi valandos, dešimt valandų, minutės; trečia valanda; pusė šeštos.",
   "rule": "<p><b>Kiek dabar valandų?</b> — Сколько сейчас времени? Количественные числительные; <i lang=\"lt\">valanda</i> и <i lang=\"lt\">minutė</i> — женского рода.</p><div class=\"table-wrap\"><table lang=\"lt\"><tr><th>Число</th><th>Часы</th><th>Минуты</th></tr><tr><td>1</td><td>pirma valanda (порядковое)</td><td>viena minutė</td></tr><tr><td>2–9</td><td>dvi, trys, keturios … devynios valandos</td><td>dvi … devynios minutės</td></tr><tr><td>10–20, 30, 40, 50</td><td>dešimt … dvidešimt valandų</td><td>dešimt … penkiasdešimt minučių</td></tr></table></div><p>Составное число — по последнему слову: <i lang=\"lt\">dvidešimt dvi valandos, keturiasdešimt trys minutės</i>.</p><p><b>Kelinta dabar valanda?</b> — Который сейчас час? Порядковое женского рода в именительном: <i lang=\"lt\">pirma, antra, trečia, ketvirta … dvylikta</i>; 13–24: <i lang=\"lt\">trylikta … dvidešimt ketvirta valanda</i>. Минуты — всё равно количественные: <i lang=\"lt\">aštunta valanda dvidešimt minučių</i>.</p><p>Часы считают до 12 и до 24: 17:00 — <i lang=\"lt\">penkios valandos = septyniolika valandų</i>, <i lang=\"lt\">penkta = septyniolikta valanda</i>.</p><p><b>Половина</b> — <i lang=\"lt\">pusė</i> + родительный порядкового <b>следующего</b> часа, как в русском: 5:30 — <i lang=\"lt\">pusė šeštos</i> (половина шестого), 11:30 — <i lang=\"lt\">pusė dvyliktos</i>. <i lang=\"lt\">vidurnaktis</i> — полночь, <i lang=\"lt\">vidurdienis</i> — полдень.</p><p><b>Ловушки:</b> <i lang=\"lt\">dvi valandos</i> (не du), <i lang=\"lt\">keturios</i> (не keturi); после 10–20 — <i lang=\"lt\">valandų, minučių</i>. <i lang=\"lt\">penkta valanda</i> — это 5:00, а не русское «пятый час». <i lang=\"lt\">pusė šeštos</i> — 5:30, не 6:30.</p>",
   "items": [
    {
     "type": "match",
     "pairs": [
      [
       "pusė trečios",
       "половина третьего"
      ],
      [
       "pusė šeštos",
       "половина шестого"
      ],
      [
       "pusė devintos",
       "половина девятого"
      ],
      [
       "pusė vienuoliktos",
       "половина одиннадцатого"
      ],
      [
       "pusė dvyliktos",
       "половина двенадцатого"
      ]
     ],
     "prompt": "Половина"
    },
    {
     "type": "match",
     "pairs": [
      [
       "Kelinta dabar valanda?",
       "Который сейчас час?"
      ],
      [
       "dvidešimt minučių",
       "двадцать минут"
      ],
      [
       "pirma valanda",
       "час (1:00)"
      ],
      [
       "vidurdienis",
       "полдень"
      ],
      [
       "septyniolikta valanda",
       "семнадцать часов"
      ]
     ],
     "prompt": "Вопрос и слова"
    },
    {
     "q": "Dabar devynios ___ dvidešimt minučių.",
     "options": [
      "valandos",
      "valandų",
      "valanda"
     ],
     "answer": "valandos",
     "tr": "Сейчас девять часов двадцать минут.",
     "note": "valanda → valandos: после 2–9 — именительный мн. ч. (devynios valandos). Valandų — после 10–20."
    },
    {
     "q": "Jau dvylika ___, einame pietauti.",
     "options": [
      "valandų",
      "valandos",
      "valanda"
     ],
     "answer": "valandų",
     "tr": "Уже двенадцать часов, идём обедать.",
     "note": "valanda → valandų: после 10–20 — родительный мн. ч. (dvylika valandų)."
    },
    {
     "q": "Dabar aštuonios valandos trisdešimt penkios ___.",
     "options": [
      "minutės",
      "minučių",
      "minutė"
     ],
     "answer": "minutės",
     "tr": "Сейчас восемь часов тридцать пять минут.",
     "note": "minutė → minutės: в составном числе важно последнее слово, penkios (как 2–9) → minutės."
    },
    {
     "q": "Jau ___ valandos, o Tomo dar nėra.",
     "options": [
      "dvi",
      "du",
      "antra"
     ],
     "answer": "dvi",
     "tr": "Уже два часа, а Томаса ещё нет.",
     "note": "du → dvi: valanda — женского рода, поэтому dvi valandos (не du). Antra — порядковое: antra valanda."
    },
    {
     "q": "Atsiprašau, kelinta dabar valanda? — Jau ___ valanda.",
     "options": [
      "trečia",
      "trys",
      "trečią"
     ],
     "answer": "trečia",
     "tr": "Извините, который сейчас час? — Уже три часа.",
     "note": "trečias → trečia: Kelinta valanda? — порядковое ж. р. в именительном. Trys — «три» (trys valandos), trečią — «в три»."
    },
    {
     "q": "Dabar 14:00, tai yra ___ valanda.",
     "options": [
      "keturiolikta",
      "keturiolika",
      "ketvirta"
     ],
     "answer": "keturiolikta",
     "tr": "Сейчас 14:00, то есть четырнадцать часов.",
     "note": "keturiolika (14) → порядковое keturiolikta valanda. Ketvirta valanda — 4:00."
    },
    {
     "q": "Dabar ___ valanda dešimt minučių.",
     "options": [
      "septinta",
      "septynios",
      "septintą"
     ],
     "answer": "septinta",
     "tr": "Сейчас семь часов десять минут.",
     "note": "septintas → septinta: с valanda — порядковое ж. р. в именительном; минуты — количественные (dešimt minučių)."
    },
    {
     "q": "Dabar ___ aštuntos, o mes dar pusryčiaujame.",
     "options": [
      "pusė",
      "pusę",
      "pusės"
     ],
     "answer": "pusė",
     "tr": "Сейчас половина восьмого, а мы ещё завтракаем.",
     "note": "Который час? — pusė в именительном: pusė aštuntos. Pusę aštuntos — «в половине восьмого»."
    },
    {
     "q": "Dabar 9:30, pusė ___.",
     "options": [
      "dešimtos",
      "devintos",
      "dešimta"
     ],
     "answer": "dešimtos",
     "tr": "Сейчас 9:30, половина десятого.",
     "note": "pusė + родительный следующего часа: dešimta → pusė dešimtos (9:30). Pusė devintos — 8:30; dešimta — именительный, а нужен родительный."
    },
    {
     "q": "Laikrodis rodo 16:30. Kelinta dabar valanda? — ___",
     "options": [
      "Pusė penktos.",
      "Pusė ketvirtos.",
      "Pusė šeštos."
     ],
     "answer": "Pusė penktos.",
     "tr": "Часы показывают 16:30. Который сейчас час? — Половина пятого.",
     "note": "16:30 = 4:30, половина пятого: penkta → pusė penktos. Pusė ketvirtos — 3:30, pusė šeštos — 5:30."
    },
    {
     "q": "половина первого",
     "options": [
      "pusė pirmos",
      "pusė antros",
      "pusė dvyliktos"
     ],
     "answer": "pusė pirmos",
     "note": "Половина первого — 12:30: pusė + родительный следующего часа, pirma → pirmos. Pusė dvyliktos — 11:30, pusė antros — 1:30.",
     "prompt": "Как это по-литовски?",
     "lang": "ru"
    },
    {
     "q": "Сейчас полночь.",
     "options": [
      "Dabar vidurnaktis.",
      "Dabar vidurdienis.",
      "Dabar pusė dvyliktos."
     ],
     "answer": "Dabar vidurnaktis.",
     "note": "vidurnaktis — полночь, vidurdienis — полдень, pusė dvyliktos — половина двенадцатого.",
     "prompt": "Как это по-литовски?",
     "lang": "ru"
    },
    {
     "q": "___ dabar valanda? — Ketvirta.",
     "options": [
      "Kelinta",
      "Kiek",
      "Kelintą"
     ],
     "answer": "Kelinta",
     "tr": "Который сейчас час? — Четыре.",
     "note": "Ответ ketvirta — порядковое в именительном, значит Kelinta valanda? Kiek — с valandų, Kelintą — «во сколько»."
    }
   ]
  },
  {
   "id": "u4-kelinta",
   "title": "Kelintą valandą? — во сколько",
   "subtitle": "4B · Во сколько: penktą, septynioliktą, pusę aštuntos; septintą ryto; apie šeštą.",
   "rule": "<p><b>Kelintą valandą?</b> — Во сколько? В котором часу? Порядковое женского рода в винительном: <i lang=\"lt\">pirmą, antrą, trečią … dvyliktą</i>; 13–23: <i lang=\"lt\">tryliktą … dvidešimt trečią (valandą)</i>; в полночь — <i lang=\"lt\">vidurnaktį</i>. Слово <i lang=\"lt\">valandą</i> часто опускают: <i lang=\"lt\">Susitinkame septintą.</i> Минуты — количественные: <i lang=\"lt\">septintą valandą dvidešimt minučių</i>.</p><div class=\"table-wrap\"><table lang=\"lt\"><tr><th>Час</th><th>Kelinta? (сейчас)</th><th>Kelintą? (когда)</th></tr><tr><td>3</td><td>trečia</td><td>trečią</td></tr><tr><td>8</td><td>aštunta</td><td>aštuntą</td></tr><tr><td>15</td><td>penkiolikta</td><td>penkioliktą</td></tr><tr><td>8:30</td><td>pusė devintos</td><td>pusę devintos</td></tr></table></div><p>Утра, дня, вечера, ночи — родительный: <i lang=\"lt\">šeštą ryto, antrą dienos, aštuntą vakaro, antrą nakties</i>. С часом <i lang=\"lt\">po pietų</i> (дословно «после обеда») — после полудня: <i lang=\"lt\">ketvirtą valandą po pietų</i> — в четыре часа пополудни; <i lang=\"lt\">prieš pietus</i> — до полудня.</p><p><i lang=\"lt\">apie</i> + винительный — около: <i lang=\"lt\">apie aštuntą</i> (по-русски «около восьми» — с родительным).</p><p><b>Ловушка:</b> «в шесть часов» — <i lang=\"lt\">šeštą valandą</i> (порядковое), а «шесть часов» как длительность — <i lang=\"lt\">šešias valandas</i>: <i lang=\"lt\">Grįžtu namo šeštą valandą. Šiandien dirbu šešias valandas.</i></p>",
   "items": [
    {
     "type": "match",
     "pairs": [
      [
       "septintą ryto",
       "в семь утра"
      ],
      [
       "septintą vakaro",
       "в семь вечера"
      ],
      [
       "antrą nakties",
       "в два часа ночи"
      ],
      [
       "pusę dešimtos",
       "в половине десятого"
      ],
      [
       "vidurnaktį",
       "в полночь"
      ]
     ],
     "prompt": "Когда?"
    },
    {
     "q": "Šeštadieniais Lina mokosi ___ valandas.",
     "options": [
      "keturias",
      "ketvirtą",
      "keturios"
     ],
     "answer": "keturias",
     "tr": "По субботам Лина занимается четыре часа.",
     "note": "Kiek laiko? — винительный количественного: keturios → keturias valandas. Ketvirtą valandą — «в четыре часа»."
    },
    {
     "q": "Rytoj filmas prasideda ___ valandą.",
     "options": [
      "devynioliktą",
      "devyniolikta",
      "devyniolika"
     ],
     "answer": "devynioliktą",
     "tr": "Завтра фильм начинается в девятнадцать часов.",
     "note": "devyniolika (19) → devyniolikta → когда? devynioliktą valandą."
    },
    {
     "q": "Darius kasdien pietauja su kolegomis ___ valandą.",
     "options": [
      "pirmą",
      "pirma",
      "pirmos"
     ],
     "answer": "pirmą",
     "tr": "Дарюс каждый день обедает с коллегами в час.",
     "note": "В час — pirmą valandą: pirma → pirmą (винительный)."
    },
    {
     "q": "Rūta ir Tomas susitinka ___ prie stoties.",
     "options": [
      "šeštą",
      "šešta",
      "šešios"
     ],
     "answer": "šeštą",
     "tr": "Рута и Томас встречаются в шесть у вокзала.",
     "note": "šešta → šeštą: слово valandą опущено (susitinka šeštą = šeštą valandą). Šešios — «шесть» как количество."
    },
    {
     "q": "Eglė veža sūnų į baseiną ___ aštuntos.",
     "options": [
      "pusę",
      "pusė",
      "pusės"
     ],
     "answer": "pusę",
     "tr": "Эгле везёт сына в бассейн в половине восьмого.",
     "note": "pusė → pusę: когда? — винительный + родительный часа (pusę aštuntos). Pusė aštuntos — «сейчас половина восьмого»."
    },
    {
     "q": "Paskaita prasideda 18:30, tai yra pusę ___.",
     "options": [
      "septintos",
      "šeštos",
      "septintą"
     ],
     "answer": "septintos",
     "tr": "Лекция начинается в 18:30, то есть в половине седьмого.",
     "note": "18:30 — половина седьмого: septinta → pusę septintos. После pusę час стоит в родительном (не septintą). Pusę šeštos — 17:30."
    },
    {
     "q": "Мы с Иевой встречаемся в половине пятого.",
     "options": [
      "Mes su Ieva susitinkame pusę penktos.",
      "Mes su Ieva susitinkame pusę ketvirtos.",
      "Mes su Ieva susitinkame pusė penktos."
     ],
     "answer": "Mes su Ieva susitinkame pusę penktos.",
     "note": "В половине пятого — 4:30: pusę penktos. Когда? — pusę (винительный), а не pusė.",
     "prompt": "Как это по-литовски?",
     "lang": "ru"
    },
    {
     "q": "Greta pusryčiauja septintą ___.",
     "options": [
      "ryto",
      "vakaro",
      "nakties"
     ],
     "answer": "ryto",
     "tr": "Грета завтракает в семь утра.",
     "note": "rytas → ryto: завтракают утром — septintą ryto (родительный)."
    },
    {
     "q": "Mantas kasdien eina miegoti dešimtą ___.",
     "options": [
      "vakaro",
      "ryto",
      "dienos"
     ],
     "answer": "vakaro",
     "tr": "Мантас каждый день идёт спать в десять вечера.",
     "note": "vakaras → vakaro: спать идут вечером — dešimtą vakaro (родительный). Dešimtą ryto — в десять утра."
    },
    {
     "q": "Paprastai mama vakarieniauja apie ___.",
     "options": [
      "septintą",
      "septintos",
      "septinta"
     ],
     "answer": "septintą",
     "tr": "Обычно мама ужинает около семи.",
     "note": "septinta → apie septintą: после apie — винительный. По-русски «около семи» — с родительным, по-литовски нет."
    },
    {
     "q": "Vaikai grįžta iš mokyklos trečią valandą ___.",
     "options": [
      "po pietų",
      "prieš pietus",
      "vakaro"
     ],
     "answer": "po pietų",
     "tr": "Дети возвращаются из школы в три часа пополудни.",
     "note": "trečią valandą po pietų — в три часа пополудни (после полудня); prieš pietus — до полудня; vakaro — «вечера», а в три часа ещё не вечер."
    },
    {
     "q": "Rūta kasdien miega tik ___ valandas.",
     "options": [
      "penkias",
      "penktą",
      "penkios"
     ],
     "answer": "penkias",
     "tr": "Рута каждый день спит всего пять часов.",
     "note": "penkios → penkias: как долго? — винительный количественного (penkias valandas). Penktą valandą — «в пять часов»."
    },
    {
     "q": "Savaitgaliais Agnė atsikelia ___ valandą.",
     "options": [
      "aštuntą",
      "aštuonias",
      "aštuonios"
     ],
     "answer": "aštuntą",
     "tr": "По выходным Агне встаёт в восемь часов.",
     "note": "aštunta → aštuntą: когда? — порядковое в винительном (aštuntą valandą). Aštuonias valandas — «восемь часов» (как долго)."
    },
    {
     "q": "___ valandą tau patogu susitikti? — Trečią.",
     "options": [
      "Kelintą",
      "Kelinta",
      "Kiek"
     ],
     "answer": "Kelintą",
     "tr": "Во сколько тебе удобно встретиться? — В три.",
     "note": "Во сколько? — Kelintą valandą? (винительный), ответ тоже: trečią. Kelinta valanda? — который час."
    }
   ]
  },
  {
   "id": "u4-dirbau",
   "title": "Dirbau, valgiau — прошедшее время всех глаголов",
   "subtitle": "4B · Прошедшее время всех глаголов: dirbo → dirbau, valgė → valgiau; mačiau, ėjau, keliavau.",
   "rule": "<p><b>Прошедшее время</b> (<i lang=\"lt\">būtasis kartinis laikas</i>) строится от третьей основной формы: <i lang=\"lt\">dirbti – dirba – dirbo, valgyti – valgo – valgė</i>. По настоящему времени тип не угадать: смотри на третью форму.</p><div class=\"table-wrap\"><table lang=\"lt\"><tr><th>Лицо</th><th>-o: dirbo</th><th>-ė: valgė</th></tr><tr><td>aš</td><td>dirbau</td><td>valgiau</td></tr><tr><td>tu</td><td>dirbai</td><td>valgei</td></tr><tr><td>jis, ji, jie, jos</td><td>dirbo</td><td>valgė</td></tr><tr><td>mes</td><td>dirbome</td><td>valgėme</td></tr><tr><td>jūs</td><td>dirbote</td><td>valgėte</td></tr></table></div><p>Так же <i lang=\"lt\">buvau, buvai, buvo</i> (2B). Подсказки по суффиксу: <i lang=\"lt\">-auti, -uoti → -avo</i> (<i lang=\"lt\">pietavo, važiavo</i>); <i lang=\"lt\">-oti → -ojo</i> (<i lang=\"lt\">žinojo</i>); <i lang=\"lt\">-ėti → -ėjo</i> (<i lang=\"lt\">norėjo</i>); <i lang=\"lt\">-yti → -ė</i> (<i lang=\"lt\">tvarkė</i>); <i lang=\"lt\">-enti → -eno</i> (<i lang=\"lt\">gyveno</i>); <i lang=\"lt\">-inti → -ino</i> (<i lang=\"lt\">skambino</i>); без суффикса с настоящим на <i lang=\"lt\">-ia</i> — обычно <i lang=\"lt\">-ė</i> (<i lang=\"lt\">baigia → baigė</i>).</p><p>Перед <i lang=\"lt\">-iau</i>: t → č, d → dž: <i lang=\"lt\">matė → mačiau, siuntė → siunčiau</i>; в других лицах буква остаётся: <i lang=\"lt\">tu matei, siuntei</i>.</p><p>Даже если настоящее время необычное, смотри на третью форму: <i lang=\"lt\">eiti – ėjo → ėjau, pirkti – pirko → pirkau, suprasti – suprato → supratau, skristi – skrido → skridau</i>. Отрицание слитно: <i lang=\"lt\">nesupratau, negalėjome</i>.</p><p><b>Ловушки:</b> <i lang=\"lt\">važiavau</i> (не «važiuojau»), <i lang=\"lt\">dirbau</i> (не «dirbiau»), <i lang=\"lt\">aš mačiau</i>, но <i lang=\"lt\">tu matei</i>. Литовское прошедшее переводится и «делал», и «сделал».</p>",
   "items": [
    {
     "type": "match",
     "pairs": [
      [
       "atsikėliau",
       "я встал(а)"
      ],
      [
       "pusryčiavau",
       "я позавтракал(а)"
      ],
      [
       "baigiau",
       "я закончил(а)"
      ],
      [
       "grįžau",
       "я вернулся (вернулась)"
      ],
      [
       "vakarieniavau",
       "я поужинал(а)"
      ]
     ],
     "prompt": "Мой вчерашний день"
    },
    {
     "type": "match",
     "pairs": [
      [
       "pietavome",
       "мы обедали"
      ],
      [
       "dirbote",
       "вы работали"
      ],
      [
       "skambinai",
       "ты звонил(а)"
      ],
      [
       "rašė",
       "он писал"
      ],
      [
       "norėjau",
       "я хотел(а)"
      ]
     ],
     "prompt": "Кто что делал"
    },
    {
     "q": "Užvakar aš ___ visą butą.",
     "options": [
      "tvarkiau",
      "tvarkau",
      "tvarkavau"
     ],
     "answer": "tvarkiau",
     "tr": "Позавчера я убирал всю квартиру.",
     "note": "tvarkyti – tvarko – tvarkė: третья форма на -ė → aš tvarkiau. Tvarkau — настоящее время."
    },
    {
     "q": "Vakar vakare aš ___ krepšinį su tėčiu.",
     "options": [
      "žiūrėjau",
      "žiūriau",
      "žiūrėjai"
     ],
     "answer": "žiūrėjau",
     "tr": "Вчера вечером я смотрел баскетбол с папой.",
     "note": "žiūrėti – žiūri – žiūrėjo: -ėti → -ėjo → aš žiūrėjau (не «žiūriau»). Žiūrėjai — «ты смотрел»."
    },
    {
     "q": "Vakar ryte aš ___ iki stotelės, nes vėlavau.",
     "options": [
      "bėgau",
      "bėgiau",
      "bėgu"
     ],
     "answer": "bėgau",
     "tr": "Вчера утром я бежал до остановки, потому что опаздывал.",
     "note": "bėgti – bėga – bėgo: третья форма на -o → aš bėgau (без i). Bėgu — настоящее время."
    },
    {
     "q": "Vakar aš ___, kad šiandien pamokos nėra.",
     "options": [
      "nežinojau",
      "nežinau",
      "nežinojiau"
     ],
     "answer": "nežinojau",
     "tr": "Вчера я не знал, что сегодня урока нет.",
     "note": "žinoti – žino – žinojo: -oti → -ojo → aš nežinojau. Nežinau — настоящее время."
    },
    {
     "q": "Praeitais metais mes ___ kalnuose.",
     "options": [
      "atostogavome",
      "atostogaujame",
      "atostogauvome"
     ],
     "answer": "atostogavome",
     "tr": "В прошлом году мы отдыхали в горах.",
     "note": "atostogauti – atostogauja – atostogavo: -auti → -avo → mes atostogavome."
    },
    {
     "q": "Praeitą mėnesį aš ___ į Kauną pas tėvus.",
     "options": [
      "važiavau",
      "važiuojau",
      "važiavai"
     ],
     "answer": "važiavau",
     "tr": "В прошлом месяце я ездил в Каунас к родителям.",
     "note": "važiuoti – važiuoja – važiavo: -uoti → -avo → aš važiavau (не «važiuojau»). Važiavai — «ты ездил»."
    },
    {
     "q": "Vakar Tomas ___ labai anksti.",
     "options": [
      "pusryčiavo",
      "pusryčiaujo",
      "pusryčiauja"
     ],
     "answer": "pusryčiavo",
     "tr": "Вчера Томас завтракал очень рано.",
     "note": "pusryčiauti – pusryčiauja – pusryčiavo: -auti → -avo. Pusryčiauja — настоящее время."
    },
    {
     "q": "Praeitą vasarą Ieva su draugėmis ___ po Latviją.",
     "options": [
      "keliavo",
      "keliauja",
      "keliavė"
     ],
     "answer": "keliavo",
     "tr": "Прошлым летом Иева с подругами путешествовала по Латвии.",
     "note": "keliauti – keliauja – keliavo: -auti → -avo, тип -o (не «keliavė»)."
    },
    {
     "q": "Praeitą savaitę Lina ___ naują lovą.",
     "options": [
      "pirko",
      "pirkau",
      "pirkė"
     ],
     "answer": "pirko",
     "tr": "На прошлой неделе Лина купила новую кровать.",
     "note": "pirkti – perka – pirko: в прошедшем снова pirk-, тип -o → Lina pirko (не «pirkė»). Pirkau — «я купил»."
    },
    {
     "q": "Aną mėnesį Mantas ___ į Lisaboną.",
     "options": [
      "skrido",
      "skrenda",
      "skridė"
     ],
     "answer": "skrido",
     "tr": "В том месяце Мантас летал в Лиссабон.",
     "note": "skristi – skrenda – skrido: прошедшее — от третьей формы, тип -o."
    },
    {
     "q": "Vakar aš ___ mamai daug nuotraukų.",
     "options": [
      "siunčiau",
      "siuntiau",
      "siunčiu"
     ],
     "answer": "siunčiau",
     "tr": "Вчера я отправил маме много фотографий.",
     "note": "siųsti – siunčia – siuntė → aš siunčiau: перед -iau t → č. Siunčiu — настоящее время."
    },
    {
     "q": "Užvakar aš ___ iš namų be raktų.",
     "options": [
      "išėjau",
      "išėjo",
      "išėjiau"
     ],
     "answer": "išėjau",
     "tr": "Позавчера я вышел из дома без ключей.",
     "note": "išeiti – išeina – išėjo: тип -o → aš išėjau (не «išėjiau»). Išėjo — «он вышел»."
    },
    {
     "q": "Tu vakar ___ Agnę koncerte, tiesa?",
     "options": [
      "matei",
      "mačei",
      "mačiau"
     ],
     "answer": "matei",
     "tr": "Ты вчера видел Агне на концерте, правда?",
     "note": "matyti – mato – matė → tu matei: č только перед -iau (aš mačiau)."
    },
    {
     "q": "Ar jūs pernai ___ bendrabutyje?",
     "options": [
      "gyvenote",
      "gyvenome",
      "gyvenate"
     ],
     "answer": "gyvenote",
     "tr": "Вы в прошлом году жили в общежитии?",
     "note": "gyventi – gyvena – gyveno → jūs gyvenote. Gyvenome — «мы жили», gyvenate — настоящее время."
    },
    {
     "q": "Užvakar pamokoje mes viską ___.",
     "options": [
      "supratome",
      "suprantame",
      "supratėme"
     ],
     "answer": "supratome",
     "tr": "Позавчера на уроке мы всё поняли.",
     "note": "suprasti – supranta – suprato: тип -o → mes supratome."
    },
    {
     "q": "Pernai mes ___ atostogų.",
     "options": [
      "neturėjome",
      "neturime",
      "neturėjote"
     ],
     "answer": "neturėjome",
     "tr": "В прошлом году у нас не было отпуска.",
     "note": "turėti – turi – turėjo → mes neturėjome: ne- слитно, после отрицания родительный (atostogų)."
    },
    {
     "q": "Vakar treniruotė ___ pusę devintos.",
     "options": [
      "prasidėjo",
      "pradėjo",
      "prasideda"
     ],
     "answer": "prasidėjo",
     "tr": "Вчера тренировка началась в половине девятого.",
     "note": "prasidėti – prasideda – prasidėjo: тренировка начинается сама (-si-). Pradėjo — кто-то начал что-то."
    }
   ]
  },
  {
   "id": "u4-pernai",
   "title": "Vakar, pernai, anksčiau — прошедшее или настоящее",
   "subtitle": "4B · Vakar, praeitą savaitę, aną savaitgalį, pernai — и выбор: прошедшее или настоящее.",
   "rule": "<p><b>Слова прошлого:</b> <i lang=\"lt\">vakar</i> — вчера, <i lang=\"lt\">užvakar</i> — позавчера, <i lang=\"lt\">praeitą savaitę, praeitą mėnesį</i> — на прошлой неделе, в прошлом месяце, <i lang=\"lt\">pernai = praeitais metais</i> — в прошлом году, <i lang=\"lt\">anksčiau</i> — раньше. <i lang=\"lt\">aną savaitgalį, aną mėnesį</i> — в те выходные, в том месяце (<i lang=\"lt\">anas</i> — тот, не этот): о прошлом, обычно недавнем.</p><p>Формы: <i lang=\"lt\">praeitą, aną</i> + винительный (<i lang=\"lt\">savaitę, savaitgalį, mėnesį</i>); <i lang=\"lt\">metai</i> — только мн. ч., поэтому <i lang=\"lt\">praeitais metais</i> (творительный мн. ч.); <i lang=\"lt\">pernai</i> не изменяется.</p><div class=\"table-wrap\"><table lang=\"lt\"><tr><th>Прошедшее</th><th>Настоящее</th><th>Оба времени</th></tr><tr><td>vakar, užvakar, pernai, praeitą savaitę, aną savaitgalį</td><td>dabar (обычно)</td><td>šiandien, paprastai, kasdien, savaitgalį</td></tr></table></div><p>Смотри на всё предложение: <i lang=\"lt\">Paprastai skambinu mamai vakare, bet vakar skambinau ryte.</i> <i lang=\"lt\">Šiandien dirbu namie. Šiandien jau pietavau.</i></p><p>Полезные фразы: <i lang=\"lt\">Ką veikei savaitgalį?</i> — Что делал(а) в выходные? <i lang=\"lt\">Nieko ypatingo.</i> — Ничего особенного. <i lang=\"lt\">Ar jau skaitei šią knygą? — Dar ne.</i> — Ты уже читал(а) эту книгу? — Ещё нет.</p><p><b>Ловушки:</b> «в прошлом году» — <i lang=\"lt\">pernai</i> или <i lang=\"lt\">praeitais metais</i>, оба верны. <i lang=\"lt\">Rytoj, poryt</i> — о будущем: с прошедшим временем не сочетаются; <i lang=\"lt\">kitą savaitę</i> — «на следующей неделе», обычно тоже о будущем. С прошедшим <i lang=\"lt\">dabar</i> значит «вот теперь, только что»: <i lang=\"lt\">Dabar supratau!</i> — Вот теперь понял!</p>",
   "items": [
    {
     "type": "match",
     "pairs": [
      [
       "praeitą vasarą",
       "прошлым летом"
      ],
      [
       "aną mėnesį",
       "в том месяце"
      ],
      [
       "pernai",
       "в прошлом году"
      ],
      [
       "vakar vakare",
       "вчера вечером"
      ],
      [
       "anksčiau",
       "раньше"
      ]
     ],
     "prompt": "Когда это было?"
    },
    {
     "q": "Paprastai Lina pietauja darbe, bet užvakar ji ___ namie su mama.",
     "options": [
      "pietavo",
      "pietauja",
      "pietavau"
     ],
     "answer": "pietavo",
     "tr": "Обычно Лина обедает на работе, но позавчера она обедала дома с мамой.",
     "note": "užvakar — прошлое: pietauti → ji pietavo. Pietauja — настоящее, как paprastai pietauja."
    },
    {
     "q": "Dabar Paulius kasdien plaukioja baseine, o pernai jis ___ retai.",
     "options": [
      "plaukiojo",
      "plaukioja",
      "plaukiojau"
     ],
     "answer": "plaukiojo",
     "tr": "Теперь Паулюс каждый день плавает в бассейне, а в прошлом году он плавал редко.",
     "note": "pernai — прошлое: plaukioti → jis plaukiojo. Plaukioja — настоящее, как dabar plaukioja; plaukiojau — «я плавал»."
    },
    {
     "q": "Praeitą savaitę mes ___ kiemą, o šią savaitę tvarkome garažą.",
     "options": [
      "tvarkėme",
      "tvarkome",
      "tvarkėte"
     ],
     "answer": "tvarkėme",
     "tr": "На прошлой неделе мы убирали двор, а на этой неделе убираем гараж.",
     "note": "praeitą savaitę — прошлое: tvarkyti → mes tvarkėme. Tvarkėte — «вы убирали»."
    },
    {
     "q": "Anksčiau pusryčiavau kavinėje, o dabar aš kasdien ___ namie.",
     "options": [
      "pusryčiauju",
      "pusryčiavau",
      "pusryčiauja"
     ],
     "answer": "pusryčiauju",
     "tr": "Раньше я завтракал в кафе, а теперь каждый день завтракаю дома.",
     "note": "dabar — настоящее: pusryčiauti → aš pusryčiauju. Pusryčiavau — прошедшее, как anksčiau; pusryčiauja — «он завтракает»."
    },
    {
     "q": "Aną savaitgalį Rūta ___ į kaimą, o šį savaitgalį dirba.",
     "options": [
      "važiavo",
      "važiuoja",
      "važiavau"
     ],
     "answer": "važiavo",
     "tr": "В те выходные Рута ездила в деревню, а в эти выходные работает.",
     "note": "aną savaitgalį — прошлое: važiuoti → Rūta važiavo. Važiuoja — настоящее, как šį savaitgalį dirba."
    },
    {
     "q": "Vakar grįžau namo vėlai, todėl dabar aš labai ___ kavos.",
     "options": [
      "noriu",
      "norėjau",
      "nori"
     ],
     "answer": "noriu",
     "tr": "Вчера я поздно вернулся домой, поэтому сейчас я очень хочу кофе.",
     "note": "dabar — настоящее: norėti → aš noriu. Norėjau — прошедшее, как vakar grįžau."
    },
    {
     "q": "В прошлом году Иева много читала.",
     "options": [
      "Pernai Ieva daug skaitė.",
      "Pernai Ieva daug skaito.",
      "Poryt Ieva daug skaitė."
     ],
     "answer": "Pernai Ieva daug skaitė.",
     "note": "В прошлом году — pernai, и глагол в прошедшем: skaityti → skaitė. Skaito — настоящее время, poryt — послезавтра.",
     "prompt": "Как это по-литовски?",
     "lang": "ru"
    },
    {
     "q": "___ savaitę Agnė buvo Paryžiuje, o šią savaitę dirba Vilniuje.",
     "options": [
      "Praeitą",
      "Kitą",
      "Praeita"
     ],
     "answer": "Praeitą",
     "tr": "На прошлой неделе Агне была в Париже, а на этой неделе работает в Вильнюсе.",
     "note": "buvo — прошлое: praeitą savaitę (винительный, как savaitę). Kitą savaitę — на следующей неделе."
    },
    {
     "q": "в прошлом месяце",
     "options": [
      "praeitą mėnesį",
      "kitą mėnesį",
      "praeitas mėnuo"
     ],
     "answer": "praeitą mėnesį",
     "note": "Когда? — винительный: praeitą mėnesį. Praeitas mėnuo — «прошлый месяц» (именительный), kitą mėnesį — в следующем месяце.",
     "prompt": "Как это по-литовски?",
     "lang": "ru"
    },
    {
     "q": "позавчера",
     "options": [
      "užvakar",
      "poryt",
      "vakar"
     ],
     "answer": "užvakar",
     "note": "užvakar — позавчера, vakar — вчера, poryt — послезавтра.",
     "prompt": "Как это по-литовски?",
     "lang": "ru"
    },
    {
     "q": "Aną ___ Tomas lankė senelius.",
     "options": [
      "savaitgalį",
      "savaitgalis",
      "savaitgalio"
     ],
     "answer": "savaitgalį",
     "tr": "В те выходные Томас навещал бабушку и дедушку.",
     "note": "aną + винительный: savaitgalis → aną savaitgalį."
    },
    {
     "q": "Praeitais ___ Greta dirbo Palangoje.",
     "options": [
      "metais",
      "metus",
      "metai"
     ],
     "answer": "metais",
     "tr": "В прошлом году Грета работала в Паланге.",
     "note": "metai — только мн. ч.: praeitais metais (творительный мн. ч.) = pernai."
    },
    {
     "q": "Ką veikei vakar vakare? — ___",
     "options": [
      "Nieko ypatingo, žiūrėjau filmą.",
      "Rytoj einu į teatrą su draugais.",
      "Nieko ypatingo, žiūriu filmą."
     ],
     "answer": "Nieko ypatingo, žiūrėjau filmą.",
     "tr": "Что ты делал вчера вечером? — Ничего особенного, смотрел фильм.",
     "note": "Вопрос о прошлом (veikei, vakar) — ответ в прошедшем: žiūrėti → žiūrėjau. Žiūriu — сейчас, а вопрос о вчерашнем вечере; rytoj — о будущем.",
     "prompt": "Что ответить?"
    },
    {
     "q": "Ar jau buvai naujame muziejuje? — ___",
     "options": [
      "Dar ne.",
      "Taip, rytoj.",
      "Jau ne."
     ],
     "answer": "Dar ne.",
     "tr": "Ты уже был в новом музее? — Ещё нет.",
     "note": "Ar jau…? — уже…? Если нет — Dar ne (ещё нет). Jau ne — «уже нет, больше не». Taip, rytoj — о будущем, к buvai не подходит.",
     "prompt": "Что ответить?"
    }
   ]
  },
  {
   "id": "u4-kartai",
   "title": "Kiek kartų per savaitę? — сколько раз",
   "subtitle": "4B · Vieną kartą, du kartus, dešimt kartų per dieną, per savaitę, per metus.",
   "rule": "<p><b>Kiek kartų?</b> — Сколько раз? Ответ — винительный: <i lang=\"lt\">vieną kartą</i>; <i lang=\"lt\">du, tris, keturis, penkis … devynis kartus</i>; с 10 до 20 и с круглыми десятками — родительный мн. ч.: <i lang=\"lt\">dešimt kartų, dvidešimt kartų</i>.</p><p><i lang=\"lt\">kartas</i> — мужского рода: <i lang=\"lt\">keturis kartus</i>; <i lang=\"lt\">valanda</i> — женского: <i lang=\"lt\">keturias valandas</i>.</p><div class=\"table-wrap\"><table lang=\"lt\"><tr><th>Kiek kartų?</th><th>Per ką?</th></tr><tr><td>vieną kartą</td><td>per dieną</td></tr><tr><td>du kartus</td><td>per parą</td></tr><tr><td>tris kartus</td><td>per mėnesį</td></tr><tr><td>dešimt kartų</td><td>per metus</td></tr></table></div><p>«В день, в неделю, в год» — <i lang=\"lt\">per</i> + винительный: <i lang=\"lt\">per dieną, per savaitę, per mėnesį, per metus</i> (<i lang=\"lt\">metai</i> — только мн. ч.), <i lang=\"lt\">per parą</i> — в сутки.</p><p><i lang=\"lt\">pirmą kartą</i> — в первый раз, <i lang=\"lt\">paskutinį kartą</i> — в последний раз (винительный: <i lang=\"lt\">pirmas → pirmą, paskutinis → paskutinį</i> + <i lang=\"lt\">kartą</i>).</p><p>Вопрос решает форму: <i lang=\"lt\">Kiek kartų? — Du kartus. Kiek laiko? — Dvi valandas. Kelintą valandą? — Antrą.</i></p><p><b>Ловушка:</b> «три раза в месяц» — <i lang=\"lt\">tris kartus per mėnesį</i>: русское «в месяц» передаёт <i lang=\"lt\">per</i> + винительный.</p>",
   "items": [
    {
     "type": "match",
     "pairs": [
      [
       "kartą per savaitę",
       "раз в неделю"
      ],
      [
       "šešis kartus per dieną",
       "шесть раз в день"
      ],
      [
       "tris kartus per metus",
       "три раза в год"
      ],
      [
       "dešimt kartų per mėnesį",
       "десять раз в месяц"
      ],
      [
       "pirmą kartą",
       "в первый раз"
      ]
     ],
     "prompt": "Как часто?"
    },
    {
     "q": "Agnė kepa pyragą du ___ per mėnesį.",
     "options": [
      "kartus",
      "kartą",
      "kartų"
     ],
     "answer": "kartus",
     "tr": "Агне печёт пирог два раза в месяц.",
     "note": "kartas → kartus: после du (2–9) — винительный мн. ч., du kartus."
    },
    {
     "q": "Jonas skambina broliui vieną ___ per savaitę.",
     "options": [
      "kartą",
      "kartus",
      "kartų"
     ],
     "answer": "kartą",
     "tr": "Йонас звонит брату один раз в неделю.",
     "note": "kartas → kartą: после vieną — винительный ед. ч., vieną kartą."
    },
    {
     "q": "Pernai Lina buvo Kaune dvidešimt ___.",
     "options": [
      "kartų",
      "kartus",
      "kartą"
     ],
     "answer": "kartų",
     "tr": "В прошлом году Лина была в Каунасе двадцать раз.",
     "note": "kartas → kartų: после 10–20 и круглых десятков — родительный мн. ч., dvidešimt kartų."
    },
    {
     "q": "Mantas eina į biblioteką penkis ___ per savaitę.",
     "options": [
      "kartus",
      "kartų",
      "kartą"
     ],
     "answer": "kartus",
     "tr": "Мантас ходит в библиотеку пять раз в неделю.",
     "note": "kartas → kartus: после penkis (2–9) — винительный мн. ч., penkis kartus."
    },
    {
     "q": "Mes valgome ___ kartus per dieną: pusryčiaujame, pietaujame ir vakarieniaujame.",
     "options": [
      "tris",
      "trys",
      "trijų"
     ],
     "answer": "tris",
     "tr": "Мы едим три раза в день: завтракаем, обедаем и ужинаем.",
     "note": "trys → tris: Kiek kartų? — винительный, tris kartus."
    },
    {
     "q": "Darius žaidžia krepšinį ___ kartus per mėnesį.",
     "options": [
      "keturis",
      "keturias",
      "keturi"
     ],
     "answer": "keturis",
     "tr": "Дарюс играет в баскетбол четыре раза в месяц.",
     "note": "keturi → keturis: kartas — мужского рода, винительный keturis kartus. Keturias — женский род (keturias valandas)."
    },
    {
     "q": "Paulius važiuoja pas tėvus tik ___ kartus per metus.",
     "options": [
      "du",
      "dvi",
      "dveji"
     ],
     "answer": "du",
     "tr": "Паулюс ездит к родителям только два раза в год.",
     "note": "du → du kartus: kartas — мужского рода. Dvi — женский род, dveji — для слов только во мн. ч. (dveji metai)."
    },
    {
     "q": "Mes turime lietuvių kalbos pamokas tris kartus per ___.",
     "options": [
      "savaitę",
      "savaitė",
      "savaitės"
     ],
     "answer": "savaitę",
     "tr": "У нас уроки литовского языка три раза в неделю.",
     "note": "savaitė → savaitę: per + винительный, per savaitę."
    },
    {
     "q": "Eglė eina pas gydytoją kartą per ___.",
     "options": [
      "metus",
      "metai",
      "metų"
     ],
     "answer": "metus",
     "tr": "Эгле ходит к врачу раз в год.",
     "note": "metai → metus: per + винительный; metai — только мн. ч., per metus."
    },
    {
     "q": "раз в месяц",
     "options": [
      "kartą per mėnesį",
      "kartą per mėnesis",
      "kartus per mėnesį"
     ],
     "answer": "kartą per mėnesį",
     "note": "Один раз — (vieną) kartą; «в месяц» — per + винительный: mėnuo → per mėnesį.",
     "prompt": "Как это по-литовски?",
     "lang": "ru"
    },
    {
     "q": "Kiek kartų Rūta vakar tau skambino? — ___",
     "options": [
      "Tris kartus.",
      "Tris valandas.",
      "Trečią valandą."
     ],
     "answer": "Tris kartus.",
     "tr": "Сколько раз Рута вчера тебе звонила? — Три раза.",
     "note": "Kiek kartų? — сколько раз: tris kartus. Tris valandas — как долго, trečią valandą — во сколько.",
     "prompt": "Что ответить?"
    },
    {
     "q": "Kiek laiko Tomas vakar dirbo? — ___",
     "options": [
      "Aštuonias valandas.",
      "Aštuonis kartus.",
      "Aštuntą valandą."
     ],
     "answer": "Aštuonias valandas.",
     "tr": "Сколько времени Томас вчера работал? — Восемь часов.",
     "note": "Kiek laiko? — как долго: aštuonias valandas. Aštuonis kartus — сколько раз, aštuntą valandą — во сколько.",
     "prompt": "Что ответить?"
    },
    {
     "q": "два раза в неделю",
     "options": [
      "du kartus per savaitę",
      "dvi kartus per savaitę",
      "du kartai per savaitę"
     ],
     "answer": "du kartus per savaitę",
     "note": "kartas — мужского рода, винительный: du kartus; «в неделю» — per savaitę.",
     "prompt": "Как это по-литовски?",
     "lang": "ru"
    },
    {
     "q": "Kada tu ___ kartą buvai teatre?",
     "options": [
      "paskutinį",
      "paskutinis",
      "paskutinio"
     ],
     "answer": "paskutinį",
     "tr": "Когда ты в последний раз был в театре?",
     "note": "paskutinis → paskutinį: в последний раз — paskutinį kartą, винительный, как pirmą kartą."
    }
   ]
  },
  {
   "id": "u4-transportas",
   "title": "Kelionės ir transportas — поездки и транспорт",
   "subtitle": "4C · Транспорт, вокзал, порт и аэропорт, билеты, багаж и документы.",
   "rule": "<p>Слова урока по темам:</p><div class=\"table-wrap\"><table lang=\"lt\"><tr><th>Тема</th><th>Слова</th></tr><tr><td>транспорт</td><td>lėktuvas, traukinys, laivas, keltas, autobusas, troleibusas, automobilis, dviratis, motociklas, motoroleris, paspirtukas</td></tr><tr><td>вокзал, порт, аэропорт</td><td>geležinkelio stotis, autobusų stotis, oro uostas, uostas, peronas, bilietų kasa, tvarkaraštis, skrydis</td></tr><tr><td>билеты</td><td>bilietas į vieną pusę, pirmyn ir atgal, su nuolaida, elektroninis bilietas</td></tr><tr><td>багаж и документы</td><td>bagažas, rankinis bagažas, lagaminas, kuprinė, krepšys, skysčiai, pasas, draudimas</td></tr></table></div><p>Билет на какой транспорт — родительный перед словом: <i lang=\"lt\">traukinio, lėktuvo, autobuso bilietas</i>. Билет куда — <i lang=\"lt\">į</i> + винительный: <i lang=\"lt\">bilietas į Kauną</i>. Туда и обратно — <i lang=\"lt\">pirmyn ir atgal</i> (то же: <i lang=\"lt\">į abi puses</i>), со скидкой — <i lang=\"lt\">su nuolaida</i>.</p><p>Не путай: <i lang=\"lt\">kelionė</i> — поездка, путешествие, а <i lang=\"lt\">kelias</i> — дорога; <i lang=\"lt\">keleivis, keleivė</i> — пассажир, пассажирка; <i lang=\"lt\">skrydis</i> — полёт, рейс (<i lang=\"lt\">tiesioginis skrydis</i> — прямой рейс); <i lang=\"lt\">uostas</i> — порт, <i lang=\"lt\">oro uostas</i> — аэропорт.</p><p>Пожелание — в родительном (как <i lang=\"lt\">Geros dienos!</i>): <i lang=\"lt\">Geros kelionės!</i> — Счастливого пути! Общественный транспорт — <i lang=\"lt\">viešasis transportas</i>.</p><p>Ловушка: «на вокзале» — местный падеж без предлога (<i lang=\"lt\">stotyje</i>; «на перроне» — <i lang=\"lt\">perone</i>, говорят и <i lang=\"lt\">ant perono</i>), а «билет на поезд» — родительный (<i lang=\"lt\">traukinio bilietas</i>), не <i lang=\"lt\">ant</i>.</p><p>В кассе: <i lang=\"lt\">vieta prie lango</i> — место у окна; <i lang=\"lt\">tiesioginis autobusas</i> — прямой автобус, без пересадки; <i lang=\"lt\">persėsti</i> — пересесть (<i lang=\"lt\">reikia persėsti</i> — нужна пересадка); <i lang=\"lt\">aikštelė</i> — посадочная площадка на автовокзале (<i lang=\"lt\">iš antros aikštelės</i> — со второй площадки); <i lang=\"lt\">centas</i> — цент (<i lang=\"lt\">dvidešimt centų</i>); <i lang=\"lt\">pusvalandis</i> — полчаса (<i lang=\"lt\">laukti pusvalandį</i>).</p>",
   "items": [
    {
     "type": "match",
     "pairs": [
      [
       "lėktuvas",
       "самолёт"
      ],
      [
       "traukinys",
       "поезд"
      ],
      [
       "laivas",
       "корабль"
      ],
      [
       "keltas",
       "паром"
      ],
      [
       "troleibusas",
       "троллейбус"
      ]
     ],
     "prompt": "Транспорт"
    },
    {
     "type": "match",
     "pairs": [
      [
       "dviratis",
       "велосипед"
      ],
      [
       "motociklas",
       "мотоцикл"
      ],
      [
       "motoroleris",
       "мотороллер"
      ],
      [
       "paspirtukas",
       "самокат"
      ],
      [
       "greitasis traukinys",
       "скорый поезд"
      ]
     ],
     "prompt": "Ещё транспорт"
    },
    {
     "type": "match",
     "pairs": [
      [
       "uostas",
       "порт"
      ],
      [
       "peronas",
       "перрон, платформа"
      ],
      [
       "bilietų kasa",
       "билетная касса"
      ],
      [
       "tvarkaraštis",
       "расписание"
      ],
      [
       "tiesioginis skrydis",
       "прямой рейс"
      ]
     ],
     "prompt": "Вокзал, порт, аэропорт"
    },
    {
     "type": "match",
     "pairs": [
      [
       "lagaminas",
       "чемодан"
      ],
      [
       "kuprinė",
       "рюкзак"
      ],
      [
       "rankinis bagažas",
       "ручная кладь"
      ],
      [
       "pasas",
       "паспорт"
      ],
      [
       "draudimas",
       "страховка"
      ]
     ],
     "prompt": "Багаж и документы"
    },
    {
     "q": "keleivis",
     "options": [
      "пассажир",
      "водитель",
      "кассир"
     ],
     "answer": "пассажир",
     "note": "keleivis, keleivė — пассажир, пассажирка; тот же корень, что в kelias (дорога) и kelionė (поездка). Водитель — vairuotojas.",
     "prompt": "Выбери перевод",
     "optLang": "ru"
    },
    {
     "q": "kelionė",
     "options": [
      "путешествие",
      "расписание",
      "отпуск"
     ],
     "answer": "путешествие",
     "note": "kelionė — путешествие, поездка: Geros kelionės! Не путай с kelias — дорога. Отпуск — atostogos, расписание — tvarkaraštis.",
     "prompt": "Выбери перевод",
     "optLang": "ru"
    },
    {
     "q": "билет туда и обратно",
     "options": [
      "bilietas pirmyn ir atgal",
      "bilietas į vieną pusę",
      "bilietas su nuolaida"
     ],
     "answer": "bilietas pirmyn ir atgal",
     "note": "pirmyn ir atgal (то же: į abi puses) — туда и обратно; į vieną pusę — в одну сторону; su nuolaida — со скидкой.",
     "prompt": "Как это по-литовски?",
     "lang": "ru"
    },
    {
     "q": "общественный транспорт",
     "options": [
      "viešasis transportas",
      "transporto priemonės",
      "naktinis autobusas"
     ],
     "answer": "viešasis transportas",
     "note": "viešasis transportas — общественный транспорт. Transporto priemonės — транспортные средства, naktinis autobusas — ночной автобус.",
     "prompt": "Как это по-литовски?",
     "lang": "ru"
    },
    {
     "q": "Klaipėdoje yra didelis ___ — čia stovi daug laivų.",
     "options": [
      "uostas",
      "oro uostas",
      "peronas"
     ],
     "answer": "uostas",
     "tr": "В Клайпеде большой порт — здесь стоит много кораблей.",
     "note": "uostas — порт (для кораблей), oro uostas — аэропорт, peronas — перрон."
    },
    {
     "q": "Traukinio į Šiaulius laukiame pirmame ___.",
     "options": [
      "perone",
      "uoste",
      "skrydyje"
     ],
     "answer": "perone",
     "tr": "Поезд на Шяуляй мы ждём на первой платформе.",
     "note": "peronas → perone: «на перроне» — местный падеж (говорят и ant perono). Uoste — в порту, skrydyje — в полёте."
    },
    {
     "q": "Turiu tik ___ bagažą — vieną mažą kuprinę.",
     "options": [
      "rankinį",
      "elektroninį",
      "tiesioginį"
     ],
     "answer": "rankinį",
     "tr": "У меня только ручная кладь — один маленький рюкзак.",
     "note": "rankinis bagažas — ручная кладь (ranka — рука): rankinis → rankinį. Elektroninis — электронный (билет), tiesioginis — прямой (рейс)."
    },
    {
     "q": "Vanduo, sultys ir šampūnas — tai ___.",
     "options": [
      "skysčiai",
      "lagaminai",
      "pasai"
     ],
     "answer": "skysčiai",
     "tr": "Вода, сок и шампунь — это жидкости.",
     "note": "skystis, мн. ч. skysčiai — жидкость, жидкости (t → č). Lagaminai — чемоданы, pasai — паспорта."
    },
    {
     "q": "Kelintą valandą važiuoja paskutinis autobusas? Pažiūrėk į ___.",
     "options": [
      "tvarkaraštį",
      "draudimą",
      "bagažą"
     ],
     "answer": "tvarkaraštį",
     "tr": "Во сколько уходит последний автобус? Посмотри в расписание.",
     "note": "tvarkaraštis → tvarkaraštį: žiūrėti į + винительный. Draudimas — страховка, bagažas — багаж."
    },
    {
     "q": "Vieną bilietą į Panevėžį, prašau. — Į vieną pusę ar ___?",
     "options": [
      "pirmyn ir atgal",
      "su nuolaida",
      "elektroninį"
     ],
     "answer": "pirmyn ir atgal",
     "tr": "Один билет до Паневежиса, пожалуйста. — В одну сторону или туда и обратно?",
     "note": "Кассир спрашивает: į vieną pusę (в одну сторону) ar pirmyn ir atgal (туда и обратно; то же: į abi puses)?"
    },
    {
     "q": "Studentai ir vaikai bilietus perka su ___.",
     "options": [
      "nuolaida",
      "nuolaidą",
      "nuolaidos"
     ],
     "answer": "nuolaida",
     "tr": "Студенты и дети покупают билеты со скидкой.",
     "note": "su + творительный: nuolaida → su nuolaida. У слов на -a творительный пишется как именительный."
    },
    {
     "q": "Šiandien skrendu į Islandiją! — Geros ___!",
     "options": [
      "kelionės",
      "kelionę",
      "kelionė"
     ],
     "answer": "kelionės",
     "tr": "Сегодня я лечу в Исландию! — Счастливого пути!",
     "note": "Пожелание — в родительном (как Geros dienos!): kelionė → Geros kelionės!",
     "prompt": "Что пожелать?"
    },
    {
     "q": "Kokios vietos norėtumėte? — ___",
     "options": [
      "Prie lango, jeigu galima.",
      "Į vieną pusę, prašau.",
      "Rytoj, devintą valandą."
     ],
     "answer": "Prie lango, jeigu galima.",
     "tr": "Какое место вы хотели бы? — У окна, если можно.",
     "note": "Kokios vietos? — о месте в автобусе (norėti ko? — родительный): prie lango — у окна. Į vieną pusę — о билете, rytoj, devintą valandą — ответ на Kada?",
     "prompt": "Что ответить?"
    },
    {
     "q": "___ — Aštuoniolikta, prie lango.",
     "options": [
      "Kelinta mano vieta?",
      "Kelintą valandą važiuojame?",
      "Kiek laiko reikia laukti?"
     ],
     "answer": "Kelinta mano vieta?",
     "tr": "Какое у меня место? — Восемнадцатое, у окна.",
     "note": "Kelinta vieta? — порядковое в именительном: aštuoniolikta. На Kelintą valandą? ответили бы aštuonioliktą, на Kiek laiko? — pusvalandį.",
     "prompt": "О чём спросили?"
    },
    {
     "q": "Kiek kainuoja bilietas į Taliną? — ___",
     "options": [
      "Aštuoniolika eurų trisdešimt centų.",
      "Aštuonioliktą valandą trisdešimt minučių.",
      "Iš aštuonioliktos aikštelės."
     ],
     "answer": "Aštuoniolika eurų trisdešimt centų.",
     "tr": "Сколько стоит билет до Таллина? — Восемнадцать евро тридцать центов.",
     "note": "Kiek kainuoja? — цена: eurų, centų (после 11–19 и десятков — родительный мн. ч.). Aštuonioliktą valandą — «в восемнадцать часов», iš aštuonioliktos aikštelės — «с восемнадцатой площадки».",
     "prompt": "Что ответить?"
    },
    {
     "q": "___ — Ne, autobusas tiesioginis.",
     "options": [
      "Ar reikia persėsti?",
      "Ar bilietas su nuolaida?",
      "Ar yra vietų prie lango?"
     ],
     "answer": "Ar reikia persėsti?",
     "tr": "Нужно ли пересаживаться? — Нет, автобус прямой.",
     "note": "Tiesioginis autobusas — прямой: persėsti (пересаживаться) не нужно. На вопросы о скидке и о местах у окна так не отвечают.",
     "prompt": "О чём спросили?"
    },
    {
     "q": "Kur reikia persėsti? — ___",
     "options": [
      "Rygoje, į kitą autobusą.",
      "Į Rygą, pirmyn ir atgal.",
      "Iš Rygos, antrą valandą."
     ],
     "answer": "Rygoje, į kitą autobusą.",
     "tr": "Где нужно пересесть? — В Риге, на другой автобус.",
     "note": "Kur reikia persėsti? — где: местный падеж Rygoje; persėsti į + винительный. Į Rygą — куда едем, iš Rygos — откуда.",
     "prompt": "Что ответить?"
    },
    {
     "q": "Kiek laiko reikia laukti kito autobuso? — ___",
     "options": [
      "Tik pusvalandį.",
      "Pusę devintos.",
      "Devintoje aikštelėje."
     ],
     "answer": "Tik pusvalandį.",
     "tr": "Сколько нужно ждать следующего автобуса? — Всего полчаса.",
     "note": "Kiek laiko? — сколько времени: pusvalandis → pusvalandį (винительный). Pusę devintos — «в половине девятого» (Kelintą valandą?), devintoje aikštelėje — где?",
     "prompt": "Что ответить?"
    },
    {
     "q": "Iš kelintos aikštelės važiuoja autobusas į Klaipėdą? — ___",
     "options": [
      "Iš ketvirtos.",
      "Iš ketvirto.",
      "Ketvirtą valandą."
     ],
     "answer": "Iš ketvirtos.",
     "tr": "С какой площадки отправляется автобус в Клайпеду? — С четвёртой.",
     "note": "Iš kelintos aikštelės? — iš + родительный, род как у aikštelė (ж. р.): ketvirta → iš ketvirtos. Iš ketvirto — мужской род (ketvirtas → ketvirto); ketvirtą valandą — «в четыре часа».",
     "prompt": "Что ответить?"
    },
    {
     "q": "___ — Penktadienį, apie devintą ryto.",
     "options": [
      "Kurią dieną važiuojate?",
      "Kokios vietos norėtumėte?",
      "Kiek kainuoja bilietas?"
     ],
     "answer": "Kurią dieną važiuojate?",
     "tr": "В какой день вы едете? — В пятницу, около девяти утра.",
     "note": "Penktadienį, apie devintą ryto — день и час: ответ на Kurią dieną? — «в какой день?» (kuri → kurią, как ši → šią). На Kokios vietos? ответили бы prie lango, на Kiek kainuoja? — ценой.",
     "prompt": "О чём спросили?"
    }
   ]
  },
  {
   "id": "u4-autobusu",
   "title": "Kuo važiuoji? Autobusu, penktu troleibusu — на чём едешь",
   "subtitle": "4C · Транспорт в творительном: troleibusu, dviračiu, mašina; pėsčiomis, taksi, zuikiu; номер: penktu, dvidešimt aštuntu autobusu.",
   "rule": "<p><i lang=\"lt\">Kuo važiuoji?</i> — на чём едешь? Транспорт — творительный падеж без предлога: <i lang=\"lt\">važiuoju autobusu, skrendu lėktuvu, plaukiu laivu</i> (не <i lang=\"lt\">su</i>, не <i lang=\"lt\">ant</i>, не местный падеж).</p><div class=\"table-wrap\"><table lang=\"lt\"><tr><th>Kas?</th><th>Kuo?</th><th>Пример</th></tr><tr><td>-as</td><td>-u</td><td>troleibusas → troleibusu, keltas → keltu</td></tr><tr><td>-is</td><td>-iu</td><td>automobilis → automobiliu; dviratis → dviračiu (t → č)</td></tr><tr><td>-ys</td><td>-iu</td><td>traukinys → traukiniu</td></tr><tr><td>-a</td><td>-a</td><td>mašina → mašina</td></tr><tr><td>мн. ч.</td><td>-ais, -omis</td><td>dviračiais, mašinomis</td></tr></table></div><p>Не изменяются: <i lang=\"lt\">taksi, metro</i>. Пешком — <i lang=\"lt\">pėsčiomis</i>, зайцем — <i lang=\"lt\">važiuoti zuikiu</i>. Глагол — по транспорту: <i lang=\"lt\">važiuoti autobusu, skristi lėktuvu, plaukti laivu, eiti pėsčiomis</i>. Путь — тоже творительный: <i lang=\"lt\">eik šia gatve</i> (по этой улице). Где? — местный: <i lang=\"lt\">sėdžiu autobuse</i>, но <i lang=\"lt\">važiuoju autobusu</i>.</p><p>Номер — порядковое числительное: <i lang=\"lt\">Kelintas autobusas? — Penktas. Kelintu autobusu? — Penktu</i> (<i lang=\"lt\">trečias → trečiu</i>). 11–19: <i lang=\"lt\">trylika → tryliktas</i>; десятки: <i lang=\"lt\">dvidešimt → dvidešimtas</i>. В составном числе меняется только последнее слово: <i lang=\"lt\">dvidešimt aštuntu</i>.</p><p>Ловушки: <i lang=\"lt\">važiuoju mašina</i> (пишется как именительный); <i lang=\"lt\">dviračiu</i>, не «dviratiu»; не «su autobusu»; не «dvidešimtu aštuntu».</p><p>Во мн. ч. прилагательное стоит в том же падеже, что и существительное: <i lang=\"lt\">naujais dviračiais</i> — на новых велосипедах, <i lang=\"lt\">naujomis mašinomis</i> — на новых машинах. В ед. ч. было бы <i lang=\"lt\">nauju dviračiu, nauja mašina</i>.</p>",
   "items": [
    {
     "type": "match",
     "pairs": [
      [
       "autobusu",
       "на автобусе"
      ],
      [
       "lėktuvu",
       "самолётом"
      ],
      [
       "keltu",
       "на пароме"
      ],
      [
       "pėsčiomis",
       "пешком"
      ],
      [
       "zuikiu",
       "зайцем"
      ]
     ],
     "prompt": "Как едем?",
     "note": "Kuo? — творительный без предлога: autobusas → autobusu, keltas → keltu."
    },
    {
     "q": "Kuo jūs važiuojate į centrą? — ___.",
     "options": [
      "Troleibusu",
      "Troleibusą",
      "Troleibuse"
     ],
     "answer": "Troleibusu",
     "tr": "На чём вы едете в центр? — На троллейбусе.",
     "note": "Kuo? — творительный без предлога: troleibusas → troleibusu. Troleibuse — «в троллейбусе» (где?)."
    },
    {
     "q": "Vasarą Lina į sporto klubą važiuoja ___.",
     "options": [
      "paspirtuku",
      "paspirtuką",
      "paspirtuko"
     ],
     "answer": "paspirtuku",
     "tr": "Летом Лина ездит в спортклуб на самокате.",
     "note": "paspirtukas → paspirtuku: -as → -u, как autobusu."
    },
    {
     "q": "Turistai į salą plaukia ___.",
     "options": [
      "jachta",
      "jachtą",
      "jachtu"
     ],
     "answer": "jachta",
     "tr": "Туристы плывут на остров на яхте.",
     "note": "jachta → jachta: у слов на -a творительный пишется как именительный (plaukti jachta), не «jachtu»."
    },
    {
     "q": "Eglė į biblioteką važiuoja ___.",
     "options": [
      "dviračiu",
      "dviratiu",
      "dviratį"
     ],
     "answer": "dviračiu",
     "tr": "Эгле ездит в библиотеку на велосипеде.",
     "note": "dviratis → dviračiu: перед -iu t → č. «Dviratiu» — ошибка."
    },
    {
     "q": "Šeštadienį į Birštoną važiuojame ___.",
     "options": [
      "automobiliu",
      "automobilį",
      "automobilu"
     ],
     "answer": "automobiliu",
     "tr": "В субботу мы едем в Бирштонас на автомобиле.",
     "note": "automobilis → automobiliu: -is → -iu, не «automobilu»."
    },
    {
     "q": "Iš Kauno į Vilnių aš visada važiuoju ___.",
     "options": [
      "traukiniu",
      "traukinį",
      "traukinu"
     ],
     "answer": "traukiniu",
     "tr": "Из Каунаса в Вильнюс я всегда езжу на поезде.",
     "note": "traukinys → traukiniu: -ys → -iu, не «traukinu»."
    },
    {
     "q": "Pas močiutę į kaimą važiuojame ___.",
     "options": [
      "mašina",
      "mašiną",
      "mašinos"
     ],
     "answer": "mašina",
     "tr": "К бабушке в деревню мы ездим на машине.",
     "note": "mašina → mašina: у слов на -a творительный пишется как именительный."
    },
    {
     "q": "Vasarą į Kiprą mes ___ lėktuvu.",
     "options": [
      "skrendame",
      "plaukiame",
      "einame"
     ],
     "answer": "skrendame",
     "tr": "Летом мы летим на Кипр самолётом.",
     "note": "Из этих трёх глаголов с lėktuvu сочетается только skristi: mes skrendame. Plaukti — laivu, keltu; eiti — pėsčiomis."
    },
    {
     "q": "Iki darbo — tik penkios minutės, todėl aš ___ pėsčiomis.",
     "options": [
      "einu",
      "važiuoju",
      "skrendu"
     ],
     "answer": "einu",
     "tr": "До работы всего пять минут, поэтому я хожу пешком.",
     "note": "pėsčiomis (пешком) — с eiti: einu pėsčiomis. Važiuoti — на транспорте, skristi — по воздуху."
    },
    {
     "q": "Naktį po koncerto grįžome namo ___.",
     "options": [
      "taksi",
      "taksiu",
      "taksio"
     ],
     "answer": "taksi",
     "tr": "Ночью после концерта мы вернулись домой на такси.",
     "note": "taksi не изменяется: važiuoti taksi (так же metro)."
    },
    {
     "q": "Agnė niekada nevažiuoja ___: ji visada perka bilietą.",
     "options": [
      "zuikiu",
      "zuikį",
      "zuikis"
     ],
     "answer": "zuikiu",
     "tr": "Агне никогда не ездит зайцем: она всегда покупает билет.",
     "note": "važiuoti zuikiu — ехать зайцем, как по-русски: zuikis → zuikiu (творительный)."
    },
    {
     "q": "Iki stoties eik ___ — taip arčiau.",
     "options": [
      "parku",
      "parką",
      "parkas"
     ],
     "answer": "parku",
     "tr": "До вокзала иди парком — так ближе.",
     "note": "Путь — творительный без предлога: parkas → eik parku (иди парком, через парк). «Гулять по парку» — vaikščioti po parką."
    },
    {
     "q": "Dabar sėdžiu ___ ir skaitau knygą.",
     "options": [
      "traukinyje",
      "traukiniu",
      "traukinį"
     ],
     "answer": "traukinyje",
     "tr": "Сейчас я сижу в поезде и читаю книгу.",
     "note": "traukinys → traukinyje. Где? — местный: sėdžiu traukinyje. На чём? — творительный: važiuoju traukiniu."
    },
    {
     "q": "Į ligoninę važiuokite ___ autobusu.",
     "options": [
      "šeštu",
      "šeštas",
      "šeštame"
     ],
     "answer": "šeštu",
     "tr": "В больницу поезжайте на шестом автобусе.",
     "note": "šeštas → šeštu: номер согласуется с autobusu (творительный).",
     "prompt": "Автобус 6"
    },
    {
     "q": "Rūta į baseiną važiuoja ___ troleibusu.",
     "options": [
      "vienuoliktu",
      "dvyliktu",
      "vienuolika"
     ],
     "answer": "vienuoliktu",
     "tr": "Рута ездит в бассейн на одиннадцатом троллейбусе.",
     "note": "vienuolika → vienuoliktas → vienuoliktu troleibusu. Dvyliktu — «на двенадцатом», vienuolika — «одиннадцать».",
     "prompt": "Троллейбус 11"
    },
    {
     "q": "Vakar iš kino grįžome ___ autobusu.",
     "options": [
      "penkioliktu",
      "penktu",
      "penkiolika"
     ],
     "answer": "penkioliktu",
     "tr": "Вчера мы вернулись из кино на пятнадцатом автобусе.",
     "note": "penkiolika → penkioliktas → penkioliktu autobusu. Penktu — «на пятом», penkiolika — «пятнадцать».",
     "prompt": "Автобус 15"
    },
    {
     "q": "Į stadioną važiuojame ___ autobusu.",
     "options": [
      "dvidešimt septintu",
      "dvidešimtu septintu",
      "dvidešimt septintas"
     ],
     "answer": "dvidešimt septintu",
     "tr": "На стадион мы едем на двадцать седьмом автобусе.",
     "note": "В составном числе меняется только последнее слово: dvidešimt septintas → dvidešimt septintu.",
     "prompt": "Автобус 27"
    },
    {
     "q": "Kelintas troleibusas važiuoja į teatrą? — ___.",
     "options": [
      "Keturioliktas",
      "Keturioliktu",
      "Keturiolika"
     ],
     "answer": "Keturioliktas",
     "tr": "Какой троллейбус идёт к театру? — Четырнадцатый.",
     "note": "Kelintas? — именительный: keturioliktas. Keturioliktu — «на четырнадцатом», keturiolika — «четырнадцать»."
    },
    {
     "q": "Kelintu autobusu vaikai važiuoja į mokyklą? — ___.",
     "options": [
      "Dvidešimt antru",
      "Dvidešimt antras",
      "Dvidešimt du"
     ],
     "answer": "Dvidešimt antru",
     "tr": "На каком автобусе дети ездят в школу? — На двадцать втором.",
     "note": "Kelintu? — ответ тоже в творительном: dvidešimt antras → dvidešimt antru."
    },
    {
     "q": "keturiasdešimt septyni → ___",
     "options": [
      "keturiasdešimt septintas",
      "keturiasdešimtas septintas",
      "keturiasdešimtas septyni"
     ],
     "answer": "keturiasdešimt septintas",
     "tr": "сорок семь → сорок седьмой",
     "note": "Порядковым становится только последнее слово: septyni → septintas, keturiasdešimt не меняется.",
     "prompt": "Порядковое числительное"
    },
    {
     "q": "Koks autobusas važiuoja į oro uostą? — ___.",
     "options": [
      "Trisdešimt pirmas",
      "Trisdešimt pirmu",
      "Trisdešimtas pirmas"
     ],
     "answer": "Trisdešimt pirmas",
     "tr": "Какой автобус идёт в аэропорт? — Тридцать первый.",
     "note": "Koks autobusas? — именительный: trisdešimt pirmas. Меняется только последнее слово."
    },
    {
     "q": "Mūsų mieste žmonės į darbą važiuoja naujais ___.",
     "options": [
      "autobusais",
      "autobusu",
      "autobusus"
     ],
     "answer": "autobusais",
     "tr": "В нашем городе люди ездят на работу на новых автобусах.",
     "note": "autobusai → autobusais: творительный мн. ч. на -ais, как у слова naujais рядом. Autobusu — ед. ч. (на одном автобусе), autobusus — винительный."
    },
    {
     "q": "Į Ameriką žmonės skrenda ___.",
     "options": [
      "lėktuvais",
      "lėktuvus",
      "lėktuvai"
     ],
     "answer": "lėktuvais",
     "tr": "В Америку люди летают на самолётах.",
     "note": "lėktuvai → lėktuvais: Kuo? — творительный мн. ч. на -ais. Lėktuvus — винительный, lėktuvai — именительный."
    },
    {
     "q": "Į kitus miestus mes dažnai važiuojame naktiniais ___.",
     "options": [
      "traukiniais",
      "traukiniu",
      "traukinius"
     ],
     "answer": "traukiniais",
     "tr": "В другие города мы часто ездим на ночных поездах.",
     "note": "traukiniai → traukiniais: -ys → мн. ч. -iai → творительный -iais. Traukiniu — ед. ч., traukinius — винительный."
    },
    {
     "q": "Vaikai kieme važinėja mažais ___.",
     "options": [
      "dviračiais",
      "dviračiu",
      "dviračiuose"
     ],
     "answer": "dviračiais",
     "tr": "Дети катаются во дворе на маленьких велосипедах.",
     "note": "dviračiai → dviračiais: творительный мн. ч. на -iais. Dviračiu — ед. ч. (на одном велосипеде), dviračiuose — местный падеж."
    },
    {
     "q": "Mano brolis mėgsta važinėti senomis ___.",
     "options": [
      "mašinomis",
      "mašina",
      "mašinas"
     ],
     "answer": "mašinomis",
     "tr": "Мой брат любит ездить на старых машинах.",
     "note": "mašinos → mašinomis: у слов на -a творительный мн. ч. на -omis, как у senomis. Mašina — ед. ч. (было бы sena mašina), mašinas — винительный."
    },
    {
     "q": "Vasarą turistai plaukioja po ežerą ___.",
     "options": [
      "jachtomis",
      "jachtas",
      "jachtos"
     ],
     "answer": "jachtomis",
     "tr": "Летом туристы плавают по озеру на яхтах.",
     "note": "jachtos → jachtomis: у слов на -a творительный мн. ч. на -omis. Jachtas — винительный, jachtos — именительный мн. ч."
    }
   ]
  },
  {
   "id": "u4-skrendu",
   "title": "Skrendu, plaukiu, persėdu — глаголы поездок",
   "subtitle": "4C · Настоящее и прошедшее время: skrenda — skrido, trunka — truko; persėsti į, išlipti iš.",
   "rule": "<p>Три основные формы: инфинитив – настоящее (3 л.) – прошедшее (3 л.). Настоящее строится от второй формы, прошедшее — от третьей (повторение 1B и 4B). По инфинитиву настоящее время не угадать: <i lang=\"lt\">skristi → skrenda, trukti → trunka, vykti → vyksta, persėsti → persėda, pamiršti → pamiršta</i>.</p><div class=\"table-wrap\"><table lang=\"lt\"><tr><th>Три формы</th><th>aš (сейчас)</th><th>aš (раньше)</th></tr><tr><td>plaukti – plaukia – plaukė</td><td>plaukiu</td><td>plaukiau</td></tr><tr><td>persėsti – persėda – persėdo</td><td>persėdu</td><td>persėdau</td></tr><tr><td>pamiršti – pamiršta – pamiršo</td><td>pamirštu</td><td>pamiršau</td></tr><tr><td>spėti – spėja – spėjo</td><td>spėju</td><td>spėjau</td></tr><tr><td>papildyti – papildo – papildė</td><td>papildau</td><td>papildžiau</td></tr><tr><td>trukti – trunka – truko</td><td>—</td><td>—</td></tr></table></div><p>Прошедшее: третья форма на <i lang=\"lt\">-o</i> → <i lang=\"lt\">-au, -ai, -o, -ome, -ote</i> (<i lang=\"lt\">persėdau, pamiršau</i>); на <i lang=\"lt\">-ė</i> → <i lang=\"lt\">-iau, -ei, -ė, -ėme, -ėte</i> (<i lang=\"lt\">plaukiau</i>). Перед <i lang=\"lt\">-iau</i> d → dž: <i lang=\"lt\">papildė → papildžiau</i>, но <i lang=\"lt\">persėdo → persėdau</i>.</p><p><i lang=\"lt\">trukti</i> — только 3-е лицо, о поездке, полёте, концерте: <i lang=\"lt\">Skrydis truko dvi valandas</i> (сколько? — винительный).</p><p>Управление: <i lang=\"lt\">persėsti į kitą autobusą, spėti į traukinį, įlipti į autobusą, išlipti iš autobuso</i>; на какой станции — местный: <i lang=\"lt\">išlipti kitoje stotyje</i>.</p><p>Ловушка: «пересесть на автобус», «успеть на поезд» — <i lang=\"lt\">į</i> + винительный, не <i lang=\"lt\">ant</i>.</p>",
   "items": [
    {
     "type": "match",
     "pairs": [
      [
       "skristi",
       "лететь"
      ],
      [
       "plaukti",
       "плыть"
      ],
      [
       "vykti",
       "направляться"
      ],
      [
       "trukti",
       "длиться"
      ],
      [
       "parodyti",
       "показать (билет)"
      ]
     ],
     "prompt": "Глаголы поездок",
     "note": "vykti — и «направляться, ехать» (vykstame į Daniją), и «проходить» (koncertas vyksta parke). Prašom parodyti bilietą — покажите, пожалуйста, билет."
    },
    {
     "type": "match",
     "pairs": [
      [
       "persėsti",
       "пересесть"
      ],
      [
       "pamiršti",
       "забыть"
      ],
      [
       "spėti",
       "успеть"
      ],
      [
       "grįžti",
       "вернуться"
      ],
      [
       "grąžinti",
       "вернуть (отдать)"
      ]
     ],
     "prompt": "Ещё глаголы",
     "note": "grįžti — вернуться самому (grįžome iš kelionės), grąžinti — вернуть что-то (grąžinau bilietą)."
    },
    {
     "q": "Matau tik vandenį: dabar mes ___ virš jūros.",
     "options": [
      "skrendame",
      "skrendate",
      "skridome"
     ],
     "answer": "skrendame",
     "tr": "Я вижу только воду: сейчас мы летим над морем.",
     "note": "skristi – skrenda: сейчас — mes skrendame. Skridome — летели (прошедшее), skrendate — вы летите."
    },
    {
     "q": "Paprastai skrydis iš Vilniaus į Varšuvą ___ apie valandą.",
     "options": [
      "trunka",
      "truka",
      "trukia"
     ],
     "answer": "trunka",
     "tr": "Обычно перелёт из Вильнюса в Варшаву длится около часа.",
     "note": "trukti – trunka – truko: в настоящем основа trunk- (с n). «Truka», «trukia» — таких форм нет."
    },
    {
     "q": "Kiekvieną rytą prie pašto aš ___ į troleibusą.",
     "options": [
      "persėdu",
      "persėstu",
      "persėdi"
     ],
     "answer": "persėdu",
     "tr": "Каждое утро у почты я пересаживаюсь на троллейбус.",
     "note": "persėsti – persėda: aš persėdu. Основа настоящего — persėd-, её не видно в инфинитиве."
    },
    {
     "q": "Šis laivas kasdien ___ į Nidą.",
     "options": [
      "plaukia",
      "plaukiu",
      "plauki"
     ],
     "answer": "plaukia",
     "tr": "Этот корабль каждый день ходит в Ниду.",
     "note": "plaukti – plaukia: laivas plaukia (3-е лицо). Plaukiu — я плыву, plauki — ты плывёшь."
    },
    {
     "q": "Ar tu visada ___ į pirmą autobusą?",
     "options": [
      "spėji",
      "spėja",
      "spėju"
     ],
     "answer": "spėji",
     "tr": "Ты всегда успеваешь на первый автобус?",
     "note": "spėti – spėja: tu spėji. Spėti į + винительный — успеть на…"
    },
    {
     "q": "Pernai mes ___ keltu į Švediją.",
     "options": [
      "plaukėme",
      "plaukiame",
      "plaukome"
     ],
     "answer": "plaukėme",
     "tr": "В прошлом году мы плавали на пароме в Швецию.",
     "note": "plaukti – plaukia – plaukė: третья форма на -ė → mes plaukėme."
    },
    {
     "q": "Vakar spektaklis ___ tris valandas.",
     "options": [
      "truko",
      "trunka",
      "trukė"
     ],
     "answer": "truko",
     "tr": "Вчера спектакль длился три часа.",
     "note": "trukti – trunka – truko: вчера — truko. Сколько? — винительный: tris valandas."
    },
    {
     "q": "Vakar autobuse aš ___ skėtį.",
     "options": [
      "pamiršau",
      "pamirštu",
      "pamiršiau"
     ],
     "answer": "pamiršau",
     "tr": "Вчера я забыл зонтик в автобусе.",
     "note": "pamiršti – pamiršta – pamiršo: на -o → aš pamiršau. Pamirštu — забываю."
    },
    {
     "q": "Praeitą penktadienį Jonas ___ į paskutinį traukinį.",
     "options": [
      "nespėjo",
      "nespėja",
      "nespėjau"
     ],
     "answer": "nespėjo",
     "tr": "В прошлую пятницу Йонас не успел на последний поезд.",
     "note": "spėti – spėja – spėjo: Jonas nespėjo. Nespėjau — я не успел, nespėja — не успевает."
    },
    {
     "q": "Užvakar aš ___ kortelę už dvidešimt eurų.",
     "options": [
      "papildžiau",
      "papildau",
      "papildiau"
     ],
     "answer": "papildžiau",
     "tr": "Позавчера я пополнил карточку на двадцать евро.",
     "note": "papildyti – papildo – papildė: на -ė → -iau, а перед -iau d → dž: papildžiau."
    },
    {
     "q": "Vakar grįžai iš Druskininkų? Kaip ___ kelionė?",
     "options": [
      "praėjo",
      "praėjai",
      "praėjome"
     ],
     "answer": "praėjo",
     "tr": "Ты вчера вернулся из Друскининкая? Как прошла поездка?",
     "note": "praeiti – praeina – praėjo: kelionė — 3-е лицо, поэтому praėjo."
    },
    {
     "q": "Rygoje mes persėdome į ___.",
     "options": [
      "traukinį",
      "traukinio",
      "traukinyje"
     ],
     "answer": "traukinį",
     "tr": "В Риге мы пересели на поезд.",
     "note": "persėsti į + винительный: traukinys → į traukinį («на поезд» — не ant)."
    },
    {
     "q": "Išlipkite iš ___ prie bažnyčios.",
     "options": [
      "troleibuso",
      "troleibusą",
      "troleibuse"
     ],
     "answer": "troleibuso",
     "tr": "Выйдите из троллейбуса у церкви.",
     "note": "išlipti iš + родительный: troleibusas → iš troleibuso."
    },
    {
     "q": "Mes išlipome trečioje ___.",
     "options": [
      "stotelėje",
      "stotelę",
      "stotelės"
     ],
     "answer": "stotelėje",
     "tr": "Мы вышли на третьей остановке.",
     "note": "На какой остановке? — местный падеж: stotelė → trečioje stotelėje."
    }
   ]
  },
  {
   "id": "u4-tiesiai",
   "title": "Kaip nuvažiuoti? Tiesiai, į kairę — как пройти и доехать",
   "subtitle": "4C · Reikia + инфинитив, į kairę и kairėje, ties; фразы в автобусе.",
   "rule": "<p>Как спросить дорогу: <i lang=\"lt\">Kaip nuvažiuoti į …?</i> (на транспорте), <i lang=\"lt\">Kaip nueiti į … / iki …?</i> (пешком) — с инфинитивом, как «как доехать?». Ответ: <i lang=\"lt\">Reikia važiuoti devintu autobusu. Reikia eiti tiesiai.</i> <i lang=\"lt\">Reikia</i> + инфинитив — «надо»; <i lang=\"lt\">reikia</i> не меняется, кому — дательный: <i lang=\"lt\">jums reikia išlipti</i>.</p><div class=\"table-wrap\"><table lang=\"lt\"><tr><th>Kur? (где?)</th><th>Kur? (куда?)</th></tr><tr><td>kairėje — слева</td><td>į kairę — налево</td></tr><tr><td>dešinėje — справа</td><td>į dešinę — направо</td></tr><tr><td>—</td><td>tiesiai — прямо</td></tr></table></div><p><i lang=\"lt\">tiesiai</i> — наречие (как?), <i lang=\"lt\">tiesus</i> — прилагательное «прямой» (какой?), как <i lang=\"lt\">gražiai</i> и <i lang=\"lt\">gražus</i>.</p><p>Указания — повелительное: <i lang=\"lt\">eikite, važiuokite, išlipkite</i>; <i lang=\"lt\">sukti</i> — поворачивать (<i lang=\"lt\">čia kelias suka</i> — здесь дорога поворачивает), <i lang=\"lt\">pasukti</i> — повернуть; в указаниях годятся обе формы: <i lang=\"lt\">pasukite</i> и <i lang=\"lt\">sukite</i>. Ориентир: <i lang=\"lt\">prie</i> + родительный (<i lang=\"lt\">prie mokyklos</i>), <i lang=\"lt\">ties</i> + творительный (<i lang=\"lt\">ties šviesoforu</i> — у светофора), <i lang=\"lt\">iki</i> + родительный (<i lang=\"lt\">iki stoties</i> — до вокзала).</p><p>В автобусе: <i lang=\"lt\">Ar jūs lipate?</i> — Вы выходите? <i lang=\"lt\">Norėčiau išlipti.</i> Билет надо <i lang=\"lt\">pažymėti</i>, карточку — <i lang=\"lt\">papildyti</i>. <i lang=\"lt\">Keleivių kontrolė</i> — проверка билетов, <i lang=\"lt\">parodyti bilietą</i> — показать билет. <i lang=\"lt\">Paskutinė stotelė</i> — конечная.</p><p>Ловушки: «направо» — <i lang=\"lt\">į dešinę</i>, «справа» — <i lang=\"lt\">dešinėje</i>; <i lang=\"lt\">nueiti</i> — пешком, <i lang=\"lt\">nuvažiuoti</i> — на транспорте; после <i lang=\"lt\">reikia</i> — инфинитив, не личная форма.</p>",
   "items": [
    {
     "type": "match",
     "pairs": [
      [
       "Kaip nueiti?",
       "Как дойти (пешком)?"
      ],
      [
       "Kaip nuvažiuoti?",
       "Как доехать?"
      ],
      [
       "pasukti",
       "повернуть"
      ],
      [
       "ties šviesoforu",
       "у светофора"
      ],
      [
       "iki sankryžos",
       "до перекрёстка"
      ]
     ],
     "prompt": "Как пройти и доехать?",
     "note": "nueiti — пешком, nuvažiuoti — на транспорте; ties + творительный (ties šviesoforu), iki + родительный (iki sankryžos)."
    },
    {
     "type": "match",
     "pairs": [
      [
       "įlipti",
       "войти (в транспорт)"
      ],
      [
       "išlipti",
       "выйти (из транспорта)"
      ],
      [
       "pažymėti bilietą",
       "отметить билет"
      ],
      [
       "papildyti kortelę",
       "пополнить карточку"
      ],
      [
       "paskutinė stotelė",
       "конечная остановка"
      ]
     ],
     "prompt": "В автобусе",
     "note": "įlipti į autobusą — войти в автобус, išlipti iš autobuso — выйти из автобуса."
    },
    {
     "q": "Prie vaistinės pasukite ___.",
     "options": [
      "į kairę",
      "kairėje",
      "kairė"
     ],
     "answer": "į kairę",
     "tr": "У аптеки поверните налево.",
     "note": "kairė → į kairę: куда повернуть? — налево. Kairėje — слева (где?)."
    },
    {
     "q": "Prie parko troleibusas ___ į dešinę.",
     "options": [
      "suka",
      "suku",
      "sukame"
     ],
     "answer": "suka",
     "tr": "У парка троллейбус поворачивает направо.",
     "note": "sukti – suka: troleibusas suka (3-е лицо). Suku — я, sukame — мы."
    },
    {
     "q": "Ties šviesoforu sukite į kairę ir važiuokite ___.",
     "options": [
      "tiesiai",
      "tiesus",
      "tiesi"
     ],
     "answer": "tiesiai",
     "tr": "У светофора поверните налево и поезжайте прямо.",
     "note": "tiesus → tiesiai, как gražus → gražiai: как ехать? — наречие tiesiai (прямо). Tiesus, tiesi — прилагательное «прямой, прямая»."
    },
    {
     "q": "Ties ___ pasukite į dešinę.",
     "options": [
      "tiltu",
      "tilto",
      "tiltą"
     ],
     "answer": "tiltu",
     "tr": "У моста поверните направо.",
     "note": "ties + творительный: tiltas → ties tiltu. С prie было бы prie tilto."
    },
    {
     "q": "Centre jums reikia ___ į kitą autobusą.",
     "options": [
      "persėsti",
      "persėdate",
      "persėdo"
     ],
     "answer": "persėsti",
     "tr": "В центре вам нужно пересесть на другой автобус.",
     "note": "reikia + инфинитив: persėsti. Persėdate — «вы пересаживаетесь», persėdo — «пересел»."
    },
    {
     "q": "Autobuse reikia ___ bilietą.",
     "options": [
      "pažymėti",
      "pažymi",
      "pažymėjo"
     ],
     "answer": "pažymėti",
     "tr": "В автобусе нужно отметить билет.",
     "note": "reikia + инфинитив: pažymėti bilietą — отметить (пробить) билет."
    },
    {
     "q": "Šiandien man reikia ___ kortelę.",
     "options": [
      "papildyti",
      "papildau",
      "papildžiau"
     ],
     "answer": "papildyti",
     "tr": "Сегодня мне нужно пополнить карточку.",
     "note": "man reikia + инфинитив: papildyti. Papildau — пополняю, papildžiau — пополнил."
    },
    {
     "q": "Atsiprašau, kaip nueiti iki ___?",
     "options": [
      "turgaus",
      "turgų",
      "turguje"
     ],
     "answer": "turgaus",
     "tr": "Извините, как дойти до рынка?",
     "note": "iki + родительный: turgus → iki turgaus."
    },
    {
     "q": "Ar jūs lipate kitoje stotelėje? — ___",
     "options": [
      "Taip, lipu.",
      "Taip, lipate.",
      "Taip, lipa."
     ],
     "answer": "Taip, lipu.",
     "tr": "Вы выходите на следующей остановке? — Да, выхожу.",
     "note": "lipti – lipa: спросили «jūs lipate?», отвечаем о себе — aš lipu.",
     "prompt": "Что ответить?"
    },
    {
     "q": "Ваша остановка, а у двери стоит человек.",
     "options": [
      "Atsiprašau, norėčiau išlipti.",
      "Atsiprašau, norėčiau įlipti.",
      "Atsiprašau, kur yra stotelė?"
     ],
     "answer": "Atsiprašau, norėčiau išlipti.",
     "note": "Norėčiau išlipti — я хотел(а) бы выйти. Įlipti — войти (в транспорт).",
     "prompt": "Что сказать?",
     "lang": "ru"
    },
    {
     "q": "Kaip geriau ___ į Trakus: autobusu ar traukiniu?",
     "options": [
      "nuvažiuoti",
      "nueiti",
      "nuplaukti"
     ],
     "answer": "nuvažiuoti",
     "tr": "Как лучше доехать до Тракая: на автобусе или на поезде?",
     "note": "autobusu, traukiniu — значит, nuvažiuoti (доехать). Nueiti — дойти пешком, nuplaukti — доплыть."
    },
    {
     "q": "___ — Taip, važiuoja, įlipkite.",
     "options": [
      "Ar šis autobusas važiuoja į senamiestį?",
      "Koks autobusas važiuoja į senamiestį?",
      "Kiek kainuoja bilietas?"
     ],
     "answer": "Ar šis autobusas važiuoja į senamiestį?",
     "tr": "Этот автобус идёт в старый город? — Да, идёт, заходите.",
     "note": "«Taip» отвечает на вопрос с ar: Ar šis autobusas važiuoja…? Koks autobusas…? — какой автобус (номер).",
     "prompt": "О чём спросили?"
    },
    {
     "q": "В автобус вошёл контролёр.",
     "options": [
      "Prašom parodyti bilietus.",
      "Prašom papildyti kortelę.",
      "Norėčiau išlipti."
     ],
     "answer": "Prašom parodyti bilietus.",
     "note": "keleivių kontrolė — проверка билетов: контролёр просит показать билеты (parodyti — показать).",
     "prompt": "Что он скажет?",
     "lang": "ru"
    }
   ]
  },
  {
   "id": "u4-ar-zinai",
   "title": "Ar žinai, kada…? — косвенный вопрос",
   "subtitle": "4C · Nežinau, ar…; Prašom pasakyti, kiek…: вопросительное слово остаётся, ar — «ли».",
   "rule": "<p>Косвенный вопрос — вопрос внутри другого предложения: <i lang=\"lt\">Ar žinai, kada prasideda filmas? Nežinau, kur yra kasa. Gal žinote, kiek jam metų?</i></p><p>Вопросительное слово остаётся тем же (<i lang=\"lt\">kada, kur, iš kur, kiek, kiek laiko, kuo, kelintu, kelintą valandą</i>), порядок слов и время глагола — как в обычном вопросе. Перед вопросительным словом — запятая.</p><div class=\"table-wrap\"><table lang=\"lt\"><tr><th>Прямой вопрос</th><th>Косвенный вопрос</th></tr><tr><td>Kada važiuoja autobusas?</td><td>Ar žinai, kada važiuoja autobusas?</td></tr><tr><td>Kiek kainuoja kava?</td><td>Prašom pasakyti, kiek kainuoja kava.</td></tr><tr><td>Ar čia stotelė?</td><td>Nežinau, ar čia stotelė.</td></tr></table></div><p>Вопрос «да или нет» вводит <i lang=\"lt\">ar</i>. Оно стоит в начале придаточного, а русское «ли» — обычно после глагола: «не знаю, едет ли» = <i lang=\"lt\">nežinau, ar važiuoja</i>. Два <i lang=\"lt\">ar</i> в одном вопросе — нормально: <i lang=\"lt\">Ar žinote, ar …?</i></p><p><i lang=\"lt\">kad</i> («что») сообщает факт или мнение: <i lang=\"lt\">Manau, kad koncertas jau prasidėjo.</i> После <i lang=\"lt\">paklausti</i> — не <i lang=\"lt\">kad</i>, а <i lang=\"lt\">ar</i> (ли) или вопросительное слово: <i lang=\"lt\">Paklausk mamos, ar … / kada …</i></p><p>Ловушка: не «Nežinau, važiuoja ar autobusas» (русский порядок «едет ли»): <i lang=\"lt\">ar</i> («ли») — первое слово придаточного. Но <i lang=\"lt\">Nežinau, važiuoja ar ne</i> — правильно: здесь <i lang=\"lt\">ar</i> — «или».</p>",
   "items": [
    {
     "q": "Ar žinai, ___ vyksta paroda? — Šeštadienį ir sekmadienį.",
     "options": [
      "kada",
      "kur",
      "kiek"
     ],
     "answer": "kada",
     "tr": "Ты знаешь, когда проходит выставка? — В субботу и воскресенье.",
     "note": "Ответ — время (šeštadienį), значит, kada. Vykti здесь — «проходить»."
    },
    {
     "q": "Gal žinote, ___ yra muziejus? — Prie upės.",
     "options": [
      "kur",
      "kada",
      "kiek"
     ],
     "answer": "kur",
     "tr": "Вы не знаете, где находится музей? — У реки.",
     "note": "Ответ — место (prie upės), значит, kur. Gal žinote, … — вежливое «вы не знаете…?»."
    },
    {
     "q": "Ar žinai, ___ grįžo Jonas? — Iš Palangos.",
     "options": [
      "iš kur",
      "kur",
      "kada"
     ],
     "answer": "iš kur",
     "tr": "Ты знаешь, откуда вернулся Йонас? — Из Паланги.",
     "note": "Ответ «Iš Palangos» — откуда, значит, iš kur. Kur — где, куда."
    },
    {
     "q": "Ar žinai, ___ kambarių yra Tomo bute? — Trys.",
     "options": [
      "kiek",
      "kada",
      "kur"
     ],
     "answer": "kiek",
     "tr": "Ты знаешь, сколько комнат в квартире Томаса? — Три.",
     "note": "kiek + родительный: kiek kambarių? Ответ — число."
    },
    {
     "q": "Nežinau, ___ laiko trunka filmas.",
     "options": [
      "kiek",
      "kada",
      "kur"
     ],
     "answer": "kiek",
     "tr": "Не знаю, сколько времени длится фильм.",
     "note": "kiek laiko — сколько времени (laikas → laiko)."
    },
    {
     "q": "Ar žinai, ___ geriau važiuoti pas Agnę? — Troleibusu.",
     "options": [
      "kuo",
      "kur",
      "kiek"
     ],
     "answer": "kuo",
     "tr": "Ты знаешь, на чём лучше ехать к Агне? — На троллейбусе.",
     "note": "Ответ «Troleibusu» (творительный) — на вопрос kuo? — на чём?"
    },
    {
     "q": "Gal žinote, ___ autobusu važiuoti į zoologijos sodą? — Septynioliktu.",
     "options": [
      "kelintu",
      "kelintas",
      "kiek"
     ],
     "answer": "kelintu",
     "tr": "Вы не знаете, на каком автобусе ехать в зоопарк? — На семнадцатом.",
     "note": "kelintas → kelintu autobusu: вопросительное слово в том же падеже, что и autobusu (творительный). Kokiu autobusu? — тоже верно."
    },
    {
     "q": "Prašom pasakyti, ___ valandą prasideda ekskursija.",
     "options": [
      "kelintą",
      "kelinta",
      "kiek"
     ],
     "answer": "kelintą",
     "tr": "Скажите, пожалуйста, во сколько начинается экскурсия.",
     "note": "kelintas → kelintą valandą — в котором часу (винительный, как valandą). Kelinta valanda? — который час."
    },
    {
     "q": "Ar žinai, ___ Eglė moka vairuoti? — Taip, moka.",
     "options": [
      "ar",
      "kur",
      "kiek"
     ],
     "answer": "ar",
     "tr": "Ты знаешь, умеет ли Эгле водить машину? — Да, умеет.",
     "note": "Вопрос «да или нет» — с ar (русское «ли»): Ar žinai, ar Eglė moka vairuoti?"
    },
    {
     "q": "Ar žinote, ___ šiame viešbutyje yra baseinas? — Taip, yra.",
     "options": [
      "ar",
      "kur",
      "kiek"
     ],
     "answer": "ar",
     "tr": "Вы знаете, есть ли в этой гостинице бассейн? — Да, есть.",
     "note": "Ответ «Taip, yra» — значит, спрашивали «есть ли»: ar. Два ar в одном вопросе — нормально."
    },
    {
     "q": "___ — Antrame aukšte.",
     "options": [
      "Gal žinote, kur yra kavinė?",
      "Gal žinote, kada dirba kavinė?",
      "Gal žinote, kiek kainuoja kava?"
     ],
     "answer": "Gal žinote, kur yra kavinė?",
     "tr": "Вы не знаете, где кафе? — На втором этаже.",
     "note": "Ответ «Antrame aukšte» — место, значит, спросили kur.",
     "prompt": "О чём спросили?"
    },
    {
     "q": "Paklausk vairuotojo, ___ šis autobusas važiuoja pro ligoninę.",
     "options": [
      "ar",
      "kad",
      "ką"
     ],
     "answer": "ar",
     "tr": "Спроси водителя, идёт ли этот автобус мимо больницы.",
     "note": "После paklausti — ar (ли), не kad. Klausti ko? — vairuotojo (родительный)."
    },
    {
     "q": "Manau, ___ šiandien traukinys vėluoja.",
     "options": [
      "kad",
      "ar",
      "ką"
     ],
     "answer": "kad",
     "tr": "Думаю, что сегодня поезд опаздывает.",
     "note": "Manau, kad … — думаю, что…: kad сообщает мнение. Ar — «ли» в вопросе."
    },
    {
     "q": "Не знаю, работает ли сегодня почта.",
     "options": [
      "Nežinau, ar šiandien paštas dirba.",
      "Nežinau, dirba ar šiandien paštas.",
      "Nežinau, kada šiandien dirba paštas."
     ],
     "answer": "Nežinau, ar šiandien paštas dirba.",
     "note": "ar — первое слово придаточного: «работает ли» = ar … dirba. Kada — «когда», а не «ли».",
     "prompt": "Как это по-литовски?",
     "lang": "ru"
    },
    {
     "q": "Не знаю, вернулась ли Рута домой.",
     "options": [
      "Nežinau, ar Rūta grįžo namo.",
      "Nežinau, grįžo ar Rūta namo.",
      "Nežinau, kada Rūta grįžo namo."
     ],
     "answer": "Nežinau, ar Rūta grįžo namo.",
     "note": "«вернулась ли» = ar … grįžo: ar открывает придаточное, дальше обычный порядок слов. Kada — «когда».",
     "prompt": "Как это по-литовски?",
     "lang": "ru"
    }
   ]
  },
  {
   "id": "u4-busiu",
   "title": "Būsiu, būsi, bus — будущее время būti",
   "subtitle": "4D · Все лица būti в будущем, nebūsiu и «кого не будет»: Tomo nebus.",
   "rule": "<p>Повторение: сейчас — <i lang=\"lt\">esu, nėra</i> (1B), раньше — <i lang=\"lt\">buvau, nebuvo</i> (2B). Теперь будущее время <i lang=\"lt\">būti</i>:</p><div class=\"table-wrap\"><table lang=\"lt\"><tr><th></th><th>будущее</th><th>с отрицанием</th></tr><tr><td>aš</td><td>būsiu</td><td>nebūsiu</td></tr><tr><td>tu</td><td>būsi</td><td>nebūsi</td></tr><tr><td>jis, ji, jie, jos</td><td>bus</td><td>nebus</td></tr><tr><td>mes</td><td>būsime</td><td>nebūsime</td></tr><tr><td>jūs</td><td>būsite</td><td>nebūsite</td></tr></table></div><p>У «он, она, они» одна короткая форма <i lang=\"lt\">bus</i>: после <i lang=\"lt\">s</i> окончания нет, и «будет», и «будут» — <i lang=\"lt\">bus</i>. Отрицание пишется слитно: <i lang=\"lt\">nebūsiu</i>.</p><p><b>Слова будущего:</b> <i lang=\"lt\">rytoj</i> (завтра), <i lang=\"lt\">poryt</i> (послезавтра), <i lang=\"lt\">kitą savaitgalį, kitą savaitę, kitą mėnesį</i> (винительный), <i lang=\"lt\">kitais metais</i> (= <i lang=\"lt\">kitąmet</i>). <i lang=\"lt\">Šį vakarą</i> — «сегодня вечером»: подходит и к прошлому, и к будущему.</p><p><b>Кого не будет</b> — родительный + <i lang=\"lt\">nebus</i>, как с <i lang=\"lt\">nėra</i> и <i lang=\"lt\">nebuvo</i>: <i lang=\"lt\">Tomo nebus darbe</i> = <i lang=\"lt\">Tomas nebus darbe</i>, <i lang=\"lt\">manęs nebus namie</i> = <i lang=\"lt\">aš nebūsiu namie</i>.</p><p>Примеры: <i lang=\"lt\">Kitą savaitę būsiu Šiauliuose. Svečiai bus pas mus visą vakarą. Ar būsite vakare kavinėje? — Taip, būsime.</i> <i lang=\"lt\">Pas mus</i> — у нас: <i lang=\"lt\">pas</i> + винительный — и «к кому», и «у кого».</p><p><b>Как долго?</b> — тоже винительный: <i lang=\"lt\">dvi dienas, visą savaitę</i>; а <i lang=\"lt\">kitą savaitę</i> отвечает на «когда?».</p><p><b>Ловушка:</b> «буду работать» — не <i lang=\"lt\">būsiu</i> + инфинитив, а одно слово <i lang=\"lt\">dirbsiu</i> (следующий раздел). <i lang=\"lt\">Būti</i> в будущем — «где буду, каким буду, кого не будет».</p><p><b>Фразы о планах:</b> <i lang=\"lt\">Ką veiksi savaitgalį? Tai kokie planai? Gal eikime į kiną? — Mielai! Kur susitiksime?</i></p>",
   "items": [
    {
     "type": "match",
     "pairs": [
      [
       "kitą savaitgalį",
       "в следующие выходные"
      ],
      [
       "kitą savaitę",
       "на следующей неделе"
      ],
      [
       "kitą mėnesį",
       "в следующем месяце"
      ],
      [
       "kitais metais",
       "в следующем году"
      ],
      [
       "šį vakarą",
       "сегодня вечером"
      ]
     ],
     "prompt": "Когда?",
     "note": "kitą savaitę, kitą mėnesį — винительный; kitais metais = kitąmet."
    },
    {
     "type": "match",
     "pairs": [
      [
       "Ką veiksi savaitgalį?",
       "Что будешь делать в выходные?"
      ],
      [
       "Tai kokie planai?",
       "Ну, какие планы?"
      ],
      [
       "Gal eikime į kiną?",
       "Может, пойдём в кино?"
      ],
      [
       "Mielai!",
       "С удовольствием!"
      ],
      [
       "Kur susitiksime?",
       "Где встретимся?"
      ]
     ],
     "prompt": "Планы"
    },
    {
     "q": "Poryt mes visi ___ Trakuose.",
     "options": [
      "būsime",
      "būsite",
      "bus"
     ],
     "answer": "būsime",
     "tr": "Послезавтра мы все будем в Тракае.",
     "note": "būti → būsime: mes → -sime. Būsite — это jūs, bus — он, она, они."
    },
    {
     "q": "Jūs kitą savaitę ___ Kaune ar Klaipėdoje?",
     "options": [
      "būsite",
      "būsime",
      "būsi"
     ],
     "answer": "būsite",
     "tr": "Вы на следующей неделе будете в Каунасе или в Клайпеде?",
     "note": "būti → būsite: jūs → -site. Būsime — это mes, būsi — tu."
    },
    {
     "q": "Vaikai visą savaitgalį ___ pas senelius.",
     "options": [
      "bus",
      "būsime",
      "būsite"
     ],
     "answer": "bus",
     "tr": "Дети все выходные будут у бабушки с дедушкой.",
     "note": "būti → bus: vaikai = jie, а у «они» та же форма, что у «он»."
    },
    {
     "q": "Tu šį vakarą ___ pas draugę?",
     "options": [
      "būsi",
      "būsiu",
      "bus"
     ],
     "answer": "būsi",
     "tr": "Ты сегодня вечером будешь у подруги?",
     "note": "būti → būsi: tu → -si. Būsiu — это aš, bus — он, она, они."
    },
    {
     "q": "Visą liepą aš ___ Graikijoje.",
     "options": [
      "būsiu",
      "būsi",
      "bus"
     ],
     "answer": "būsiu",
     "tr": "Весь июль я буду в Греции.",
     "note": "būti → būsiu: aš → -siu. Būsi — это tu, bus — он, она, они."
    },
    {
     "q": "Kitą mėnesį Lina ___ komandiruotėje Berlyne.",
     "options": [
      "bus",
      "būsi",
      "būsiu"
     ],
     "answer": "bus",
     "tr": "В следующем месяце Лина будет в командировке в Берлине.",
     "note": "būti → bus: Lina = ji, после s окончания нет."
    },
    {
     "q": "Kitą savaitę ___ nebus Vilniuje.",
     "options": [
      "mūsų",
      "mes",
      "mums"
     ],
     "answer": "mūsų",
     "tr": "На следующей неделе нас не будет в Вильнюсе.",
     "note": "Кого не будет? — родительный: mes → mūsų nebus (= mes nebūsime). С mes нужен nebūsime, а не nebus."
    },
    {
     "q": "Poryt manęs ___ mieste.",
     "options": [
      "nebus",
      "nebūsiu",
      "nebuvo"
     ],
     "answer": "nebus",
     "tr": "Послезавтра меня не будет в городе.",
     "note": "būti → nebus: после родительного manęs глагол в 3-м лице, как manęs nėra. Nebuvo — прошедшее, а poryt — послезавтра."
    },
    {
     "q": "Šeštadienį mes ___ namie, važiuosime prie ežero.",
     "options": [
      "nebūsime",
      "nebus",
      "nebūsite"
     ],
     "answer": "nebūsime",
     "tr": "В субботу мы не будем дома, поедем на озеро.",
     "note": "būti → nebūsime: подлежащее mes, отрицание слитно: ne + būsime."
    },
    {
     "q": "Kur jūs ___ poryt? — Pas tėvus kaime.",
     "options": [
      "būsite",
      "buvote",
      "būsime"
     ],
     "answer": "būsite",
     "tr": "Где вы будете послезавтра? — У родителей в деревне.",
     "note": "būti → būsite: poryt — послезавтра, значит, будущее; jūs → -site. Buvote — прошедшее."
    },
    {
     "q": "Užvakar Eglė su draugėmis ___ Rygoje.",
     "options": [
      "buvo",
      "bus",
      "yra"
     ],
     "answer": "buvo",
     "tr": "Позавчера Эгле с подругами была в Риге.",
     "note": "būti → buvo: užvakar — позавчера, значит, прошедшее. Bus — будет, yra — есть сейчас."
    },
    {
     "q": "Kitą savaitgalį aš ___ Druskininkuose.",
     "options": [
      "būsiu",
      "buvau",
      "būsi"
     ],
     "answer": "būsiu",
     "tr": "В следующие выходные я буду в Друскининкае.",
     "note": "būti → būsiu: kitą savaitgalį — в следующие выходные, значит, будущее. Buvau — прошедшее, būsi — tu."
    },
    {
     "q": "Ar būsi kitą šeštadienį koncerte? — ___",
     "options": [
      "Taip, būsiu.",
      "Taip, būsi.",
      "Taip, buvau."
     ],
     "answer": "Taip, būsiu.",
     "tr": "Ты будешь в следующую субботу на концерте? — Да, буду.",
     "note": "Спрашивают tu būsi — отвечаем aš būsiu. Buvau — прошедшее, а суббота следующая.",
     "prompt": "Что ответить?"
    },
    {
     "q": "Где вы будете в субботу?",
     "options": [
      "Kur būsite šeštadienį?",
      "Kur buvote šeštadienį?",
      "Kur būsime šeštadienį?"
     ],
     "answer": "Kur būsite šeštadienį?",
     "note": "«Вы будете» — jūs būsite. Buvote — вы были, būsime — мы будем.",
     "prompt": "Как это по-литовски?",
     "lang": "ru"
    },
    {
     "q": "Kiek dienų būsite Nidoje? — ___",
     "options": [
      "Tris dienas.",
      "Kitą savaitę.",
      "Trečią dieną."
     ],
     "answer": "Tris dienas.",
     "tr": "Сколько дней вы будете в Ниде? — Три дня.",
     "note": "Kiek dienų? — сколько дней: tris dienas (винительный). Kitą savaitę отвечает на Kada?, trečią dieną — на Kelintą dieną?",
     "prompt": "Что ответить?"
    },
    {
     "q": "Gal sekmadienį važiuokime prie ežero? — ___",
     "options": [
      "Mielai! Sekmadienį bus šilta.",
      "Ačiū, ir tau gero sekmadienio!",
      "Taip, sekmadienį buvau namie."
     ],
     "answer": "Mielai! Sekmadienį bus šilta.",
     "tr": "Может, в воскресенье поедем на озеро? — С удовольствием! В воскресенье будет тепло.",
     "note": "На предложение Gal važiuokime …? соглашаются: Mielai! «Ir tau gero sekmadienio» — ответ на пожелание, а buvau — о прошлом.",
     "prompt": "Что ответить?"
    },
    {
     "q": "___ — Mielai! O koks filmas?",
     "options": [
      "Gal šį vakarą eikime į kiną?",
      "Kur susitiksime šį vakarą?",
      "Kelintą valandą prasideda filmas?"
     ],
     "answer": "Gal šį vakarą eikime į kiną?",
     "tr": "Может, сегодня вечером пойдём в кино? — С удовольствием! А какой фильм?",
     "note": "Mielai! — согласие на предложение (Gal eikime …?), а O koks filmas? — встречный вопрос. На Kur? и Kelintą valandą? отвечают местом и часом.",
     "prompt": "О чём спросили?"
    },
    {
     "q": "Penktadienį eikime į parką! — O kas ten bus? — ___",
     "options": [
      "Džiazo koncertas.",
      "Prie įėjimo.",
      "Pusę aštuntos."
     ],
     "answer": "Džiazo koncertas.",
     "tr": "Давай в пятницу пойдём в парк! — А что там будет? — Джазовый концерт.",
     "note": "O kas ten bus? — «а что там будет?»: отвечают событием в именительном (koncertas, paroda). Prie įėjimo — ответ на Kur?, pusę aštuntos — на Kelintą valandą?",
     "prompt": "Что дальше?"
    },
    {
     "q": "Kur susitiksime šeštadienį? — ___",
     "options": [
      "Kavinėje prie turgaus.",
      "Į kavinę prie turgaus.",
      "Dešimtą valandą ryto."
     ],
     "answer": "Kavinėje prie turgaus.",
     "tr": "Где встретимся в субботу? — В кафе у рынка.",
     "note": "Kur susitiksime? — где: местный падеж kavinėje (и prie + родительный: prie turgaus). Į kavinę — куда?, dešimtą valandą — ответ на Kelintą valandą?",
     "prompt": "Что ответить?"
    },
    {
     "q": "___ — Prie įėjimo į kino teatrą.",
     "options": [
      "Kur susitiksime?",
      "Kada susitiksime?",
      "Ką veiksime vakare?"
     ],
     "answer": "Kur susitiksime?",
     "tr": "Где встретимся? — У входа в кинотеатр.",
     "note": "Prie įėjimo — «у входа» (prie + родительный): место, ответ на Kur? На Kada? ответили бы днём или часом, на Ką veiksime? — глаголом.",
     "prompt": "О чём спросили?"
    },
    {
     "q": "Kelintą valandą susitinkame? — ___",
     "options": [
      "Septintą, prie pašto.",
      "Septintu autobusu.",
      "Septynias valandas."
     ],
     "answer": "Septintą, prie pašto.",
     "tr": "Во сколько встречаемся? — В семь, у почты.",
     "note": "Kelintą valandą? — порядковое в винительном: septintą. Septintu autobusu — «на седьмом автобусе» (Kuo?), septynias valandas — «семь часов» (Kiek laiko?).",
     "prompt": "Что ответить?"
    }
   ]
  },
  {
   "id": "u4-dirbsiu",
   "title": "Dirbsiu, važiuosime, grįš — будущее время",
   "subtitle": "4D · Все лица от инфинитива: pirksiu, grįšiu, atostogausiu; «буду работать» — dirbsiu.",
   "rule": "<p><b>Будущее время</b> (<i lang=\"lt\">būsimasis laikas</i>) строится от инфинитива: убираем <i lang=\"lt\">-ti</i> и добавляем <i lang=\"lt\">-siu, -si, -s, -sime, -site</i>. Как повелительное (<i lang=\"lt\">pirk</i>, 2B) и условное (<i lang=\"lt\">pirkčiau</i>, 3C), а не от настоящего: <i lang=\"lt\">pirkti (perka) → pirksiu, eiti (eina) → eisiu, norėti (nori) → norėsiu</i>.</p><div class=\"table-wrap\"><table lang=\"lt\"><tr><th></th><th>dirbti</th><th>važiuoti</th><th>valgyti</th></tr><tr><td>aš</td><td>dirbsiu</td><td>važiuosiu</td><td>valgysiu</td></tr><tr><td>tu</td><td>dirbsi</td><td>važiuosi</td><td>valgysi</td></tr><tr><td>jis, ji, jie, jos</td><td>dirbs</td><td>važiuos</td><td>valgys</td></tr><tr><td>mes</td><td>dirbsime</td><td>važiuosime</td><td>valgysime</td></tr><tr><td>jūs</td><td>dirbsite</td><td>važiuosite</td><td>valgysite</td></tr></table></div><p>Суффикс остаётся: <i lang=\"lt\">atostogauti → atostogausiu, vėluoti → vėluosiu, žiūrėti → žiūrėsiu, paskambinti → paskambinsiu</i>.</p><p><b>Встреча с s</b> (загадки урока): <i lang=\"lt\">s, z + s → s</i>: <i lang=\"lt\">siųsti → siųsiu, kviesti → kviesiu, skristi → skrisiu, megzti → megsiu</i>; <i lang=\"lt\">š, ž + s → š</i>: <i lang=\"lt\">nešti → nešiu, vežti → vešiu, grįžti → grįšiu</i>.</p><p>3-е лицо — без окончания и одно для ед. и мн. числа: <i lang=\"lt\">jis grįš, jie grįš</i>.</p><p><b>Ловушки:</b> «буду работать» — одно слово <i lang=\"lt\">dirbsiu</i>, без <i lang=\"lt\">būsiu</i>. Как и прошедшее, будущее переводится и «буду делать», и «сделаю»: <i lang=\"lt\">pirksiu</i> — «буду покупать» или «куплю». О плане можно сказать и настоящим, как по-русски: <i lang=\"lt\">Rytoj važiuoju į Kauną.</i> После <i lang=\"lt\">jei</i> — тоже будущее: <i lang=\"lt\">Jei bus šilta, važiuosime prie ežero.</i></p>",
   "items": [
    {
     "type": "match",
     "pairs": [
      [
       "grįšiu",
       "я вернусь"
      ],
      [
       "siųsi",
       "ты отправишь"
      ],
      [
       "neš",
       "понесёт, понесут"
      ],
      [
       "megsime",
       "мы свяжем"
      ],
      [
       "skrisite",
       "вы полетите"
      ]
     ],
     "prompt": "Хитрые основы",
     "note": "grįžti → grįš-, siųsti → siųs-, nešti → neš-, megzti → megs-, skristi → skris-: согласный основы сливается с s."
    },
    {
     "type": "match",
     "pairs": [
      [
       "atostogausiu",
       "я буду в отпуске"
      ],
      [
       "vėluosi",
       "ты опоздаешь"
      ],
      [
       "valgysime",
       "мы будем есть"
      ],
      [
       "žiūrės",
       "будет (будут) смотреть"
      ],
      [
       "keliausite",
       "вы будете путешествовать"
      ]
     ],
     "prompt": "Глаголы с суффиксом",
     "note": "Суффикс остаётся: -auti → -aus-, -uoti → -uos-, -yti → -ys-, -ėti → -ės-."
    },
    {
     "q": "Poryt aš ___ močiutei.",
     "options": [
      "paskambinsiu",
      "paskambinsi",
      "paskambins"
     ],
     "answer": "paskambinsiu",
     "tr": "Послезавтра я позвоню бабушке.",
     "note": "paskambinti → paskambinsiu: aš → -siu. Paskambinsi — это tu, paskambins — он, она, они."
    },
    {
     "q": "Kitą savaitgalį mes ___ dviračiais į Kernavę.",
     "options": [
      "važiuosime",
      "važiuosite",
      "važiuos"
     ],
     "answer": "važiuosime",
     "tr": "В следующие выходные мы поедем на велосипедах в Кернаве.",
     "note": "važiuoti → važiuosime: mes → -sime. Važiuosite — это jūs."
    },
    {
     "q": "Rūta kitais metais ___ Kaune.",
     "options": [
      "studijuos",
      "studijuosi",
      "studijuosiu"
     ],
     "answer": "studijuos",
     "tr": "Рута в следующем году будет учиться в Каунасе.",
     "note": "studijuoti → studijuos: Rūta = ji, 3-е лицо без окончания."
    },
    {
     "q": "Tu rytoj ___ vakarienę?",
     "options": [
      "gaminsi",
      "gaminsiu",
      "gamins"
     ],
     "answer": "gaminsi",
     "tr": "Ты завтра будешь готовить ужин?",
     "note": "gaminti → gaminsi: tu → -si. Gaminsiu — это aš."
    },
    {
     "q": "Jūs šeštadienį ___ tenisą?",
     "options": [
      "žaisite",
      "žaisime",
      "žais"
     ],
     "answer": "žaisite",
     "tr": "Вы в субботу будете играть в теннис?",
     "note": "žaisti → žaisite: s основы и s окончания сливаются (žais- + -site). Jūs → -site, mes → -sime."
    },
    {
     "q": "Kaimynai kitą vasarą ___ naują namą.",
     "options": [
      "statys",
      "statysime",
      "statysi"
     ],
     "answer": "statys",
     "tr": "Соседи следующим летом будут строить новый дом.",
     "note": "statyti → statys: kaimynai = jie, у «они» та же форма, что у «он»."
    },
    {
     "q": "Rytoj aš ___ mamai dovaną.",
     "options": [
      "pirksiu",
      "perksiu",
      "pirkau"
     ],
     "answer": "pirksiu",
     "tr": "Завтра я буду покупать маме подарок.",
     "note": "pirkti → pirksiu: от инфинитива, а не от perka. Pirkau — прошедшее."
    },
    {
     "q": "Poryt Tomas ___ iš Rygos.",
     "options": [
      "grįš",
      "grįžs",
      "grįžo",
      "grįši"
     ],
     "answer": "grįš",
     "tr": "Послезавтра Томас вернётся из Риги.",
     "note": "grįžti → grįš: ž + s → š. Grįžo — прошедшее, grįši — это tu."
    },
    {
     "q": "Kitą savaitę aš ___ tau knygą paštu.",
     "options": [
      "išsiųsiu",
      "išsiųs",
      "išsiunčiau"
     ],
     "answer": "išsiųsiu",
     "tr": "На следующей неделе я отправлю тебе книгу почтой.",
     "note": "išsiųsti → išsiųsiu: s + s → s. Išsiųs — это он, они; išsiunčiau — прошедшее."
    },
    {
     "q": "Kitą mėnesį senelė ___ man šiltą šaliką.",
     "options": [
      "megs",
      "megzs",
      "mezgė",
      "megsi"
     ],
     "answer": "megs",
     "tr": "В следующем месяце бабушка будет вязать мне тёплый шарф.",
     "note": "megzti → megs: z + s → s. Mezgė — прошедшее, megsi — это tu."
    },
    {
     "q": "Rytoj tėtis ___ vaikus į mokyklą.",
     "options": [
      "veš",
      "vežs",
      "vežė",
      "veši"
     ],
     "answer": "veš",
     "tr": "Завтра папа повезёт детей в школу.",
     "note": "vežti → veš: ž + s → š. Vežė — прошедшее, veši — это tu."
    },
    {
     "q": "Kitą rudenį Jonas ___ Italijoje.",
     "options": [
      "atostogaus",
      "atostogavs",
      "atostogavo",
      "atostogausi"
     ],
     "answer": "atostogaus",
     "tr": "Следующей осенью Йонас будет отдыхать в Италии.",
     "note": "atostogauti → atostogaus: суффикс -au- остаётся. Atostogavo — прошедшее, atostogausi — это tu."
    },
    {
     "q": "Kitą pirmadienį Ieva ___ į banką.",
     "options": [
      "eis",
      "eins",
      "ėjo"
     ],
     "answer": "eis",
     "tr": "В следующий понедельник Иева пойдёт в банк.",
     "note": "eiti → eis: от инфинитива, а не от eina. Ėjo — прошедшее."
    },
    {
     "q": "На следующей неделе я буду работать дома.",
     "options": [
      "Kitą savaitę dirbsiu namie.",
      "Kitą savaitę būsiu dirbti namie.",
      "Kitą savaitę dirbau namie."
     ],
     "answer": "Kitą savaitę dirbsiu namie.",
     "note": "«Буду работать» — одно слово: dirbti → dirbsiu. Būsiu + инфинитив — так не говорят; dirbau — прошедшее.",
     "prompt": "Как это по-литовски?",
     "lang": "ru"
    },
    {
     "q": "Летом дети будут жить у бабушки.",
     "options": [
      "Vasarą vaikai gyvens pas močiutę.",
      "Vasarą vaikai bus gyventi pas močiutę.",
      "Vasarą vaikai gyveno pas močiutę."
     ],
     "answer": "Vasarą vaikai gyvens pas močiutę.",
     "note": "«Будут жить» — одно слово: gyventi → gyvens. Bus gyventi — так не говорят; gyveno — прошедшее.",
     "prompt": "Как это по-литовски?",
     "lang": "ru"
    },
    {
     "q": "Jei rytoj bus saulėta, mes ___ į parką.",
     "options": [
      "eisime",
      "ėjome",
      "eisite"
     ],
     "answer": "eisime",
     "tr": "Если завтра будет солнечно, мы пойдём в парк.",
     "note": "eiti → eisime: после jei … bus и вторая часть в будущем. Ėjome — прошедшее, eisite — это jūs."
    },
    {
     "q": "___ paskambinsi vakare? — Broliui.",
     "options": [
      "Kam",
      "Ką",
      "Ko"
     ],
     "answer": "Kam",
     "tr": "Кому позвонишь вечером? — Брату.",
     "note": "kas → kam: paskambinti kam? — дательный, ответ broliui. Ką — винительный, ko — родительный.",
     "prompt": "Какой вопрос?"
    },
    {
     "q": "___ važiuosite vasarą? — Į Kroatiją.",
     "options": [
      "Kur",
      "Iš kur",
      "Kiek"
     ],
     "answer": "Kur",
     "tr": "Куда поедете летом? — В Хорватию.",
     "note": "Kur — и «где», и «куда»: ответ į Kroatiją. Iš kur — откуда, kiek — сколько.",
     "prompt": "Какой вопрос?"
    },
    {
     "q": "Ką veiksi rytoj vakare? — ___",
     "options": [
      "Eisiu į baseiną.",
      "Vakar buvau namie.",
      "Mielai, ačiū!"
     ],
     "answer": "Eisiu į baseiną.",
     "tr": "Что будешь делать завтра вечером? — Пойду в бассейн.",
     "note": "Вопрос в будущем (veikti → veiksi), ответ тоже: eiti → eisiu. Vakar buvau — о прошлом, Mielai — ответ на приглашение.",
     "prompt": "Что ответить?"
    },
    {
     "q": "Atsiprašau, ar lipsite? — ___",
     "options": [
      "Ne, bet praleisiu.",
      "Ne, bet praleidau.",
      "Taip, išlipau."
     ],
     "answer": "Ne, bet praleisiu.",
     "tr": "Извините, вы будете выходить? — Нет, но пропущу.",
     "note": "В транспорте: Ar lipsite? — вы будете выходить? Ответ в будущем: praleisti → praleisiu (пропущу). Praleidau, išlipau — прошедшее.",
     "prompt": "Что ответить?"
    }
   ]
  },
  {
   "id": "u4-menesiai",
   "title": "Sausis, liepą, liepos penktą — в каком месяце, какого числа",
   "subtitle": "4D · Двенадцать месяцев; в июле — liepą или liepos mėnesį; число: liepos penkta и liepos penktą.",
   "rule": "<p>У месяца три нужные формы: <b>Kas?</b> — какой месяц, <b>Ko?</b> — в дате и перед <i lang=\"lt\">mėnesį</i>, <b>Kada?</b> — в каком месяце.</p><div class=\"table-wrap\"><table lang=\"lt\"><tr><th>Kas?</th><th>Ko?</th><th>Kada?</th></tr><tr><td>sausis</td><td>sausio</td><td>sausį</td></tr><tr><td>vasaris</td><td>vasario</td><td>vasarį</td></tr><tr><td>kovas</td><td>kovo</td><td>kovą</td></tr><tr><td>balandis</td><td>balandžio</td><td>balandį</td></tr><tr><td>gegužė</td><td>gegužės</td><td>gegužę</td></tr><tr><td>birželis</td><td>birželio</td><td>birželį</td></tr><tr><td>liepa</td><td>liepos</td><td>liepą</td></tr><tr><td>rugpjūtis</td><td>rugpjūčio</td><td>rugpjūtį</td></tr><tr><td>rugsėjis</td><td>rugsėjo</td><td>rugsėjį</td></tr><tr><td>spalis</td><td>spalio</td><td>spalį</td></tr><tr><td>lapkritis</td><td>lapkričio</td><td>lapkritį</td></tr><tr><td>gruodis</td><td>gruodžio</td><td>gruodį</td></tr></table></div><p>В родительном <i lang=\"lt\">d → dž, t → č</i>: <i lang=\"lt\">balandžio, gruodžio, rugpjūčio, lapkričio</i>. <i lang=\"lt\">Gegužė</i> и <i lang=\"lt\">liepa</i> — женского рода.</p><p><b>В каком месяце?</b> — <i lang=\"lt\">liepą</i> или <i lang=\"lt\">liepos mėnesį</i>: одно и то же. Перед <i lang=\"lt\">mėnesį</i> — родительный.</p><p><b>Число:</b> месяц в родительном + порядковое женского рода (<i lang=\"lt\">diena</i> — ж. р.). <i lang=\"lt\">Kelinta šiandien diena? — Liepos penkta.</i> <i lang=\"lt\">Kada? — Liepos penktą (dieną).</i> Как по-русски: «пятое июля» — <i lang=\"lt\">penkta</i>, «пятого июля» — <i lang=\"lt\">penktą</i>.</p><p>Порядковые: <i lang=\"lt\">pirma, antra, trečia, ketvirta, penkta…</i>; 11–19 — на <i lang=\"lt\">-likta</i>; <i lang=\"lt\">dvidešimta, trisdešimta</i>. В составных меняется только последнее слово: <i lang=\"lt\">dvidešimt pirma → dvidešimt pirmą</i>.</p><p><b>Ловушки:</b> <i lang=\"lt\">rugpjūtis</i> — август, <i lang=\"lt\">rugsėjis</i> — сентябрь; <i lang=\"lt\">spalis</i> — октябрь, <i lang=\"lt\">lapkritis</i> — ноябрь. «Первое мая» — <i lang=\"lt\">gegužės pirma</i>, не <i lang=\"lt\">pirmas</i>.</p>",
   "items": [
    {
     "type": "match",
     "pairs": [
      [
       "sausis",
       "январь"
      ],
      [
       "kovas",
       "март"
      ],
      [
       "gegužė",
       "май"
      ],
      [
       "liepa",
       "июль"
      ],
      [
       "rugsėjis",
       "сентябрь"
      ],
      [
       "lapkritis",
       "ноябрь"
      ]
     ],
     "prompt": "Месяцы"
    },
    {
     "type": "match",
     "pairs": [
      [
       "vasarį",
       "в феврале"
      ],
      [
       "balandį",
       "в апреле"
      ],
      [
       "birželį",
       "в июне"
      ],
      [
       "rugpjūtį",
       "в августе"
      ],
      [
       "spalį",
       "в октябре"
      ],
      [
       "gruodį",
       "в декабре"
      ]
     ],
     "prompt": "Kada? — в каком месяце",
     "note": "Kada? — винительный без предлога: vasaris → vasarį, gruodis → gruodį."
    },
    {
     "q": "Kuris mėnuo yra tarp rugsėjo ir lapkričio? — ___.",
     "options": [
      "Spalis",
      "Rugpjūtis",
      "Gruodis"
     ],
     "answer": "Spalis",
     "tr": "Какой месяц между сентябрём и ноябрём? — Октябрь.",
     "note": "rugsėjis — сентябрь, spalis — октябрь, lapkritis — ноябрь. Rugpjūtis — август, gruodis — декабрь."
    },
    {
     "q": "август",
     "options": [
      "rugpjūtis",
      "rugsėjis",
      "birželis"
     ],
     "answer": "rugpjūtis",
     "note": "rugpjūtis — август (rugiai + pjūtis: жатва ржи), rugsėjis — сентябрь (rugiai + sėja: сев ржи), birželis — июнь.",
     "prompt": "Как это по-литовски?",
     "lang": "ru"
    },
    {
     "q": "Koks dabar mėnuo? — ___.",
     "options": [
      "Vasaris",
      "Vasarį",
      "Vasario"
     ],
     "answer": "Vasaris",
     "tr": "Какой сейчас месяц? — Февраль.",
     "note": "Koks mėnuo? — именительный: vasaris. Vasarį — «в феврале», vasario — «февраля»."
    },
    {
     "q": "___ važiuosime pas draugus į Rygą.",
     "options": [
      "Gegužę",
      "Gegužę mėnesį",
      "Gegužė"
     ],
     "answer": "Gegužę",
     "tr": "В мае поедем к друзьям в Ригу.",
     "note": "Kada? — винительный: gegužė → gegužę, или родительный + mėnesį: gegužės mėnesį. Gegužę mėnesį — ошибка: перед mėnesį нужен родительный."
    },
    {
     "q": "Mano brolis grįš iš Airijos ___.",
     "options": [
      "sausį",
      "sausį mėnesį",
      "sausis"
     ],
     "answer": "sausį",
     "tr": "Мой брат вернётся из Ирландии в январе.",
     "note": "Kada? — винительный: sausis → sausį. Можно и sausio mėnesį, но не sausį mėnesį: перед mėnesį — родительный."
    },
    {
     "q": "Naują darbą pradėsiu ___.",
     "options": [
      "kovą",
      "kovą mėnesį",
      "kovas"
     ],
     "answer": "kovą",
     "tr": "Новую работу я начну в марте.",
     "note": "Kada? — винительный: kovas → kovą (или kovo mėnesį). Kovą mėnesį — ошибка: перед mėnesį нужен родительный; kovas — «март», а не «в марте»."
    },
    {
     "q": "Šiais metais atostogausiu ___ mėnesį.",
     "options": [
      "balandžio",
      "balandį",
      "balandis"
     ],
     "answer": "balandžio",
     "tr": "В этом году я буду в отпуске в апреле.",
     "note": "Перед mėnesį — родительный: balandis → balandžio (d → dž). Без mėnesį было бы balandį."
    },
    {
     "q": "Butą remontuosime ___ mėnesį.",
     "options": [
      "lapkričio",
      "lapkritį",
      "lapkritis"
     ],
     "answer": "lapkričio",
     "tr": "Квартиру будем ремонтировать в ноябре.",
     "note": "Перед mėnesį — родительный: lapkritis → lapkričio (t → č)."
    },
    {
     "q": "Šiandien rugsėjo ___, o rytoj jau trylikta.",
     "options": [
      "dvylikta",
      "dvyliktą",
      "dvylika"
     ],
     "answer": "dvylikta",
     "tr": "Сегодня двенадцатое сентября, а завтра уже тринадцатое.",
     "note": "Какое число? — именительный женского рода: dvylikta (diena), как и trylikta. Dvyliktą — «двенадцатого», dvylika — «двенадцать»."
    },
    {
     "q": "Susitiksime birželio ___ dieną.",
     "options": [
      "dešimtą",
      "dešimta",
      "dešimt"
     ],
     "answer": "dešimtą",
     "tr": "Встретимся десятого июня.",
     "note": "Kada? — винительный: dešimta → dešimtą (dieną). Dešimt — число «десять»."
    },
    {
     "q": "Kada grįšite? — Rugpjūčio ___.",
     "options": [
      "dvidešimt antrą",
      "dvidešimtą antrą",
      "dvidešimt du"
     ],
     "answer": "dvidešimt antrą",
     "tr": "Когда вы вернётесь? — Двадцать второго августа.",
     "note": "В составном порядковом меняется только последнее слово: dvidešimt antra → dvidešimt antrą. Dvidešimt du — «двадцать два»."
    },
    {
     "q": "Koncertas parke bus ___ dvidešimt pirmą.",
     "options": [
      "liepos",
      "liepą",
      "liepa"
     ],
     "answer": "liepos",
     "tr": "Концерт в парке будет двадцать первого июля.",
     "note": "В дате месяц стоит в родительном: liepa → liepos, а число — порядковое: dvidešimt pirmą."
    },
    {
     "q": "Сегодня третье ноября.",
     "options": [
      "Šiandien lapkričio trečia.",
      "Šiandien lapkričio trečią.",
      "Šiandien lapkritį trečia."
     ],
     "answer": "Šiandien lapkričio trečia.",
     "note": "«Третье ноября» (какое число?) — месяц в родительном + именительный: lapkričio trečia. Trečią — «третьего».",
     "prompt": "Как это по-литовски?",
     "lang": "ru"
    },
    {
     "q": "Мы приедем девятого мая.",
     "options": [
      "Atvažiuosime gegužės devintą.",
      "Atvažiuosime gegužės devinta.",
      "Atvažiuosime gegužę devintą."
     ],
     "answer": "Atvažiuosime gegužės devintą.",
     "note": "«Девятого мая» (когда?) — месяц в родительном, число в винительном: gegužės devintą.",
     "prompt": "Как это по-литовски?",
     "lang": "ru"
    },
    {
     "q": "Kas netinka? Mėnesiai:",
     "options": [
      "vasaris",
      "spalis",
      "liepa",
      "vasara"
     ],
     "answer": "vasara",
     "tr": "Что не подходит? Месяцы:",
     "note": "Vasara — лето, время года, а не месяц. Не путай: vasaris — февраль, vasara — лето.",
     "prompt": "Лишнее слово"
    }
   ]
  },
  {
   "id": "u4-priesdeliai",
   "title": "Ateiti, išeiti, nueiti — приставки движения",
   "subtitle": "4D · at- — прийти, iš- — уйти, nu- — сходить: eiti, važiuoti, skristi, vykti.",
   "rule": "<p>Приставка меняет направление, а формы остаются как у глагола без приставки: <i lang=\"lt\">eina → ateina, ėjo → atėjo, eis → ateis; skrenda → atskrenda; vyksta → išvyksta</i>.</p><div class=\"table-wrap\"><table lang=\"lt\"><tr><th></th><th>куда</th><th>глаголы</th></tr><tr><td>at-</td><td>прибытие к цели или к кому-то (как при-); чаще всего — туда, где говорящий или собеседник</td><td>ateiti (прийти), atvažiuoti (приехать), atskristi (прилететь), atvykti (прибыть)</td></tr><tr><td>iš-</td><td>изнутри наружу, отъезд</td><td>išeiti (уйти, выйти), išvažiuoti (уехать, выехать), išskristi (вылететь), išvykti (отправиться)</td></tr><tr><td>nu-</td><td>туда, до цели</td><td>nueiti (сходить, дойти), nuvažiuoti (съездить, доехать), nuskristi (слетать), nuvykti (добраться)</td></tr></table></div><ul><li><b>at-</b>: <i lang=\"lt\">Rytoj atvažiuosiu pas tave. Traukinys atvyksta.</i></li><li><b>iš-</b>: <i lang=\"lt\">išeiti iš namų, autobusas išvyksta.</i></li><li><b>nu-</b>: <i lang=\"lt\">nueiti į paštą, nuvažiuoti į Trakus.</i></li></ul><p>Те же приставки — и у других глаголов движения урока: <i lang=\"lt\">plaukti, bėgti, skubėti</i>.</p><p><b>Ловушка:</b> все три приставки бывают с <i lang=\"lt\">į</i> + винительный, поэтому решает другое: где говорящий и уходит ли человек. Русская приставка не всегда подсказывает литовскую: «уйти» и «выйти» — одно <i lang=\"lt\">išeiti</i>, «сходить» и «дойти» — одно <i lang=\"lt\">nueiti</i>.</p><p>Не путай: <i lang=\"lt\">at-</i> в <i lang=\"lt\">atidaryti</i> (3A) — другое значение; с другими глаголами <i lang=\"lt\">nu-</i> часто просто завершает действие: <i lang=\"lt\">nupirkti</i> — купить.</p>",
   "items": [
    {
     "type": "match",
     "pairs": [
      [
       "ateiti",
       "прийти"
      ],
      [
       "išeiti",
       "уйти, выйти"
      ],
      [
       "nueiti",
       "сходить, дойти"
      ],
      [
       "atvažiuoti",
       "приехать"
      ],
      [
       "išvažiuoti",
       "уехать, выехать"
      ]
     ],
     "prompt": "Прийти, уйти, сходить"
    },
    {
     "type": "match",
     "pairs": [
      [
       "nuvažiuoti",
       "съездить, доехать"
      ],
      [
       "atskristi",
       "прилететь"
      ],
      [
       "išskristi",
       "вылететь, улететь"
      ],
      [
       "atvykti",
       "прибыть"
      ],
      [
       "išvykti",
       "отправиться, отбыть"
      ]
     ],
     "prompt": "В дорогу"
    },
    {
     "q": "Svečiai jau ___ — sėdi svetainėje.",
     "options": [
      "atvažiavo",
      "išvažiavo"
     ],
     "answer": "atvažiavo",
     "tr": "Гости уже приехали — сидят в гостиной.",
     "note": "Гости здесь, у нас: at- — прибытие (važiavo → atvažiavo). Išvažiavo — уехали."
    },
    {
     "q": "Mes jau sėdime traukinyje. Traukinys ___ iš stoties dešimtą valandą.",
     "options": [
      "išvyks",
      "atvyks"
     ],
     "answer": "išvyks",
     "tr": "Мы уже сидим в поезде. Поезд отправится с вокзала в десять часов.",
     "note": "iš stoties — откуда: iš- — отъезд (vyks → išvyks). Atvyks — прибудет."
    },
    {
     "q": "Autobusas jau ___ iš stotelės, reikės laukti kito.",
     "options": [
      "išvažiavo",
      "atvažiavo"
     ],
     "answer": "išvažiavo",
     "tr": "Автобус уже уехал с остановки, придётся ждать следующего.",
     "note": "Автобус ушёл с остановки: iš- — отъезд (važiavo → išvažiavo). Atvažiavo — приехал."
    },
    {
     "q": "Tomo jau nėra — jis ___ iš biuro.",
     "options": [
      "išėjo",
      "atėjo"
     ],
     "answer": "išėjo",
     "tr": "Томаса уже нет — он ушёл из офиса.",
     "note": "Его здесь нет, он ушёл: iš- (ėjo → išėjo). Atėjo — пришёл."
    },
    {
     "q": "Traukinys iš Kauno ___ prie trečio perono.",
     "options": [
      "atvyksta",
      "išvyksta"
     ],
     "answer": "atvyksta",
     "tr": "Поезд из Каунаса прибывает на третью платформу.",
     "note": "Поезд приходит сюда, к перрону: at- — прибытие (vyksta → atvyksta). Išvyksta — отправляется (iš trečio perono)."
    },
    {
     "q": "Paulius jau ___ pas mus: girdžiu jį virtuvėje.",
     "options": [
      "atėjo",
      "išėjo"
     ],
     "answer": "atėjo",
     "tr": "Паулюс уже пришёл к нам: я слышу его на кухне.",
     "note": "pas mus — к нам, и он уже здесь, его слышно: at- — прийти (ėjo → atėjo). Išėjo — ушёл."
    },
    {
     "q": "Aš šiandien namie. ___ pas mane vakare!",
     "options": [
      "Ateik",
      "Nueik"
     ],
     "answer": "Ateik",
     "tr": "Я сегодня дома. Приходи ко мне вечером!",
     "note": "Туда, где говорящий, — at-: ateiti → ateik. Nueik — сходи (туда, где меня нет)."
    },
    {
     "q": "Mama, aš ___ į vaistinę ir tuoj grįšiu.",
     "options": [
      "nueisiu",
      "ateisiu"
     ],
     "answer": "nueisiu",
     "tr": "Мама, я схожу в аптеку и сейчас вернусь.",
     "note": "Сходить по делу и вернуться — nu-: nueiti → nueisiu. Ateisiu — приду (туда, где меня ждут)."
    },
    {
     "q": "Tėti, šeštadienį mes su tavimi ___ į mišką grybauti, gerai?",
     "options": [
      "nuvažiuosime",
      "atvažiuosime"
     ],
     "answer": "nuvažiuosime",
     "tr": "Папа, в субботу мы с тобой съездим в лес за грибами, хорошо?",
     "note": "Мы с тобой едем вместе отсюда, в лесу нас никто не ждёт — nu-: nuvažiuoti → nuvažiuosime. Atvažiuosime — приедем (туда, где кто-то есть). Mes su tavimi — мы с тобой: tu → su tavimi (творительный)."
    },
    {
     "q": "Kitą savaitę tėvai ___ pas mus iš Londono.",
     "options": [
      "atskris",
      "nuskris"
     ],
     "answer": "atskris",
     "tr": "На следующей неделе родители прилетят к нам из Лондона.",
     "note": "pas mus — к нам, туда, где говорящий: at- (atskristi → atskris). Nuskris — слетают (куда-то)."
    },
    {
     "q": "Rytoj draugai ___ pas mus šeštą valandą.",
     "options": [
      "atvažiuos",
      "atvažiavo",
      "atvažiuosime"
     ],
     "answer": "atvažiuos",
     "tr": "Завтра друзья приедут к нам в шесть часов.",
     "note": "Приставка не меняет форм: važiuos → atvažiuos. Rytoj — будущее; draugai = jie."
    },
    {
     "q": "Vakar po koncerto mes ___ iš salės paskutiniai.",
     "options": [
      "išėjome",
      "išeisime",
      "išeiname"
     ],
     "answer": "išėjome",
     "tr": "Вчера после концерта мы вышли из зала последними.",
     "note": "Формы как у eiti: ėjome → išėjome. Vakar — прошедшее, mes → -ome."
    },
    {
     "q": "Lėktuvas į Dubliną ___ rytoj aštuntą valandą ryto.",
     "options": [
      "išskris",
      "išskrido",
      "išskrisime"
     ],
     "answer": "išskris",
     "tr": "Самолёт в Дублин вылетит завтра в восемь часов утра.",
     "note": "Формы как у skristi: skris → išskris. Rytoj — будущее, lėktuvas = jis."
    }
   ]
  },
  {
   "id": "u4-marsrutas",
   "title": "Iš Vilniaus per Rygą į Taliną — маршрут",
   "subtitle": "4D · iš, nuo, iki + родительный; į, per + винительный: откуда, куда, через, от и до.",
   "rule": "<p><b>Iš, nuo, iki</b> + родительный (<i lang=\"lt\">Ko?</i>): <i lang=\"lt\">iš Rygos, nuo Rygos, iki Rygos</i>. <b>Į, per</b> + винительный (<i lang=\"lt\">Ką?</i>): <i lang=\"lt\">į Rygą, per Rygą</i>.</p><ul><li><i lang=\"lt\">iš … į …</i> — откуда и куда: <i lang=\"lt\">Mūsų maršrutas: iš Klaipėdos per Palangą į Rygą.</i></li><li><i lang=\"lt\">nuo … iki …</i> — расстояние и время (от … до, с … по): <i lang=\"lt\">nuo namų iki darbo; Muziejus dirba nuo antradienio iki sekmadienio.</i></li><li><i lang=\"lt\">per</i> — через: <i lang=\"lt\">per Latviją, per Berlyną.</i></li></ul><p>Названия городов склоняются, как обычные слова:</p><div class=\"table-wrap\"><table lang=\"lt\"><tr><th>Kas?</th><th>Ko? (iš, nuo, iki)</th><th>Ką? (į, per)</th></tr><tr><td>Briuselis</td><td>Briuselio</td><td>Briuselį</td></tr><tr><td>Paryžius</td><td>Paryžiaus</td><td>Paryžių</td></tr><tr><td>Talinas</td><td>Talino</td><td>Taliną</td></tr><tr><td>Varšuva</td><td>Varšuvos</td><td>Varšuvą</td></tr><tr><td>Trakai</td><td>Trakų</td><td>Trakus</td></tr></table></div><p><b>Ловушки:</b> <i lang=\"lt\">per</i> = «через» только о пути; <i lang=\"lt\">kartą per savaitę</i> (4B) — «раз в неделю», <i lang=\"lt\">per brangus</i> (3B) — «слишком дорогой», а «через неделю» — <i lang=\"lt\">po savaitės</i> (po + родительный, как <i lang=\"lt\">po darbo</i>), не <i lang=\"lt\">per</i>. «До Риги» — <i lang=\"lt\">iki Rygos</i> (родительный), а «в Ригу» — <i lang=\"lt\">į Rygą</i>.</p>",
   "items": [
    {
     "type": "match",
     "pairs": [
      [
       "iš Rygos",
       "из Риги"
      ],
      [
       "į Rygą",
       "в Ригу"
      ],
      [
       "per Rygą",
       "через Ригу"
      ],
      [
       "nuo Rygos",
       "от Риги"
      ],
      [
       "iki Rygos",
       "до Риги"
      ]
     ],
     "prompt": "Маршрут"
    },
    {
     "q": "Į Neapolį skrisime ___ Romą.",
     "options": [
      "per",
      "iš",
      "iki"
     ],
     "answer": "per",
     "tr": "В Неаполь полетим через Рим.",
     "note": "Romą — винительный, а из этих предлогов его берёт только per (через). Iš, iki — с родительным: iš Romos, iki Romos."
    },
    {
     "q": "Iš Kauno ___ Alytų važiuosime autobusu.",
     "options": [
      "į",
      "iki",
      "nuo"
     ],
     "answer": "į",
     "tr": "Из Каунаса в Алитус поедем на автобусе.",
     "note": "Alytų — винительный (Alytus → Alytų), значит, į. Iki, nuo — с родительным: iki Alytaus."
    },
    {
     "q": "Nuo Kauno ___ Rygos autobusas važiuoja keturias valandas.",
     "options": [
      "iki",
      "į",
      "per"
     ],
     "answer": "iki",
     "tr": "От Каунаса до Риги автобус едет четыре часа.",
     "note": "Rygos — родительный: nuo … iki … — от … до. Į, per — с винительным: į Rygą, per Rygą."
    },
    {
     "q": "Kursai vyks ___ spalio iki gruodžio.",
     "options": [
      "nuo",
      "į",
      "apie"
     ],
     "answer": "nuo",
     "tr": "Курсы будут проходить с октября по декабрь.",
     "note": "spalio — родительный: nuo … iki … — с … по. Į, apie — с винительным."
    },
    {
     "q": "Traukinys ___ Talino atvyks vienuoliktą valandą.",
     "options": [
      "iš",
      "į",
      "per"
     ],
     "answer": "iš",
     "tr": "Поезд из Таллина прибудет в одиннадцать часов.",
     "note": "Talino — родительный: iš Talino — из Таллина. Į, per — с винительным: į Taliną, per Taliną."
    },
    {
     "q": "Rytoj žvejosime nuo ryto ___ vakaro.",
     "options": [
      "iki",
      "per",
      "pro"
     ],
     "answer": "iki",
     "tr": "Завтра будем рыбачить с утра до вечера.",
     "note": "vakaro — родительный: nuo ryto iki vakaro — с утра до вечера. Per (через) и pro (мимо, сквозь) — с винительным."
    },
    {
     "q": "Į Stokholmą keliausime per ___.",
     "options": [
      "Helsinkį",
      "Helsinkio",
      "Helsinkyje"
     ],
     "answer": "Helsinkį",
     "tr": "В Стокгольм поедем через Хельсинки.",
     "note": "per + винительный: Helsinkis → Helsinkį."
    },
    {
     "q": "Autobusas į ___ vėluos dvidešimt minučių.",
     "options": [
      "Varšuvą",
      "Varšuvos",
      "Varšuvoje"
     ],
     "answer": "Varšuvą",
     "tr": "Автобус в Варшаву опоздает на двадцать минут.",
     "note": "į + винительный: Varšuva → Varšuvą. Varšuvos — после iš, nuo, iki; Varšuvoje — где?"
    },
    {
     "q": "Nuo ___ iki muziejaus eisime pėsčiomis.",
     "options": [
      "viešbučio",
      "viešbutį",
      "viešbutis"
     ],
     "answer": "viešbučio",
     "tr": "От гостиницы до музея пойдём пешком.",
     "note": "nuo + родительный: viešbutis → viešbučio (t → č)."
    },
    {
     "q": "Iš Rygos į Vilnių važiuosime per ___.",
     "options": [
      "Panevėžį",
      "Panevėžio",
      "Panevėžyje"
     ],
     "answer": "Panevėžį",
     "tr": "Из Риги в Вильнюс поедем через Паневежис.",
     "note": "per + винительный: Panevėžys → Panevėžį. Panevėžio — после iš, nuo, iki."
    },
    {
     "q": "Darius dirbs Norvegijoje nuo birželio iki ___.",
     "options": [
      "rugpjūčio",
      "rugpjūtį",
      "rugpjūtis"
     ],
     "answer": "rugpjūčio",
     "tr": "Дарюс будет работать в Норвегии с июня по август.",
     "note": "iki + родительный: rugpjūtis → rugpjūčio (t → č)."
    },
    {
     "q": "Grįšime iš ___ sekmadienį vakare.",
     "options": [
      "Trakų",
      "Trakus",
      "Trakuose"
     ],
     "answer": "Trakų",
     "tr": "Вернёмся из Тракая в воскресенье вечером.",
     "note": "iš + родительный мн. ч.: Trakai → Trakų."
    },
    {
     "q": "Мы полетим в Барселону через Ригу.",
     "options": [
      "Skrisime į Barseloną per Rygą.",
      "Skrisime į Barseloną iš Rygos.",
      "Skrisime per Barseloną į Rygą."
     ],
     "answer": "Skrisime į Barseloną per Rygą.",
     "note": "«Через Ригу» — per + винительный: per Rygą. Iš Rygos — из Риги; per Barseloną į Rygą — наоборот: в Ригу через Барселону.",
     "prompt": "Как это по-литовски?",
     "lang": "ru"
    },
    {
     "q": "Мы будем в Бирштонасе с понедельника по пятницу.",
     "options": [
      "Birštone būsime nuo pirmadienio iki penktadienio.",
      "Birštone būsime iš pirmadienio į penktadienį.",
      "Birštone būsime per pirmadienį iki penktadienio."
     ],
     "answer": "Birštone būsime nuo pirmadienio iki penktadienio.",
     "note": "«С … по …» о времени — nuo … iki … + родительный. Iš … į … — откуда и куда, per — через.",
     "prompt": "Как это по-литовски?",
     "lang": "ru"
    }
   ]
  },
  {
   "id": "u4-laiku-apzvalga",
   "title": "Dirbu, dirbau, dirbsiu, dirbčiau, dirbk — все времена и наклонения",
   "subtitle": "4E · Настоящее, прошедшее, будущее, условное и повелительное: какую форму требует слово-подсказка.",
   "rule": "<p>Три основные формы: <i lang=\"lt\">dirbti – dirba – dirbo</i>. Настоящее — от 2-й формы, прошедшее — от 3-й, будущее, условное и повелительное — от инфинитива без <i lang=\"lt\">-ti</i>.</p><div class=\"table-wrap\"><table lang=\"lt\"><tr><th></th><th>наст.</th><th>прош.</th><th>буд.</th></tr><tr><td>aš</td><td>dirbu</td><td>dirbau</td><td>dirbsiu</td></tr><tr><td>tu</td><td>dirbi</td><td>dirbai</td><td>dirbsi</td></tr><tr><td>jis, ji, jie, jos</td><td>dirba</td><td>dirbo</td><td>dirbs</td></tr><tr><td>mes</td><td>dirbame</td><td>dirbome</td><td>dirbsime</td></tr><tr><td>jūs</td><td>dirbate</td><td>dirbote</td><td>dirbsite</td></tr></table></div><div class=\"table-wrap\"><table lang=\"lt\"><tr><th></th><th>усл.</th><th>повел.</th></tr><tr><td>aš</td><td>dirbčiau</td><td>—</td></tr><tr><td>tu</td><td>dirbtum</td><td>dirbk</td></tr><tr><td>jis, ji, jie, jos</td><td>dirbtų</td><td>tegul dirba</td></tr><tr><td>mes</td><td>dirbtume</td><td>dirbkime</td></tr><tr><td>jūs</td><td>dirbtumėte</td><td>dirbkite</td></tr></table></div><p>Типы настоящего: <i lang=\"lt\">dirbu, galiu, žinau</i> (a / i / o), прошедшего: <i lang=\"lt\">dirbau, valgiau</i> (o / ė). Разные основы: <i lang=\"lt\">pirkti – perka – pirko → perku, pirkau, pirksiu, pirkčiau, pirk</i>.</p><p><b>Подсказки.</b> Настоящее — <i lang=\"lt\">dabar</i>; прошедшее — <i lang=\"lt\">vakar, užvakar, pernai, praeitą savaitę, kai buvau mažas</i>; будущее — <i lang=\"lt\">rytoj, poryt, kitąmet, kitą savaitę</i> (план — и настоящим: <i lang=\"lt\">Rytoj važiuoju į Kauną</i>); условное — когда и в другой части условное («если бы»); повелительное — обращение, просьба: <i lang=\"lt\">Agne, atidaryk langą!</i></p><p><b>Синонимы:</b> <i lang=\"lt\">šiemet = šįmet = šiais metais; pernai = praeitais metais; kitąmet = kitais metais; kasmet = kiekvienais metais; kasdien = kiekvieną dieną</i>.</p><p>Ловушки: «если бы шёл дождь, мы бы сидели дома» — <i lang=\"lt\">Jeigu lytų, sėdėtume namie</i>: без прошедшего и без отдельного «бы». А «если пойдёт дождь» — просто будущее: <i lang=\"lt\">Jeigu lis, sėdėsime namie</i>. В будущем у <i lang=\"lt\">jis</i> после <i lang=\"lt\">s</i> окончания нет: <i lang=\"lt\">bus, dirbs</i>.</p>",
   "items": [
    {
     "type": "match",
     "pairs": [
      [
       "perku",
       "я покупаю"
      ],
      [
       "pirkau",
       "я купил"
      ],
      [
       "pirksiu",
       "я куплю"
      ],
      [
       "pirkčiau",
       "я купил бы"
      ],
      [
       "pirk",
       "купи!"
      ]
     ],
     "prompt": "pirkti – perka – pirko: пять форм",
     "note": "Настоящее — от perka (основа perk-), всё остальное — от pirkti и pirko (основа pirk-)."
    },
    {
     "type": "match",
     "pairs": [
      [
       "šiemet",
       "в этом году"
      ],
      [
       "pernai",
       "в прошлом году"
      ],
      [
       "kitąmet",
       "в следующем году"
      ],
      [
       "kasmet",
       "каждый год"
      ],
      [
       "kasdien",
       "каждый день"
      ]
     ],
     "prompt": "Когда? Как часто?",
     "note": "Синонимы: šiemet = šiais metais, pernai = praeitais metais, kitąmet = kitais metais, kasmet = kiekvienais metais, kasdien = kiekvieną dieną."
    },
    {
     "q": "Dabar Lina dirba namie ir ___ į biurą tik penktadieniais.",
     "options": [
      "važiuoja",
      "važiavo",
      "važiuoju"
     ],
     "answer": "važiuoja",
     "tr": "Сейчас Лина работает дома и ездит в офис только по пятницам.",
     "note": "važiuoti → važiuoja: dabar и dirba — настоящее время. Lina = ji, поэтому не važiuoju."
    },
    {
     "q": "Dabar aš ___ per parką ir klausau muzikos.",
     "options": [
      "einu",
      "ėjau",
      "eina"
     ],
     "answer": "einu",
     "tr": "Сейчас я иду через парк и слушаю музыку.",
     "note": "eiti → einu: dabar и klausau — настоящее, от 2-й формы eina. Ėjau — шёл (прошедшее), eina — он, она."
    },
    {
     "q": "Užvakar mes ___ bilietus į koncertą.",
     "options": [
      "pirkome",
      "perkame",
      "pirksime"
     ],
     "answer": "pirkome",
     "tr": "Позавчера мы купили билеты на концерт.",
     "note": "pirkti → pirkome: užvakar — прошедшее, от 3-й формы pirko. Perkame — покупаем, pirksime — купим."
    },
    {
     "q": "Kai buvau mažas, aš labai ___ šunų.",
     "options": [
      "bijojau",
      "bijau",
      "bijosiu"
     ],
     "answer": "bijojau",
     "tr": "Когда я был маленьким, я очень боялся собак.",
     "note": "bijoti → bijojau: kai buvau mažas — прошедшее, от 3-й формы bijojo. Bijau — боюсь, bijosiu — буду бояться."
    },
    {
     "q": "Poryt Agnė ___ į Kopenhagą pas brolį.",
     "options": [
      "skris",
      "skrido",
      "skrisi"
     ],
     "answer": "skris",
     "tr": "Послезавтра Агне полетит в Копенгаген к брату.",
     "note": "skristi → skris: poryt — будущее от инфинитива; у ji после s окончания нет. Skrisi — это tu."
    },
    {
     "q": "Rytoj jūs ___ naują kortelę paštu.",
     "options": [
      "gausite",
      "gavote",
      "gausime"
     ],
     "answer": "gausite",
     "tr": "Завтра вы получите новую карточку по почте.",
     "note": "gauti → gausite: rytoj — будущее от инфинитива (gau-ti). Gavote — получили, gausime — это mes."
    },
    {
     "q": "Jeigu mes ___ arčiau, dažniau susitiktume.",
     "options": [
      "gyventume",
      "gyvename",
      "gyvenome"
     ],
     "answer": "gyventume",
     "tr": "Если бы мы жили ближе, мы бы чаще встречались.",
     "note": "gyventi → gyventume. «Если бы» — условное в обеих частях: gyventume … susitiktume; прошедшее gyvenome здесь не нужно."
    },
    {
     "q": "Jeigu tu ___ anksčiau, nevėluotum į darbą.",
     "options": [
      "atsikeltum",
      "atsikeli",
      "atsikėlei"
     ],
     "answer": "atsikeltum",
     "tr": "Если бы ты вставал раньше, ты бы не опаздывал на работу.",
     "note": "atsikelti → atsikeltum: условное от инфинитива. Во второй части тоже условное: nevėluotum."
    },
    {
     "q": "Pauliau, ___ lėčiau, aš nesuprantu!",
     "options": [
      "kalbėk",
      "kalbi",
      "kalbėjai"
     ],
     "answer": "kalbėk",
     "tr": "Паулюс, говори медленнее, я не понимаю!",
     "note": "kalbėti → kalbėk: обращение и просьба — повелительное от инфинитива (kalbė- + k)."
    },
    {
     "q": "___ mūsų sūnus pirmą kartą eina į mokyklą.",
     "options": [
      "Šiemet",
      "Užvakar",
      "Vakar"
     ],
     "answer": "Šiemet",
     "tr": "В этом году наш сын впервые идёт в школу.",
     "note": "Šiemet (= šįmet, šiais metais) — в этом году. С настоящим временем eina не сочетаются vakar и užvakar."
    },
    {
     "q": "___ važiavome pas dėdę į Klaipėdą.",
     "options": [
      "Pernai",
      "Rytoj",
      "Poryt"
     ],
     "answer": "Pernai",
     "tr": "В прошлом году мы ездили к дяде в Клайпеду.",
     "note": "Pernai (= praeitais metais) — в прошлом году. Važiavome — прошедшее, а rytoj и poryt — о будущем."
    },
    {
     "q": "Mes ___ švenčiame Kalėdas pas senelius.",
     "options": [
      "kasmet",
      "pernai",
      "užvakar"
     ],
     "answer": "kasmet",
     "tr": "Мы каждый год празднуем Рождество у бабушки с дедушкой.",
     "note": "Kasmet (= kiekvienais metais) — каждый год. Švenčiame — настоящее, а pernai и užvakar — о прошлом."
    },
    {
     "q": "šiemet",
     "options": [
      "šiais metais",
      "praeitais metais",
      "kitais metais"
     ],
     "answer": "šiais metais",
     "tr": "в этом году",
     "note": "šiemet = šįmet = šiais metais. Praeitais metais = pernai, kitais metais = kitąmet.",
     "prompt": "Какое выражение значит то же самое?"
    }
   ]
  },
  {
   "id": "u4-kad-tariamoji",
   "title": "Noriu, kad tu grįžtum — «чтобы» с условным наклонением",
   "subtitle": "4E · Цель и желание: kad + условное наклонение во всех лицах; kad «что» и kad «чтобы».",
   "rule": "<p><i lang=\"lt\">Kad</i> значит «что» или «чтобы». «Что» — обычное время: <i lang=\"lt\">Žinau, kad Darius grįžo.</i> «Чтобы» — всегда условное наклонение: <i lang=\"lt\">Noriu, kad Darius grįžtų.</i></p><ul><li>Цель: <i lang=\"lt\">Atsikeliu anksti, kad pasportuočiau.</i> <i lang=\"lt\">Tam, kad…</i> — для того чтобы… Даже если главная часть в прошедшем, после <i lang=\"lt\">kad</i> — условное: <i lang=\"lt\">Pernai nuvažiavome į Trakus, kad pamatytume pilį.</i></li><li>Желание или просьба о другом человеке: <i lang=\"lt\">Noriu, kad tu man padėtum.</i> <i lang=\"lt\">Vadovas prašo, kad mes baigtume darbą iki penktadienio.</i></li><li>После <i lang=\"lt\">noriu</i>: хочу сам — инфинитив без <i lang=\"lt\">kad</i>: <i lang=\"lt\">Noriu pailsėti.</i> Хочу, чтобы это сделал другой, — <i lang=\"lt\">kad</i> + условное: <i lang=\"lt\">Noriu, kad tu pailsėtum.</i></li></ul><div class=\"table-wrap\"><table lang=\"lt\"><tr><th>kad…</th><th>grįžti (основа grįž-)</th></tr><tr><td>aš</td><td>grįžčiau</td></tr><tr><td>tu</td><td>grįžtum</td></tr><tr><td>jis, ji, jie, jos</td><td>grįžtų</td></tr><tr><td>mes</td><td>grįžtume (= grįžtumėme)</td></tr><tr><td>jūs</td><td>grįžtumėte</td></tr></table></div><p>Так же <i lang=\"lt\">nuvažiuoti → nuvažiuočiau, pailsėti → pailsėčiau, aplankyti → aplankyčiau</i>.</p><p>Ловушки: «чтобы ты вернулся» по-русски похоже на прошедшее, но по-литовски прошедшего здесь нет: <i lang=\"lt\">kad tu grįžtum</i>, а не «kad tu grįžai». И не ставь после <i lang=\"lt\">kad</i> инфинитив: «пришёл, чтобы купить» — <i lang=\"lt\">atėjau nusipirkti</i> или <i lang=\"lt\">atėjau, kad nusipirkčiau</i>.</p>",
   "items": [
    {
     "type": "match",
     "pairs": [
      [
       "kad grįžčiau",
       "чтобы я вернулся"
      ],
      [
       "kad grįžtum",
       "чтобы ты вернулся"
      ],
      [
       "kad grįžtų",
       "чтобы он вернулся"
      ],
      [
       "kad grįžtume",
       "чтобы мы вернулись"
      ],
      [
       "kad grįžtumėte",
       "чтобы вы вернулись"
      ]
     ],
     "prompt": "kad + условное: grįžti",
     "note": "По-русски «вернулся» похоже на прошедшее, а по-литовски после kad «чтобы» — только условное."
    },
    {
     "q": "Vakar nuvažiavome prie upės, kad ___ nuo miesto triukšmo.",
     "options": [
      "pailsėtume",
      "pailsėjome",
      "pailsėti"
     ],
     "answer": "pailsėtume",
     "tr": "Вчера мы съездили к реке, чтобы отдохнуть от городского шума.",
     "note": "pailsėti → pailsėtume: цель (kad = чтобы) — условное, даже если главная часть в прошедшем. Pailsėjome — отдохнули; инфинитив после kad не ставят."
    },
    {
     "q": "Jonas važiuoja į ligoninę, kad ___ draugą.",
     "options": [
      "aplankytų",
      "aplankė",
      "aplankys"
     ],
     "answer": "aplankytų",
     "tr": "Йонас едет в больницу, чтобы навестить друга.",
     "note": "aplankyti → aplankytų: Jonas = jis. После kad «чтобы» — условное, не прошедшее и не будущее."
    },
    {
     "q": "Praeitą šeštadienį aš nuvažiavau į Uteną, kad ___ su draugais.",
     "options": [
      "susitikčiau",
      "susitikau",
      "susitinku"
     ],
     "answer": "susitikčiau",
     "tr": "В прошлую субботу я съездил в Утену, чтобы встретиться с друзьями.",
     "note": "susitikti → susitikčiau: главная часть в прошедшем, но цель (kad = чтобы) — условное."
    },
    {
     "q": "Agnė nori, kad tu šiandien ___ į paštą.",
     "options": [
      "nueitum",
      "nuėjai",
      "nueisi"
     ],
     "answer": "nueitum",
     "tr": "Агне хочет, чтобы ты сегодня сходил на почту.",
     "note": "nueiti → nueitum. «Чтобы ты сходил» по-русски похоже на прошедшее, а по-литовски — условное: kad tu nueitum."
    },
    {
     "q": "Prašau, kad jūs man ___ rytoj ryte.",
     "options": [
      "paskambintumėte",
      "paskambinote",
      "paskambintumėme"
     ],
     "answer": "paskambintumėte",
     "tr": "Прошу, чтобы вы позвонили мне завтра утром.",
     "note": "paskambinti → paskambintumėte: jūs → -tumėte. Paskambintumėme — это mes, paskambinote — прошедшее."
    },
    {
     "q": "Mokytoja nori, kad vaikai per pamoką ___ lietuviškai.",
     "options": [
      "kalbėtų",
      "kalba",
      "kalbėjo"
     ],
     "answer": "kalbėtų",
     "tr": "Учительница хочет, чтобы дети на уроке говорили по-литовски.",
     "note": "kalbėti → kalbėtų: vaikai = jie. После nori, kad — условное."
    },
    {
     "q": "Kolegos prašo, kad aš ___ jiems apie kelionę.",
     "options": [
      "papasakočiau",
      "papasakojau",
      "papasakosiu"
     ],
     "answer": "papasakočiau",
     "tr": "Коллеги просят, чтобы я рассказал им о поездке.",
     "note": "papasakoti → papasakočiau: условное от инфинитива (papasako-ti). Papasakojau — рассказал, papasakosiu — расскажу."
    },
    {
     "q": "Šią vasarą aš noriu ___ į Palangą.",
     "options": [
      "nuvažiuoti",
      "nuvažiuočiau",
      "nuvažiuotum"
     ],
     "answer": "nuvažiuoti",
     "tr": "Этим летом я хочу съездить в Палангу.",
     "note": "После noriu: хочу я и поеду я — просто инфинитив nuvažiuoti. Kad + условное — если хочу, чтобы поехал другой."
    },
    {
     "q": "Tėvai nori, kad mes savaitgalį ___ jiems sode.",
     "options": [
      "padėtume",
      "padėti",
      "padedame"
     ],
     "answer": "padėtume",
     "tr": "Родители хотят, чтобы мы в выходные помогли им в саду.",
     "note": "padėti → padėtume: хотят они, а поможем мы — kad + условное, не инфинитив."
    },
    {
     "q": "Girdėjau, kad Ieva vakar ___ iš Prahos.",
     "options": [
      "grįžo",
      "grįžtų",
      "grįš"
     ],
     "answer": "grįžo",
     "tr": "Я слышал, что Иева вчера вернулась из Праги.",
     "note": "grįžti → grįžo: kad здесь «что», поэтому обычное время; vakar — прошедшее. Grįžtų было бы «чтобы вернулась»."
    },
    {
     "q": "Žinau, kad pernai jūs ___ Prancūzijoje.",
     "options": [
      "atostogavote",
      "atostogautumėte",
      "atostogausite"
     ],
     "answer": "atostogavote",
     "tr": "Я знаю, что в прошлом году вы отдыхали во Франции.",
     "note": "atostogauti → atostogavote: žinau, kad — «знаю, что», обычное время; pernai — прошедшее."
    },
    {
     "q": "Girdėjau, kad pernai Darius ___ Vokietijoje.",
     "options": [
      "studijavo",
      "studijuotų",
      "studijuos"
     ],
     "answer": "studijavo",
     "tr": "Я слышал, что в прошлом году Дарюс учился в Германии.",
     "note": "studijuoti → studijavo (-uoti → -avo): girdėjau, kad — «слышал, что»; pernai — прошедшее."
    },
    {
     "q": "Žinau, kad rytoj jūs ___ parodoje, todėl ateisiu.",
     "options": [
      "būsite",
      "būtumėte",
      "buvote"
     ],
     "answer": "būsite",
     "tr": "Я знаю, что завтра вы будете на выставке, поэтому приду.",
     "note": "būti → būsite: kad «что» + rytoj — будущее. Būtumėte — «были бы», buvote — «были»."
    },
    {
     "q": "Skubu į stotelę, ___ spėčiau į autobusą.",
     "options": [
      "kad",
      "todėl",
      "kai"
     ],
     "answer": "kad",
     "tr": "Я спешу на остановку, чтобы успеть на автобус.",
     "note": "Перед условным spėčiau нужен kad «чтобы». Todėl — поэтому, kai — когда."
    }
   ]
  },
  {
   "id": "u4-su-draugais",
   "title": "Su draugais, pas tetą, apie darbą — с кем, к кому, о чём",
   "subtitle": "4E · Su + творительный в ед. и мн. ч.: su draugais, su seserimis, su žmonėmis; apie, tarp, su и pas вперемешку.",
   "rule": "<p><b>Su kuo?</b> — с кем? После <i lang=\"lt\">su</i> — творительный падеж (<i lang=\"lt\">įnagininkas</i>).</p><div class=\"table-wrap\"><table lang=\"lt\"><tr><th>kas?</th><th>su kuo? ед. ч.</th><th>su kuo? мн. ч.</th></tr><tr><td>draugas</td><td>su draugu</td><td>su draugais</td></tr><tr><td>brolis</td><td>su broliu</td><td>su broliais</td></tr><tr><td>sūnus</td><td>su sūnumi</td><td>su sūnumis</td></tr><tr><td>kolega</td><td>su kolega</td><td>su kolegomis</td></tr><tr><td>draugė</td><td>su drauge</td><td>su draugėmis</td></tr><tr><td>sesuo</td><td>su seserimi</td><td>su seserimis</td></tr></table></div><p>Запомни: <i lang=\"lt\">vaikai → su vaikais, tėvai → su tėvais, žmonės → su žmonėmis, dukterys → su dukterimis, moterys → su moterimis</i>. С <i lang=\"lt\">su</i> часто стоят <i lang=\"lt\">susitikti, bendrauti, kalbėti, susipažinti, pietauti, vakarieniauti, atostogauti, keliauti, gyventi</i>. <i lang=\"lt\">Mes su Tomu</i> — мы с Томасом (нас двое), как по-русски.</p><p><b>Предлоги и падеж:</b> <i lang=\"lt\">į</i> + вин. — куда (<i lang=\"lt\">į kiną</i>); <i lang=\"lt\">pas</i> + вин. — к кому, у кого (<i lang=\"lt\">pas tetą</i>); <i lang=\"lt\">po</i> + вин. — по (<i lang=\"lt\">po Europą</i>); <i lang=\"lt\">apie</i> + вин. — о чём (<i lang=\"lt\">apie darbą</i>), с числом — около (<i lang=\"lt\">apie aštuntą</i>); <i lang=\"lt\">prie</i> + род. — у, к (<i lang=\"lt\">prie jūros</i>); <i lang=\"lt\">tarp</i> + род. — между (<i lang=\"lt\">tarp namo ir parko</i>); <i lang=\"lt\">su</i> + твор. — с (<i lang=\"lt\">su draugu</i>).</p><p>Ловушки: «о работе» — не предложный падеж, а <i lang=\"lt\">apie</i> + винительный: <i lang=\"lt\">apie darbą</i>. «К тёте» — <i lang=\"lt\">pas tetą</i>, не <i lang=\"lt\">į</i>. У слов на -a творительный ед. ч. пишется как именительный (<i lang=\"lt\">su mama, su kolega</i>): смотри на <i lang=\"lt\">su</i>. Во мн. ч. — <i lang=\"lt\">su mamomis, su kolegomis</i>.</p>",
   "items": [
    {
     "type": "match",
     "pairs": [
      [
       "su žmonėmis",
       "с людьми"
      ],
      [
       "su seserimis",
       "с сёстрами"
      ],
      [
       "su sūnumis",
       "с сыновьями"
      ],
      [
       "su dukterimis",
       "с дочерьми"
      ],
      [
       "su moterimis",
       "с женщинами"
      ]
     ],
     "prompt": "Su kuo? Особые формы",
     "note": "žmogus → žmonės → su žmonėmis; sesuo → seserys → su seserimis; duktė → dukterys → su dukterimis; sūnus → sūnūs → su sūnumis; moteris → moterys → su moterimis."
    },
    {
     "q": "Sekmadieniais vakarieniaujame su ___.",
     "options": [
      "tėvais",
      "tėvus",
      "tėvams"
     ],
     "answer": "tėvais",
     "tr": "По воскресеньям мы ужинаем с родителями.",
     "note": "tėvai → su tėvais: творительный мн. ч. на -ais. Tėvams — дательный."
    },
    {
     "q": "Mano mama dirba tik su ___.",
     "options": [
      "moterimis",
      "moteris",
      "moterims"
     ],
     "answer": "moterimis",
     "tr": "Моя мама работает только с женщинами.",
     "note": "moterys → su moterimis (-imis, как su seserimis). Moteris — винительный мн. ч., moterims — дательный."
    },
    {
     "q": "Ieva dažnai važiuoja į komandiruotes su ___.",
     "options": [
      "kolegomis",
      "kolegas",
      "kolegoms"
     ],
     "answer": "kolegomis",
     "tr": "Иева часто ездит в командировки с коллегами.",
     "note": "kolegos → su kolegomis: у слов на -a во мн. ч. -omis. Kolegoms — дательный."
    },
    {
     "q": "Močiutė dažnai kalbasi kieme su ___.",
     "options": [
      "kaimynėmis",
      "kaimynes",
      "kaimynėms"
     ],
     "answer": "kaimynėmis",
     "tr": "Бабушка часто разговаривает во дворе с соседками.",
     "note": "kaimynės → su kaimynėmis: у слов на -ė во мн. ч. -ėmis. Kaimynėms — дательный."
    },
    {
     "q": "Mantas šeštadieniais sportuoja su ___.",
     "options": [
      "broliais",
      "brolius",
      "broliams"
     ],
     "answer": "broliais",
     "tr": "Мантас по субботам занимается спортом с братьями.",
     "note": "broliai → su broliais: -is → мн. ч. -iais. Broliams — дательный."
    },
    {
     "q": "Dėstytoja kalba su ___ apie egzaminą.",
     "options": [
      "studentais",
      "studentus",
      "studentams"
     ],
     "answer": "studentais",
     "tr": "Преподавательница говорит со студентами об экзамене.",
     "note": "studentai → su studentais: -as → мн. ч. -ais. Studentams — дательный."
    },
    {
     "q": "Mes su ___ gyvename kartu.",
     "options": [
      "seserimi",
      "seserį",
      "seseriai"
     ],
     "answer": "seserimi",
     "tr": "Мы с сестрой живём вместе.",
     "note": "sesuo → su seserimi. Mes su seserimi = мы с сестрой (я и сестра). Seseriai — дательный."
    },
    {
     "q": "Rytoj einu apsipirkti su ___.",
     "options": [
      "mama",
      "mamą",
      "mamos"
     ],
     "answer": "mama",
     "tr": "Завтра я иду за покупками с мамой.",
     "note": "mama → su mama: у слов на -a творительный ед. ч. пишется как именительный."
    },
    {
     "q": "Sūnus garaže taiso dviratį su ___.",
     "options": [
      "tėčiu",
      "tėtį",
      "tėčio"
     ],
     "answer": "tėčiu",
     "tr": "Сын в гараже чинит велосипед с папой.",
     "note": "tėtis → su tėčiu: перед -iu t меняется на č."
    },
    {
     "q": "Vakar ilgai kalbėjome ___ kelionę į Škotiją.",
     "options": [
      "apie",
      "pas",
      "su"
     ],
     "answer": "apie",
     "tr": "Вчера мы долго говорили о поездке в Шотландию.",
     "note": "apie + винительный — о чём: apie kelionę. Pas — к кому (не о поездке), su требует творительного."
    },
    {
     "q": "Rūta skaito knygą apie Lietuvos ___.",
     "options": [
      "istoriją",
      "istorijoje",
      "istorijos"
     ],
     "answer": "istoriją",
     "tr": "Рута читает книгу об истории Литвы.",
     "note": "istorija → apie istoriją: apie + винительный. По-русски «об истории» — предложный, но istorijoje — это «в истории»."
    },
    {
     "q": "Autobusas sustoja ___ stoties ir turgaus.",
     "options": [
      "tarp",
      "į",
      "apie"
     ],
     "answer": "tarp",
     "tr": "Автобус останавливается между вокзалом и рынком.",
     "note": "tarp + родительный — между: tarp stoties ir turgaus. Į и apie требуют винительного."
    },
    {
     "q": "Rytoj eisime į kiną ___ kaimynais.",
     "options": [
      "su",
      "po",
      "pas"
     ],
     "answer": "su",
     "tr": "Завтра мы пойдём в кино с соседями.",
     "note": "su + творительный — с кем: su kaimynais. Po kaimynais — «под соседями», pas требует винительного."
    },
    {
     "q": "Šeštadienį važiuoju ___ tetą į Kėdainius.",
     "options": [
      "pas",
      "apie",
      "su"
     ],
     "answer": "pas",
     "tr": "В субботу я еду к тёте в Кедайняй.",
     "note": "pas + винительный — к кому: pas tetą. Apie tetą — «о тёте», su требует творительного."
    },
    {
     "q": "Sekmadieniais mėgstame vaikščioti ___ mišką.",
     "options": [
      "po",
      "prie",
      "tarp"
     ],
     "answer": "po",
     "tr": "По воскресеньям мы любим гулять по лесу.",
     "note": "po + винительный — «по» (туда-сюда): po mišką. Prie и tarp требуют родительного: prie miško."
    },
    {
     "q": "Dviratį palikau ___ parduotuvės.",
     "options": [
      "prie",
      "pas",
      "apie"
     ],
     "answer": "prie",
     "tr": "Велосипед я оставил у магазина.",
     "note": "prie + родительный — у, возле: prie parduotuvės. Pas и apie требуют винительного; pas — у человека (pas draugą)."
    },
    {
     "q": "Sekmadienį su drauge einu ___ fotografijų parodą.",
     "options": [
      "į",
      "pas",
      "prie"
     ],
     "answer": "į",
     "tr": "В воскресенье я иду с подругой на выставку фотографий.",
     "note": "В место, на событие — į + винительный: į parodą. Pas — только к человеку; после prie был бы родительный: prie parodos."
    },
    {
     "q": "Kitais metais keliausime ___ Norvegiją.",
     "options": [
      "po",
      "pas",
      "su"
     ],
     "answer": "po",
     "tr": "В следующем году мы будем путешествовать по Норвегии.",
     "note": "po + винительный — «по стране»: keliauti po Norvegiją. Pas — только к человеку, su требует творительного."
    },
    {
     "q": "Vasarą savaitgaliais važiuojame ___ ežero.",
     "options": [
      "prie",
      "į",
      "pas"
     ],
     "answer": "prie",
     "tr": "Летом по выходным мы ездим на озеро.",
     "note": "К воде — prie + родительный: prie ežero. После į и pas был бы винительный (į ežerą — в воду)."
    },
    {
     "q": "Draugė man daug pasakojo ___ Portugaliją.",
     "options": [
      "apie",
      "po",
      "pas"
     ],
     "answer": "apie",
     "tr": "Подруга много рассказывала мне о Португалии.",
     "note": "apie + винительный — о чём: pasakoti apie Portugaliją. Po Portugaliją — «по Португалии» (keliauti po …); pas — только к человеку."
    },
    {
     "q": "Kiekvieną rytą autobusas atvažiuoja prie ___.",
     "options": [
      "mokyklos",
      "mokyklą",
      "mokykloje"
     ],
     "answer": "mokyklos",
     "tr": "Каждое утро автобус подъезжает к школе.",
     "note": "mokykla → prie mokyklos: prie + родительный, -a → -os. Mokyklą — после į, mokykloje — где? без предлога."
    },
    {
     "q": "Mūsų sodas yra prie ___.",
     "options": [
      "upės",
      "upę",
      "upėje"
     ],
     "answer": "upės",
     "tr": "Наш сад находится у реки.",
     "note": "upė → prie upės: prie + родительный, -ė → -ės. Upėje — «в реке», без предлога."
    },
    {
     "q": "Taksi veža turistus tiesiai prie ___.",
     "options": [
      "viešbučio",
      "viešbutį",
      "viešbutyje"
     ],
     "answer": "viešbučio",
     "tr": "Такси везёт туристов прямо к гостинице.",
     "note": "viešbutis → prie viešbučio: prie + родительный, -is → -io, перед -io t → č. Viešbutį — после į."
    },
    {
     "q": "Susitinkame pusę septintos prie ___.",
     "options": [
      "teatro",
      "teatrą",
      "teatre"
     ],
     "answer": "teatro",
     "tr": "Встречаемся в половине седьмого у театра.",
     "note": "teatras → prie teatro: prie + родительный, -as → -o. Teatre — «в театре», без предлога."
    },
    {
     "q": "Iš stoties turistai eina prie ___.",
     "options": [
      "pilies",
      "pilį",
      "pilyje"
     ],
     "answer": "pilies",
     "tr": "С вокзала туристы идут к замку.",
     "note": "pilis → prie pilies: prie + родительный; у слов женского рода на -is — -ies, как stotis → stoties. Pilį — после į."
    },
    {
     "q": "Vakarais senelis sėdi prie naujo ___.",
     "options": [
      "televizoriaus",
      "televizorių",
      "televizoriuje"
     ],
     "answer": "televizoriaus",
     "tr": "По вечерам дедушка сидит у нового телевизора.",
     "note": "televizorius → prie naujo televizoriaus: prie + родительный, -ius → -iaus. Televizorių — винительный (и родительный мн. ч., но naujo — ед. ч.); televizoriuje — «в телевизоре»."
    }
   ]
  },
  {
   "id": "u4-deja-beje",
   "title": "Kažkada, deja, juk, tačiau — наречия, частицы, союзы",
   "subtitle": "4E · Seniai и neseniai, kažkada и kada nors; net, deja, beje, juk, nė; tačiau, kadangi, ir … ir, arba … arba.",
   "rule": "<p><b>Время:</b> <i lang=\"lt\">seniai</i> — давно, <i lang=\"lt\">neseniai</i> — недавно; <i lang=\"lt\">kažkada</i> — когда-то (обычно о прошлом), <i lang=\"lt\">kada nors</i> — когда-нибудь (в вопросе <i lang=\"lt\">Ar kada nors…?</i> и о будущем); <i lang=\"lt\">tuoj</i> — сейчас, сию минуту; <i lang=\"lt\">greitai</i> — быстро, скоро.</p><div class=\"table-wrap\"><table lang=\"lt\"><tr><th>частица</th><th>по-русски</th><th>пример</th></tr><tr><td>jau / dar</td><td>уже / ещё</td><td>Dar ne. — Ещё нет.</td></tr><tr><td>tik</td><td>только</td><td>tik vienas</td></tr><tr><td>net</td><td>даже</td><td>net vaikai žino</td></tr><tr><td>vėl</td><td>снова, опять</td><td>vėl lyja</td></tr><tr><td>tikrai</td><td>точно, действительно</td><td>tikrai gerai</td></tr><tr><td>turbūt</td><td>наверное</td><td>turbūt vėluoja</td></tr><tr><td>taigi</td><td>итак, так что</td><td>Taigi pradedame.</td></tr><tr><td>deja</td><td>к сожалению</td><td>Deja, negaliu.</td></tr><tr><td>beje</td><td>кстати</td><td>Beje, kaip tavo mama?</td></tr><tr><td>juk</td><td>ведь</td><td>Juk tu žinai!</td></tr><tr><td>nė</td><td>ни</td><td>nė vieno</td></tr></table></div><p><b>Союзы:</b> <i lang=\"lt\">tačiau</i> — однако (как <i lang=\"lt\">bet</i>, только книжнее); <i lang=\"lt\">kadangi</i> — поскольку (= <i lang=\"lt\">nes</i>, но может начинать фразу: <i lang=\"lt\">Kadangi lyja, einame į kiną.</i>); <i lang=\"lt\">ir … ir</i> — и … и; <i lang=\"lt\">arba … arba</i> — либо … либо; <i lang=\"lt\">ar …, ar</i> — ли …, или (<i lang=\"lt\">Nežinau, ar jis ateis, ar ne.</i>).</p><p>Ловушки: «ни одного» — <i lang=\"lt\">nė vieno</i>, и глагол с <i lang=\"lt\">ne-</i>: <i lang=\"lt\">Čia nėra nė vienos kavinės.</i> «Ведь» — <i lang=\"lt\">juk</i>, а не <i lang=\"lt\">jau</i>. <i lang=\"lt\">Deja</i> отделяется запятой; <i lang=\"lt\">beje</i> начинает новую тему.</p>",
   "items": [
    {
     "type": "match",
     "pairs": [
      [
       "seniai",
       "давно"
      ],
      [
       "neseniai",
       "недавно"
      ],
      [
       "kažkada",
       "когда-то (в прошлом)"
      ],
      [
       "kada nors",
       "когда-нибудь (хоть раз)"
      ],
      [
       "tuoj",
       "сейчас, сию минуту"
      ]
     ],
     "prompt": "Наречия времени",
     "note": "Kažkada — когда-то, обычно о прошлом. Kada nors — когда-нибудь, хоть раз: Ar kada nors buvai Rygoje?"
    },
    {
     "type": "match",
     "pairs": [
      [
       "deja",
       "к сожалению"
      ],
      [
       "beje",
       "кстати"
      ],
      [
       "juk",
       "ведь"
      ],
      [
       "turbūt",
       "наверное"
      ],
      [
       "taigi",
       "итак"
      ]
     ],
     "prompt": "Частицы"
    },
    {
     "type": "match",
     "pairs": [
      [
       "net",
       "даже"
      ],
      [
       "vėl",
       "снова"
      ],
      [
       "tikrai",
       "действительно"
      ],
      [
       "tik",
       "только"
      ],
      [
       "jau",
       "уже"
      ]
     ],
     "prompt": "Ещё частицы"
    },
    {
     "q": "Ar galėsi ateiti šeštadienį? — ___, ne. Šeštadienį dirbu.",
     "options": [
      "Deja",
      "Beje",
      "Juk"
     ],
     "answer": "Deja",
     "tr": "Сможешь прийти в субботу? — К сожалению, нет. В субботу я работаю.",
     "note": "Deja — к сожалению; отделяется запятой: Deja, ne."
    },
    {
     "q": "Ačiū, pietūs buvo labai skanūs! ___, kada tu atostogausi?",
     "options": [
      "Beje",
      "Deja",
      "Turbūt"
     ],
     "answer": "Beje",
     "tr": "Спасибо, обед был очень вкусный! Кстати, когда ты пойдёшь в отпуск?",
     "note": "Beje — кстати: начинает новую тему. Deja — к сожалению, turbūt — наверное."
    },
    {
     "q": "Autobusas ___ atvažiuos — aš jau jį matau.",
     "options": [
      "tuoj",
      "seniai",
      "neseniai"
     ],
     "answer": "tuoj",
     "tr": "Автобус вот-вот подъедет — я его уже вижу.",
     "note": "Tuoj — сейчас, сию минуту: о том, что вот-вот случится."
    },
    {
     "q": "Aš ___ gyvenu Vilniuje — jau dvidešimt metų.",
     "options": [
      "seniai",
      "neseniai",
      "tuoj"
     ],
     "answer": "seniai",
     "tr": "Я давно живу в Вильнюсе — уже двадцать лет.",
     "note": "Seniai — давно. Neseniai — недавно, а двадцать лет — это давно."
    },
    {
     "q": "Bilietai buvo brangūs, ___ koncertas mums labai patiko.",
     "options": [
      "tačiau",
      "todėl",
      "kadangi"
     ],
     "answer": "tačiau",
     "tr": "Билеты были дорогие, однако концерт нам очень понравился.",
     "note": "Tačiau — однако (= bet). Todėl — поэтому, kadangi — поскольку: здесь не следствие и не причина, а противопоставление."
    },
    {
     "q": "Kaip praėjo savaitgalis? — ___ buvo šalta, sėdėjome namie.",
     "options": [
      "Kadangi",
      "Todėl",
      "Nes"
     ],
     "answer": "Kadangi",
     "tr": "Как прошли выходные? — Поскольку было холодно, мы сидели дома.",
     "note": "Kadangi — поскольку: может начинать предложение. Nes — тоже «потому что», но ставится после главной части: Sėdėjome namie, nes buvo šalta. Todėl — поэтому."
    },
    {
     "q": "Prie mūsų namo yra ___ parkas, ir parduotuvė — labai patogu.",
     "options": [
      "ir",
      "nei",
      "arba"
     ],
     "answer": "ir",
     "tr": "Возле нашего дома есть и парк, и магазин — очень удобно.",
     "note": "Ir … ir — и … и: в паре повторяется одно слово. При nei … nei нужен глагол с отрицанием (nėra), arba … arba — «либо … либо»."
    },
    {
     "q": "Šeštadienį eisime ___ — dar nežinome.",
     "options": [
      "arba į teatrą, arba į kiną",
      "ir į teatrą, ir į kiną",
      "nei į teatrą, nei į kiną"
     ],
     "answer": "arba į teatrą, arba į kiną",
     "tr": "В субботу мы пойдём либо в театр, либо в кино — ещё не знаем.",
     "note": "Arba … arba — либо … либо: одно из двух, какое — ещё не знаем. Ir … ir — и то и другое, nei … nei — только с отрицанием (neisime)."
    },
    {
     "q": "Ведь сегодня воскресенье!",
     "options": [
      "Juk šiandien sekmadienis!",
      "Jau šiandien sekmadienis!",
      "Deja, šiandien sekmadienis!"
     ],
     "answer": "Juk šiandien sekmadienis!",
     "note": "Ведь — juk. Jau — уже, deja — к сожалению.",
     "prompt": "Как это по-литовски?",
     "lang": "ru"
    },
    {
     "q": "На улице нет ни одного человека.",
     "options": [
      "Gatvėje nėra nė vieno žmogaus.",
      "Gatvėje nėra tik vieno žmogaus.",
      "Gatvėje nėra dar vieno žmogaus."
     ],
     "answer": "Gatvėje nėra nė vieno žmogaus.",
     "note": "«Ни одного» — nė vieno, а глагол с отрицанием: nėra nė vieno.",
     "prompt": "Как это по-литовски?",
     "lang": "ru"
    },
    {
     "q": "Lina turbūt serga.",
     "options": [
      "Лина, наверное, болеет.",
      "Лина точно болеет.",
      "Лина, к сожалению, болеет."
     ],
     "answer": "Лина, наверное, болеет.",
     "note": "Turbūt — наверное. «Точно» — tikrai, «к сожалению» — deja.",
     "prompt": "Выбери перевод",
     "optLang": "ru"
    },
    {
     "q": "Jonas net nepaskambino.",
     "options": [
      "Йонас даже не позвонил.",
      "Йонас ещё не позвонил.",
      "Йонас опять не позвонил."
     ],
     "answer": "Йонас даже не позвонил.",
     "note": "Net — даже. «Ещё не позвонил» — dar nepaskambino, «опять» — vėl.",
     "prompt": "Выбери перевод",
     "optLang": "ru"
    }
   ]
  },
  {
   "id": "u4-trys-formos",
   "title": "Siųsti – siunčia – siuntė — три формы глагола и падеж",
   "subtitle": "4E · Список глаголов: три основные формы и падеж — laukti ko, klausti ko, atsakyti į ką, ištekėti už ko.",
   "rule": "<p>Три основные формы: инфинитив – 3-е лицо настоящего – 3-е лицо прошедшего: <i lang=\"lt\">siųsti – siunčia – siuntė</i>. От 2-й формы — настоящее (<i lang=\"lt\">siunčiu</i>), от 3-й — прошедшее (<i lang=\"lt\">siunčiau</i>: t → č перед -iau), от инфинитива — будущее, условное, повелительное (<i lang=\"lt\">siųsiu, siųsčiau, siųsk</i>).</p><div class=\"table-wrap\"><table lang=\"lt\"><tr><th>инфинитив</th><th>настоящее</th><th>прошедшее</th></tr><tr><td>pirkti</td><td>perka</td><td>pirko</td></tr><tr><td>rasti</td><td>randa</td><td>rado</td></tr><tr><td>gauti</td><td>gauna</td><td>gavo</td></tr><tr><td>versti</td><td>verčia</td><td>vertė</td></tr><tr><td>atleisti</td><td>atleidžia</td><td>atleido</td></tr><tr><td>gimti</td><td>gimsta</td><td>gimė</td></tr><tr><td>mėgti</td><td>mėgsta</td><td>mėgo</td></tr><tr><td>susipažinti</td><td>susipažįsta</td><td>susipažino</td></tr><tr><td>išsiskirti</td><td>išsiskiria</td><td>išsiskyrė</td></tr><tr><td>priimti</td><td>priima</td><td>priėmė</td></tr></table></div><p><b>Падеж.</b> <i lang=\"lt\">Ką?</i> — у большинства (<i lang=\"lt\">skaityti, pirkti, siųsti, versti, kartoti, tvarkyti, mylėti, mėgti</i>). <i lang=\"lt\">Ko?</i> — <i lang=\"lt\">norėti, reikėti, trūkti, laukti, ieškoti, klausti, klausyti, atsiprašyti</i>. <i lang=\"lt\">Į ką?</i> — <i lang=\"lt\">atsakyti į laišką</i>. <i lang=\"lt\">Su kuo?</i> — <i lang=\"lt\">bendrauti, susipažinti, išsiskirti</i>. <i lang=\"lt\">Už ko?</i> — <i lang=\"lt\">ištekėti už Jono</i>; но <i lang=\"lt\">vesti ką</i>: <i lang=\"lt\">vedė Ievą</i>. <i lang=\"lt\">Atleisti ką</i> — уволить, <i lang=\"lt\">atleisti kam</i> — простить.</p><p>Ловушки: ждать автобус — <i lang=\"lt\">laukti autobuso</i>; спросить учителя — <i lang=\"lt\">klausti mokytojo</i>; ответить на письмо — <i lang=\"lt\">atsakyti į laišką</i>; выйти замуж за Йонаса — <i lang=\"lt\">ištekėti už Jono</i> (родительный!); извиниться перед коллегой — <i lang=\"lt\">atsiprašyti kolegos</i>. <i lang=\"lt\">Klausia</i> — спрашивает, <i lang=\"lt\">klauso</i> — слушает, а в прошедшем у обоих <i lang=\"lt\">klausė</i>.</p>",
   "items": [
    {
     "type": "match",
     "pairs": [
      [
       "vesti",
       "жениться (о мужчине)"
      ],
      [
       "ištekėti",
       "выйти замуж"
      ],
      [
       "gimti",
       "родиться"
      ],
      [
       "išsiskirti",
       "развестись"
      ],
      [
       "užaugti",
       "вырасти"
      ]
     ],
     "prompt": "Семья",
     "note": "vesti ką: Jonas vedė Ievą; ištekėti už ko: Ieva ištekėjo už Jono; išsiskirti su kuo; gimti – gimsta – gimė."
    },
    {
     "type": "match",
     "pairs": [
      [
       "versti",
       "переводить"
      ],
      [
       "reikšti",
       "значить"
      ],
      [
       "priimti",
       "принимать"
      ],
      [
       "kartoti",
       "повторять"
      ],
      [
       "tvarkyti",
       "убирать"
      ]
     ],
     "prompt": "Ещё глаголы из списка",
     "note": "versti – verčia – vertė, reikšti – reiškia – reiškė, priimti – priima – priėmė, kartoti – kartoja – kartojo, tvarkyti – tvarko – tvarkė."
    },
    {
     "q": "Šiandien man reikia ___ dokumentus į banką.",
     "options": [
      "siųsti",
      "siunčia",
      "siuntė"
     ],
     "answer": "siųsti",
     "tr": "Сегодня мне нужно отправить документы в банк.",
     "note": "siųsti – siunčia – siuntė. После reikia — инфинитив."
    },
    {
     "q": "Praeitą vasarą Paulius vedė ___.",
     "options": [
      "Eglę",
      "Eglės",
      "Eglei"
     ],
     "answer": "Eglę",
     "tr": "Прошлым летом Паулюс женился на Эгле.",
     "note": "Eglė → Eglę: vesti ką? — винительный, без предлога, хотя по-русски «женился на ком». А о женщине — ištekėti už ko."
    },
    {
     "q": "Dabar mano sesuo gyvena Paryžiuje ir ___ knygas iš prancūzų kalbos.",
     "options": [
      "verčia",
      "versti",
      "vertė"
     ],
     "answer": "verčia",
     "tr": "Сейчас моя сестра живёт в Париже и переводит книги с французского.",
     "note": "versti – verčia – vertė. Dabar и gyvena — настоящее время, поэтому verčia."
    },
    {
     "q": "Rūta dirba sekretore ir kasdien ___ daug laiškų.",
     "options": [
      "gauna",
      "gauti",
      "gavo"
     ],
     "answer": "gauna",
     "tr": "Рута работает секретарём и каждый день получает много писем.",
     "note": "gauti – gauna – gavo. Dirba — настоящее время, значит, и gauna."
    },
    {
     "q": "Pernai mano kolega ___ su žmona.",
     "options": [
      "išsiskyrė",
      "išsiskirti",
      "išsiskiria"
     ],
     "answer": "išsiskyrė",
     "tr": "В прошлом году мой коллега развёлся с женой.",
     "note": "išsiskirti – išsiskiria – išsiskyrė. Pernai — прошедшее время."
    },
    {
     "q": "Mūsų dukra ___ Vilniuje, bet užaugo Kaune.",
     "options": [
      "gimė",
      "gimti",
      "gimsta"
     ],
     "answer": "gimė",
     "tr": "Наша дочь родилась в Вильнюсе, но выросла в Каунасе.",
     "note": "gimti – gimsta – gimė. Užaugo — прошедшее, значит, и gimė."
    },
    {
     "q": "Pernai mano sūnų ___ į universitetą.",
     "options": [
      "priėmė",
      "priima",
      "priimti"
     ],
     "answer": "priėmė",
     "tr": "В прошлом году моего сына приняли в университет.",
     "note": "priimti – priima – priėmė. Pernai — прошедшее время."
    },
    {
     "q": "Lina jau dešimt minučių laukia ___ prie kavinės.",
     "options": [
      "vyro",
      "vyrą",
      "vyrui"
     ],
     "answer": "vyro",
     "tr": "Лина уже десять минут ждёт мужа у кафе.",
     "note": "vyras → vyro: laukti ko? — родительный (laukiu autobuso, laukiu vyro)."
    },
    {
     "q": "Turistas klausia ___, kur yra stotis.",
     "options": [
      "policininko",
      "policininką",
      "policininkui"
     ],
     "answer": "policininko",
     "tr": "Турист спрашивает полицейского, где вокзал.",
     "note": "policininkas → policininko: klausti ko? — родительный, а не винительный, как в русском."
    },
    {
     "q": "Darius greitai atsakė ___.",
     "options": [
      "į mano žinutę",
      "ant mano žinutės",
      "mano žinutę"
     ],
     "answer": "į mano žinutę",
     "tr": "Дарюс быстро ответил на моё сообщение.",
     "note": "žinutė → į žinutę: atsakyti į ką? — į + винительный, как «ответить на что». Ant — «на» только о поверхности: ant stalo."
    },
    {
     "q": "Mano draugė ištekėjo už ___ ir dabar gyvena Lenkijoje.",
     "options": [
      "lenko",
      "lenką",
      "lenku"
     ],
     "answer": "lenko",
     "tr": "Моя подруга вышла замуж за поляка и теперь живёт в Польше.",
     "note": "lenkas → už lenko: ištekėti už ko? — родительный, а не винительный, как «за кого» по-русски."
    },
    {
     "q": "Vakar atsiprašiau ___ už triukšmą.",
     "options": [
      "kaimynės",
      "kaimynei",
      "kaimynė"
     ],
     "answer": "kaimynės",
     "tr": "Вчера я извинился перед соседкой за шум.",
     "note": "kaimynė → kaimynės: atsiprašyti ko? — родительный; за что — už + винительный (už triukšmą)."
    },
    {
     "q": "Direktorius atleido ___ iš darbo.",
     "options": [
      "vadybininką",
      "vadybininkui",
      "vadybininko"
     ],
     "answer": "vadybininką",
     "tr": "Директор уволил менеджера.",
     "note": "vadybininkas → vadybininką: atleisti ką? — уволить. Atleisti kam? — простить: Atleisk man!"
    }
   ]
  }
 ],
 "tests": [
  {
   "id": "t-4a",
   "code": "4A",
   "title": "Gero savaitgalio!",
   "subtitle": "Свободное время, выставка и театр, глаголы досуга и их падежи, предлоги направления, когда и как часто.",
   "from": [
    "u4-laisvalaikis",
    "u4-paroda",
    "u4-zaisti",
    "u4-kryptis",
    "u4-kada",
    "u4-daznai"
   ]
  },
  {
   "id": "t-4b",
   "code": "4B",
   "title": "Mano diena",
   "subtitle": "Распорядок дня, который час и во сколько, прошедшее время всех глаголов, слова прошлого, сколько раз в неделю.",
   "from": [
    "u4-rutina",
    "u4-valandos",
    "u4-kelinta",
    "u4-dirbau",
    "u4-pernai",
    "u4-kartai"
   ]
  },
  {
   "id": "t-4c",
   "code": "4C",
   "title": "Kaip praėjo jūsų atostogos?",
   "subtitle": "Поездки и транспорт: вокзал, билеты, багаж; на чём едем (творительный), номер автобуса, глаголы поездок, как доехать, косвенный вопрос.",
   "from": [
    "u4-transportas",
    "u4-autobusu",
    "u4-skrendu",
    "u4-tiesiai",
    "u4-ar-zinai"
   ]
  },
  {
   "id": "t-4d",
   "code": "4D",
   "title": "Tai kokie planai?",
   "subtitle": "Будущее время и фразы о планах, месяцы и даты, приставки at-, iš-, nu-, маршрут iš … per … į.",
   "from": [
    "u4-busiu",
    "u4-dirbsiu",
    "u4-menesiai",
    "u4-priesdeliai",
    "u4-marsrutas"
   ]
  },
  {
   "id": "t-4e",
   "code": "4E",
   "title": "Žavingas gyvenimas",
   "subtitle": "Повторение перед тестом: все времена и наклонения, kad + условное, su и предлоги, наречия и частицы, глаголы и падежи — и все задания 4A–4D вперемешку.",
   "from": [
    "u4-laisvalaikis",
    "u4-paroda",
    "u4-zaisti",
    "u4-kryptis",
    "u4-kada",
    "u4-daznai",
    "u4-rutina",
    "u4-valandos",
    "u4-kelinta",
    "u4-dirbau",
    "u4-pernai",
    "u4-kartai",
    "u4-transportas",
    "u4-autobusu",
    "u4-skrendu",
    "u4-tiesiai",
    "u4-ar-zinai",
    "u4-busiu",
    "u4-dirbsiu",
    "u4-menesiai",
    "u4-priesdeliai",
    "u4-marsrutas",
    "u4-laiku-apzvalga",
    "u4-kad-tariamoji",
    "u4-su-draugais",
    "u4-deja-beje",
    "u4-trys-formos"
   ]
  }
 ]
});
