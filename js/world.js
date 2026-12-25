/* Places baked from OpenStreetMap on 2026-11-17 via Overpass (overpass.openstreetmap.fr).
   Coordinates are the node's lat/lon or the way/relation center. ODbL. */
const OSM_DATE = "2026-11-17";

const START = { lat: 35.65888, lng: 139.7002 };
const BOUNDS = { south: 35.598, west: 139.568, north: 35.775, east: 139.910 };

const STATIONS = [
  { id: "st-shibuya", name: "Shibuya", nameJa: "渋谷", line: "JR Yamanote", lat: 35.65808, lng: 139.7017647, osm: "node/241896099" },
  { id: "st-harajuku", name: "Harajuku", nameJa: "原宿", line: "JR Yamanote", lat: 35.6702145, lng: 139.7024266, osm: "node/6806051378" },
  { id: "st-meiji", name: "Meiji-jingumae", nameJa: "明治神宮前", line: "Chiyoda line", lat: 35.6689715, lng: 139.7043612, osm: "node/3668999960" },
  { id: "st-shinjuku", name: "Shinjuku", nameJa: "新宿", line: "JR", lat: 35.6905828, lng: 139.6991102, osm: "node/6283384525" },
  { id: "st-shimokita", name: "Shimokitazawa", nameJa: "下北沢", line: "Keio Inokashira", lat: 35.6615657, lng: 139.6670604, osm: "node/3623712582" },
  { id: "st-gotokuji", name: "Gotokuji", nameJa: "豪徳寺", line: "Odakyu", lat: 35.6535429, lng: 139.6468507, osm: "node/281366971" },
  { id: "st-todoroki", name: "Todoroki", nameJa: "等々力", line: "Tokyu Oimachi", lat: 35.608362, lng: 139.6480235, osm: "node/2574536696" },
  { id: "st-ikejiri", name: "Ikejiri-ohashi", nameJa: "池尻大橋", line: "Den-en-toshi", lat: 35.6507634, lng: 139.6847724, osm: "node/7880318773" },
  { id: "st-asagaya", name: "Asagaya", nameJa: "阿佐ケ谷", line: "JR Chuo", lat: 35.7048403, lng: 139.6354724, osm: "node/2559434097" },
  { id: "st-kichijoji", name: "Kichijoji", nameJa: "吉祥寺", line: "JR Chuo", lat: 35.7031389, lng: 139.5802187, osm: "node/2559434118" },
  { id: "st-kagura", name: "Kagurazaka", nameJa: "神楽坂", line: "Tozai line", lat: 35.7039298, lng: 139.7341347, osm: "node/5408235029" },
  { id: "st-sendagi", name: "Sendagi", nameJa: "千駄木", line: "Chiyoda line", lat: 35.7255451, lng: 139.7632813, osm: "node/7777177085" },
  { id: "st-kamiya", name: "Kamiyacho", nameJa: "神谷町", line: "Hibiya line", lat: 35.662964, lng: 139.7450477, osm: "node/7786715974" },
  { id: "st-ginza", name: "Ginza", nameJa: "銀座", line: "Ginza line", lat: 35.672071, lng: 139.763893, osm: "node/6272010117", east: true },
  { id: "st-yurakucho", name: "Yurakucho", nameJa: "有楽町", line: "JR Yamanote", lat: 35.674957, lng: 139.763045, osm: "node/2558121955", east: true },
  { id: "st-akihabara", name: "Akihabara", nameJa: "秋葉原", line: "JR", lat: 35.698367, lng: 139.773032, osm: "node/6780109836", east: true },
  { id: "st-ueno", name: "Ueno", nameJa: "上野", line: "JR", lat: 35.712167, lng: 139.778196, osm: "node/460049585", east: true },
  { id: "st-asakusa", name: "Asakusa", nameJa: "浅草", line: "Ginza line", lat: 35.710842, lng: 139.797816, osm: "node/6237151013", east: true },
  { id: "st-ningyocho", name: "Ningyocho", nameJa: "人形町", line: "Hibiya line", lat: 35.68628, lng: 139.78219, osm: "node/1926355396", east: true },
  { id: "st-shibamata", name: "Shibamata", nameJa: "柴又", line: "Keisei", lat: 35.7564295, lng: 139.8751807, osm: "node/2545214081", east: true }
];

