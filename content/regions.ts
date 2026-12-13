import type { Region } from '@/content/types'

export const regions: Region[] = [
  {
    slug: 'yerevan-ararat',
    image: 'khor-virap.jpg',
    title: { en: 'Yerevan and the Ararat valley', hy: 'Երևան և Արարատյան հովիտ', ru: 'Ереван и Араратская долина' },
    summary: {
      en: 'The capital, the orchards, and the long plain under the mountain. This is where most journeys start, and where the oldest names still sit in the fields.',
      hy: 'Մայրաքաղաքը, այգիներն ու լեռան տակ փռված երկար դաշտը։ Այստեղ են սկսվում ճամփորդությունների մեծ մասը, և այստեղ հին անունները դեռ նստած են դաշտերում։',
      ru: 'Столица, сады и длинная равнина под горой. Здесь начинается большинство поездок, и здесь древние имена всё ещё лежат в полях.',
    },
    body: {
      en: [
        'Yerevan is the walkable centre of this region, but the valley is the larger subject. Vagharshapat, Artashat, and Armavir keep the plain’s older geography: churches, memorial ground, fruit, and the mountain’s changing mood.',
        'A good valley day is not a checklist of gates. It is a sequence of distances — square, field, ruin, orchard — with the heat and the light taken seriously. The mountain may appear or not. The region remains either way.',
      ],
      hy: [
        'Երևանը այս տարածաշրջանի քայլելի կենտրոնն է, բայց հովիտն ավելի մեծ թեմա է։ Վաղարշապատը, Արտաշատը և Արմավիրը պահում են դաշտի ավելի հին աշխարհագրությունը. եկեղեցիներ, հուշային հող, պտուղ և լեռան փոխվող տրամադրությունը։',
        'Լավ հովտային օրը դարպասների ցանկ չէ։ Այն հեռավորությունների հաջորդականություն է, որտեղ շոգն ու լույսը լուրջ են վերցվում։ Լեռը կարող է երևալ կամ ոչ։ Տարածաշրջանը մնում է երկու դեպքում էլ։',
      ],
      ru: [
        'Ереван — пеший центр этого края, но долина — более крупная тема. Вагаршапат, Арташат и Армавир держат старую географию равнины: церкви, мемориальная земля, фрукты и переменчивое настроение горы.',
        'Хороший день в долине — не список ворот. Это последовательность дистанций, где жару и свет принимают всерьёз. Гора может появиться или нет. Край остаётся в обоих случаях.',
      ],
    },
    destinations: ['yerevan', 'vagharshapat', 'armavir', 'artashat'],
    landmarks: ['republic-square', 'cascade', 'matenadaran', 'khor-virap', 'zvartnots', 'sardarapat', 'tsitsernakaberd'],
    experiences: ['yerevan-at-dusk', 'tonir-tables'],
    itineraries: ['yerevan-one-day', 'week-across-armenia'],
    articles: ['walking-yerevan', 'lavash-and-the-tonir', 'stone-and-light'],
  },
  {
    slug: 'sevan-gegharkunik',
    image: 'lake-sevan.jpg',
    title: { en: 'Lake Sevan and Gegharkunik', hy: 'Սևանա լիճ և Գեղարքունիք', ru: 'Озеро Севан и Гегаркуник' },
    summary: {
      en: 'High water, highland towns, and weather that can rewrite an afternoon. The lake is the region’s centre and also its horizon.',
      hy: 'Բարձր ջուր, բարձրավանդակային ավաններ և եղանակ, որ կարող է վերագրել կեսօրը։ Լիճը տարածաշրջանի կենտրոնն է և նաև նրա հորիզոնը։',
      ru: 'Высокая вода, высокогорные городки и погода, способная переписать день. Озеро — и центр края, и его горизонт.',
    },
    body: {
      en: [
        'Sevan, Gavar, and Martuni each face the water differently. The peninsula is the famous height. The southern shore is wider and less arranged. The inland town of Gavar reminds you that the plateau is also fields and ordinary life.',
        'Wind is the region’s editor. Build a day with fewer ambitions and warmer clothes than the sun suggests. Dilijan is close enough to pair forest with water, and far enough that they should not be blurred into one hurried loop.',
      ],
      hy: [
        'Սևանը, Գավառը և Մարտունին ջրին նայում են տարբեր կերպ։ Թերակղզին հայտնի բարձրությունն է։ Հարավային ափն ավելի լայն է և ավելի քիչ դասավորված։',
        'Քամին տարածաշրջանի խմբագիրն է։ Օրը կառուցեք ավելի քիչ հավակնությամբ և ավելի տաք հագուստով, քան արևն է հուշում։',
      ],
      ru: [
        'Севан, Гавар и Мартуни смотрят на воду по-разному. Полуостров — знаменитая высота. Южный берег шире и менее устроен.',
        'Ветер — редактор края. Собирайте день с меньшими амбициями и более тёплой одеждой, чем намекает солнце.',
      ],
    },
    destinations: ['sevan', 'gavar', 'martuni'],
    landmarks: ['lake-sevan', 'sevanavank'],
    experiences: ['sevan-shores', 'highland-walks'],
    itineraries: ['sevan-weekend'],
    articles: ['sevan-in-four-weathers'],
  },
  {
    slug: 'dilijan-tavush',
    image: 'dilijan.jpg',
    title: { en: 'Dilijan and Tavush', hy: 'Դիլիջան և Տավուշ', ru: 'Дилижан и Тавуш' },
    summary: {
      en: 'Forest towns, monastery clearings, and the north-eastern roads that continue after the famous walks end.',
      hy: 'Անտառային ավաններ, վանական բացատներ և հյուսիս-արևելյան ճանապարհներ, որ շարունակվում են հայտնի զբոսանքներից հետո։',
      ru: 'Лесные городки, монастырские поляны и северо-восточные дороги, которые продолжаются после знаменитых прогулок.',
    },
    body: {
      en: [
        'Dilijan is the region’s green room. Haghartsin and Goshavank sit in its orbit. Ijevan is lower and more of a river town, and beyond it Berd and Noyemberyan keep a borderland quiet that short itineraries usually omit.',
        'The pleasure is moisture, shade, and a slower breakfast. Do not collect every monastery before noon. The forest is the point, and it disappears if the day becomes a sequence of car parks.',
      ],
      hy: [
        'Դիլիջանը տարածաշրջանի կանաչ սենյակն է։ Հաղարծինն ու Գոշավանքը նրա ուղեծրում են։ Իջևանն ավելի ցածր է, իսկ դրանից այն կողմ Բերդն ու Նոյեմբերյանը պահում են մի լռություն, որ կարճ երթուղիները սովորաբար բաց են թողնում։',
        'Հաճույքը խոնավությունն է, ստվերը և ավելի դանդաղ նախաճաշը։ Մի հավաքեք բոլոր վանքերը մինչև կեսօր։',
      ],
      ru: [
        'Дилижан — зелёная комната края. Агарцин и Гошаванк на его орбите. Иджеван ниже и речнее, а дальше Берд и Ноемберян держат пограничную тишину, которую короткие маршруты обычно пропускают.',
        'Удовольствие — во влаге, тени и более медленном завтраке. Не собирайте все монастыри до полудня.',
      ],
    },
    destinations: ['dilijan', 'ijevan', 'berd', 'noyemberyan'],
    landmarks: ['haghartsin', 'goshavank'],
    experiences: ['forest-roads', 'monastery-days'],
    itineraries: ['dilijan-forests-weekend'],
    articles: ['forest-hours-dilijan', 'a-table-of-herbs'],
  },
  {
    slug: 'lori',
    image: 'debed.jpg',
    title: { en: 'Lori and the Debed canyon', hy: 'Լոռի և Դեբեդի կիրճ', ru: 'Лори и каньон Дебед' },
    summary: {
      en: 'A wooded north of canyon monasteries, a working valley city, and higher towns where the land opens into pine and weather.',
      hy: 'Անտառածածկ հյուսիս՝ կիրճի վանքերով, աշխատող հովտային քաղաքով և ավելի բարձր ավաններով, որտեղ երկիրը բացվում է սոճու ու եղանակի մեջ։',
      ru: 'Лесистый север каньонных монастырей, рабочий город долины и более высокие городки, где земля раскрывается в сосны и погоду.',
    },
    body: {
      en: [
        'Vanadzor is the practical base. Alaverdi is the steep gateway to Sanahin, Haghpat, and Akhtala. Stepanavan, higher and more open, is the Lori that is about horizon rather than another church door.',
        'The canyon day should be one day, not a blur on the way back to Yerevan. Vertical country takes time, and the painted interior at Akhtala is worth the last kilometres.',
      ],
      hy: [
        'Վանաձորը գործնական հենակետն է։ Ալավերդին զառիթափ դարպասն է դեպի Սանահին, Հաղպատ և Ախթալա։ Ստեփանավանը, ավելի բարձր և բաց, այն Լոռին է, որ հորիզոնի մասին է։',
        'Կիրճի օրը պետք է մեկ օր լինի, ոչ թե շաղ Երևան վերադարձի ճանապարհին։',
      ],
      ru: [
        'Ванадзор — практическая база. Алаверди — крутые ворота к Санаину, Ахпату и Ахтале. Степанаван, выше и открытее, — тот Лори, который про горизонт.',
        'Каньонный день должен быть одним днём, а не смазанным возвратом в Ереван.',
      ],
    },
    destinations: ['vanadzor', 'alaverdi', 'stepanavan'],
    landmarks: ['sanahin', 'haghpat', 'akhtala'],
    experiences: ['monastery-days', 'reading-old-stone'],
    itineraries: ['week-across-armenia'],
    articles: ['reading-the-debed', 'stone-and-light'],
  },
  {
    slug: 'shirak',
    image: 'gyumri.jpg',
    title: { en: 'Shirak and Gyumri', hy: 'Շիրակ և Գյումրի', ru: 'Ширак и Гюмри' },
    summary: {
      en: 'The north-western plain and its black-stone city, with a drier climate, a sharper wit, and architecture that does not imitate the capital.',
      hy: 'Հյուսիս-արևմտյան դաշտը և նրա սև քարի քաղաքը՝ ավելի չոր կլիմայով, ավելի սուր հումորով և ճարտարապետությամբ, որ չի ընդօրինակում մայրաքաղաքը։',
      ru: 'Северо-западная равнина и её город из чёрного камня: более сухой климат, более острый юмор и архитектура, которая не подражает столице.',
    },
    body: {
      en: [
        'Gyumri is the region’s reason and its reward. The grid of dark tuff, the courtyards, and the cultural life are enough for a night that is not organised around a viewpoint.',
        'The plain around the city is wide and often cold. Winters are serious. Late spring and early autumn show the stone at its most generous, and the road from Yerevan is straightforward enough to make the stay easy to justify.',
      ],
      hy: [
        'Գյումրին տարածաշրջանի պատճառն է և պարգևը։ Մուգ տուֆի ցանցը, բակերը և մշակութային կյանքը բավարար են մի գիշերվա համար, որ դիտակետի շուրջ չի կազմակերպվում։',
        'Քաղաքի շուրջ դաշտը լայն է և հաճախ ցուրտ։ Ձմեռները լուրջ են։',
      ],
      ru: [
        'Гюмри — и причина края, и награда. Сетка тёмного туфа, дворы и культурная жизнь достаточны для ночи, которая не организована вокруг смотровой.',
        'Равнина вокруг широка и часто холодна. Зимы серьёзные.',
      ],
    },
    destinations: ['gyumri'],
    landmarks: [],
    experiences: ['reading-old-stone', 'yerevan-at-dusk'],
    itineraries: ['week-across-armenia'],
    articles: ['gyumri-after-the-stone', 'carved-cross-stones'],
  },
  {
    slug: 'vayots-dzor',
    image: 'noravank.jpg',
    title: { en: 'Vayots Dzor', hy: 'Վայոց ձոր', ru: 'Вайоц Дзор' },
    summary: {
      en: 'Red gorges, wine villages, and a highland resort above them. The region changes altitude more honestly than most.',
      hy: 'Կարմիր կիրճեր, գինու գյուղեր և դրանց վերևի բարձրավանդակային հանգստավայր։ Տարածաշրջանը բարձրությունը փոխում է ավելի անկեղծ, քան շատերը։',
      ru: 'Красные ущелья, винные сёла и высокогорный курорт над ними. Край меняет высоту честнее многих.',
    },
    body: {
      en: [
        'Yeghegnadzor is the base, Areni and Noravank the gorge, Vayk the hinge toward Syunik, and Jermuk the cooler night above it all. Trying to do them as a single blur from Yerevan wastes the point of the elevation.',
        'Autumn harvest changes the roads. Midsummer heat sits in the gorge and lifts at Jermuk. The red rock is the colour people remember; the wine is the conversation that should be sat down for.',
      ],
      hy: [
        'Եղեգնաձորը հենակետն է, Արենին ու Նորավանքը՝ կիրճը, Վայքը՝ ծխնին դեպի Սյունիք, Ջերմուկը՝ ավելի զով գիշերը վերևում։',
        'Աշնանային բերքը փոխում է ճանապարհները։ Ամռան շոգը նստում է կիրճում և բարձրանում Ջերմուկում։',
      ],
      ru: [
        'Ехегнадзор — база, Арени и Нораванк — ущелье, Вайк — шарнир к Сюнику, Джермук — более прохладная ночь наверху.',
        'Осенний сбор меняет дороги. Летняя жара сидит в ущелье и поднимается в Джермуке.',
      ],
    },
    destinations: ['yeghegnadzor', 'areni', 'vayk', 'jermuk'],
    landmarks: ['noravank'],
    experiences: ['tonir-tables', 'highland-walks'],
    itineraries: ['classic-south-three-days'],
    articles: ['wine-villages', 'a-table-of-herbs'],
  },
  {
    slug: 'syunik',
    image: 'tatev.jpg',
    title: { en: 'Syunik', hy: 'Սյունիք', ru: 'Сюник' },
    summary: {
      en: 'The high south: Goris among the rocks, Tatev on the gorge, and the long road that continues toward Kapan.',
      hy: 'Բարձր հարավը. Գորիսը ժայռերի մեջ, Տաթևը կիրճի վրա և երկար ճանապարհը, որ շարունակվում է դեպի Կապան։',
      ru: 'Высокий юг: Горис среди скал, Татев на ущелье и длинная дорога, которая продолжается к Капану.',
    },
    body: {
      en: [
        'Syunik asks for nights, not for a turnaround. Sisian holds the plateau, Goris the rocks and the gate to Tatev, Kapan the deep valley further south. Khndzoresk fits beside Goris without another long drive.',
        'The light in the late afternoon is the region’s signature. Wind on the Tatev rim is normal. A traveller who sleeps in the south understands the map; a traveller who insists on Yerevan the same night does not.',
      ],
      hy: [
        'Սյունիքը գիշերներ է ուզում, ոչ թե շրջադարձ։ Սիսիանը պահում է սարահարթը, Գորիսը՝ ժայռերն ու դարպասը դեպի Տաթև, Կապանը՝ ավելի հարավ խոր հովիտը։',
        'Ուշ կեսօրվա լույսը տարածաշրջանի ստորագրությունն է։ Քամին Տաթևի եզրին սովորական է։',
      ],
      ru: [
        'Сюник просит ночей, а не разворота. Сисиан держит плато, Горис — скалы и ворота к Татеву, Капан — глубокую долину южнее.',
        'Свет позднего дня — подпись края. Ветер на кромке Татева обычен.',
      ],
    },
    destinations: ['sisian', 'goris', 'tatev', 'kapan'],
    landmarks: ['tatev-monastery', 'wings-of-tatev', 'khndzoresk'],
    experiences: ['slow-photography', 'highland-walks'],
    itineraries: ['classic-south-three-days', 'week-across-armenia'],
    articles: ['long-light-of-syunik', 'letters-from-goris'],
  },
  {
    slug: 'kotayk',
    image: 'garni.jpg',
    title: { en: 'Kotayk', hy: 'Կոտայք', ru: 'Котайк' },
    summary: {
      en: 'The gorge of Garni and Geghard, the hillside of Tsaghkadzor, and the last streets of the capital at Abovyan.',
      hy: 'Գառնու և Գեղարդի կիրճը, Ծաղկաձորի լանջը և մայրաքաղաքի վերջին փողոցները Աբովյանում։',
      ru: 'Ущелье Гарни и Гегарда, склон Цахкадзора и последние улицы столицы в Абовяне.',
    },
    body: {
      en: [
        'Kotayk is the region Yerevan borrows for a day and underuses. The temple, the basalt columns, and the rock-cut monastery can share a careful day. Tsaghkadzor is a different altitude and a different season, especially in snow.',
        'Abovyan is the practical edge if you are sleeping on this side of the city. The region’s mistake is haste. The gorge has shade, height, and a village life that survives the coaches.',
      ],
      hy: [
        'Կոտայքը այն տարածաշրջանն է, որ Երևանը փոխառում է մեկ օրվա համար և թերօգտագործում։ Տաճարը, բազալտե սյուներն ու ժայռափոր վանքը կարող են կիսել ուշադիր օրը։',
        'Աբովյանը գործնական եզրն է, եթե քնում եք քաղաքի այս կողմում։ Տարածաշրջանի սխալը շտապողությունն է։',
      ],
      ru: [
        'Котайк — край, который Ереван берёт на день и недоиспользует. Храм, базальтовые столбы и скальный монастырь могут разделить внимательный день.',
        'Абовян — практичная кромка, если ночуете с этой стороны города. Ошибка края — спешка.',
      ],
    },
    destinations: ['garni', 'tsaghkadzor', 'abovyan'],
    landmarks: ['garni-temple', 'geghard', 'symphony-of-stones', 'kecharis'],
    experiences: ['reading-old-stone', 'slow-photography'],
    itineraries: ['yerevan-one-day'],
    articles: ['stone-and-light', 'photographing-monasteries'],
  },
  {
    slug: 'aragatsotn',
    image: 'aragats.jpg',
    title: { en: 'Aragatsotn', hy: 'Արագածոտն', ru: 'Арагацотн' },
    summary: {
      en: 'The country under Aragats: Ashtarak’s gorge, Byurakan’s night sky, Amberd’s wind, and the cool valley of Aghveran.',
      hy: 'Երկիրը Արագածի տակ. Աշտարակի կիրճը, Բյուրականի գիշերային երկինքը, Ամբերդի քամին և Աղվերանի զով հովիտը։',
      ru: 'Страна под Арагацем: ущелье Аштарака, ночное небо Бюракана, ветер Амберда и прохладная долина Агверана.',
    },
    body: {
      en: [
        'This region is a slope. The plain ends, the orchards climb, and the mountain makes the timetable. Amberd is a short, exposed visit. Byurakan is a reason to stay after dark. Aghveran is shade when Yerevan will not cool down.',
        'Weather is not a detail. Cloud on Aragats cancels views and does not cancel the drive’s point if you came for air and altitude. Ashtarak remains the town that ties the gorge churches to the climb.',
      ],
      hy: [
        'Այս տարածաշրջանը լանջ է։ Դաշտը վերջանում է, այգիները բարձրանում են, և լեռն է անում ժամանակացույցը։',
        'Եղանակը մանրուք չէ։ Ամպը Արագածի վրա չեղարկում է տեսարանները և չի չեղարկում ճանապարհի իմաստը, եթե եկել եք օդի և բարձրության համար։',
      ],
      ru: [
        'Этот край — склон. Равнина кончается, сады поднимаются, и гора составляет расписание.',
        'Погода не деталь. Облако на Арагаце отменяет виды и не отменяет смысл дороги, если вы ехали за воздухом и высотой.',
      ],
    },
    destinations: ['ashtarak', 'byurakan', 'aghveran'],
    landmarks: ['amberd'],
    experiences: ['highland-walks', 'slow-photography'],
    itineraries: ['week-across-armenia'],
    articles: ['aragats-weather'],
  },
  {
    slug: 'meghri-south',
    image: 'meghri.jpg',
    title: { en: 'The far south and Meghri', hy: 'Հեռու հարավ և Մեղրի', ru: 'Дальний юг и Мегри' },
    summary: {
      en: 'The last descent of the southern road, where the calendar turns toward figs, warmer evenings, and a borderland quiet.',
      hy: 'Հարավային ճանապարհի վերջին վայրէջքը, որտեղ օրացույցը դառնում է դեպի թուզ, ավելի տաք երեկոներ և սահմանամերձ լռություն։',
      ru: 'Последний спуск южной дороги, где календарь поворачивает к инжиру, более тёплым вечерам и пограничной тишине.',
    },
    body: {
      en: [
        'Meghri is a destination because of the journey as much as the town. Kapan is the valley city that makes the distance human. The orchards explain a climate the high plateau does not share.',
        'Arrive with daylight and stay. A same-day return flattens the south into a story about driving. The region is small on the map and long on the road, which is the fact a guide should not disguise.',
      ],
      hy: [
        'Մեղրին ուղղություն է ճանապարհի պատճառով ոչ պակաս, քան ավանի։ Կապանը հովտային քաղաքն է, որ հեռավորությունը դարձնում է մարդկային։',
        'Հասեք լույսով և մնացեք։ Նույն օրվա վերադարձը հարավը դարձնում է վարորդության մասին պատմություն։',
      ],
      ru: [
        'Мегри — направление из-за дороги не меньше, чем из-за городка. Капан — город долины, который делает расстояние человеческим.',
        'Приезжайте засветло и оставайтесь. Возврат в тот же день превращает юг в рассказ о вождении.',
      ],
    },
    destinations: ['meghri', 'kapan'],
    landmarks: ['tatev-monastery'],
    experiences: ['southern-orchards'],
    itineraries: ['classic-south-three-days'],
    articles: ['southern-road-meghri', 'long-light-of-syunik'],
  },
]
