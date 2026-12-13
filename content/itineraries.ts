import type { Itinerary } from '@/content/types'

export const itineraries: Itinerary[] = [
  {
    slug: 'yerevan-one-day',
    pace: 'day',
    image: 'yerevan-republic.jpg',
    title: { en: 'One day in the capital’s orbit', hy: 'Մեկ օր մայրաքաղաքի ուղեծրում', ru: 'Один день на орбите столицы' },
    summary: {
      en: 'A single generous day: the centre on foot, then the gorge of Garni and Geghard, and a return before the city closes its courtyards.',
      hy: 'Մեկ առատ օր. կենտրոնը ոտքով, հետո Գառնու և Գեղարդի կիրճը, և վերադարձ նախքան քաղաքը կփակի իր բակերը։',
      ru: 'Один щедрый день: центр пешком, затем ущелье Гарни и Гегарда и возвращение, пока город не закроет дворы.',
    },
    body: {
      en: ['This is the day most first visits attempt, and it works if it stays honest about time. Morning in Yerevan, midday in the gorge, evening back among streets rather than in a rush to a third region.', 'Skip Sevan. Skip the south. The orbit of the capital is already a full day when the temple, the columns, and the rock-cut rooms are allowed to be themselves.'],
      hy: ['Սա այն օրն է, որ առաջին այցերի մեծ մասը փորձում է, և այն աշխատում է, եթե ժամանակի հարցում անկեղծ է մնում։', 'Բաց թողեք Սևանը։ Բաց թողեք հարավը։ Մայրաքաղաքի ուղեծիրն արդեն լիքը օր է։'],
      ru: ['Это день, который пытается провести большинство первых визитов, и он работает, если честен со временем.', 'Пропустите Севан. Пропустите юг. Орбита столицы уже полный день.'],
    },
    days: [
      {
        title: { en: 'Centre, then the gorge', hy: 'Կենտրոն, հետո կիրճ', ru: 'Центр, затем ущелье' },
        text: {
          en: 'Walk Republic Square toward the Cascade while the light is still kind. Leave for Garni before noon, walk down to the basalt if you can, and continue to Geghard. Return to Yerevan for a courtyard dinner rather than a further drive.',
          hy: 'Քայլեք Հանրապետության հրապարակից դեպի Կասկադ, քանի դեռ լույսը մեղմ է։ Կեսօրից առաջ մեկնեք Գառնի, հնարավորության դեպքում իջեք բազալտի մոտ և շարունակեք Գեղարդ։ Վերադարձեք Երևան՝ բակային ընթրիքի, ոչ թե ևս մի ճանապարհի։',
          ru: 'Пройдите от площади Республики к Каскаду, пока свет ещё мягкий. До полудня уезжайте в Гарни, спуститесь к базальту, если можете, и продолжайте в Гегард. Вернитесь в Ереван к ужину во дворе, а не к ещё одной дороге.',
        },
        places: ['yerevan', 'garni'],
      },
    ],
  },
  {
    slug: 'sevan-weekend',
    pace: 'weekend',
    image: 'lake-sevan.jpg',
    title: { en: 'A weekend on the water', hy: 'Հանգստյան օրեր ջրի վրա', ru: 'Выходные на воде' },
    summary: {
      en: 'Two nights between the lake and the forest: Sevan’s wind, then Dilijan’s shade, without collecting the whole north.',
      hy: 'Երկու գիշեր լճի և անտառի միջև. Սևանի քամին, հետո Դիլիջանի ստվերը, առանց ամբողջ հյուսիսը հավաքելու։',
      ru: 'Две ночи между озером и лесом: ветер Севана, затем тень Дилижана, без сбора всего севера.',
    },
    body: {
      en: ['The weekend resists the urge to add Lori. Lake and forest are already two climates. One night on the shore and one in Dilijan lets each be felt.', 'If the wind is hard, shift the swimming ambition and keep the looking. Sevanavank in the early morning is the fixed point. Everything else can bend.'],
      hy: ['Հանգստյան օրերը դիմանում են Լոռին ավելացնելու ցանկությանը։ Լիճն ու անտառն արդեն երկու կլիմա են։', 'Եթե քամին խիստ է, տեղափոխեք լողի հավակնությունը և պահեք նայելը։'],
      ru: ['Эти выходные сопротивляются желанию добавить Лори. Озеро и лес уже два климата.', 'Если ветер жёсткий, сдвиньте купание и оставьте смотрение.'],
    },
    days: [
      {
        title: { en: 'The peninsula and the shore', hy: 'Թերակղզին և ափը', ru: 'Полуостров и берег' },
        text: {
          en: 'Reach Sevan before the peninsula is crowded. Climb, look, and then follow a shore that is not only the car park. Sleep near the water if the wind allows, or inland in Gavar if you want a calmer night.',
          hy: 'Հասեք Սևան նախքան թերակղզին կմարդաշատվի։ Բարձրացեք, նայեք, հետո գնացեք մի ափով, որ միայն կայանատեղին չէ։',
          ru: 'Доберитесь до Севана, пока полуостров не переполнен. Поднимитесь, посмотрите и пройдите берегом, который не сводится к стоянке.',
        },
        places: ['sevan', 'gavar'],
      },
      {
        title: { en: 'Into the forest', hy: 'Դեպի անտառ', ru: 'В лес' },
        text: {
          en: 'Cross to Dilijan. Walk the old street, then Haghartsin or Goshavank, not both if the morning was already long. Sleep in the forest and leave the canyon monasteries for another journey.',
          hy: 'Անցեք Դիլիջան։ Քայլեք հին փողոցով, հետո Հաղարծին կամ Գոշավանք, ոչ թե երկուսն էլ, եթե առավոտն արդեն երկար էր։',
          ru: 'Переезжайте в Дилижан. Пройдите старую улицу, затем Агарцин или Гошаванк — не оба, если утро уже было долгим.',
        },
        places: ['dilijan'],
      },
    ],
  },
  {
    slug: 'classic-south-three-days',
    pace: 'multi',
    image: 'tatev.jpg',
    title: { en: 'Three days toward the south', hy: 'Երեք օր դեպի հարավ', ru: 'Три дня на юг' },
    summary: {
      en: 'Areni and Noravank, a night in Goris, Tatev on its own day, and no pretence that Meghri fits as well.',
      hy: 'Արենի և Նորավանք, գիշեր Գորիսում, Տաթևն իր օրը, և ոչ մի ձևացում, թե Մեղրին էլ է տեղավորվում։',
      ru: 'Арени и Нораванк, ночь в Горисе, Татев своим днём и без притворства, будто Мегри тоже умещается.',
    },
    body: {
      en: ['The south punishes compression. This route stops at the Tatev rim and lets Meghri remain a further journey. Three days is enough for the gorge, the rocks of Goris, and one unhurried monastery morning.', 'Sleep twice in the south if you can. The second morning is when the region stops feeling like a road.'],
      hy: ['Հարավը պատժում է սեղմումը։ Այս երթուղին կանգ է առնում Տաթևի եզրին և Մեղրին թողնում է հետագա ճամփորդության։', 'Երկու անգամ քնեք հարավում, եթե կարող եք։'],
      ru: ['Юг наказывает сжатие. Этот маршрут останавливается на кромке Татева и оставляет Мегри дальней поездкой.', 'Ночуйте на юге дважды, если можете.'],
    },
    days: [
      {
        title: { en: 'The red gorge', hy: 'Կարմիր կիրճը', ru: 'Красное ущелье' },
        text: {
          en: 'Leave Yerevan toward Areni. Sit for wine. Walk a little of the gorge. Continue to Noravank while the cliffs are lit. Sleep in Yeghegnadzor or push on only if Goris is still a daylight arrival.',
          hy: 'Երևանից շարժվեք դեպի Արենի։ Նստեք գինու։ Մի քիչ քայլեք կիրճով։ Շարունակեք Նորավանք, քանի դեռ ժայռերը լուսավորված են։',
          ru: 'Выезжайте из Еревана к Арени. Сядьте за вино. Пройдите немного ущелья. Продолжайте в Нораванк, пока скалы освещены.',
        },
        places: ['areni', 'yeghegnadzor'],
      },
      {
        title: { en: 'Rocks and a cave gorge', hy: 'Ժայռեր և քարանձավային կիրճ', ru: 'Скалы и пещерное ущелье' },
        text: {
          en: 'Reach Goris with time to walk the grid at dusk. If the day is still bright, Khndzoresk is the added gorge, not a second monastery.',
          hy: 'Հասեք Գորիս այնպես, որ մթնշաղին քայլեք փողոցներով։ Եթե օրը դեռ պայծառ է, Խնձորեսկը լրացուցիչ կիրճն է, ոչ թե երկրորդ վանքը։',
          ru: 'Доберитесь до Гориса так, чтобы пройти улицы в сумерках. Если свет ещё есть, Хндзореск — добавленное ущелье, а не второй монастырь.',
        },
        places: ['goris'],
      },
      {
        title: { en: 'The rim', hy: 'Եզրը', ru: 'Кромка' },
        text: {
          en: 'Give Tatev the morning. Road or cableway, then time on the cliff. Do not start for Yerevan until you have actually stopped walking. The return is long enough already.',
          hy: 'Տաթևին տվեք առավոտը։ Ճանապարհ կամ ճոպանուղի, հետո ժամանակ ժայռին։ Մի սկսեք դեպի Երևան, քանի դեռ իրոք չեք դադարել քայլել։',
          ru: 'Отдайте Татеву утро. Дорога или канатка, затем время на обрыве. Не выезжайте в Ереван, пока действительно не перестали ходить.',
        },
        places: ['tatev'],
      },
    ],
  },
  {
    slug: 'dilijan-forests-weekend',
    pace: 'weekend',
    image: 'dilijan-town.jpg',
    title: { en: 'A forest weekend', hy: 'Անտառային հանգստյան օրեր', ru: 'Лесные выходные' },
    summary: {
      en: 'Two nights in Dilijan, with monasteries as walks and no obligation to see the lake.',
      hy: 'Երկու գիշեր Դիլիջանում, վանքերը որպես զբոսանքներ, և ոչ մի պարտավորություն տեսնելու լիճը։',
      ru: 'Две ночи в Дилижане, монастыри как прогулки и без обязанности увидеть озеро.',
    },
    body: {
      en: ['This weekend is for people who already know they want shade. Haghartsin one day, Goshavank the next, and a long breakfast in between.', 'Ijevan can be a lower, warmer afternoon if the forest feels closed. Berd is optional and only if you like the idea of fewer famous gates.'],
      hy: ['Այս հանգստյան օրերը նրանց համար են, ով արդեն գիտի, որ ստվեր է ուզում։', 'Իջևանը կարող է լինել ավելի ցածր, ավելի տաք կեսօր, եթե անտառը փակ է թվում։'],
      ru: ['Эти выходные для тех, кто уже знает, что хочет тень.', 'Иджеван может стать более низким и тёплым полуднем, если лес кажется закрытым.'],
    },
    days: [
      {
        title: { en: 'Arrival and Haghartsin', hy: 'Ժամանում և Հաղարծին', ru: 'Приезд и Агарцин' },
        text: {
          en: 'Settle in Dilijan and walk before you drive. Haghartsin in the later light is enough for the first day. Eat slowly. The town is small and does not require a nightlife plan.',
          hy: 'Հաստատվեք Դիլիջանում և քայլեք, նախքան կվարեք։ Ուշ լույսի Հաղարծինը բավարար է առաջին օրվա համար։',
          ru: 'Устройтесь в Дилижане и пройдите пешком, прежде чем садиться за руль. Агарцина в позднем свете достаточно для первого дня.',
        },
        places: ['dilijan'],
      },
      {
        title: { en: 'Goshavank, then optional lower valley', hy: 'Գոշավանք, հետո կամընտիր ցածր հովիտ', ru: 'Гошаванк, затем по желанию нижняя долина' },
        text: {
          en: 'Morning at Goshavank for the khachkars and the village clearing. If energy remains, Ijevan is the contrast. If it does not, repeat a short forest path and call the weekend complete.',
          hy: 'Առավոտը Գոշավանքում՝ խաչքարերի և գյուղական բացատի համար։ Եթե ուժ կա, Իջևանը հակադրությունն է։',
          ru: 'Утро в Гошаванке ради хачкаров и деревенской поляны. Если силы есть, Иджеван — контраст.',
        },
        places: ['dilijan', 'ijevan'],
      },
    ],
  },
  {
    slug: 'week-across-armenia',
    pace: 'multi',
    image: 'south-road.jpg',
    title: { en: 'A week across the country', hy: 'Մեկ շաբաթ երկրով մեկ', ru: 'Неделя через страну' },
    summary: {
      en: 'Seven days from the valley to the lake, the forest, the north, and the south, with nights chosen so the driving stays human.',
      hy: 'Յոթ օր հովտից դեպի լիճ, անտառ, հյուսիս և հարավ, գիշերներով, որոնք ընտրված են, որպեսզի վարելը մնա մարդկային։',
      ru: 'Семь дней от долины к озеру, лесу, северу и югу, с ночами, выбранными так, чтобы вождение оставалось человеческим.',
    },
    body: {
      en: ['This is the long route for a first serious journey, not a list of every landmark. Nights fall in Yerevan, Sevan or Dilijan, Vanadzor or Gyumri, and Goris.', 'The south gets two days because it is far. The north gets one canyon day because more would blur the churches. Rest is part of the route, not a failure of ambition.'],
      hy: ['Սա երկար երթուղի է առաջին լուրջ ճամփորդության համար, ոչ թե բոլոր հուշարձանների ցանկ։', 'Հարավը ստանում է երկու օր, որովհետև հեռու է։ Հյուսիսը ստանում է մեկ կիրճային օր։'],
      ru: ['Это длинный маршрут для первой серьёзной поездки, а не список всех памятников.', 'Юг получает два дня, потому что он далёк. Север получает один каньонный день.'],
    },
    days: [
      {
        title: { en: 'Yerevan and the valley', hy: 'Երևան և հովիտ', ru: 'Ереван и долина' },
        text: { en: 'Arrive and walk the centre. If the mountain is clear, Khor Virap belongs to the late afternoon, not to a rushed dawn.', hy: 'Հասեք և քայլեք կենտրոնով։ Եթե լեռը պարզ է, Խոր Վիրապը պատկանում է ուշ կեսօրին։', ru: 'Прибудьте и пройдите центр. Если гора ясна, Хор Вирап принадлежит позднему дню.' },
        places: ['yerevan', 'artashat'],
      },
      {
        title: { en: 'Garni, then toward the water', hy: 'Գառնի, հետո դեպի ջուր', ru: 'Гарни, затем к воде' },
        text: { en: 'Morning in the gorge, afternoon transfer toward Sevan. Sleep by the lake rather than driving into the forest the same evening.', hy: 'Առավոտը կիրճում, կեսօրից հետո տեղափոխություն դեպի Սևան։', ru: 'Утро в ущелье, после полудня переезд к Севану.' },
        places: ['garni', 'sevan'],
      },
      {
        title: { en: 'Forest', hy: 'Անտառ', ru: 'Лес' },
        text: { en: 'Dilijan and one monastery. Keep the second in reserve so the day can end early.', hy: 'Դիլիջան և մեկ վանք։ Երկրորդը պահեք պահեստում, որ օրը կարողանա վաղ ավարտվել։', ru: 'Дилижан и один монастырь. Второй держите в запасе, чтобы день мог закончиться рано.' },
        places: ['dilijan'],
      },
      {
        title: { en: 'The canyon or the black city', hy: 'Կիրճը կամ սև քաղաքը', ru: 'Каньон или чёрный город' },
        text: { en: 'Choose Lori’s monasteries or a night in Gyumri. Doing both well is a different week. This day picks one character and stays with it.', hy: 'Ընտրեք Լոռու վանքերը կամ գիշեր Գյումրիում։ Երկուսն էլ լավ անելը այլ շաբաթ է։', ru: 'Выберите монастыри Лори или ночь в Гюмри. Сделать хорошо и то и другое — другая неделя.' },
        places: ['alaverdi', 'gyumri'],
      },
      {
        title: { en: 'Return and turn south', hy: 'Վերադարձ և շրջադարձ դեպի հարավ', ru: 'Возврат и поворот на юг' },
        text: { en: 'Cross back toward the centre only as a corridor. Sleep in Vayots Dzor after Noravank, not in Yerevan, if the south is tomorrow.', hy: 'Կենտրոնով անցեք միայն որպես միջանցք։ Քնեք Վայոց ձորում Նորավանքից հետո, ոչ թե Երևանում, եթե վաղը հարավն է։', ru: 'Центр используйте только как коридор. Ночуйте в Вайоц Дзоре после Нораванка, а не в Ереване, если завтра юг.' },
        places: ['yeghegnadzor'],
      },
      {
        title: { en: 'Goris', hy: 'Գորիս', ru: 'Горис' },
        text: { en: 'A long but daylight drive to Goris. Walk at dusk. Leave Tatev for the morning so it is not a weary arrival.', hy: 'Երկար, բայց լուսավոր ճանապարհ դեպի Գորիս։ Քայլեք մթնշաղին։ Տաթևը թողեք առավոտյան։', ru: 'Долгая, но светлая дорога в Горис. Пройдите в сумерках. Татев оставьте на утро.' },
        places: ['goris'],
      },
      {
        title: { en: 'Tatev and the long return', hy: 'Տաթև և երկար վերադարձ', ru: 'Татев и долгий возврат' },
        text: { en: 'Morning on the rim, then the drive north. The week ends honestly tired. That is preferable to a route that pretended the country was smaller.', hy: 'Առավոտը եզրին, հետո ճանապարհը հյուսիս։ Շաբաթն ավարտվում է անկեղծ հոգնած։ Դա նախընտրելի է այն երթուղուց, որ ձևացնում էր, թե երկիրն ավելի փոքր է։', ru: 'Утро на кромке, затем дорога на север. Неделя заканчивается честно усталой. Это лучше маршрута, который притворялся, будто страна меньше.' },
        places: ['tatev', 'yerevan'],
      },
    ],
  },
]