const MISSIONS = [
  {
    id: "scramble", secret: false, glyph: "cross", area: "Shibuya", areaJa: "渋谷",
    title: "Cross the scramble", titleJa: "スクランブル",
    blurb: "Walk out onto Shibuya Scramble Crossing with everyone else.",
    verb: "Cross", verbJa: "わたる",
    kind: "wait", waitMs: 2200,
    waitText: "The light is red. Wait with the crowd…",
    waitTextJa: "あか信号。みんなと待つ",
    button: "Cross", buttonJa: "わたる",
    reward: "You made it across. For a few seconds the whole crossing belongs to everybody.",
    rewardJa: "わたれた。あの数秒だけ、交差点はみんなのもの。"
  },
  {
    id: "onigiri", secret: false, glyph: "rice", area: "Anywhere", areaJa: "近くの店",
    title: "Onigiri run", titleJa: "おにぎり",
    blurb: "Buy an onigiri at a real 7-Eleven, FamilyMart, or Lawson.",
    verb: "Go in", verbJa: "入る",
    kind: "choice",
    want: "shake",
    prompt: "A handwritten sign says しゃけ. The door chimes. What goes in the basket?",
    promptJa: "本日の札は、しゃけ",
    choices: [
      { id: "shake", label: "しゃけ", sub: "Salmon", line: "Warm rice, salty salmon. いただきます。" },
      { id: "ume", label: "うめ", sub: "Umeboshi", line: "Sour plum in the middle. A perfect commute bite." },
      { id: "tuna", label: "ツナマヨ", sub: "Tuna mayo", line: "The creamy one. No regrets." }
    ]
  },
  {
    id: "station", secret: false, glyph: "train", area: "Any station", areaJa: "駅",
    title: "Station stamp", titleJa: "駅スタンプ",
    blurb: "Touch in at a real station. The train board can hop you to another neighborhood any time.",
    verb: "Stamp", verbJa: "タッチ",
    kind: "timing",
    prompt: "The doors are closing. Tap when the dot sits in the green gap.",
    promptJa: "ドアのあいだでタップ",
    reward: "The gate chirps and opens. This station is in your stamp book.",
    rewardJa: "改札が開いた。この駅はスタンプ済み。"
  },
  {
    id: "vending", secret: false, glyph: "can", area: "Shibuya · Harajuku", areaJa: "自販機",
    title: "Vending machine", titleJa: "自販機",
    blurb: "A cold drink from a real streetside machine.",
    verb: "Buy", verbJa: "買う",
    kind: "choice",
    prompt: "Coins in. Which button?",
    promptJa: "どれにする？",
    choices: [
      { id: "tea", label: "お茶", sub: "Green tea", line: "Cold tea. You can hear the city again." },
      { id: "coffee", label: "コーヒー", sub: "Coffee", line: "Sweet canned coffee. A tiny office in your hand." },
      { id: "soda", label: "ソーダ", sub: "Soda", line: "It fizzes all the way down the block." }
    ]
  },
  {
    id: "ramen", secret: false, glyph: "bowl", area: "Shibuya · Harajuku", areaJa: "ラーメン",
    title: "Slurp a ramen", titleJa: "ラーメン",
    blurb: "A real bowl at Ichiran, Afuri, Ippudo, Nagi, or Yaro Ramen.",
    verb: "Sit", verbJa: "座る",
    kind: "rhythm",
    prompt: "Slurp on the beat. Tap the bowl that glows, three times.",
    promptJa: "光る器を、三回",
    reward: "You slurped on the beat. The broth is gone.",
    rewardJa: "拍に合わせて、すすった。"
  },
  {
    id: "park", secret: false, glyph: "tree", area: "Yoyogi", areaJa: "代々木",
    title: "Park picnic", titleJa: "代々木公園",
    blurb: "Sit down in Yoyogi Park, the big green between Shibuya and Harajuku.",
    verb: "Sit", verbJa: "すわる",
    kind: "confirm",
    prompt: "A lawn, some trees, and nobody asking you to hurry.",
    promptJa: "芝生がある",
    button: "Picnic", buttonJa: "ピクニック",
    reward: "You sit. A drum circle might be somewhere in the trees, or it might just be pigeons. Either way, the grass counts.",
    rewardJa: "座った。今日の芝生は、あなたの場所。"
  },
  {
    id: "shrine", secret: false, glyph: "torii", area: "Harajuku", areaJa: "原宿",
    title: "Meiji Jingu", titleJa: "明治神宮",
    blurb: "Walk the gravel to Meiji Jingu and pay respects.",
    verb: "Visit", verbJa: "参る",
    kind: "ritual",
    fortune: true,
    prompt: "At the hall: two bows, two claps, one bow. Then draw an omikuji.",
    promptJa: "二礼二拍手一礼",
    steps: [
      { label: "礼", sub: "Bow" },
      { label: "礼", sub: "Bow" },
      { label: "拍手", sub: "Clap" },
      { label: "拍手", sub: "Clap" },
      { label: "礼", sub: "Bow" }
    ],
    reward: "The courtyard goes quiet around you. Wish made, quietly.",
    rewardJa: "願いごとは、小さな声で。"
  },
  {
    id: "tower", secret: false, glyph: "tower", area: "Minato", areaJa: "港区",
    title: "Look up at Tokyo Tower", titleJa: "東京タワー",
    blurb: "Stand at the foot of Tokyo Tower. Kamiyacho station is the handy stop.",
    verb: "Look up", verbJa: "見上げる",
    kind: "confirm",
    prompt: "Orange and white, 333 meters, still the one people point at.",
    promptJa: "オレンジと白",
    button: "Look up", buttonJa: "見上げる",
    reward: "Your neck tips back. It opened in 1958 and still looks like a postcard when the light hits it.",
    rewardJa: "1958年から、そこにある。"
  },
  {
    id: "nonbei", secret: true, glyph: "lantern", area: "Shibuya", areaJa: "渋谷",
    title: "Nonbei Yokocho", titleJa: "のんべい横丁",
    blurb: "A tiny drinkers' alley tucked beside Shibuya station.",
    verb: "Peek", verbJa: "のぞく",
    kind: "confirm",
    prompt: "The alley is barely wider than your shoulders.",
    promptJa: "肩幅くらいの路地",
    button: "Step in", buttonJa: "入ってみる",
    reward: "Smoke, a noren, and counters that seat about six.",
    tipTitle: "Local tip",
    tip: "Nonbei means drinker. This short lane of hole-in-the-wall bars sits right by the station, easy to miss between the scramble and the department stores. Counters are tiny. Slip in when you want the city to get small."
  },
  {
    id: "lion", secret: true, glyph: "cup", area: "Shibuya", areaJa: "渋谷",
    title: "Kissaten hour", titleJa: "名曲喫茶",
    blurb: "Classical-music coffee at Meikyoku Kissa Lion.",
    verb: "Sit", verbJa: "座る",
    kind: "choice",
    prompt: "A kissaten, not a laptop café. The speakers are already playing.",
    promptJa: "名曲喫茶ライオン",
    choices: [
      { id: "blend", label: "ブレンド", sub: "House coffee", line: "You wrap both hands around the cup and stay for the whole piece." },
      { id: "cake", label: "ケーキセット", sub: "Cake set", line: "Coffee, a fork, and nowhere else to be." }
    ],
    tipTitle: "Local tip",
    tip: "Lion is a meikyoku kissa: a classical-music coffee shop. OpenStreetMap's own note for this room says it is a place for listening, not for talking. Order, take a seat, and let one record finish before you head back to the scramble."
  },
  {
    id: "sento", secret: true, glyph: "bath", area: "Harajuku", areaJa: "原宿",
    title: "Neighborhood sento", titleJa: "銭湯",
    blurb: "Soak at Kosugi-yu Harajuku, a real public bath.",
    verb: "Enter", verbJa: "入る",
    kind: "thermo",
    prompt: "Stop the heat when the dot sits in the green, just-right band.",
    promptJa: "ちょうどいい湯で止める",
    reward: "The water is just right. You rinsed first. The day loosens.",
    rewardJa: "ちょうどいい湯。先に体を洗った。",
    tipTitle: "Local tip",
    tip: "A sento is a neighborhood bath, not a ryokan spa. You scrub at the stools, rinse, then share the water — no soap in the tub, no swimsuits. Kosugi-yu's original bathhouse is in Koenji; this is their Harajuku shop. The front desk sells a towel if you came without one."
  },
  {
    id: "soba", secret: true, glyph: "soba", area: "By a station", areaJa: "立ち食い",
    title: "Standing soba", titleJa: "立ち食いそば",
    blurb: "Slurp at a real tachigui counter: Fuji Soba or Komoro Soba.",
    verb: "Slurp", verbJa: "すする",
    kind: "choice",
    prompt: "No chairs. You eat standing up, then give the counter back.",
    promptJa: "立ったまま、すぐ",
    choices: [
      { id: "kake", label: "かけ", sub: "Plain hot", line: "Broth, noodles, done. The next person is already behind you." },
      { id: "tanuki", label: "たぬき", sub: "Tenkasu", line: "Crispy bits on top. You are finished before the song in the station changes." },
      { id: "kitsune", label: "きつね", sub: "Sweet tofu", line: "One slice of fried tofu. Sweet, fast, correct." }
    ],
    tipTitle: "Local tip",
    tip: "Tachigui soba is the meal you eat without sitting down, usually a step from the ticket gate. Pay at the machine, slurp, and move. Fuji Soba and Komoro Soba are the counters office workers actually use. Tanuki here means tempura crumbs, not the animal."
  },
  {
    id: "omoide", secret: true, glyph: "lantern", area: "Shinjuku", areaJa: "新宿",
    title: "Omoide Yokocho", titleJa: "思い出横丁",
    blurb: "Memory Lane, the yakitori alley by Shinjuku's west side.",
    verb: "Enter", verbJa: "入る",
    kind: "confirm",
    prompt: "Yakitori smoke finds you before the sign does.",
    promptJa: "先に煙が来る",
    button: "Squeeze in", buttonJa: "割り込む",
    reward: "A stool, a skewer, and about as much elbow room as a train at 8 a.m.",
    tipTitle: "Local tip",
    tip: "Omoide Yokocho — Memory Lane — grew out of tiny postwar black-market stalls just outside Shinjuku station. The English nickname used to be less polite. Order from the counter, expect smoke, and keep your bag on your lap."
  },
  {
    id: "golden", secret: true, glyph: "lantern", area: "Shinjuku", areaJa: "新宿",
    title: "Golden Gai", titleJa: "ゴールデン街",
    blurb: "The six-alley maze of matchbox bars east of the station.",
    verb: "Wander", verbJa: "歩く",
    kind: "confirm",
    prompt: "Lanterns, handwritten signs, doors that look like closets.",
    promptJa: "ドアがクローゼットくらい",
    button: "Pick a door", buttonJa: "のれんをくぐる",
    reward: "You chose a bar that seats fewer people than a family car.",
    tipTitle: "Local tip",
    tip: "Golden Gai is a handful of narrow alleys and around 200 tiny bars. Some are regulars-only; a menu in the window or a host who actually waves you in is the polite signal. One drink is the usual cover charge. Look up: the buildings are barely two stories and very close to their neighbors."
  },
  {
    id: "depachika", secret: true, glyph: "bag", area: "Shinjuku", areaJa: "新宿",
    title: "Depachika run", titleJa: "デパ地下",
    blurb: "The food floor in the basement of Isetan Shinjuku.",
    verb: "Go down", verbJa: "降りる",
    kind: "choice",
    prompt: "Escalator down. Everything is wrapped like a present.",
    promptJa: "地下の食品フロア",
    choices: [
      { id: "bento", label: "のり弁", sub: "Nori bento", line: "You will eat this on a station bench and it will be the best bench of the day." },
      { id: "sweet", label: "スイーツ", sub: "Sweets", line: "A box tied with string. Someone is getting a souvenir, and it might be you." },
      { id: "croquette", label: "コロッケ", sub: "Croquette", line: "Hot, too hot, worth it. The paper bag is already translucent." }
    ],
    tipTitle: "Local tip",
    tip: "Depachika means the basement food hall of a department store. Isetan Shinjuku's is the famous one: side dishes, bento, and sweets bought on the way home, not a restaurant you book. Ride to Shinjuku and go downstairs. The shortest queue is usually the right one."
  },
  {
    id: "vintage", secret: true, glyph: "shirt", area: "Shimokitazawa", areaJa: "下北沢",
    title: "Vintage rack", titleJa: "古着",
    blurb: "Dig through New York Joe Exchange in Shimokitazawa.",
    verb: "Try on", verbJa: "着る",
    kind: "choice",
    prompt: "A scarf and a hat are on the rack. Trying them on is enough.",
    promptJa: "ニューヨークジョー",
    choices: [
      { id: "scarf", label: "マフラー", sub: "Scarf", line: "The scarf sits lightly. You put it back, and keep the warmth." },
      { id: "hat", label: "帽子", sub: "Hat", line: "The hat is a little big. You tip it once and leave it on the rack." }
    ],
    reward: "The rack goes back to its ordinary tangle.",
    tipTitle: "Local tip",
    tip: "Shimokitazawa's side streets are where Tokyo buys secondhand clothes. New York Joe Exchange is a long-running American-vintage shop in that tangle. Prices are on the tags. Trying things on is welcome, and leaving with nothing is also a normal outcome."
  },
  {
    id: "neko", secret: true, glyph: "cat", area: "Setagaya", areaJa: "世田谷",
    title: "Gotokuji cats", titleJa: "豪徳寺の招き猫",
    blurb: "The maneki-neko temple. Gotokuji station, then walk south.",
    verb: "Wish", verbJa: "願う",
    kind: "confirm",
    prompt: "Hundreds of little beckoning cats, and a real temple underneath the legend.",
    promptJa: "招福猫児",
    button: "Leave a wish", buttonJa: "願いを残す",
    reward: "You do not take a cat off the shelves. Those are other people's wishes.",
    tipTitle: "Local tip",
    tip: "Gotokuji tells this story: a cat beckoned a samurai in out of a thunderstorm, and the beckoning cat became a good-luck charm. People leave cat figures here as offerings. It is a working Soto Zen temple, so keep your voice down. The sculpture on the grounds is called Shofuku Nekoji. Buy a cat at the stall if you want one to take home."
  },
  {
    id: "valley", secret: true, glyph: "stream", area: "Setagaya", areaJa: "世田谷",
    title: "Todoroki Valley", titleJa: "等々力渓谷",
    blurb: "A ravine and a stream hiding under Setagaya. Todoroki station is the door.",
    verb: "Walk", verbJa: "歩く",
    kind: "confirm",
    prompt: "The city noise drops as soon as the path drops.",
    promptJa: "川の音",
    button: "Follow the stream", buttonJa: "渓谷へ",
    reward: "Leaves, water, and a footpath. Tokyo is still up on the rim.",
    tipTitle: "Local tip",
    tip: "Todoroki Valley is the only ravine in Tokyo's 23 wards. A short walk from Todoroki station follows the stream under the trees, past a small waterfall, toward Todoroki Fudoson temple. In summer the air is cooler than the street you left. Stay on the path."
  },
  {
    id: "sky", secret: true, glyph: "leaf", area: "Meguro", areaJa: "目黒",
    title: "Rooftop garden", titleJa: "目黒天空庭園",
    blurb: "Meguro Sky Garden, a park planted on top of a highway junction.",
    verb: "Climb", verbJa: "のぼる",
    kind: "confirm",
    prompt: "The entrance is easy to miss. The lawn is up above the loop.",
    promptJa: "ジャンクションの上",
    button: "Find the lawn", buttonJa: "芝生へ",
    reward: "Traffic is a rumor underneath. Someone is flying a kite, or thinking about it.",
    tipTitle: "Local tip",
    tip: "Meguro Sky Garden sits on the roof of the Ohashi Junction, where the expressways curl over each other near Ikejiri-Ohashi station. Locals come up for the lawn and a view of the trains. From the street it looks like infrastructure. Walk up anyway."
  },
  {
    id: "shotengai", secret: true, glyph: "arcade", area: "Asagaya", areaJa: "阿佐ケ谷",
    title: "Pearl Center", titleJa: "パールセンター",
    blurb: "Do the grocery stroll on Asagaya's covered shopping street.",
    verb: "Stroll", verbJa: "ぶらぶら",
    kind: "confirm",
    prompt: "A roof over the street, and shops people use on a Tuesday.",
    promptJa: "阿佐ヶ谷パールセンター",
    button: "Walk through", buttonJa: "通り抜ける",
    reward: "Senbei, a greengrocer, a radio. You are in somebody's errand.",
    tipTitle: "Local tip",
    tip: "A shotengai is a local shopping street, often with a roof. Asagaya Pearl Center is the covered arcade a few minutes from Asagaya station on the Chuo line: groceries and old shops, not a theme park. Buy a senbei if you only came to look. The sign says パールセンター."
  },
  {
    id: "inokashira", secret: false, glyph: "tree", area: "Kichijoji", areaJa: "吉祥寺",
    title: "Inokashira Park", titleJa: "井の頭公園",
    blurb: "The west side of Inokashira Park, ponds and trees a short walk from the station.",
    verb: "Walk", verbJa: "歩く", kind: "confirm",
    prompt: "The path follows the water. Nobody is in a hurry.",
    promptJa: "池のほとり", button: "Follow the path", buttonJa: "池沿い",
    reward: "Ducks, a bridge, and the station still close enough to hear.",
    tipTitle: "Local tip",
    tip: "Inokashira Park's west garden is way/158660874. The pond, the shrine, and the boat rental sit a little east of that lawn. It is a neighborhood park, busy on Sundays."
  },
  {
    id: "swan", secret: false, glyph: "stream", area: "Kichijoji", areaJa: "井の頭",
    title: "Swan boat", titleJa: "スワンボート",
    blurb: "The boat rental on Inokashira Pond. Paddle when the swan nears the dock.",
    verb: "Paddle", verbJa: "こぐ", kind: "paddle",
    prompt: "Tap when the boat is beside the dock. Three good strokes.",
    promptJa: "ボート場"
  },
  {
    id: "benzaiten", secret: true, glyph: "torii", area: "Kichijoji", areaJa: "井の頭",
    title: "Pond shrine", titleJa: "井の頭弁財天",
    blurb: "Inokashira Benzaiten, the small shrine on the pond.",
    verb: "Bow", verbJa: "参る", kind: "confirm",
    prompt: "The water is on three sides. The bell is small.",
    promptJa: "池の中", button: "Bow once", buttonJa: "一礼",
    reward: "A quiet bow. The boats keep circling.",
    tipTitle: "Local tip",
    tip: "Inokashira Benzaiten Shrine is way/305689256, on the pond rather than up a hill. A short visit is the usual one."
  },
  {
    id: "harmonica", secret: true, glyph: "lane", area: "Kichijoji", areaJa: "吉祥寺",
    title: "Harmonica Yokocho", titleJa: "ハーモニカ横丁",
    blurb: "The covered stalls squeezed in beside Kichijoji station.",
    verb: "Duck in", verbJa: "入る",
    kind: "confirm",
    prompt: "Yakitori, croquettes, and a roof that keeps the rain off the stools.",
    promptJa: "駅のすぐ横",
    button: "Follow the smell", buttonJa: "においで入る",
    reward: "You eat something on a stick you did not plan to eat.",
    tipTitle: "Local tip",
    tip: "Harmonica Yokocho got its name because the tight row of stalls looked like the holes of a harmonica. It sits against Kichijoji station and feeds the people who actually live on the Chuo line. Less of a postcard than Golden Gai, more of a weeknight."
  },
  {
    id: "kissa-kichi", secret: false, glyph: "cup", area: "Kichijoji", areaJa: "吉祥寺",
    title: "Kissaten stop", titleJa: "武蔵野珈琲",
    blurb: "Musashino Coffee in Kichijoji. A quiet cup after the park.",
    verb: "Sit", verbJa: "すわる", kind: "confirm",
    prompt: "The cup is thick. Nobody asks you to hurry.",
    promptJa: "ゆっくり", button: "Stay for a cup", buttonJa: "一杯",
    reward: "Coffee, a warm seat, and the station still close.",
    tipTitle: "Local tip",
    tip: "Musashino Coffee Shop in Kichijoji is node/10734406111. It is a neighborhood kissaten, not a chain counter by the ticket gates."
  },
  {
    id: "yuyake", secret: false, glyph: "lane", area: "Yanaka", areaJa: "谷中",
    title: "Sunset steps", titleJa: "夕やけだんだん",
    blurb: "Yuyake Dandan, the steps at the Nippori end of Yanaka Ginza. Cats take the warm stones.",
    verb: "Climb", verbJa: "のぼる", kind: "confirm",
    prompt: "At golden hour the steps go amber. The cats do not move.",
    promptJa: "夕焼け", button: "Climb the steps", buttonJa: "のぼる",
    reward: "The street below is still shopping. Up here it is just the sky.",
    tipTitle: "Local tip",
    tip: "Yuyake Dandan is way/33440592, the staircase at the Nippori end of Yanaka Ginza. People stop there for the sunset."
  },
  {
    id: "cat-sketch", secret: false, glyph: "cat", area: "Yanaka", areaJa: "谷中",
    title: "Cat sketchbook", titleJa: "猫の写生",
    blurb: "Three sleepy cats on the steps, an awning, and a roof. Draw them without waking them.",
    verb: "Sketch", verbJa: "描く", kind: "sketch",
    prompt: "Tap each cat once. A second tap stirs them.",
    promptJa: "起こさない"
  },
  {
    id: "hana-shop", secret: false, glyph: "lane", area: "Yanaka", areaJa: "谷中",
    title: "Stamp carver", titleJa: "花の判子",
    blurb: "Hana carves a winter stamp for the neighborhood, from a tiny stall on Yanaka Ginza.",
    verb: "Choose", verbJa: "選ぶ", kind: "confirm",
    prompt: "The wood is warm from her hands. The motif is not decided yet.",
    promptJa: "冬の判", button: "Look at the blocks", buttonJa: "木を見る",
    reward: "She sets two blocks on the cloth: a sleeping calico, and a lantern.",
    tipTitle: "Local tip",
    tip: "Hana's stall is a character on the Yanaka Ginza lane, node/8691137817. It is not a separately surveyed shop."
  },
  {
    id: "hana-carve", secret: false, glyph: "lane", area: "Yanaka", areaJa: "谷中",
    title: "The finished stamp", titleJa: "できあがった判",
    blurb: "Hana finishes the block you chose.",
    verb: "Take", verbJa: "受け取る", kind: "confirm",
    prompt: "The ink is still a little wet.",
    promptJa: "判子", button: "Take the stamp", buttonJa: "受け取る",
    reward: "The stamp matches the motif you picked."
  },
  {
    id: "nezu-lane", secret: true, glyph: "torii", area: "Nezu", areaJa: "根津",
    title: "Lane to Nezu", titleJa: "根津への路地",
    blurb: "A quiet lane from Yanaka toward the Nezu Shrine entrance.",
    verb: "Walk", verbJa: "歩く", kind: "confirm",
    prompt: "The shops thin out. The torii is still a few turns away.",
    promptJa: "根津の入口", button: "Take the lane", buttonJa: "路地へ",
    reward: "You can hear the shrine before you see the gate.",
    tipTitle: "Local tip",
    tip: "The Nezu Shrine approach starts at node/506125580. This stop is that entrance lane, not the main hall."
  },
  {
    id: "yanaka", secret: true, glyph: "cat", area: "Yanaka", areaJa: "谷中",
    title: "Yanaka Ginza cats", titleJa: "谷中銀座",
    blurb: "The shitamachi shopping street, its cat mascot, and the sunset steps.",
    verb: "Wander", verbJa: "歩く",
    kind: "confirm",
    prompt: "A low street of shops, and cats in the corners of the signs.",
    promptJa: "猫のいる商店街",
    button: "Look for cats", buttonJa: "猫を探す",
    reward: "You spot one painted cat, then a real one, then the steps.",
    tipTitle: "Local tip",
    tip: "Yanaka Ginza is a neighborhood shopping street, and its mascot is a cat — little cat figures show up along the lane. At the Nippori end, the staircase is Yuyake Dandan, a local sunset spot. Sendagi station is the other door. It is a place to walk slowly and buy one thing you can eat with your hands."
  },
  {
    id: "dagashi", secret: true, glyph: "candy", area: "Yanaka", areaJa: "谷中",
    title: "Dagashi shop", titleJa: "駄菓子屋",
    blurb: "Penny candy at Kimura-ya, a real dagashiya near Sendagi.",
    verb: "Choose", verbJa: "えらぶ",
    kind: "choice",
    prompt: "The wall is a grid of snacks that cost about as much as a single coin used to.",
    promptJa: "駄菓子屋木村屋",
    choices: [
      { id: "uma", label: "うまい棒", sub: "Umaibo", line: "One corn stick. The correct price of happiness." },
      { id: "ramune", label: "ラムネ", sub: "Ramune candy", line: "It fizzes on your tongue like the bottled kind, minus the marble." },
      { id: "seal", label: "シール", sub: "Sticker pack", line: "You are an adult with a sticker sheet. The day improves." }
    ],
    tipTitle: "Local tip",
    tip: "A dagashiya sells the cheap snacks kids still buy on the way home: candy, ramune drops, sticker packs, a single umaibo. Kimura-ya is a real one just off Sendagi, on the way into Yanaka. Grown-ups are allowed. Cash is the natural language here."
  },
  {
    id: "alleys", secret: true, glyph: "lane", area: "Kagurazaka", areaJa: "神楽坂",
    title: "Kagurazaka backstreets", titleJa: "神楽坂の路地",
    blurb: "Leave the main slope for Michikusa, Honda, and Kemban alleys.",
    verb: "Turn", verbJa: "それる",
    kind: "confirm",
    prompt: "The main street is a hill. The good part is one turn off it.",
    promptJa: "坂をそれる",
    button: "Take the alley", buttonJa: "路地へ",
    reward: "Stone underfoot, a noren, somebody carrying dishes.",
    tipTitle: "Local tip",
    tip: "Kagurazaka's main slope is for strolling. The back lanes — Michikusa Yokocho, Honda Yokocho, and Kemban Yokocho — are the quieter grid of restaurants in old houses. Kemban is named for the kenban, the office that used to coordinate geisha in this quarter. Walk slowly. People live above the shops."
  },
  {
    id: "inari", secret: true, glyph: "torii", area: "Kagurazaka", areaJa: "神楽坂",
    title: "A tiny Inari", titleJa: "伏見火防稲荷",
    blurb: "Fushimi fire-ward Inari, a small shrine between the Kagurazaka lanes.",
    verb: "Bow", verbJa: "礼",
    kind: "confirm",
    prompt: "Easy to walk past. A vermilion hint between the buildings.",
    promptJa: "建物のあいだ",
    button: "Bow once", buttonJa: "一礼",
    reward: "One bow is enough. The big shrines can wait.",
    tipTitle: "Local tip",
    tip: "Neighborhood shrines like this sit on a footprint smaller than a shop. Fushimi Hibuse Inari is a fire-prevention Inari tucked into the Kagurazaka alleys, the kind of guardian a wooden quarter would want. You can bow as you pass. No ticket, no crowd, no need to clap unless you want to."
  },
  {
    id: "senso", secret: false, east: true, glyph: "pagoda", area: "Asakusa", areaJa: "浅草",
    title: "Senso-ji", titleJa: "浅草寺",
    blurb: "The main hall at Senso-ji. Nakamise is the shop street in front.",
    verb: "Visit", verbJa: "参る",
    kind: "ritual",
    fortune: true,
    prompt: "Two bows, two claps, one bow, then an omikuji.",
    promptJa: "二礼二拍手一礼、それからおみくじ",
    steps: [
      { label: "礼", sub: "Bow" },
      { label: "拍手", sub: "Clap" },
      { label: "礼", sub: "Bow" }
    ],
    reward: "Incense, a courtyard, and a fortune slip in your hand.",
    rewardJa: "線香と、おみくじ。"
  },
  {
    id: "gacha", secret: false, east: true, repeat: true, glyph: "candy", area: "Akihabara", areaJa: "秋葉原",
    title: "Gachapon", titleJa: "ガチャポン",
    blurb: "Turn a capsule machine at Akihabara Gachapon Kaikan. You can come back.",
    verb: "Turn", verbJa: "まわす",
    kind: "gacha",
    prompt: "¥200 a turn. The capsule is a surprise.",
    promptJa: "一回 200円",
    reward: "A capsule cracked open.",
    rewardJa: "カプセルが開いた。"
  },
  {
    id: "nakamise", secret: true, east: true, glyph: "arcade", area: "Asakusa", areaJa: "浅草",
    title: "Nakamise", titleJa: "仲見世通り",
    blurb: "The shop street from Kaminarimon up to the temple. A morning place.",
    verb: "Browse", verbJa: "見る",
    kind: "confirm",
    prompt: "Crackers, fans, and a crowd that knows where it is going.",
    promptJa: "せんべいと人波",
    button: "Buy a senbei", buttonJa: "せんべい",
    reward: "A warm cracker in a paper sleeve. You eat it before the temple gate.",
    tipTitle: "Local tip",
    tip: "Nakamise is the covered approach to Senso-ji, open from morning and shut by evening. The shops are for snacks and souvenirs, not for lingering after dark. Come when the street is a market, not a night alley."
  },
  {
    id: "hoppy", secret: true, east: true, glyph: "lantern", area: "Asakusa", areaJa: "浅草",
    title: "Hoppy Street", titleJa: "ホッピー通り",
    blurb: "The evening alley of cheap beer and red lanterns, one block off Nakamise.",
    verb: "Step in", verbJa: "入る",
    kind: "confirm",
    prompt: "Red lanterns, low stools, and a drink that is mostly soda.",
    promptJa: "提灯の下",
    button: "Sit", buttonJa: "座る",
    reward: "A stool, a hoppy, and the temple crowd somewhere else.",
    tipTitle: "Local tip",
    tip: "Hoppy-dori is the drinkers' lane west of Senso-ji. Hoppy is a cheap, nearly non-alcoholic beer mixer, usually cut with shochu. The street is an evening place: lanterns on, counters open, and a very different Asakusa from the morning market."
  },
  {
    id: "ameyoko", secret: true, east: true, glyph: "bag", area: "Ueno", areaJa: "上野",
    title: "Ameyoko", titleJa: "アメ横",
    blurb: "The market under the tracks between Ueno and Okachimachi.",
    verb: "Walk it", verbJa: "歩く",
    kind: "confirm",
    prompt: "Grilled snacks, shop calls, and a roof of train tracks.",
    promptJa: "線路の下の市場",
    button: "Snack", buttonJa: "つまむ",
    reward: "You walk the whole lane and leave with something in a bag.",
    tipTitle: "Local tip",
    tip: "Ameya-Yokocho, Ameyoko, runs under the Yamanote tracks by Ueno. It is a daytime market: food, clothes, and shopkeepers calling out prices. Morning and afternoon are the hours. By night the shutters are the sight."
  },
  {
    id: "kanda", secret: true, east: true, glyph: "torii", area: "Akihabara", areaJa: "神田",
    title: "Kanda Myojin", titleJa: "神田明神",
    blurb: "The shrine on the hill above the electronics, older than the gadgets.",
    verb: "Climb", verbJa: "のぼる",
    kind: "fortune",
    prompt: "Draw one omikuji. The gate looks down on Akihabara.",
    promptJa: "おみくじを一枚",
    reward: "A paper fortune, and the city noise one hill below.",
    tipTitle: "Local tip",
    tip: "Kanda Myojin sits just west of the electric town. People come for the Kanda Matsuri, and also on an ordinary afternoon when the hill is quiet. It is a daytime shrine visit, not a night alley."
  },
  {
    id: "yoko", secret: true, east: true, glyph: "lane", area: "Yurakucho", areaJa: "有楽町",
    title: "Under the tracks", titleJa: "産直横丁",
    blurb: "Yurakucho's little dining alley, in the shadow of the railway.",
    verb: "Duck in", verbJa: "入る",
    kind: "confirm",
    prompt: "Counters, steam, and a train going over your head.",
    promptJa: "頭上を電車",
    button: "Order a skewer", buttonJa: "串",
    reward: "You eat standing-close, under the Yamanote line.",
    tipTitle: "Local tip",
    tip: "Yurakucho Sanchoku Yokocho is a small dining lane by the station, in the neighborhood of the old guard-shita counters under the tracks. It is an evening place: go after the offices empty, not on a morning errand."
  },
  {
    id: "momiji", secret: false, season: "momiji", glyph: "leaf", area: "Shinjuku", areaJa: "新宿御苑",
    title: "Maple hour", titleJa: "紅葉",
    blurb: "Shinjuku Gyoen keeps its maples late into November.",
    verb: "Look", verbJa: "見る",
    kind: "confirm",
    prompt: "The leaves are the color of tea.",
    promptJa: "お茶のような色",
    button: "Stand awhile", buttonJa: "しばらく",
    reward: "A maple leaf sticks to your sleeve. You leave it there."
  },
  {
    id: "yakiimo", secret: false, season: "momiji", glyph: "candy", area: "Asakusa", areaJa: "浅草",
    title: "Sweet potato truck", titleJa: "焼き芋",
    blurb: "A seasonal truck by Otori Shrine, while the fair is on.",
    verb: "Buy", verbJa: "買う",
    kind: "choice",
    prompt: "Stone-roasted, wrapped in paper.",
    promptJa: "石で焼いた",
    choices: [
      { id: "plain", label: "そのまま", sub: "Plain", line: "Hot, sweet, and gone before the next stall." },
      { id: "butter", label: "バター", sub: "Butter", line: "It melts into the potato. The paper bag shines." }
    ]
  },
  {
    id: "tori", secret: true, season: "momiji", glyph: "torii", area: "Asakusa", areaJa: "鷲神社",
    title: "Tori-no-ichi", titleJa: "酉の市",
    blurb: "The November kumade fair at Otori Shrine.",
    verb: "Browse", verbJa: "見る",
    kind: "confirm",
    prompt: "Bamboo rakes, lucky charms, and a crowd that knows the date.",
    promptJa: "熊手の市",
    button: "Take a small rake", buttonJa: "熊手",
    reward: "A little kumade for the room. The fair only lasts a few nights.",
    tipTitle: "Local tip",
    tip: "Tori-no-ichi is the November fair at Otori shrines. The Asakusa one fills the lanes with kumade, bamboo rakes sold for luck in business. It is not every week. Come while the drums are out."
  },
  {
    id: "canal", secret: true, rumor: "cafe", glyph: "cup", area: "Kagurazaka", areaJa: "神楽坂",
    title: "Rumored waterside cafe", titleJa: "カナルカフェ",
    blurb: "Sato-san's whisper: a cafe on the old canal.",
    verb: "Sit", verbJa: "座る",
    kind: "confirm",
    prompt: "The water is right there. Nobody on the main slope mentioned it.",
    promptJa: "水面のすぐそば",
    button: "Order coffee", buttonJa: "コーヒー",
    reward: "The cup is warm. The rumor was the address.",
    tipTitle: "Local tip",
    tip: "Canal Cafe sits on the old outer moat below Kagurazaka, easy to miss if you only walk the slope. A neighbor has to point. Once you know, it is just a quiet coffee by the water."
  },
  {
    id: "hanami", secret: false, season: "sakura", glyph: "leaf", area: "Ueno", areaJa: "上野",
    title: "Hanami", titleJa: "お花見",
    blurb: "Ueno Park, when the cherries take the paths.",
    verb: "Sit", verbJa: "すわる", kind: "confirm",
    prompt: "A blue sheet, petals, and someone else's radio.",
    promptJa: "青いシート", button: "Sit at the edge", buttonJa: "端に",
    reward: "A petal lands in your tea. You drink it anyway."
  },
  {
    id: "meguro", secret: false, season: "sakura", glyph: "stream", area: "Meguro", areaJa: "中目黒",
    title: "River blossoms", titleJa: "目黒川",
    blurb: "The famous cherry walk along the Meguro River.",
    verb: "Walk", verbJa: "歩く", kind: "confirm",
    prompt: "The water is pink for a week.",
    promptJa: "水面がピンク", button: "Walk the bank", buttonJa: "土手",
    reward: "You walk until the blossoms thin out."
  },
  {
    id: "sakura-mochi", secret: false, season: "sakura", glyph: "candy", area: "Asakusa", areaJa: "仲見世",
    title: "Sakura mochi", titleJa: "桜餅",
    blurb: "A seasonal sweet on Nakamise while the blossoms last.",
    verb: "Buy", verbJa: "買う", kind: "confirm",
    prompt: "Leaf outside, bean inside.",
    promptJa: "葉の外、あんの中", button: "One, please", buttonJa: "ひとつ",
    reward: "Sticky, salty, gone."
  },
  {
    id: "april-gate", secret: false, season: "sakura", glyph: "lane", area: "Hongo", areaJa: "本郷",
    title: "April gate", titleJa: "四月の門",
    blurb: "The red gate in Hongo, on a morning when bags are new.",
    verb: "Pass", verbJa: "通る", kind: "confirm",
    prompt: "New shoes. Old gate.",
    promptJa: "新しい靴", button: "Walk through", buttonJa: "くぐる",
    reward: "Someone's parent is crying, kindly."
  },
  {
    id: "fireworks", secret: false, season: "natsu", glyph: "lantern", area: "Sumida", areaJa: "隅田川",
    title: "River fireworks", titleJa: "花火",
    blurb: "The Sumida river, the night the sky is rented.",
    verb: "Look up", verbJa: "見上げる", kind: "confirm",
    prompt: "The bank is a blanket of people.",
    promptJa: "川のふち", button: "Wait for the boom", buttonJa: "待つ",
    reward: "The first shell opens. Your ears ring in a friendly way."
  },
  {
    id: "kakigori", secret: false, season: "natsu", glyph: "candy", area: "Yoyogi", areaJa: "代々木",
    title: "Shaved ice", titleJa: "かき氷",
    blurb: "A summer stall in Yoyogi Park.",
    verb: "Order", verbJa: "頼む", kind: "choice",
    prompt: "The ice is louder than the conversation.",
    promptJa: "氷の音",
    choices: [
      { id: "strawberry", label: "いちご", sub: "Strawberry", line: "Pink, cold, and on your hands." },
      { id: "matcha", label: "抹茶", sub: "Matcha", line: "Bitter, then sweet, then gone." }
    ]
  },
  {
    id: "bon", secret: true, season: "natsu", glyph: "lantern", area: "Nezu", areaJa: "根津",
    title: "Bon odori", titleJa: "盆踊り",
    blurb: "A neighborhood dance at Nezu.",
    verb: "Join", verbJa: "入る", kind: "confirm",
    prompt: "The same step, over and over, which is the point.",
    promptJa: "同じステップ", button: "Dance the circle", buttonJa: "踊る",
    reward: "You learn the step by the third song.",
    tipTitle: "Local tip",
    tip: "Bon odori is the neighborhood circle dance around Obon. You do not need to know it. Stand in the ring and copy the person ahead of you."
  },
  {
    id: "kingyo", secret: false, season: "natsu", glyph: "stream", area: "Asakusa", areaJa: "浅草",
    title: "Goldfish scoop", titleJa: "金魚すくい",
    blurb: "A paper paddle and a tub, near the temple lanes.",
    verb: "Scoop", verbJa: "すくう", kind: "confirm",
    prompt: "The paper gives up before you do.",
    promptJa: "紙が先に負ける", button: "One scoop", buttonJa: "一回",
    reward: "One fish, briefly. The memory lasts longer."
  },
  {
    id: "marunouchi", secret: false, season: "fuyu", glyph: "tower", area: "Marunouchi", areaJa: "丸の内",
    title: "Winter lights", titleJa: "丸の内の灯り",
    blurb: "The brick station and the avenue of lights.",
    verb: "Walk", verbJa: "歩く", kind: "confirm",
    prompt: "Coats, breath, and a tunnel of bulbs.",
    promptJa: "電球のトンネル", button: "Walk through", buttonJa: "歩く",
    reward: "Your cheeks hurt from the cold and from smiling."
  },
  {
    id: "roppongi", secret: false, season: "fuyu", glyph: "leaf", area: "Roppongi", areaJa: "六本木",
    title: "Hill lights", titleJa: "六本木のイルミ",
    blurb: "The winter trees on the Roppongi hillside.",
    verb: "Look", verbJa: "見る", kind: "confirm",
    prompt: "The trees are wearing electricity.",
    promptJa: "木が電気を着る", button: "Stand under one", buttonJa: "下に",
    reward: "It is bright enough to read by, and nobody is reading."
  },
  {
    id: "hatsumode", secret: false, season: "fuyu", glyph: "torii", area: "Harajuku", areaJa: "明治神宮",
    title: "First shrine visit", titleJa: "初詣",
    when: { month: 1, from: 1, to: 3 },
    blurb: "Meiji Jingu on the first three days of the year. Draw an omikuji.",
    verb: "Bow", verbJa: "参る", kind: "fortune",
    prompt: "The crowd is a river. The wish is small.",
    promptJa: "人の川", button: "Make the wish", buttonJa: "願う",
    reward: "You bow with everyone else. The year agrees to start."
  },
  {
    id: "menchi", secret: false, glyph: "bowl", area: "Yanaka", areaJa: "谷中",
    title: "Menchi on the steps", titleJa: "メンチカツ",
    blurb: "Niku no Sato on Yanaka Ginza. A menchi-katsu, then a tiny treat for the cats on the steps.",
    verb: "Buy", verbJa: "買う", kind: "choice",
    prompt: "The croquette is too hot to hold. A calico is already waiting on the step.",
    promptJa: "石段の猫",
    choices: [
      { id: "eat", label: "自分で食べる", sub: "Eat it", line: "Crisp, then gone. You leave a dried fish for the cat." },
      { id: "share", label: "猫に小魚", sub: "Fish treat", line: "You eat the menchi. The cat gets the fish, not the fry." }
    ]
  },
  {
    id: "senbei", secret: false, glyph: "bag", area: "Yanaka", areaJa: "谷中",
    title: "Senbei shop", titleJa: "菊見せんべい",
    blurb: "Kikumi Senbei, a small rice-cracker shop near the cemetery.",
    verb: "Choose", verbJa: "選ぶ", kind: "choice",
    prompt: "The iron is the size of a plate. She asks sweet or salty.",
    promptJa: "甘い、しょっぱい",
    choices: [
      { id: "salty", label: "しょうゆ", sub: "Soy", line: "Salty, and still warm." },
      { id: "sweet", label: "ざらめ", sub: "Sugar", line: "The sugar sticks to your sleeve." }
    ]
  },
  {
    id: "reien", secret: true, glyph: "torii", area: "Yanaka", areaJa: "谷中",
    title: "Cemetery path", titleJa: "谷中霊園",
    blurb: "The lane by the Yanaka cemetery office. Quiet, even when the shopping street is not.",
    verb: "Walk", verbJa: "歩く", kind: "confirm",
    prompt: "The path is lined with trees. Voices from the shotengai fade.",
    promptJa: "木の下", button: "Walk a little way", buttonJa: "少し",
    reward: "A cat is asleep on a stone. You leave it there.",
    tipTitle: "Local tip",
    tip: "Yanaka Cemetery's office is way/1028597451. The paths between the graves are for walking quietly. This stop is the lane by that office, not a tour of the graves."
  },
  {
    id: "omisoka", secret: false, glyph: "bowl", area: "Kagurazaka", areaJa: "神楽坂",
    title: "Year-end soba", titleJa: "年越しそば",
    when: { month: 12, from: 28, to: 31 },
    blurb: "Toshikoshi soba as the year leans toward its last evening.",
    verb: "Slurp", verbJa: "すする", kind: "choice",
    prompt: "The year is almost over. The noodles are long on purpose.",
    promptJa: "長い麺",
    choices: [
      { id: "plain", label: "かけ", sub: "Plain", line: "Hot broth, and the year feels shorter." },
      { id: "tempura", label: "天ぷら", sub: "Tempura", line: "One shrimp, and you stay a little longer." }
    ]
  },
  {
    id: "joya", secret: false, glyph: "torii", area: "Asakusa", areaJa: "浅草",
    title: "New Year bell", titleJa: "除夜の鐘",
    when: { month: 12, from: 31, to: 31 },
    blurb: "Joya no kane at Senso-ji. Each glow is one strike. A quick strike counts twelve, and skip-ahead counts thirty-six.",
    verb: "Listen", verbJa: "聴く", kind: "bell",
    prompt: "Tap once for one bell, take twelve, or skip ahead. Stop at 108.",
    promptJa: "百八",
    reward: "One hundred and eight. Your breath shows. The year turns."
  },
  {
    id: "yuzu-yu", secret: false, glyph: "bath", area: "Yanaka", areaJa: "谷中",
    title: "Yuzu bath", titleJa: "ゆず湯",
    when: { ranges: [{ month: 12, from: 18, to: 23 }] },
    blurb: "Winter solstice week at Asahi-yu. Yuzu in the water, December 18 through 23.",
    verb: "Soak", verbJa: "つかる", kind: "yuzu",
    prompt: "Tap each floating yuzu. Then sink in, and take the kabocha after.",
    promptJa: "ゆず湯", button: "Sink in", buttonJa: "つかる",
    reward: "You smell like citrus. A yuzu towel, kabocha, and the walk home is warmer."
  },
  {
    id: "xmas-cake", secret: false, glyph: "bowl", area: "Shibuya", areaJa: "渋谷",
    title: "Strawberry shortcake", titleJa: "クリスマスケーキ",
    when: { ranges: [{ month: 12, from: 17, to: 25 }] },
    blurb: "The convenience-store shortcake, the one with strawberries on top.",
    verb: "Reserve", verbJa: "受け取る", kind: "confirm",
    prompt: "It is by the register, in a box. No special brand, just the seasonal cake.",
    promptJa: "レジの横", button: "Take the box", buttonJa: "受け取る",
    reward: "The box is cold. The strawberries are the bright part."
  },
  {
    id: "xmas-lights", secret: false, glyph: "lantern", area: "Marunouchi", areaJa: "丸の内",
    title: "Eve illumination", titleJa: "イブの灯り",
    when: { ranges: [{ month: 12, from: 17, to: 25 }] },
    blurb: "A short walk under the winter trees on Marunouchi Naka-dori.",
    verb: "Walk", verbJa: "歩く", kind: "confirm",
    prompt: "The trees are already lit. Tonight they feel closer.",
    promptJa: "中通り", button: "Walk through", buttonJa: "通り抜ける",
    reward: "You walk the length of the lights. A little scarf keeps the wind off."
  },
  {
    id: "kiyosumi", secret: false, glyph: "tree", area: "Kiyosumi", areaJa: "清澄",
    title: "Stepping stones", titleJa: "清澄庭園",
    blurb: "Iso-watari across the pond at Kiyosumi Garden. Turtles and a heron keep their own pace.",
    verb: "Hop", verbJa: "渡る", kind: "hop",
    prompt: "Jump when the marker sits in the green. A miss is a splash, and the crossing starts over.",
    promptJa: "磯渡り",
    tipTitle: "Local tip",
    tip: "Kiyosumi Garden is way/22562412. The stepping stones across the pond are the iso-watari. You cross them one at a time."
  },
  {
    id: "hagoita", secret: false, glyph: "lane", area: "Asakusa", areaJa: "浅草",
    title: "Battledore market", titleJa: "羽子板市",
    when: { ranges: [{ month: 12, from: 17, to: 19 }] },
    blurb: "Hagoita-ichi at Senso-ji. Decorated battledores, and a short rally.",
    verb: "Play", verbJa: "打つ", kind: "hago",
    prompt: "Hit it on your side. Your partner sends it back. Five returns, then the battledore is yours.",
    promptJa: "羽根つき"
  },
  {
    id: "osoji", secret: false, glyph: "lane", area: "Shibuya", areaJa: "渋谷",
    title: "Year-end clean", titleJa: "大掃除",
    when: { ranges: [{ month: 12, from: 26, to: 30 }] },
    blurb: "Dust the shelf, wipe the window, shake the futon. A kadomatsu waits for the door.",
    verb: "Tidy", verbJa: "掃く", kind: "ritual",
    prompt: "The room is small. The clean is too.",
    promptJa: "大掃除",
    steps: [
      { label: "棚", sub: "Dust" },
      { label: "窓", sub: "Wipe" },
      { label: "布団", sub: "Shake" }
    ],
    reward: "The room smells like sun. A kadomatsu stands at the door."
  },
  {
    id: "amazake", secret: false, season: "fuyu", glyph: "torii", area: "Kagurazaka", areaJa: "神楽坂",
    title: "Amazake at Akagi", titleJa: "赤城の甘酒",
    blurb: "A winter cup at Akagi Shrine. Shrines pour amazake when the year is cold.",
    verb: "Sip", verbJa: "飲む", kind: "confirm",
    prompt: "Sweet, warm, and not very strong. Your companion leans into the steam.",
    promptJa: "甘酒", button: "Take the cup", buttonJa: "一杯",
    reward: "The cup is small. The walk back down the slope is warmer.",
    tipTitle: "Local tip",
    tip: "Akagi Shrine is way/143516722, up the slope from Kagurazaka. Amazake is the winter shrine drink, not a shop menu."
  },
  {
    id: "sumida-dusk", secret: false, glyph: "stream", area: "Tsukishima", areaJa: "月島",
    title: "Sumida at dusk", titleJa: "隅田の夕",
    blurb: "Tsukuda Bridge from the Tsukishima side. The river goes gold before the fireworks.",
    verb: "Watch", verbJa: "見る", kind: "sumida",
    prompt: "Two bridges, one river, and the stalls waiting for the night.",
    promptJa: "佃大橋",
    tipTitle: "Local tip",
    tip: "Tsukuda Bridge is way/131156028. The view is from the Tsukishima bank, looking up the Sumida."
  },
  {
    id: "shibamata", secret: false, east: true, glyph: "lane", area: "Shibamata", areaJa: "柴又",
    title: "Taishakuten approach", titleJa: "帝釈天参道",
    blurb: "The sando of Shibamata Taishakuten. Low shops, carved wooden panels, a smiling gate ahead.",
    verb: "Walk", verbJa: "歩く", kind: "confirm",
    prompt: "The street is for walking slowly.",
    promptJa: "参道", button: "Walk the sando", buttonJa: "参道を",
    reward: "The gate is chubby and red. The street smells like sweets.",
    tipTitle: "Local tip",
    tip: "The approach is way/60617043. Taishakuten itself is way/60617246, a short walk further. The street is a local shopping lane, not a stage set."
  },
  {
    id: "dango", secret: false, east: true, glyph: "bowl", area: "Shibamata", areaJa: "柴又",
    title: "Kusa dango", titleJa: "草だんご",
    blurb: "Takagiya, the shop on the sando known for kusa dango.",
    verb: "Make", verbJa: "作る", kind: "dango",
    prompt: "Pound the mugwort dough, roll three rounds, and top them with anko.",
    promptJa: "高木屋",
    reward: "The mugwort is gentle. You eat it before the gate.",
    tipTitle: "Local tip",
    tip: "Takagiya is node/1883572044 on the Taishakuten approach. Kusa dango is the sweet that shop is known for."
  },
  {
    id: "gen-wait", secret: false, east: true, glyph: "stream", area: "Shibamata", areaJa: "江戸川",
    title: "Waiting on the rope", titleJa: "げんの縄",
    blurb: "Gen, the Yagiri boatman, waits with the next crossing.",
    verb: "Wait", verbJa: "待つ", kind: "confirm",
    prompt: "The next boat is not here. He keeps a hand on the rope.",
    promptJa: "次の船", button: "Wait with him", buttonJa: "一緒に",
    reward: "The river keeps moving. He does not hurry it."
  },
  {
    id: "gen-fare", secret: false, east: true, glyph: "stream", area: "Shibamata", areaJa: "江戸川",
    title: "The return fare", titleJa: "帰りの渡し",
    blurb: "Gen ties up. What he gives you depends on the first crossing.",
    verb: "Step off", verbJa: "降りる", kind: "confirm",
    prompt: "One more knot, then the bank.",
    promptJa: "結び", button: "Step off", buttonJa: "降りる",
    reward: "The rope goes back on its peg."
  },
  {
    id: "soup-curry", secret: false, glyph: "bowl", area: "Shimokitazawa", areaJa: "下北沢",
    title: "Soup curry", titleJa: "スープカレー",
    blurb: "A soup-curry shop a short walk south of the station. The sign is the menu.",
    verb: "Order", verbJa: "頼む", kind: "confirm",
    prompt: "The bowl is deep. You do not invent a topping.",
    promptJa: "無添加", button: "Take a bowl", buttonJa: "一杯",
    reward: "Steam, and the street still loud outside.",
    tipTitle: "Local tip",
    tip: "The shop is node/14112191401, named 無添加薬膳スープカレー. This stop is that shop, not a made-up dish list."
  },
  {
    id: "present", secret: false, glyph: "lantern", area: "Shibuya", areaJa: "渋谷",
    title: "A small exchange", titleJa: "贈り物",
    when: { ranges: [{ month: 12, from: 17, to: 25 }] },
    blurb: "A friend stops by the room with something wrapped.",
    verb: "Trade", verbJa: "渡す", kind: "choice",
    prompt: "The paper is plain. The choice is yours.",
    promptJa: "包み",
    choices: [
      { id: "mikan", label: "みかん", sub: "Mikan", line: "They laugh and leave a pair of warm socks." },
      { id: "star", label: "折り紙", sub: "A star", line: "They leave a tiny bell in return." }
    ]
  },
  {
    id: "yagiri", secret: true, east: true, glyph: "stream", area: "Shibamata", areaJa: "江戸川",
    title: "Yagiri ferry", titleJa: "矢切の渡し",
    blurb: "The little ferry across the Edogawa. A short, calm crossing.",
    verb: "Cross", verbJa: "渡る", kind: "ferry",
    prompt: "The current is gentle. Keep the boat near the middle until the far bank.",
    promptJa: "渡し",
    reward: "One crossing. The far bank is quieter.",
    tipTitle: "Local tip",
    tip: "The Yagiri ferry entrance is node/771512708. It is a real passenger ferry on the Edogawa, not a theme ride."
  },
  {
    id: "monja", secret: false, glyph: "bowl", area: "Tsukishima", areaJa: "月島",
    title: "Monja street", titleJa: "もんじゃストリート",
    blurb: "On the iron: a cabbage ring, then the batter, then the little spatula.",
    verb: "Cook", verbJa: "焼く", kind: "ritual",
    prompt: "The street cooks it this way. This is the method, not one shop's menu.",
    promptJa: "鉄板",
    steps: [
      { label: "土手", sub: "Cabbage ring" },
      { label: "生地", sub: "Pour" },
      { label: "ヘラ", sub: "Scrape" }
    ],
    reward: "Crisp at the edge, soft in the middle. You eat it off the hera.",
    tipTitle: "Local tip",
    tip: "Tsukishima Monja Street is node/10826682705. The cabbage ring, the batter, and the hera are how monjayaki is cooked on that street. This stop is the street, not one restaurant's secret recipe."
  },
  {
    id: "yukidaruma", secret: false, season: "fuyu", glyph: "tree", area: "Yoyogi", areaJa: "代々木",
    title: "Little snowman", titleJa: "雪だるま",
    blurb: "On a snow day in Yoyogi Park, roll three balls and lend the snowman your scarf.",
    verb: "Roll", verbJa: "ころがす", kind: "ritual",
    prompt: "The snow is light. It still stacks.",
    promptJa: "雪を積む",
    steps: [
      { label: "大", sub: "Big ball" },
      { label: "中", sub: "Middle" },
      { label: "頭", sub: "Head" }
    ],
    reward: "A yukidaruma the size of a stool. You take the scarf back when you leave."
  },
  {
    id: "oden", secret: true, season: "fuyu", glyph: "bowl", area: "Shinjuku", areaJa: "新宿",
    title: "Oden night", titleJa: "おでん",
    blurb: "A winter pot near the station, steam and daikon.",
    verb: "Warm up", verbJa: "あたる", kind: "choice",
    prompt: "The broth has been going since afternoon.",
    promptJa: "昼からの出汁",
    choices: [
      { id: "daikon", label: "大根", sub: "Daikon", line: "It tastes like the whole pot." },
      { id: "egg", label: "たまご", sub: "Egg", line: "Soft, soy, perfect in gloves." }
    ],
    tipTitle: "Local tip",
    tip: "Winter oden is the pot that sits by the door of a small shop or a stall near the station. Daikon is the test. If the daikon is good, stay."
  },
  {
    id: "mochi", secret: false, season: "fuyu", glyph: "rice", area: "Yanaka", areaJa: "谷中",
    title: "Mochi pounding", titleJa: "餅つき",
    when: { ranges: [{ month: 12, from: 20, to: 31 }, { month: 1, from: 1, to: 3 }] },
    blurb: "A grandma on a lane off Yanaka Ginza needs a second pair of hands. Late December through January 3.",
    verb: "Pound", verbJa: "つく", kind: "rhythm",
    prompt: "Tap the glowing mallet. Keep her beat. Then choose the coating.",
    promptJa: "きねの拍",
    choices: [
      { id: "kinako", label: "きなこ", sub: "Kinako", line: "The mochi is round. Kinako snows over it. She ties on a scarf." },
      { id: "anko", label: "あんこ", sub: "Anko", line: "The mochi is round. Sweet bean in the middle. She ties on a scarf." }
    ],
    reward: "The mochi is round. She ties a winter scarf on you."
  },
  {
    id: "mikan-errand", secret: false, season: "fuyu", glyph: "bowl", area: "Shibuya", areaJa: "渋谷",
    title: "A net of mikan", titleJa: "みかん",
    blurb: "Winter convenience stores sell mikan. Pick up a net for the kotatsu.",
    verb: "Buy", verbJa: "買う", kind: "confirm",
    prompt: "The net is by the register. No special menu, just the fruit.",
    promptJa: "レジの横", button: "Take a net", buttonJa: "一つ",
    reward: "The net is heavier than it looks. It smells like peel."
  },
  {
    id: "tea-can", secret: false, season: "fuyu", glyph: "can", area: "Shibuya", areaJa: "渋谷",
    title: "A warm can", titleJa: "あたたかいお茶",
    blurb: "Hot tea from a vending machine, for under the kotatsu.",
    verb: "Buy", verbJa: "買う", kind: "confirm",
    prompt: "The hot button is the red one.",
    promptJa: "あたたかい", button: "Take the tea", buttonJa: "お茶",
    reward: "The can is almost too hot for a glove."
  },
  {
    id: "kotatsu", secret: false, season: "fuyu", glyph: "lane", area: "Shibuya", areaJa: "渋谷",
    needs: ["mikan-errand", "tea-can"],
    title: "Under the kotatsu", titleJa: "こたつ",
    blurb: "Your rented room near Shibuya. Mikan, tea, and the quilt. Come back any time after.",
    tipTitle: "Local tip",
    tip: "This pin is the player's rented room, not a surveyed shop. The shelves keep the small things the stories left behind.",
    verb: "Sit", verbJa: "はいる", kind: "confirm",
    prompt: "Friends come in from the cold. The mandarins are already peeled.",
    promptJa: "みかんとお茶", button: "Lift the quilt", buttonJa: "入る",
    reward: "Someone leaves a hanten on the chair. The quilt stays warm."
  },
  {
    id: "alley-sento", secret: true, glyph: "bath", area: "Yanaka", areaJa: "谷中",
    title: "Alley bath", titleJa: "路地の銭湯",
    blurb: "Asahi-yu, a real neighborhood bath a few lanes south of Yanaka Ginza.",
    verb: "Bathe", verbJa: "入る", kind: "ritual",
    prompt: "Wash, rinse, then soak. No soap in the tub.",
    promptJa: "洗って、流して、つかる",
    steps: [
      { label: "洗う", sub: "Wash" },
      { label: "流す", sub: "Rinse" },
      { label: "つかる", sub: "Soak" }
    ],
    reward: "The tiles are warm. Coffee milk after, and your feet come back.",
    tipTitle: "Local tip",
    tip: "Asahi-yu sits in the lanes below Yanaka Ginza. Scrub at the stools, rinse, then share the water. The noren means the bath is open."
  },
  {
    id: "suwa-cats", secret: true, glyph: "cat", area: "Yanaka", areaJa: "谷中",
    title: "Yanaka cats", titleJa: "谷中の猫",
    blurb: "Suwa Shrine, where the neighborhood cats treat the stone steps as theirs.",
    verb: "Bow", verbJa: "参る", kind: "confirm",
    prompt: "A calico is already on the offering box. Leave the step to them.",
    promptJa: "石段の猫", button: "Bow beside the cat", buttonJa: "横で礼",
    reward: "The cat blinks. A little bell is tied to your bag.",
    tipTitle: "Local tip",
    tip: "Suwa Shrine is a real shrine in Yanaka, north of the shopping street. The cats are the neighborhood's, not a statue. Walk quietly and they stay."
  },
  {
    id: "curry", secret: false, glyph: "bowl", area: "Shimokitazawa", areaJa: "下北沢",
    title: "Curry counter", titleJa: "カレー食堂",
    blurb: "Curry Shokudo Kokoro. Six seats, one pot, Shimokitazawa.",
    verb: "Order", verbJa: "頼む", kind: "choice",
    prompt: "The counter is already warm. Mild or hot.",
    promptJa: "心のカレー",
    choices: [
      { id: "mild", label: "甘口", sub: "Mild", line: "Sweet, and gone before the rice cools." },
      { id: "hot", label: "辛口", sub: "Hot", line: "You finish the water. You would order it again." }
    ]
  },
  {
    id: "records", secret: false, glyph: "lane", area: "Shimokitazawa", areaJa: "下北沢",
    title: "Record crates", titleJa: "レコード",
    blurb: "Jet Set Records. Sleeves, a listening corner, no hurry.",
    verb: "Flip", verbJa: "めくる", kind: "crate",
    prompt: "Find the sleeve that matches the color on the card.",
    promptJa: "ジャケット",
    reward: "You leave without buying it, and with the song anyway."
  },
  {
    id: "shinryu", secret: true, glyph: "torii", area: "Shimokitazawa", areaJa: "下北沢",
    title: "Temple off the racks", titleJa: "真龍寺",
    blurb: "Shinryu-ji, one lane back from the vintage street.",
    verb: "Bow", verbJa: "参る", kind: "confirm",
    prompt: "The thrift racks are twenty steps away. Here it is quiet.",
    promptJa: "路地の寺", button: "Stand a minute", buttonJa: "しばらく",
    reward: "A bell, then the street again.",
    tipTitle: "Local tip",
    tip: "Shinryu-ji is a small temple tucked among the Shimokitazawa shops, not a sightseeing gate. The street outside is louder than the yard. A minute is enough."
  },
  {
    id: "xmas", secret: false, glyph: "lantern", area: "Hibiya", areaJa: "日比谷",
    title: "Winter market", titleJa: "冬の市",
    when: { month: 12, from: 1, to: 25 },
    blurb: "An evening stall at Hibiya Park. Lights, wool, and a hot cup.",
    verb: "Warm up", verbJa: "あたる", kind: "choice",
    prompt: "The cup is hot enough to hold with both hands.",
    promptJa: "甘酒",
    choices: [
      { id: "amazake", label: "甘酒", sub: "Amazake", line: "Sweet, warm, and not very strong." },
      { id: "cocoa", label: "ココア", sub: "Cocoa", line: "The stall adds one extra marshmallow." }
    ]
  },
  {
    id: "manju", secret: false, glyph: "bowl", area: "Kagurazaka", areaJa: "神楽坂",
    title: "Kagurazaka manju", titleJa: "神楽坂まんじゅう",
    blurb: "Kagurazaka Manju, a real sweet shop on the slope.",
    verb: "Buy", verbJa: "買う", kind: "confirm",
    prompt: "The bun is warm. Steam first, then the filling.",
    promptJa: "まんじゅう", button: "Take one", buttonJa: "一つ",
    reward: "Sweet, and gone before the slope ends.",
    tipTitle: "Local tip",
    tip: "Kagurazaka Manju is node/6842019534. The shop is real. Tama, the shopkeeper with the cat, is a character in this game."
  },
  {
    id: "manju-back", secret: false, glyph: "bowl", area: "Kagurazaka", areaJa: "神楽坂",
    title: "Back for the cat", titleJa: "また猫のところ",
    blurb: "Tama's cat is still on the counter.",
    verb: "Visit", verbJa: "寄る", kind: "confirm",
    prompt: "One more look at the cat, then the slope.",
    promptJa: "猫", button: "Say hello", buttonJa: "こんにちは",
    reward: "The cat blinks. Tama wraps nothing extra."
  },
  {
    id: "michikusa", secret: true, glyph: "lane", area: "Kagurazaka", areaJa: "神楽坂",
    title: "Michikusa lane", titleJa: "みちくさ横丁",
    blurb: "A short stone lane off Kagurazaka. Kakurenbo Yokocho is a real alley, but it is not named in this map extract.",
    verb: "Slip in", verbJa: "入る", kind: "confirm",
    prompt: "The lane is quieter than the slope.",
    promptJa: "横丁", button: "Walk the lane", buttonJa: "歩く",
    reward: "Stone, a wall, and the slope still one turn away.",
    tipTitle: "Local tip",
    tip: "Michikusa Yokocho is way/586746202. Kakurenbo Yokocho was not found under that name in OpenStreetMap, so this hidden stop uses the mapped lane instead."
  },
  {
    id: "toji-walk", secret: false, glyph: "lantern", area: "Yanaka", areaJa: "谷中",
    title: "Solstice lantern walk", titleJa: "冬至の提灯",
    when: { ranges: [{ month: 12, from: 21, to: 22 }] },
    blurb: "A short lantern walk on the solstice evening, after the yuzu bath.",
    verb: "Light", verbJa: "灯す", kind: "lanterns",
    prompt: "Tap the lantern when it glows. The window is wide, and a miss only waits.",
    promptJa: "冬至", button: "Walk under them", buttonJa: "歩く",
    reward: "Four paper lanterns, lit along the cold lane."
  },
  {
    id: "hyogo", secret: true, glyph: "lane", area: "Kagurazaka", areaJa: "神楽坂",
    title: "Stone alley", titleJa: "兵庫横丁",
    blurb: "Hyogo Yokocho, a stone lane off Kagurazaka.",
    verb: "Step in", verbJa: "入る", kind: "confirm",
    prompt: "The lane is barely wider than a taiyaki iron.",
    promptJa: "石の路地", button: "Walk to the end", buttonJa: "奥まで",
    reward: "Damp stone, a high wall, and the main street still one turn away.",
    tipTitle: "Local tip",
    tip: "Hyogo Yokocho is a narrow stone lane on the Kagurazaka side streets. It is a real alley, not a theme-park set. Voices carry. Walking through without stopping is normal."
  },
  {
    id: "river-bench", secret: true, glyph: "stream", area: "Sumida", areaJa: "隅田",
    title: "River bench", titleJa: "川辺のベンチ",
    blurb: "A bench on the Sumida bank. Sit, and the sky remembers the summer show.",
    verb: "Sit", verbJa: "座る", kind: "confirm",
    prompt: "The water takes the lights twice: once in the air, once on the river.",
    promptJa: "もう一度", button: "Sit down", buttonJa: "腰をおろす",
    reward: "The bench is yours for one show.",
    tipTitle: "Local tip",
    tip: "This bench sits on the bank of the Sumida, the same river way as the fireworks spot. It is a place to sit, not a separately surveyed bench. The show can be watched again from here in the evening."
  },
  {
    id: "taiyaki-oji", secret: false, glyph: "candy", area: "Kuramae", areaJa: "蔵前",
    title: "Taiyaki grandpa", titleJa: "たい焼きのじいちゃん",
    blurb: "Yanagiya taiyaki. The iron has been his longer than the street has been loud.",
    verb: "Order", verbJa: "頼む", kind: "choice",
    prompt: "He asks which side you want facing you.",
    promptJa: "どっちの面",
    choices: [
      { id: "custard", label: "カスタード", sub: "Custard", line: "Warm, and it drips if you rush." },
      { id: "bean", label: "あん", sub: "Red bean", line: "The classic. He nods like you passed a small test." }
    ]
  },
  {
    id: "arcade", secret: false, east: true, repeat: true, glyph: "arcade", area: "Akihabara", areaJa: "秋葉原",
    title: "Game center", titleJa: "ゲームセンター",
    blurb: "GiGO Akihabara 5. Move the claw, or sit for a purikura.",
    verb: "Enter", verbJa: "入る", kind: "arcade",
    prompt: "The carpet is purple. The prizes are round.",
    promptJa: "ぬいぐるみ", button: "Step inside", buttonJa: "入る"
  },
  {
    id: "amazake-yoko", secret: false, east: true, glyph: "lane", area: "Ningyocho", areaJa: "人形町",
    title: "Amazake Yokocho", titleJa: "甘酒横丁",
    blurb: "Amazake Yokocho, the short shopping lane by Ningyocho.",
    verb: "Walk", verbJa: "歩く", kind: "confirm",
    prompt: "The lane is narrow. A warm cup is the winter habit.",
    promptJa: "甘酒横丁", button: "Walk the lane", buttonJa: "歩く",
    reward: "Shutters, a sweet smell, and the station still close.",
    tipTitle: "Local tip",
    tip: "Amazake Yokocho is way/94094850. The name is older than the shops. It is a neighborhood lane, not a theme street."
  },
  {
    id: "ningyo-yaki", secret: false, east: true, glyph: "bowl", area: "Ningyocho", areaJa: "人形町",
    title: "Ningyo-yaki", titleJa: "重盛の人形焼",
    blurb: "Shigemori's ningyo-yaki. Pour, flip, and lift in the golden window.",
    verb: "Bake", verbJa: "焼く", kind: "bake",
    prompt: "Pour, flip, then lift while the iron is gold. A little late is still a cute crispy cake.",
    promptJa: "人形焼"
  },
  {
    id: "suitengu", secret: false, east: true, glyph: "torii", area: "Ningyocho", areaJa: "人形町",
    title: "Suitengu", titleJa: "水天宮",
    blurb: "Suitengu shrine, a short walk from the station.",
    verb: "Bow", verbJa: "参る", kind: "confirm",
    prompt: "The gate is small. People come for a quiet bow.",
    promptJa: "水天宮", button: "Bow once", buttonJa: "一礼",
    reward: "A short bow. The lane outside is already moving.",
    tipTitle: "Local tip",
    tip: "Suitengu is way/98402891. It is a neighborhood shrine by Ningyocho, not a hill temple."
  },
  {
    id: "karakuri", secret: false, east: true, glyph: "station", area: "Ningyocho", areaJa: "人形町",
    title: "Karakuri clock", titleJa: "からくり櫓",
    blurb: "The Ningyocho karakuri tower. The figures come out on the hour and the half hour.",
    verb: "Watch", verbJa: "見る", kind: "karakuri",
    prompt: "The little doors open. Nobody hurries the figures.",
    promptJa: "からくり", button: "Watch the show", buttonJa: "見る",
    reward: "The doors close. The street keeps its ordinary pace.",
    tipTitle: "Local tip",
    tip: "The Ningyocho karakuri tower is node/6199655789, beside the station street."
  },
  {
    id: "toy-shop", secret: false, east: true, glyph: "bag", area: "Ningyocho", areaJa: "人形町",
    title: "Toy shop", titleJa: "川瀬商店",
    blurb: "Kawase, a small gift shop in Ningyocho. A grandma keeps the counter.",
    verb: "Visit", verbJa: "寄る", kind: "confirm",
    prompt: "The shelves are close. She asks if you came for a small thing.",
    promptJa: "おもちゃ", button: "Step in", buttonJa: "入る",
    reward: "Paper, wood, and a bell that does not ring unless you ask.",
    tipTitle: "Local tip",
    tip: "Kawase is node/6165039740, a gift shop on the Ningyocho streets."
  },
  {
    id: "xmas-patisserie", secret: false, glyph: "bowl", area: "Marunouchi", areaJa: "丸の内",
    title: "Patisserie shortcake", titleJa: "洋菓子のケーキ",
    when: { month: 12, from: 24, to: 25 },
    blurb: "A strawberry shortcake from Yoku Moku in Tokyo Midtown Yaesu.",
    verb: "Decorate", verbJa: "飾る", kind: "decorate",
    prompt: "Place the strawberries, then the cream, then a little candle.",
    promptJa: "苺",
    reward: "The cake is cold. Your scarf catches a crumb.",
    tipTitle: "Local tip",
    tip: "Yoku Moku at Tokyo Midtown Yaesu is node/13944294801. Christmas cake here is a boxed shortcake, not a party."
  },
  {
    id: "hatsuhinode", secret: false, east: true, glyph: "stream", area: "Odaiba", areaJa: "お台場",
    title: "First sunrise", titleJa: "初日の出",
    when: { month: 1, from: 1, to: 1 },
    blurb: "Hatsuhinode from Odaiba Seaside Park, looking over Tokyo Bay.",
    verb: "Watch", verbJa: "見る", kind: "confirm",
    prompt: "The bay is still dark. Then the rim of the sun sits on the water.",
    promptJa: "初日の出", button: "Watch the sunrise", buttonJa: "見る",
    reward: "The first light of the year. Your breath is small and gold.",
    tipTitle: "Local tip",
    tip: "Odaiba Seaside Park is node/3349902309. People come to the bay for hatsuhinode. This stop is the park shore, not a mountain trail."
  },
  {
    id: "osechi", secret: false, glyph: "bowl", area: "Shibuya", areaJa: "渋谷",
    title: "Hatsumode prep", titleJa: "初詣のしたく",
    when: { ranges: [{ month: 12, from: 28, to: 31 }, { month: 1, from: 1, to: 1 }] },
    blurb: "At home, the osechi box comes out before the first shrine visit.",
    verb: "Set out", verbJa: "並べる", kind: "confirm",
    prompt: "The lacquer box is small. Tomorrow can wait until the food is ready.",
    promptJa: "おせち", button: "Set the box out", buttonJa: "並べる",
    reward: "The osechi box sits by the window. The year is almost ready."
  },
  {
    id: "keyaki", secret: false, glyph: "leaf", area: "Roppongi", areaJa: "六本木",
    title: "Keyakizaka blue lights", titleJa: "けやき坂の青い灯り",
    when: { month: 12, from: 24, to: 25 },
    blurb: "Keyakizaka at Roppongi Hills, the slope of blue winter lights.",
    verb: "Walk", verbJa: "歩く", kind: "confirm",
    prompt: "The trees are blue, and the slope is quiet under them.",
    promptJa: "けやき坂", button: "Walk the slope", buttonJa: "歩く",
    reward: "Blue light on the pavement. Your breath shows.",
    tipTitle: "Local tip",
    tip: "Roppongi Keyakizaka is node/2628232856. The winter lights are on this slope, not a theme park."
  },
  {
    id: "light-walk", secret: false, glyph: "lantern", area: "Marunouchi", areaJa: "丸の内",
    title: "Light walk stamp", titleJa: "灯りの散歩",
    when: { month: 12, from: 24, to: 25 },
    needs: ["xmas-lights", "keyaki"],
    blurb: "After the gold trees and the blue slope, the walk gets a stamp.",
    verb: "Stamp", verbJa: "押す", kind: "confirm",
    prompt: "Two kinds of light, one evening walk.",
    promptJa: "灯り", button: "Keep the stamp", buttonJa: "スタンプ",
    reward: "The light-walk stamp is in the book."
  },
  {
    id: "xmas-chicken", secret: false, east: true, glyph: "bowl", area: "Akihabara", areaJa: "秋葉原",
    title: "Christmas chicken", titleJa: "クリスマスのチキン",
    when: { month: 12, from: 24, to: 25 },
    blurb: "A Christmas chicken bucket from the Akihabara shop.",
    verb: "Pick up", verbJa: "受け取る", kind: "confirm",
    prompt: "The box is warm. Someone at home is waiting for it.",
    promptJa: "チキン", button: "Take the bucket", buttonJa: "受け取る",
    reward: "The bucket is warm through the paper. A tiny santa hat comes with the walk home.",
    tipTitle: "Local tip",
    tip: "The shop is node/1915185148, a real chicken shop by Akihabara. Christmas chicken here is a takeaway bucket, not a restaurant course."
  },
  {
    id: "kakurenbo", secret: true, glyph: "cat", area: "Kagurazaka", areaJa: "神楽坂",
    title: "Hidden cat alley", titleJa: "かくれんぼ横丁",
    blurb: "Kakurenbo Yokocho, a short hidden lane off Kagurazaka.",
    verb: "Look", verbJa: "見る", kind: "confirm",
    prompt: "The lane is narrow. A cat may be sitting where the stones turn.",
    promptJa: "かくれんぼ", button: "Look quietly", buttonJa: "そっと",
    reward: "A cat blinked once and stayed. You left the lane as you found it.",
    tipTitle: "Local tip",
    tip: "Kakurenbo Yokocho is way/54937472. It is a real Kagurazaka alley, not a staged cat street."
  },
  {
    id: "geta", secret: false, glyph: "lane", area: "Kagurazaka", areaJa: "神楽坂",
    title: "Geta evening", titleJa: "下駄の夕方",
    blurb: "An evening on the Kagurazaka slope, when wooden geta still sound on the stones.",
    verb: "Listen", verbJa: "聴く", kind: "confirm",
    prompt: "The slope is for walking slowly. The sound is the street, not a show.",
    promptJa: "下駄", button: "Listen once", buttonJa: "聴く",
    reward: "One clack, then the slope goes back to ordinary footsteps."
  },
  {
    id: "okami", secret: false, glyph: "lantern", area: "Kagurazaka", areaJa: "神楽坂",
    title: "Torichaya doorway", titleJa: "鳥茶屋ののれん",
    blurb: "Torichaya on Kagurazaka-dori. The okami keeps the doorway.",
    verb: "Visit", verbJa: "寄る", kind: "confirm",
    prompt: "The noren is plain. She asks if you came in from the slope.",
    promptJa: "鳥茶屋", button: "Step to the doorway", buttonJa: "寄る",
    reward: "She nods. The slope outside is already lighting its lanterns.",
    tipTitle: "Local tip",
    tip: "Torichaya is node/1576537098 on Kagurazaka-dori. The okami in this game is a character at that real doorway."
  },
  {
    id: "konbini-chicken", secret: false, glyph: "bowl", area: "Shibuya", areaJa: "渋谷",
    title: "Konbini chicken bucket", titleJa: "コンビニのチキン",
    when: { month: 12, from: 24, to: 24 },
    blurb: "A Christmas chicken bucket from the Dogenzaka convenience store.",
    verb: "Pick up", verbJa: "受け取る", kind: "confirm",
    prompt: "The bucket is by the hot case. It is for walking home, not for eating on the curb.",
    promptJa: "チキン", button: "Take the bucket", buttonJa: "受け取る",
    reward: "The paper is warm. Christmas Eve smells like the walk home.",
    tipTitle: "Local tip",
    tip: "This pickup is the 7-Eleven on Dogenzaka, node/3745365123. The bucket is a convenience-store Christmas habit, not a branded restaurant order."
  },
  {
    id: "cake-deliver", secret: false, east: true, glyph: "bowl", area: "Ningyocho", areaJa: "人形町",
    title: "Cake for Fuku", titleJa: "ふくばあへのケーキ",
    when: { month: 12, from: 24, to: 25 },
    needs: ["xmas-patisserie"],
    blurb: "Carry the shortcake to Kawase. Fuku is waiting at the toy counter.",
    verb: "Deliver", verbJa: "届ける", kind: "confirm",
    prompt: "The box stayed level. She opens the door before you knock.",
    promptJa: "ケーキ", button: "Hand over the box", buttonJa: "渡す",
    reward: "Fuku thanks you with both hands. One strawberry is saved for the shop cat.",
    tipTitle: "Local tip",
    tip: "Kawase is node/6165039740. This delivery ends at that real shop counter, not at a private apartment."
  },
  {
    id: "daikoku-yu", secret: true, glyph: "bath", area: "Nakameguro", areaJa: "中目黒",
    title: "Alley bath Daikoku-yu", titleJa: "大黒湯",
    blurb: "Daikoku-yu, a neighborhood bath off the Nakameguro lanes.",
    verb: "Bathe", verbJa: "入る", kind: "ritual",
    prompt: "Wash, rinse, then soak. A wooden bucket waits by the stool.",
    promptJa: "洗って、流して、つかる",
    steps: [
      { label: "洗う", sub: "Wash" },
      { label: "流す", sub: "Rinse" },
      { label: "つかる", sub: "Soak" }
    ],
    reward: "Yuzu steam, warm tiles, and a fruit milk for the walk out.",
    tipTitle: "Local tip",
    tip: "Daikoku-yu is node/6464748991 in Kami-Meguro. It is a real neighborhood bath."
  },
  {
    id: "mitten-1", secret: false, season: "fuyu", glyph: "lane", area: "Kagurazaka", areaJa: "神楽坂",
    title: "A lost mitten", titleJa: "落としたミトン",
    blurb: "A red mitten on Kagurazaka-dori. Someone is looking for the pair.",
    verb: "Pick up", verbJa: "拾う", kind: "confirm",
    prompt: "The mitten is damp. The other one is not here.",
    promptJa: "ミトン", button: "Keep it safe", buttonJa: "持つ",
    reward: "One mitten. The trail continues up the slope."
  },
  {
    id: "mitten-2", secret: false, season: "fuyu", glyph: "lane", area: "Kagurazaka", areaJa: "神楽坂",
    title: "The second mitten", titleJa: "ふたつめのミトン",
    needs: ["mitten-1"],
    blurb: "The pair turns up in Kakurenbo Yokocho.",
    verb: "Pick up", verbJa: "拾う", kind: "confirm",
    prompt: "The second mitten sits by the stones.",
    promptJa: "ミトン", button: "Pick it up", buttonJa: "拾う",
    reward: "Both mittens. Someone nearby is still looking."
  },
  {
    id: "mitten-3", secret: false, season: "fuyu", glyph: "lane", area: "Kagurazaka", areaJa: "神楽坂",
    title: "Return the mittens", titleJa: "ミトンを返す",
    needs: ["mitten-2"],
    blurb: "Mino is waiting by Torichaya, hands in her sleeves.",
    verb: "Return", verbJa: "返す", kind: "confirm",
    prompt: "She asks where the mittens were.",
    promptJa: "ミトン", button: "Give them back", buttonJa: "返す",
    reward: "Mino pulls the mittens on. The slope feels less cold."
  },
  {
    id: "naka-stroll", secret: false, glyph: "lantern", area: "Marunouchi", areaJa: "丸の内",
    title: "Naka-dori evening stroll", titleJa: "仲通りの夜歩き",
    when: { month: 12, from: 24, to: 25 },
    blurb: "A short evening walk under the champagne-gold trees on Marunouchi Naka-dori.",
    verb: "Walk", verbJa: "歩く", kind: "confirm",
    prompt: "The trees are lit. Walk slowly enough to see each one.",
    promptJa: "仲通り", button: "Walk the avenue", buttonJa: "歩く",
    reward: "Gold light on the pavement. The street name stays readable.",
    tipTitle: "Local tip",
    tip: "Marunouchi Naka-dori is way/145405913. The winter lights are on this avenue."
  },
  {
    id: "xmas-morning", secret: false, glyph: "lantern", area: "Shibuya", areaJa: "渋谷",
    title: "Christmas morning present", titleJa: "クリスマスの朝",
    when: { month: 12, from: 25, to: 25 },
    blurb: "At home, a tiny present waits beside a sleepy companion.",
    verb: "Open", verbJa: "あける", kind: "confirm",
    prompt: "The ribbon is small. The morning is still quiet.",
    promptJa: "プレゼント", button: "Open it slowly", buttonJa: "あける",
    reward: "A tiny bell. The companion yawns and stays close."
  },
  {
    id: "xmas-leftovers", secret: false, glyph: "bowl", area: "Shibuya", areaJa: "渋谷",
    title: "The last cake slice", titleJa: "ケーキののこり",
    when: { month: 12, from: 25, to: 25 },
    needs: ["xmas-morning"],
    blurb: "One slice of Christmas cake is left. A neighbor would share it.",
    verb: "Share", verbJa: "分ける", kind: "confirm",
    prompt: "The strawberry is still bright. Knock once.",
    promptJa: "のこり", button: "Share the slice", buttonJa: "分ける",
    reward: "The plate comes back empty, and the neighbor smiles."
  },
  {
    id: "reload-lane", secret: false, glyph: "lane", area: "Shimokitazawa", areaJa: "下北沢",
    title: "Reload terrace lane", titleJa: "リロードの路地",
    blurb: "The lane by reload, on the old railway trace in Shimokitazawa.",
    verb: "Walk", verbJa: "歩く", kind: "confirm",
    prompt: "The buildings lean in. Each door has a small face.",
    promptJa: "リロード", button: "Walk the lane", buttonJa: "歩く",
    reward: "A short lane, and the station still close.",
    tipTitle: "Local tip",
    tip: "reload is node/10684537405 on the old railway trace in Shimokitazawa."
  },
  {
    id: "bonus-track", secret: false, glyph: "lane", area: "Shimokitazawa", areaJa: "下北沢",
    title: "Bonus Track lane", titleJa: "ボーナストラック",
    blurb: "Bonus Track, a small lane of shops on the old railway trace.",
    verb: "Walk", verbJa: "歩く", kind: "confirm",
    prompt: "The lane is short. A bookshop window is still lit.",
    promptJa: "ボーナストラック", button: "Walk through", buttonJa: "通り抜ける",
    reward: "You come out by the station street again.",
    tipTitle: "Local tip",
    tip: "Bonus Track is the lane named on OpenStreetMap by node/14481406201."
  },
  {
    id: "shrine-cat", secret: true, glyph: "cat", area: "Shimokitazawa", areaJa: "下北沢",
    title: "Dusk shrine cat", titleJa: "夕暮れの猫",
    blurb: "A cat at Shinryu-ji appears when the shop street turns gold.",
    verb: "Bow", verbJa: "おじぎ", kind: "confirm",
    prompt: "The cat sits by the temple step. It does not ask to be picked up.",
    promptJa: "真龍寺の猫", button: "Bow once", buttonJa: "おじぎ",
    reward: "The cat blinks. A small health charm stays in your pocket.",
    tipTitle: "Local tip",
    tip: "Shinryu-ji is node/1851291191, one lane back from the Shimokitazawa shops."
  }
];

const EXTRA_PLACES = [
  { id: "scramble", mission: "scramble", name: "Shibuya Scramble Crossing", nameJa: "渋谷スクランブル交差点", areaJa: "渋谷駅前", lat: 35.6594821, lng: 139.7005723, osm: "node/291758776", radius: 36 },
  { id: "konbini-dogenzaka", mission: "onigiri", name: "7-Eleven", nameJa: "セブン-イレブン", areaJa: "道玄坂", lat: 35.6583169, lng: 139.6998049, osm: "node/3745365123", radius: 34 },
  { id: "konbini-fm-shibuya", mission: "onigiri", name: "FamilyMart", nameJa: "ファミリーマート", areaJa: "渋谷", lat: 35.6599314, lng: 139.698867, osm: "node/1745599776", radius: 34 },
  { id: "konbini-lawson-shibuya", mission: "onigiri", name: "Lawson", nameJa: "ローソン", areaJa: "渋谷", lat: 35.6599589, lng: 139.7041212, osm: "node/2171167534", radius: 34 },
  { id: "konbini-seven-jingumae", mission: "onigiri", name: "7-Eleven", nameJa: "セブン-イレブン", areaJa: "神宮前", lat: 35.6711006, lng: 139.7051698, osm: "node/701811042", radius: 34 },
  { id: "konbini-lawson-jingumae", mission: "onigiri", name: "Lawson", nameJa: "ローソン", areaJa: "神宮前", lat: 35.668247, lng: 139.706561, osm: "node/701819071", radius: 34 },
  { id: "konbini-fm-harajuku", mission: "onigiri", name: "FamilyMart", nameJa: "ファミリーマート", areaJa: "原宿", lat: 35.6696016, lng: 139.7034811, osm: "node/11155635426", radius: 34 },
  { id: "konbini-seven-tower", mission: "onigiri", name: "7-Eleven", nameJa: "セブン-イレブン", areaJa: "虎ノ門", lat: 35.6629459, lng: 139.7453318, osm: "node/1926727776", radius: 34 },
  { id: "konbini-lawson-tower", mission: "onigiri", name: "Lawson", nameJa: "ローソン", areaJa: "東京タワー", lat: 35.661268, lng: 139.751021, osm: "node/2190618817", radius: 34 },
  { id: "vend-shibuya", mission: "vending", name: "Drink machine", nameJa: "自動販売機", areaJa: "渋谷", lat: 35.6599806, lng: 139.703045, osm: "node/5133172793", radius: 30 },
  { id: "mikan-seven", mission: "mikan-errand", name: "7-Eleven mikan", nameJa: "セブンのみかん", areaJa: "道玄坂", lat: 35.6583169, lng: 139.6998049, osm: "node/3745365123", radius: 34 },
  { id: "tea-vend", mission: "tea-can", name: "Hot tea machine", nameJa: "温かいお茶", areaJa: "渋谷", lat: 35.6599806, lng: 139.703045, osm: "node/5133172793", radius: 30 },
  { id: "vend-harajuku", mission: "vending", name: "Coca-Cola machine", nameJa: "自販機", areaJa: "原宿", lat: 35.66979, lng: 139.7034093, osm: "node/12052151970", radius: 30 },
  { id: "ramen-ichiran", mission: "ramen", name: "Ichiran", nameJa: "一蘭", areaJa: "神南", lat: 35.6611293, lng: 139.7009878, osm: "node/3047251663", radius: 34 },
  { id: "ramen-yaro", mission: "ramen", name: "Yaro Ramen", nameJa: "野郎ラーメン", areaJa: "渋谷", lat: 35.6602781, lng: 139.6991531, osm: "node/1669745958", radius: 34 },
  { id: "ramen-afuri", mission: "ramen", name: "Afuri", nameJa: "阿夫利", areaJa: "神宮前", lat: 35.672992, lng: 139.7038124, osm: "node/4455902416", radius: 34 },
  { id: "ramen-ippudo", mission: "ramen", name: "Ippudo", nameJa: "一風堂", areaJa: "原宿", lat: 35.6716222, lng: 139.7032732, osm: "node/13773778530", radius: 34 },
  { id: "ramen-nagi", mission: "ramen", name: "Ramen Nagi", nameJa: "ラーメン凪", areaJa: "渋谷", lat: 35.6576316, lng: 139.7081593, osm: "node/2378890421", radius: 34 },
  { id: "yoyogi", mission: "park", name: "Yoyogi Park", nameJa: "代々木公園", areaJa: "渋谷", lat: 35.6663168, lng: 139.7011359, osm: "way/1029462259", radius: 80 },
  { id: "meiji", mission: "shrine", name: "Meiji Jingu", nameJa: "明治神宮", areaJa: "本殿", lat: 35.6750484, lng: 139.6994785, osm: "way/469908925", radius: 65 },
  { id: "tower", mission: "tower", name: "Tokyo Tower", nameJa: "東京タワー", areaJa: "港区", lat: 35.6585639, lng: 139.74544, osm: "relation/4247312", radius: 55 },
  { id: "nonbei", mission: "nonbei", name: "Nonbei Yokocho", nameJa: "のんべい横丁", areaJa: "渋谷", lat: 35.6599887, lng: 139.7015062, osm: "way/1115659357", radius: 40 },
  { id: "lion", mission: "lion", name: "Meikyoku Kissa Lion", nameJa: "名曲喫茶ライオン", areaJa: "渋谷", lat: 35.6592774, lng: 139.6963632, osm: "way/136608990", radius: 36 },
  { id: "sento", mission: "sento", name: "Kosugi-yu Harajuku", nameJa: "小杉湯原宿", areaJa: "神宮前", lat: 35.6681857, lng: 139.7048347, osm: "node/12026463172", radius: 36 },
  { id: "soba-fuji-shibuya", mission: "soba", name: "Fuji Soba", nameJa: "富士そば", areaJa: "渋谷", lat: 35.6601806, lng: 139.7025677, osm: "node/1681588674", radius: 34 },
  { id: "soba-fuji-shinjuku", mission: "soba", name: "Fuji Soba", nameJa: "富士そば", areaJa: "新宿", lat: 35.6942702, lng: 139.698747, osm: "node/2390477483", radius: 34 },
  { id: "soba-komoro-kagura", mission: "soba", name: "Komoro Soba", nameJa: "小諸そば", areaJa: "神楽坂", lat: 35.7038522, lng: 139.7358806, osm: "node/1075317938", radius: 34 },
  { id: "omoide", mission: "omoide", name: "Omoide Yokocho", nameJa: "思い出横丁", areaJa: "新宿", lat: 35.6930689, lng: 139.6995016, osm: "node/4154282189", radius: 42 },
  { id: "golden", mission: "golden", name: "Shinjuku Golden Gai", nameJa: "新宿ゴールデン街", areaJa: "新宿", lat: 35.6940636, lng: 139.7046894, osm: "relation/16562139", radius: 48 },
  { id: "isetan", mission: "depachika", name: "Isetan Shinjuku", nameJa: "伊勢丹新宿店", areaJa: "新宿", lat: 35.6916632, lng: 139.7046561, osm: "node/10804420506", radius: 48 },
  { id: "nyjoe", mission: "vintage", name: "New York Joe Exchange", nameJa: "ニューヨークジョー", areaJa: "下北沢", lat: 35.6639471, lng: 139.6681127, osm: "node/4652190189", radius: 36 },
  { id: "neko", mission: "neko", name: "Gotokuji maneki-neko", nameJa: "豪徳寺の招き猫", areaJa: "世田谷", lat: 35.6482744, lng: 139.6470066, osm: "node/13443115843", radius: 42 },
  { id: "valley", mission: "valley", name: "Todoroki Valley", nameJa: "等々力渓谷", areaJa: "世田谷", lat: 35.6068061, lng: 139.6460153, osm: "way/956183237", radius: 55 },
  { id: "sky", mission: "sky", name: "Meguro Sky Garden", nameJa: "目黒天空庭園", areaJa: "目黒", lat: 35.6509945, lng: 139.6875875, osm: "relation/9691941", radius: 60 },
  { id: "pearl-a", mission: "shotengai", name: "Asagaya Pearl Center", nameJa: "阿佐ヶ谷パールセンター", areaJa: "阿佐ケ谷", lat: 35.7022789, lng: 139.6369421, osm: "way/763308135", radius: 46 },
  { id: "pearl-b", mission: "shotengai", name: "Asagaya Pearl Center", nameJa: "阿佐ヶ谷パールセンター", areaJa: "阿佐ケ谷", lat: 35.6993972, lng: 139.6372589, osm: "way/37561590", radius: 46 },
  { id: "harmonica", mission: "harmonica", name: "Harmonica Yokocho", nameJa: "ハーモニカ横丁", areaJa: "吉祥寺", lat: 35.703743, lng: 139.5792576, osm: "way/145129803", radius: 42 },
  { id: "musashino-kissa", mission: "kissa-kichi", name: "Musashino Coffee", nameJa: "武蔵野珈琲店", areaJa: "吉祥寺", lat: 35.70137, lng: 139.57873, osm: "node/10734406111", radius: 32 },
  { id: "inokashira-west", mission: "inokashira", name: "Inokashira Park west", nameJa: "井の頭公園西園", areaJa: "吉祥寺", lat: 35.696341, lng: 139.57153, osm: "way/158660874", radius: 70 },
  { id: "inokashira-boats", mission: "swan", name: "Inokashira boat rental", nameJa: "井の頭のボート場", areaJa: "井の頭", lat: 35.699528, lng: 139.577102, osm: "node/3105003219", radius: 40 },
  { id: "inokashira-benzaiten", mission: "benzaiten", name: "Inokashira Benzaiten", nameJa: "井の頭弁財天", areaJa: "井の頭", lat: 35.69955, lng: 139.57478, osm: "way/305689256", radius: 36 },
  { id: "yanaka", mission: "yanaka", name: "Yanaka Ginza", nameJa: "谷中銀座", areaJa: "谷中", lat: 35.727657, lng: 139.7669682, osm: "node/8691137817", radius: 46 },
  { id: "yuyake", mission: "yuyake", name: "Yuyake Dandan", nameJa: "夕焼けだんだん", areaJa: "谷中", lat: 35.7276462, lng: 139.7671692, osm: "way/33440592", radius: 40 },
  { id: "hana-stall", mission: "hana-shop", name: "Hana's stall", nameJa: "花の判子", areaJa: "谷中", lat: 35.72755, lng: 139.76685, osm: "node/8691137817", radius: 28 },
  { id: "hana-block", mission: "hana-carve", name: "Hana's stamp", nameJa: "できあがった判", areaJa: "谷中", lat: 35.72748, lng: 139.76695, osm: "node/8691137817", radius: 28 },
  { id: "cat-sketch-stop", mission: "cat-sketch", name: "Cat sketch", nameJa: "猫の写生", areaJa: "谷中", lat: 35.7277, lng: 139.7667, osm: "node/8691137817", radius: 36 },
  { id: "nezu-lane", mission: "nezu-lane", name: "Nezu approach", nameJa: "根津神社入口", areaJa: "根津", lat: 35.71999, lng: 139.76311, osm: "node/506125580", radius: 36 },
  { id: "kimura", mission: "dagashi", name: "Dagashiya Kimura-ya", nameJa: "駄菓子屋木村屋", areaJa: "千駄木", lat: 35.7258133, lng: 139.7642105, osm: "node/5429415035", radius: 34 },
  { id: "kemban", mission: "alleys", name: "Kemban Yokocho", nameJa: "見番横丁", areaJa: "神楽坂", lat: 35.7009942, lng: 139.7402043, osm: "way/92651467", radius: 40 },
  { id: "honda", mission: "alleys", name: "Honda Yokocho", nameJa: "本多横丁", areaJa: "神楽坂", lat: 35.7019633, lng: 139.7403036, osm: "way/141602069", radius: 40 },
  { id: "michikusa", mission: "alleys", name: "Michikusa Yokocho", nameJa: "みちくさ横丁", areaJa: "神楽坂", lat: 35.7010029, lng: 139.7426373, osm: "way/586746202", radius: 40 },
  { id: "inari", mission: "inari", name: "Fushimi Hibuse Inari", nameJa: "伏見火防稲荷神社", areaJa: "神楽坂", lat: 35.7010379, lng: 139.7405725, osm: "way/507282415", radius: 36 },
  { id: "senso", mission: "senso", name: "Senso-ji Main Hall", nameJa: "浅草寺本殿", areaJa: "浅草", lat: 35.714736, lng: 139.79675, osm: "way/91008673", radius: 55 },
  { id: "gacha-kaikan", mission: "gacha", name: "Akihabara Gachapon Kaikan", nameJa: "秋葉原ガチャポン会館", areaJa: "秋葉原", lat: 35.701856, lng: 139.77125, osm: "node/4274726996", radius: 36, repeat: true },
  { id: "nakamise", mission: "nakamise", name: "Nakamise Shopping Street", nameJa: "仲見世商店街", areaJa: "浅草", lat: 35.712388, lng: 139.796502, osm: "way/859751371", radius: 46 },
  { id: "hoppy", mission: "hoppy", name: "Hoppy Street", nameJa: "ホッピー通り", areaJa: "浅草", lat: 35.71379, lng: 139.794127, osm: "way/30705368", radius: 42 },
  { id: "ameyoko", mission: "ameyoko", name: "Ameyoko Street", nameJa: "アメ横通り", areaJa: "上野", lat: 35.709699, lng: 139.774648, osm: "way/509241395", radius: 48 },
  { id: "kanda", mission: "kanda", name: "Kanda Myojin", nameJa: "神田明神", areaJa: "外神田", lat: 35.701966, lng: 139.767752, osm: "way/89431876", radius: 50 },
  { id: "yoko", mission: "yoko", name: "Yurakucho Sanchoku Yokocho", nameJa: "有楽町産直横丁", areaJa: "有楽町", lat: 35.672133, lng: 139.760328, osm: "node/10681174306", radius: 36 },
  { id: "gyoen", mission: "momiji", name: "Shinjuku Gyoen", nameJa: "新宿御苑", areaJa: "新宿", lat: 35.6851, lng: 139.70989, osm: "way/15772074", radius: 70 },
  { id: "oimo", mission: "yakiimo", name: "Sweet potato truck", nameJa: "焼き芋のトラック", areaJa: "鷲神社前", lat: 35.72217, lng: 139.79169, osm: "way/831174934", radius: 36 },
  { id: "otori", mission: "tori", name: "Otori Shrine", nameJa: "鷲神社", areaJa: "浅草", lat: 35.72253, lng: 139.79169, osm: "way/831174934", radius: 46 },
  { id: "canal", mission: "canal", name: "Canal Cafe", nameJa: "カナルカフェ", areaJa: "神楽坂", lat: 35.70029, lng: 139.74281, osm: "node/691449457", radius: 36 },
  { id: "hanami", mission: "hanami", name: "Ueno Park", nameJa: "上野公園", areaJa: "上野", lat: 35.7142, lng: 139.7732, osm: "Ueno Park", radius: 80 },
  { id: "meguro-river", mission: "meguro", name: "Meguro River", nameJa: "目黒川", areaJa: "目黒", lat: 35.63453, lng: 139.71019, osm: "way/49683811", radius: 70 },
  { id: "sakura-mochi", mission: "sakura-mochi", name: "Nakamise seasonal sweet", nameJa: "仲見世の桜餅", areaJa: "浅草", lat: 35.71239, lng: 139.7965, osm: "way/859751371", radius: 40 },
  { id: "april-gate", mission: "april-gate", name: "Hongo gate", nameJa: "本郷の門", areaJa: "本郷", lat: 35.7138, lng: 139.762, osm: "Hongo", radius: 40 },
  { id: "sumida-fire", mission: "fireworks", name: "Sumida River", nameJa: "隅田川", areaJa: "隅田", lat: 35.71713, lng: 139.80182, osm: "way/1238042192", radius: 80 },
  { id: "kakigori", mission: "kakigori", name: "Yoyogi shaved ice", nameJa: "代々木のかき氷", areaJa: "代々木", lat: 35.6668, lng: 139.7004, osm: "way/1029462259", radius: 50 },
  { id: "bon", mission: "bon", name: "Nezu Bon dance", nameJa: "根津の盆踊り", areaJa: "根津", lat: 35.72, lng: 139.76076, osm: "way/464629204", radius: 46 },
  { id: "kingyo", mission: "kingyo", name: "Goldfish stall", nameJa: "金魚すくい", areaJa: "浅草", lat: 35.7138, lng: 139.7945, osm: "way/30705368", radius: 36 },
  { id: "marunouchi", mission: "marunouchi", name: "Tokyo Station lights", nameJa: "東京駅の灯り", areaJa: "丸の内", lat: 35.68146, lng: 139.76657, osm: "way/1359348116", radius: 55 },
  { id: "roppongi", mission: "roppongi", name: "Roppongi Hills", nameJa: "六本木ヒルズ", areaJa: "六本木", lat: 35.66022, lng: 139.73005, osm: "way/568436245", radius: 55 },
  { id: "hatsumode", mission: "hatsumode", name: "Meiji Jingu hatsumode", nameJa: "明治神宮の初詣", areaJa: "原宿", lat: 35.67505, lng: 139.69948, osm: "way/469908925", radius: 65 },
  { id: "niku-sato", mission: "menchi", name: "Niku no Sato", nameJa: "肉のサトー", areaJa: "谷中", lat: 35.7277355, lng: 139.7653141, osm: "node/2034371465", radius: 32 },
  { id: "kikumi", mission: "senbei", name: "Kikumi Senbei", nameJa: "菊見せんべい", areaJa: "谷中", lat: 35.7247485, lng: 139.7639701, osm: "node/5514936901", radius: 32 },
  { id: "yanaka-reien", mission: "reien", name: "Yanaka Cemetery office", nameJa: "谷中霊園", areaJa: "谷中", lat: 35.724001, lng: 139.7701546, osm: "way/1028597451", radius: 40 },
  { id: "toshikoshi", mission: "omisoka", name: "Komoro Soba year-end", nameJa: "小諸そばの年越し", areaJa: "神楽坂", lat: 35.7038522, lng: 139.7358806, osm: "node/1075317938", radius: 34 },
  { id: "joya-kane", mission: "joya", name: "Senso-ji bell", nameJa: "浅草寺の鐘", areaJa: "浅草", lat: 35.714736, lng: 139.79675, osm: "way/91008673", radius: 55 },
  { id: "yuki-park", mission: "yukidaruma", name: "Yoyogi snowman", nameJa: "代々木の雪だるま", areaJa: "代々木", lat: 35.6668, lng: 139.7004, osm: "way/1029462259", radius: 50 },
  { id: "oden", mission: "oden", name: "Shinjuku oden", nameJa: "新宿のおでん", areaJa: "新宿", lat: 35.6902, lng: 139.6994, osm: "node/6283384525", radius: 40 },
  { id: "mochi-yanaka", mission: "mochi", name: "Yanaka mochi house", nameJa: "谷中の餅つき", areaJa: "谷中", lat: 35.72815, lng: 139.76655, osm: "node/8691137817", radius: 42 },
  { id: "my-room", mission: "kotatsu", name: "Your room", nameJa: "自分の部屋", areaJa: "渋谷", lat: 35.65955, lng: 139.70235, osm: "player-home", radius: 28 },
  { id: "asahi-yuzu", mission: "yuzu-yu", name: "Asahi-yu yuzu", nameJa: "朝日湯のゆず湯", areaJa: "谷中", lat: 35.7244, lng: 139.76449, osm: "node/5387240861", radius: 40 },
  { id: "xmas-seven", mission: "xmas-cake", name: "7-Eleven shortcake", nameJa: "セブンのケーキ", areaJa: "道玄坂", lat: 35.6583169, lng: 139.6998049, osm: "node/3745365123", radius: 34 },
  { id: "xmas-naka", mission: "xmas-lights", name: "Marunouchi eve lights", nameJa: "丸の内のイブ", areaJa: "丸の内", lat: 35.68146, lng: 139.76657, osm: "way/1359348116", radius: 55 },
  { id: "monja-street", mission: "monja", name: "Tsukishima Monja Street", nameJa: "月島もんじゃストリート", areaJa: "月島", lat: 35.66428, lng: 139.78246, osm: "node/10826682705", radius: 46 },
  { id: "kiyosumi-garden", mission: "kiyosumi", name: "Kiyosumi Garden", nameJa: "清澄庭園", areaJa: "清澄", lat: 35.67986, lng: 139.79772, osm: "way/22562412", radius: 60 },
  { id: "hagoita-ichi", mission: "hagoita", name: "Senso-ji hagoita", nameJa: "浅草寺の羽子板市", areaJa: "浅草", lat: 35.714736, lng: 139.79675, osm: "way/91008673", radius: 55 },
  { id: "osoji-room", mission: "osoji", name: "Year-end clean", nameJa: "大掃除", areaJa: "渋谷", lat: 35.65955, lng: 139.70235, osm: "player-home", radius: 28 },
  { id: "taishaku-sando", mission: "shibamata", name: "Taishakuten sando", nameJa: "帝釈天参道", areaJa: "柴又", lat: 35.75796, lng: 139.87707, osm: "way/60617043", radius: 50 },
  { id: "takagiya", mission: "dango", name: "Takagiya", nameJa: "高木屋老舗", areaJa: "柴又", lat: 35.75776, lng: 139.87659, osm: "node/1883572044", radius: 28 },
  { id: "taishakuten", mission: "shibamata", name: "Shibamata Taishakuten", nameJa: "柴又帝釈天", areaJa: "柴又", lat: 35.75842, lng: 139.87874, osm: "way/60617246", radius: 40 },
  { id: "yagiri-ferry", mission: "yagiri", name: "Yagiri ferry", nameJa: "矢切の渡し", areaJa: "江戸川", lat: 35.76715, lng: 139.88663, osm: "node/771512708", radius: 40 },
  { id: "gen-rope", mission: "gen-wait", name: "Gen's rope", nameJa: "げんの縄", areaJa: "江戸川", lat: 35.76728, lng: 139.8865, osm: "node/771512708", radius: 36 },
  { id: "gen-return", mission: "gen-fare", name: "Return fare", nameJa: "帰りの渡し", areaJa: "江戸川", lat: 35.76702, lng: 139.88678, osm: "node/771512708", radius: 36 },
  { id: "soup-curry-shop", mission: "soup-curry", name: "Soup curry", nameJa: "無添加薬膳スープカレー", areaJa: "下北沢", lat: 35.6592395, lng: 139.6676248, osm: "node/14112191401", radius: 32 },
  { id: "room-gift", mission: "present", name: "A wrapped gift", nameJa: "贈り物", areaJa: "渋谷", lat: 35.6597, lng: 139.7025, osm: "player-home", radius: 28 },
  { id: "akagi", mission: "amazake", name: "Akagi Shrine", nameJa: "赤城神社", areaJa: "神楽坂", lat: 35.70461, lng: 139.7361, osm: "way/143516722", radius: 40 },
  { id: "tsukuda-bridge", mission: "sumida-dusk", name: "Tsukuda Bridge", nameJa: "佃大橋", areaJa: "月島", lat: 35.66791, lng: 139.78105, osm: "way/131156028", radius: 50 },
  { id: "gigo5", mission: "arcade", name: "GiGO Akihabara 5", nameJa: "GiGO秋葉原5号館", areaJa: "秋葉原", lat: 35.6987515, lng: 139.770659, osm: "node/7656396948", radius: 40, repeat: true },
  { id: "kokoro", mission: "curry", name: "Curry Shokudo Kokoro", nameJa: "カレー食堂 心", areaJa: "下北沢", lat: 35.6634557, lng: 139.6685561, osm: "node/2494848052", radius: 36 },
  { id: "jetset", mission: "records", name: "Jet Set Records", nameJa: "ジェットセットレコード", areaJa: "下北沢", lat: 35.6631133, lng: 139.669242, osm: "node/11697102742", radius: 36 },
  { id: "shinryu", mission: "shinryu", name: "Shinryu-ji", nameJa: "真龍寺", areaJa: "下北沢", lat: 35.6638042, lng: 139.6675721, osm: "node/1851291191", radius: 36 },
  { id: "hibiya-market", mission: "xmas", name: "Hibiya winter stall", nameJa: "日比谷の冬の市", areaJa: "日比谷", lat: 35.6737111, lng: 139.7561768, osm: "way/145408909", radius: 70 },
  { id: "yanagiya", mission: "taiyaki-oji", name: "Yanagiya taiyaki", nameJa: "柳屋 たい焼き", areaJa: "蔵前", lat: 35.6854243, lng: 139.7840329, osm: "node/4363733289", radius: 36 },
  { id: "amazake-lane", mission: "amazake-yoko", name: "Amazake Yokocho", nameJa: "甘酒横丁", areaJa: "人形町", lat: 35.68614, lng: 139.78513, osm: "way/94094850", radius: 42 },
  { id: "shigemori", mission: "ningyo-yaki", name: "Shigemori ningyo-yaki", nameJa: "重盛の人形焼", areaJa: "人形町", lat: 35.68409, lng: 139.78453, osm: "node/1138627710", radius: 28 },
  { id: "suitengu-shrine", mission: "suitengu", name: "Suitengu", nameJa: "水天宮", areaJa: "人形町", lat: 35.68353, lng: 139.78519, osm: "way/98402891", radius: 40 },
  { id: "karakuri-tower", mission: "karakuri", name: "Ningyocho karakuri tower", nameJa: "人形町からくり櫓", areaJa: "人形町", lat: 35.68536, lng: 139.78302, osm: "node/6199655789", radius: 28 },
  { id: "kawase", mission: "toy-shop", name: "Kawase", nameJa: "川瀬商店", areaJa: "人形町", lat: 35.68936, lng: 139.77947, osm: "node/6165039740", radius: 28 },
  { id: "yokumoku-yaesu", mission: "xmas-patisserie", name: "Yoku Moku Yaesu", nameJa: "ヨックモック", areaJa: "八重洲", lat: 35.68143, lng: 139.76823, osm: "node/13944294801", radius: 32 },
  { id: "odaiba-shore", mission: "hatsuhinode", name: "Odaiba Seaside Park", nameJa: "お台場海浜公園", areaJa: "お台場", lat: 35.62991, lng: 139.7788, osm: "node/3349902309", radius: 70 },
  { id: "osechi-home", mission: "osechi", name: "Osechi at home", nameJa: "家のおせち", areaJa: "渋谷", lat: 35.65955, lng: 139.70235, osm: "player-home", radius: 28 },
  { id: "hyogo", mission: "hyogo", name: "Hyogo Yokocho", nameJa: "兵庫横丁", areaJa: "神楽坂", lat: 35.7024504, lng: 139.7398422, osm: "node/10681466205", radius: 28 },
  { id: "kagura-manju", mission: "manju", name: "Kagurazaka Manju", nameJa: "神楽坂まんじゅう", areaJa: "神楽坂", lat: 35.70244, lng: 139.73867, osm: "node/6842019534", radius: 28 },
  { id: "manju-cat", mission: "manju-back", name: "The shop cat", nameJa: "店の猫", areaJa: "神楽坂", lat: 35.7025, lng: 139.7388, osm: "node/6842019534", radius: 28 },
  { id: "michikusa-hide", mission: "michikusa", name: "Michikusa Yokocho", nameJa: "みちくさ横丁", areaJa: "神楽坂", lat: 35.701, lng: 139.74264, osm: "way/586746202", radius: 36 },
  { id: "toji-lanterns", mission: "toji-walk", name: "Solstice lanterns", nameJa: "冬至の提灯", areaJa: "谷中", lat: 35.727657, lng: 139.7669682, osm: "node/8691137817", radius: 40 },
  { id: "sumida-bench", mission: "river-bench", name: "Sumida bank bench", nameJa: "隅田のベンチ", areaJa: "隅田", lat: 35.7146, lng: 139.8025, osm: "way/1238042192", radius: 48 },
  { id: "asahi-yu", mission: "alley-sento", name: "Asahi-yu", nameJa: "朝日湯", areaJa: "谷中", lat: 35.7244, lng: 139.76449, osm: "node/5387240861", radius: 40 },
  { id: "suwa", mission: "suwa-cats", name: "Suwa Shrine", nameJa: "諏訪神社", areaJa: "谷中", lat: 35.73058, lng: 139.76697, osm: "way/698623646", radius: 42 },
  { id: "naka-dori", mission: "xmas-lights", name: "Marunouchi Naka-dori", nameJa: "丸の内仲通り", areaJa: "丸の内", lat: 35.6835439, lng: 139.7640031, osm: "way/145405913", radius: 48 },
  { id: "keyakizaka", mission: "keyaki", name: "Roppongi Keyakizaka", nameJa: "六本木けやき坂", areaJa: "六本木", lat: 35.6592435, lng: 139.7306133, osm: "node/2628232856", radius: 42 },
  { id: "light-walk-stamp", mission: "light-walk", name: "Light walk", nameJa: "灯りの散歩", areaJa: "丸の内", lat: 35.6835439, lng: 139.7640031, osm: "way/145405913", radius: 48 },
  { id: "kfc-akihabara", mission: "xmas-chicken", name: "Akihabara chicken", nameJa: "秋葉原のチキン", areaJa: "秋葉原", lat: 35.698597, lng: 139.770627, osm: "node/1915185148", radius: 28 },
  { id: "kakurenbo-lane", mission: "kakurenbo", name: "Kakurenbo Yokocho", nameJa: "かくれんぼ横丁", areaJa: "神楽坂", lat: 35.7019482, lng: 139.7408736, osm: "way/54937472", radius: 28 },
  { id: "kagura-slope", mission: "geta", name: "Kagurazaka-dori", nameJa: "神楽坂通り", areaJa: "神楽坂", lat: 35.7010229, lng: 139.7411765, osm: "way/27740520", radius: 40 },
  { id: "torichaya", mission: "okami", name: "Torichaya", nameJa: "鳥茶屋", areaJa: "神楽坂", lat: 35.7016717, lng: 139.7397085, osm: "node/1576537098", radius: 28 },
  { id: "konbini-chicken-stop", mission: "konbini-chicken", name: "7-Eleven chicken", nameJa: "セブンのチキン", areaJa: "道玄坂", lat: 35.6583169, lng: 139.6998049, osm: "node/3745365123", radius: 34 },
  { id: "cake-for-fuku", mission: "cake-deliver", name: "Kawase cake", nameJa: "川瀬のケーキ", areaJa: "人形町", lat: 35.68936, lng: 139.77947, osm: "node/6165039740", radius: 28 },
  { id: "daikoku", mission: "daikoku-yu", name: "Daikoku-yu", nameJa: "大黒湯", areaJa: "上目黒", lat: 35.6417361, lng: 139.6897017, osm: "node/6464748991", radius: 32 },
  { id: "mitten-slope", mission: "mitten-1", name: "Mitten on the slope", nameJa: "坂のミトン", areaJa: "神楽坂", lat: 35.7010229, lng: 139.7411765, osm: "way/27740520", radius: 36 },
  { id: "mitten-lane", mission: "mitten-2", name: "Mitten in the lane", nameJa: "路地のミトン", areaJa: "神楽坂", lat: 35.7019482, lng: 139.7408736, osm: "way/54937472", radius: 28 },
  { id: "mitten-door", mission: "mitten-3", name: "Mino's mittens", nameJa: "みののミトン", areaJa: "神楽坂", lat: 35.7016717, lng: 139.7397085, osm: "node/1576537098", radius: 28 },
  { id: "naka-stroll-pin", mission: "naka-stroll", name: "Naka-dori stroll", nameJa: "仲通りの夜歩き", areaJa: "丸の内", lat: 35.6835439, lng: 139.7640031, osm: "way/145405913", radius: 48 },
  { id: "xmas-morning-home", mission: "xmas-morning", name: "Christmas morning", nameJa: "クリスマスの朝", areaJa: "渋谷", lat: 35.65955, lng: 139.70235, osm: "player-home", radius: 28 },
  { id: "xmas-leftover-home", mission: "xmas-leftovers", name: "Last cake slice", nameJa: "ケーキののこり", areaJa: "渋谷", lat: 35.65955, lng: 139.70235, osm: "player-home", radius: 28 },
  { id: "reload", mission: "reload-lane", name: "reload", nameJa: "リロード", areaJa: "下北沢", lat: 35.6631126, lng: 139.6696564, osm: "node/10684537405", radius: 32 },
  { id: "bonus", mission: "bonus-track", name: "Bonus Track", nameJa: "ボーナストラック", areaJa: "下北沢", lat: 35.6591336, lng: 139.6638798, osm: "node/14481406201", radius: 32 },
  { id: "shinryu-cat", mission: "shrine-cat", name: "Shinryu-ji cat", nameJa: "真龍寺の猫", areaJa: "下北沢", lat: 35.6638042, lng: 139.6675721, osm: "node/1851291191", radius: 32 }
];

const PLACES = STATIONS.map((s) => ({
  id: s.id,
  mission: "station",
  name: s.name,
  nameJa: s.nameJa,
  areaJa: s.line,
  lat: s.lat,
  lng: s.lng,
  osm: s.osm,
  radius: 72
})).concat(EXTRA_PLACES);

function missionById(id) {
  return MISSIONS.find((m) => m.id === id);
}

function placesFor(missionId) {
  return PLACES.filter((p) => p.mission === missionId);
}
