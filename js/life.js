/* Locals, dishes, and station stamps. They read the same save as the rest of the day. */
const STORIES = [
  { id: "aoi", name: "Aoi", nameJa: "あおい", role: "Konbini clerk", chapters: [
    { on: "onigiri", text: "Aoi looks up from the onigiri shelf.", choices: [
      { label: "The usual, please", reply: "She writes しゃけ on the sign and smiles.", flag: "usual", yen: 20 },
      { label: "Something new today", reply: "She slides over a flavor you have never tried.", flag: "new", yen: 20 }
    ]},
    { on: "vending", text: "Aoi asked for a can. The machine hums.", choices: [
      { label: "Coffee for Aoi", reply: "She saves it for her break.", flag: "coffee", yen: 30 },
      { label: "Coffee for Sato-san too", reply: "She nods. Sato-san will hear about you.", flag: "sato", yen: 30 }
    ]},
    { on: "dagashi", text: "Aoi heard you found the candy shop.", choices: [
      { label: "Bring her an umaibo", reply: "She eats it behind the counter, like a secret.", yen: 40 },
      { label: "Tell her the shop was quiet", reply: "She says quiet shops are the good ones.", yen: 20 }
    ]},
    { on: "shrine", text: "Aoi is off duty, standing by the torii.", choices: [
      { label: "Invite her to share a break with Sato", reply: "The two of them split one onigiri. That is the ending she wanted.", flag: "ending-share", toy: { id: "gift-aoi", name: "Apron pin", nameJa: "エプロンのピン" }, yen: 80 },
      { label: "Listen to the night-shift story", reply: "She tells you about the 2 a.m. regulars, and keeps the rest.", flag: "ending-night", toy: { id: "gift-aoi", name: "Apron pin", nameJa: "エプロンのピン" }, yen: 40 }
    ]}
  ]},
  { id: "sato", name: "Sato-san", nameJa: "佐藤さん", role: "Shotengai", chapters: [
    { on: "shotengai", text: "Sato-san is sweeping the arcade.", choices: [
      { label: "Sweep with her", reply: "She lends you the spare broom.", flag: "sweep", yen: 20 },
      { label: "Buy a mandarin from her friend", reply: "The paper bag is warm from the sun.", flag: "mikan", yen: 10 }
    ]},
    { on: "dagashi", text: "She wanted news from the dagashi shop.", choices: [
      { label: "Umaibo is still ¥10", reply: "She laughs. Some prices should never grow up.", yen: 30 },
      { label: "The cat was on the counter", reply: "She says that cat belongs to nobody and everybody.", flag: "cat", yen: 30 }
    ]},
    { on: "yanaka", text: "Sato-san asks what Yanaka felt like.", choices: [
      { label: "The stairs at dusk", reply: "She remembers walking them as a girl.", yen: 20 },
      { label: "Cats on every wall", reply: "She tells you Momo would approve.", flag: "momo", yen: 20 }
    ]},
    { on: "park", text: "She has one more thing, said quietly.", choices: [
      { label: "Ask about the waterside cafe", reply: "Canal Cafe, under Kagurazaka. Don't tell the slope.", rumor: "cafe", flag: "ending-cafe", toy: { id: "gift-sato", name: "Mandarin bag", nameJa: "みかんの袋" }, yen: 60 },
      { label: "Ask her to tell Aoi hello", reply: "She will. Aoi pretends not to expect it.", flag: "ending-aoi", toy: { id: "gift-sato", name: "Mandarin bag", nameJa: "みかんの袋" }, yen: 40 }
    ]}
  ]},
  { id: "ken", name: "Ken", nameJa: "けんさん", role: "Sento", chapters: [
    { on: "sento", text: "Ken looks up from the sento desk.", choices: [
      { label: "The hot bath", reply: "He says you will feel it in your ears.", flag: "hot", yen: 20 },
      { label: "The warm one", reply: "He says that is how regulars stay.", flag: "warm", yen: 20 }
    ]},
    { on: "park", text: "Ken asked about the trees.", choices: [
      { label: "They were kind", reply: "He folds a towel as if that were the answer.", yen: 30 },
      { label: "I fell asleep", reply: "He laughs. Then the bath worked.", flag: "nap", yen: 30 }
    ]},
    { on: "lion", text: "Haru at the kissaten told Ken you sat still for a whole record.", choices: [
      { label: "It was the quiet I wanted", reply: "Ken says quiet is a kind of cleanliness.", yen: 20 },
      { label: "I was still warm from the bath", reply: "He looks pleased, and a little proud.", yen: 20 }
    ]},
    { on: "onigiri", text: "Aoi says you look steamed, in a good way.", choices: [
      { label: "Credit Ken", reply: "The towel charm is yours. Ken would pretend it is nothing.", toy: { id: "gift-ken", name: "Towel charm", nameJa: "タオルのお守り" }, yen: 50 },
      { label: "Keep it between you and the bath", reply: "Ken never asks who talks about him.", toy: { id: "gift-ken", name: "Towel charm", nameJa: "タオルのお守り" }, yen: 30 }
    ]}
  ]},
  { id: "momo", name: "Momo", nameJa: "もも", role: "Shrine cat", chapters: [
    { on: "shrine", text: "A calico blocks the shrine step.", choices: [
      { label: "Pet her first", reply: "She allows exactly three pats.", flag: "pet", yen: 10 },
      { label: "Bow first", reply: "She waits, which is her kind of bow.", flag: "bow", yen: 10 }
    ]},
    { on: "neko", text: "Momo wanted news of the beckoning cats.", choices: [
      { label: "They were everywhere", reply: "She squints, satisfied.", yen: 30 },
      { label: "One looked like her", reply: "She pretends not to care.", flag: "twin", yen: 30 }
    ]},
    { on: "inari", text: "The little Inari is smaller than Momo's pride.", choices: [
      { label: "Leave her a story", reply: "She listens with her eyes half shut.", yen: 20 },
      { label: "Leave her a quiet minute", reply: "That was the better offering.", yen: 20 }
    ]},
    { on: "park", text: "Saki the photographer is trying not to scare her.", choices: [
      { label: "Let Saki take one photo", reply: "Momo stays. The picture is mostly tail.", flag: "photo", toy: { id: "gift-momo", name: "Calico bell", nameJa: "三毛の鈴" }, yen: 40 },
      { label: "Shoo the camera away", reply: "Momo stays longer, which is the reward.", toy: { id: "gift-momo", name: "Calico bell", nameJa: "三毛の鈴" }, yen: 20 }
    ]}
  ]},
  { id: "haru", name: "Haru", nameJa: "はる", role: "Kissaten", chapters: [
    { on: "lion", text: "Haru sets a cup down without asking twice.", choices: [
      { label: "Blend, and no talking", reply: "He turns the record up one notch.", flag: "quiet", yen: 20 },
      { label: "Cake set", reply: "The fork is small. The afternoon gets larger.", flag: "cake", yen: 20 }
    ]},
    { on: "park", text: "Haru asks if the park was quieter than his shop.", choices: [
      { label: "The park won", reply: "He accepts defeat with a nod.", yen: 20 },
      { label: "Your shop won", reply: "He hides a smile in the cup.", yen: 20 }
    ]},
    { on: "sento", text: "Ken told Haru you survived the bath.", choices: [
      { label: "Ken runs a kind room", reply: "Haru says Ken is his oldest customer.", flag: "ken", yen: 30 },
      { label: "I went for the quiet after", reply: "Haru says that is why the record exists.", yen: 20 }
    ]},
    { on: "shrine", text: "Haru is closing early.", choices: [
      { label: "Thank him for the silence", reply: "He gives you a paper coaster to keep.", toy: { id: "gift-haru", name: "Paper coaster", nameJa: "紙のコースター" }, yen: 40 },
      { label: "Ask what record was last", reply: "He names it, then refuses to spell it.", toy: { id: "gift-haru", name: "Paper coaster", nameJa: "紙のコースター" }, yen: 20 }
    ]}
  ]},
  { id: "gaku", name: "Gaku", nameJa: "がく", role: "Ramen", chapters: [
    { on: "ramen", text: "Gaku slides the bowl without a speech.", choices: [
      { label: "Slurp honestly", reply: "He grunts, which is praise.", flag: "slurp", yen: 20 },
      { label: "Say it needs more onion", reply: "He adds onion, offended and correct.", flag: "onion", yen: 10 }
    ]},
    { on: "vending", text: "Gaku wants a tea for after the bowl.", choices: [
      { label: "Leave it on his counter", reply: "He drinks it facing the wall.", yen: 20 },
      { label: "Drink it yourself", reply: "He shrugs. The bowl was enough.", yen: 10 }
    ]},
    { on: "station", text: "Gaku mentions the last train.", choices: [
      { label: "You will make it", reply: "He starts the next bowl faster.", yen: 20 },
      { label: "Missing it is also a plan", reply: "He says that is how regulars are born.", flag: "miss", yen: 30 }
    ]},
    { on: "onigiri", text: "Aoi says Gaku never comes into the shop.", choices: [
      { label: "Bring him an onigiri anyway", reply: "He eats it after close. The ending is warm rice.", toy: { id: "gift-gaku", name: "Bowl ticket", nameJa: "替え玉券" }, yen: 50 },
      { label: "Leave him to his pot", reply: "Aoi says that is respect.", toy: { id: "gift-gaku", name: "Bowl ticket", nameJa: "替え玉券" }, yen: 20 }
    ]}
  ]},
  { id: "saki", name: "Saki", nameJa: "さき", role: "Photographer", chapters: [
    { on: "park", text: "Saki is framing a tree, not the people.", choices: [
      { label: "Stand out of the shot", reply: "She thanks you without looking up.", flag: "aside", yen: 10 },
      { label: "Ask to be in it", reply: "You are a blur. She likes that.", flag: "blur", yen: 10 }
    ]},
    { on: "scramble", text: "The crossing is her favorite crowd.", choices: [
      { label: "Cross when she says", reply: "The picture is mostly coats and one red light.", yen: 30 },
      { label: "Wait on the curb", reply: "She says the waiting is the photo.", yen: 20 }
    ]},
    { on: "tower", text: "Saki wants the tower small in the corner.", choices: [
      { label: "Look up with her", reply: "Your neck complains. The photo is worth it.", yen: 20 },
      { label: "Watch the street instead", reply: "She admits the street is better.", yen: 20 }
    ]},
    { on: "shrine", text: "Momo will not pose. Saki is delighted.", choices: [
      { label: "Help her wait", reply: "The photo is one ear and a bell. She prints you a copy.", toy: { id: "gift-saki", name: "Tiny print", nameJa: "小さなプリント" }, yen: 40 },
      { label: "Tell her to let the cat be", reply: "She closes the camera. Momo stays.", toy: { id: "gift-saki", name: "Tiny print", nameJa: "小さなプリント" }, yen: 20 }
    ]}
  ]},
  { id: "imo", name: "Imo", nameJa: "いもさん", role: "Yaki-imo", chapters: [
    { on: "yakiimo", text: "Imo lifts the lid. The truck smells like a whole street.", choices: [
      { label: "One, for here", reply: "The paper is too hot, then just right.", flag: "here", yen: 20 },
      { label: "One, to carry", reply: "He wraps it twice so it survives the walk.", flag: "carry", yen: 20 }
    ]},
    { on: "vending", text: "He says a sweet potato wants tea, not coffee.", choices: [
      { label: "Buy the tea", reply: "He drinks half and leaves you the rest.", flag: "tea", yen: 20 },
      { label: "Skip the can", reply: "He shrugs. The potato is the drink.", yen: 10 }
    ]},
    { on: "onigiri", text: "Aoi notices the warm paper in your pocket.", choices: [
      { label: "Save it for the kotatsu", reply: "The ending is a shared piece, peeled with cold fingers.", flag: "ending-home", toy: { id: "imo-wrap", name: "Warm wrapper", nameJa: "焼き芋の包み" }, yen: 40 },
      { label: "Eat it on the curb", reply: "The ending is steam, a curb, and no plates.", flag: "ending-curb", toy: { id: "imo-wrap", name: "Warm wrapper", nameJa: "焼き芋の包み" }, yen: 20 }
    ]}
  ]},
  { id: "oji", name: "Yoji", nameJa: "ようじじい", role: "Taiyaki", chapters: [
    { on: "taiyaki-oji", text: "He watches which face of the fish you choose.", choices: [
      { label: "Custard, please", reply: "He says the young ones always start there.", flag: "custard", yen: 10 },
      { label: "Red bean, like always", reply: "He says that is how his regulars talk.", flag: "bean", yen: 10 }
    ]},
    { on: "vending", text: "The iron is hot. He wants a tea for after.", choices: [
      { label: "Leave the tea on his counter", reply: "He drinks it facing the street.", yen: 20 },
      { label: "Tell him the machine was sold out", reply: "He laughs. The taiyaki was enough.", yen: 10 }
    ]},
    { on: "records", text: "He says the iron is loud. Kagurazaka has a stone step that is not.", choices: [
      { label: "Ask where", reply: "Hyogo Yokocho. The lane is barely wider than his iron.", flag: "asked", yen: 10 },
      { label: "Say you already know a quiet street", reply: "He nods. Then he tells you anyway.", flag: "knew", yen: 10 }
    ]},
    { on: "hyogo", text: "You tell him the stones were damp and the lane was empty.", choices: [
      { label: "The steps were steep", reply: "He says that is how you know you are off the main street.", yen: 20 },
      { label: "Someone was practicing a shamisen", reply: "He closes his eyes for the length of one phrase.", flag: "shamisen", yen: 20 }
    ]},
    { on: "taiyaki-oji", text: "The iron is free. He asks what the afternoon should be.", choices: [
      { label: "One more fish, on the house", reply: "The ending is a second fish, still too hot, and the paper warm in your hand.", flag: "ending-second", toy: { id: "oji-paper", name: "Taiyaki paper", nameJa: "たい焼きの紙" }, yen: 30 },
      { label: "Just say thank you", reply: "The ending is a wave from the iron, and no second fish.", flag: "ending-wave", toy: { id: "oji-paper", name: "Taiyaki paper", nameJa: "たい焼きの紙" }, yen: 10 }
    ]}
  ]},
  { id: "kiku", name: "Kiku", nameJa: "きくばあ", role: "Senbei", chapters: [
    { on: "senbei", text: "She watches which cracker you pick. Salty is her own.", choices: [
      { label: "Soy, like yours", reply: "She nods. That is the one she keeps for regulars.", flag: "salty", yen: 10 },
      { label: "Sugar, today", reply: "She says the young ones start there. She wraps it anyway.", flag: "sweet", yen: 10 }
    ]},
    { on: "menchi", text: "She heard you bought menchi and left a fish for the cat.", choices: [
      { label: "The cat was already waiting", reply: "She says the steps have always had a cat.", yen: 15 },
      { label: "The menchi was too hot", reply: "She laughs and tells you to blow on it.", yen: 10 }
    ]},
    { on: "reien", text: "The cemetery path is her walk home. She asks if you went quietly.", choices: [
      { label: "I left the sleeping cat", reply: "She says that is the whole of the manners.", yen: 20 },
      { label: "I only went a little way", reply: "She says a little way is enough.", yen: 10 }
    ]},
    { on: "senbei", text: "The iron is cooling. She wraps the cracker you chose.", choices: [
      { label: "Stay for tea", reply: "The ending is tea, and the bag that matches the cracker you picked.", flag: "ending-tea", senbei: true, yen: 20 },
      { label: "Take a bag home", reply: "The ending is her wave, and the bag that matches the cracker you picked.", flag: "ending-bag", senbei: true, yen: 30 }
    ]}
  ]},
  { id: "nami", name: "Nami", nameJa: "なみ", role: "Pond", chapters: [
    { on: "inokashira", text: "Nami rents the boats, but today she is just walking the west lawn.", choices: [
      { label: "The water looks cold", reply: "She says the swans do not mind.", flag: "cold", yen: 10 },
      { label: "Which path is quieter", reply: "She points away from the station.", flag: "quiet", yen: 10 }
    ]},
    { on: "swan", text: "She watched you bring the boat back.", choices: [
      { label: "The dock was the hard part", reply: "She says that is the only part that matters.", yen: 15 },
      { label: "I went in a circle", reply: "She laughs. Circles are the whole ride.", yen: 10 }
    ]},
    { on: "benzaiten", text: "She asks if you found the shrine in the pond.", choices: [
      { label: "I bowed once", reply: "She says once is the right number.", yen: 15 },
      { label: "I only saw it from the boat", reply: "She says that still counts.", yen: 10 }
    ]},
    { on: "kissa-kichi", text: "Nami is at the kissaten window, both hands around a cup.", choices: [
      { label: "Sit by the window", reply: "She says the park looks smaller from here, and that is fine.", flag: "window", yen: 10 },
      { label: "Ask for the darker roast", reply: "She nods. The cup comes without a speech.", flag: "roast", yen: 10 }
    ]},
    { on: "harmonica", text: "The lanes are lit. She asks how the afternoon should end.", choices: [
      { label: "One skewer, then home", reply: "The ending is a skewer in the lane, and the park behind you.", flag: "ending-skewer", toy: { id: "yokocho-stick", name: "Skewer stick", nameJa: "串のあと" }, yen: 20 },
      { label: "One more loop of the pond", reply: "The ending is another slow circle, and no food.", flag: "ending-loop", toy: { id: "pond-ticket", name: "Boat ticket", nameJa: "ボートの半券" }, yen: 10 }
    ]}
  ]},
  { id: "rin", name: "Rin", nameJa: "りん", role: "Lane", chapters: [
    { on: "harmonica", text: "Rin is wiping a tiny counter in Harmonica Yokocho.", choices: [
      { label: "The lane feels like a secret", reply: "She says the regulars like it that way.", flag: "secret-lane", yen: 10 },
      { label: "I followed the smell", reply: "She laughs. That is the usual map.", flag: "smell", yen: 10 }
    ]},
    { on: "kissa-kichi", text: "The shop cat is asleep. Rin asks how the cup should be.", choices: [
      { label: "Stay until the cat wakes", reply: "She leaves the lamp on.", flag: "stay", yen: 10 },
      { label: "One sip, then the park", reply: "She wraps a bean for the walk.", flag: "sip", yen: 10 }
    ]},
    { on: "swan", text: "She watched the boat from the bank. The keepsake follows the first hello.", choices: [
      { label: "Thank her for the lane", reply: "The ending matches how you met her in the alley.", flag: "ending-lane", rinGift: true, yen: 15 },
      { label: "The pond was quieter", reply: "The ending is the quiet bank, and the same small gift.", flag: "ending-pond", rinGift: true, yen: 10 }
    ]}
  ]},
  { id: "sora", name: "Sora", nameJa: "そら", role: "Taiyaki", acrossDays: true, chapters: [
    { on: "kichi-taiyaki", text: "Sora turns the iron and asks whether you will eat the taiyaki now.", choices: [
      { label: "Now, while it is warm", reply: "She says the tail is the best part.", flag: "warm", yen: 10 },
      { label: "Save it for the park", reply: "She wraps it so the park can wait.", flag: "park", yen: 10 }
    ]},
    { on: "swan", text: "The next day she is on the pond bank. She asks how the boat felt.", choices: [
      { label: "Slow and round", reply: "She says slow is the right speed.", yen: 10 },
      { label: "I stayed on the bank", reply: "She says the bank is a fine ride.", yen: 10 }
    ]},
    { on: "harmonica-taiyaki", text: "She walked into Harmonica Yokocho. She asks what you will keep.", choices: [
      { label: "The warm tail", reply: "The ending matches the first taiyaki.", flag: "ending-tail", soraGift: true, yen: 15 },
      { label: "The quiet pond", reply: "The ending is the pond, and the same small gift.", flag: "ending-pond", soraGift: true, yen: 10 }
    ]}
  ]},
  { id: "kinu", name: "Kinu", nameJa: "きぬばあ", role: "Dango", chapters: [
    { on: "dango", text: "Kinu wraps the dango before you choose. The green one is the street's own.", choices: [
      { label: "Kusa, the green one", reply: "She says that is the one people walk here for.", flag: "kusa", yen: 10 },
      { label: "Mitarashi, today", reply: "She says the sauce is for people who are in a hurry.", flag: "mita", yen: 10 }
    ]},
    { on: "shibamata", text: "She asks if the gate was smiling.", choices: [
      { label: "It was", reply: "She says it always is, if you look up.", yen: 15 },
      { label: "I was looking at the stones", reply: "She says the stones are the older smile.", yen: 10 }
    ]},
    { on: "yagiri", text: "You tell her the river was wider than the boat.", choices: [
      { label: "The current pulled", reply: "She says that is the Edogawa being itself.", flag: "current", yen: 15 },
      { label: "I stayed in the middle", reply: "She nods. The middle is the whole job.", flag: "middle", yen: 10 }
    ]},
    { on: "dango", text: "The shop is closing. She wraps one more for the walk home.", choices: [
      { label: "The same as the first", reply: "The ending matches the skewer you chose first.", flag: "ending-same", dango: true, yen: 20 },
      { label: "Just the paper, to remember", reply: "The ending is the paper, still a little warm.", flag: "ending-paper", dango: true, yen: 10 }
    ]}
  ]},
  { id: "gen", name: "Gen", nameJa: "げん", role: "Ferry", chapters: [
    { on: "yagiri", text: "Gen holds the rope. The river is already moving.", choices: [
      { label: "Hold the rope with him", reply: "He says the rope is the whole job.", flag: "rope", yen: 10 },
      { label: "Sit in the bow", reply: "He says the bow sees the far bank first.", flag: "bow", yen: 10 }
    ]},
    { on: "gen-wait", text: "The next boat is not here. He asks what you watched.", choices: [
      { label: "The current", reply: "He says that is the honest answer.", yen: 10 },
      { label: "The far bank", reply: "He nods toward the trees.", yen: 10 }
    ]},
    { on: "gen-fare", text: "He ties up. The keepsake matches the first crossing.", choices: [
      { label: "Thank him", reply: "The ending matches where you sat on the way over.", flag: "ending-thanks", ferryGift: true, yen: 15 },
      { label: "Just step off", reply: "The ending is quieter, and the same keepsake.", flag: "ending-quiet", ferryGift: true, yen: 5 }
    ]}
  ]},
  { id: "hana", name: "Hana", nameJa: "はな", role: "Stamps", chapters: [
    { on: "hana-shop", text: "Hana sets two blocks on the cloth. The winter stamp can be only one of them.", choices: [
      { label: "The sleeping calico", reply: "She says the cat already lives on the steps.", flag: "calico", yen: 10 },
      { label: "The paper lantern", reply: "She says the lantern is what the street looks like after four.", flag: "lantern", yen: 10 }
    ]},
    { on: "yuyake", text: "She asks if the steps were gold.", choices: [
      { label: "Gold, and a cat on the third step", reply: "She smiles into the wood.", yen: 10 },
      { label: "I only climbed halfway", reply: "She says halfway still sees the sky.", yen: 10 }
    ]},
    { on: "hana-carve", text: "The ink is wet. The block is the one you chose.", choices: [
      { label: "Take the stamp", reply: "The ending is the motif you picked at the stall.", flag: "ending-stamp", stampGift: true, yen: 15 },
      { label: "Ask her to keep a spare", reply: "The ending is the same stamp, and one left on her cloth.", flag: "ending-spare", stampGift: true, yen: 5 }
    ]}
  ]},
  { id: "fuku", name: "Fuku", nameJa: "ふくばあ", role: "Toys", chapters: [
    { on: "toy-shop", text: "Fuku keeps the toy-shop counter. She asks what you came to hold.", choices: [
      { label: "A small wooden doll", reply: "She wraps it so the paint stays clean.", flag: "doll", yen: 10 },
      { label: "Just to look", reply: "She says looking is a proper visit.", flag: "look", yen: 10 }
    ]},
    { on: "ningyo-yaki", text: "She smelled the iron from the lane.", choices: [
      { label: "Save one for her", reply: "She says warm is the right temperature.", yen: 10 },
      { label: "Eat it on the corner", reply: "She nods. The corner is the old place to eat them.", yen: 10 }
    ]},
    { on: "karakuri", text: "The clock finished. She asks what you will keep.", choices: [
      { label: "The little doors", reply: "The ending matches what you held in the shop.", flag: "ending-doors", fukuGift: true, yen: 15 },
      { label: "Her wrapping paper", reply: "The ending is the paper, still folded small.", flag: "ending-paper", fukuGift: true, yen: 10 }
    ]}
  ]},
  { id: "tama", name: "Tama", nameJa: "たま", role: "Manju", chapters: [
    { on: "manju", text: "Tama's cat is on the counter. She asks where you will eat the bun.", choices: [
      { label: "Here, beside the cat", reply: "She says the cat likes the steam.", flag: "beside", yen: 10 },
      { label: "On the slope, walking", reply: "She wraps it so the filling stays in.", flag: "slope", yen: 10 }
    ]},
    { on: "hyogo", text: "She heard you took the stone lane.", choices: [
      { label: "The stones were damp", reply: "She says that is how the lane stays quiet.", yen: 10 },
      { label: "I only looked in", reply: "She says looking in is enough.", yen: 10 }
    ]},
    { on: "michikusa", text: "The hidden lane is her shortcut home.", choices: [
      { label: "It was empty", reply: "She says empty is the good version.", yen: 10 },
      { label: "Someone was practicing", reply: "She smiles and does not ask what.", yen: 10 }
    ]},
    { on: "manju-back", text: "The cat is still there. She asks what you will remember.", choices: [
      { label: "The steam", reply: "The ending matches how you ate the first bun.", flag: "ending-steam", manjuGift: true, yen: 15 },
      { label: "The cat", reply: "The ending is the cat, and the same small gift.", flag: "ending-cat", manjuGift: true, yen: 5 }
    ]}
  ]},
  { id: "okami", name: "Okami", nameJa: "おかみ", role: "Doorway", chapters: [
    { on: "okami", text: "The okami stands in the Torichaya doorway. She asks what brought you up the slope.", choices: [
      { label: "The stone lanes", reply: "She says the lanes are quieter than the slope.", flag: "lanes", yen: 10 },
      { label: "The evening sound", reply: "She says geta still find the stones after dark.", flag: "sound", yen: 10 }
    ]},
    { on: "kakurenbo", text: "She heard you found the hidden lane.", choices: [
      { label: "A cat was there", reply: "She says that cat belongs to the lane.", yen: 10 },
      { label: "The lane was empty", reply: "She says empty is a kind of welcome.", yen: 10 }
    ]},
    { on: "geta", text: "The slope has gone quiet. She asks what you will keep.", choices: [
      { label: "The doorway", reply: "The ending matches the first hello.", flag: "ending-door", okamiGift: true, yen: 15 },
      { label: "The alley cat", reply: "The ending is the cat, and the same small gift.", flag: "ending-cat", okamiGift: true, yen: 10 }
    ]}
  ]},
  { id: "mino", name: "Mino", nameJa: "みの", role: "Mittens", chapters: [
    { on: "mitten-1", text: "Mino is looking at the slope. She asks if you found a red mitten.", choices: [
      { label: "I have one", reply: "She says the pair likes to wander.", flag: "one", yen: 10 },
      { label: "I only saw the damp stones", reply: "She says the stones hide small things.", flag: "stones", yen: 10 }
    ]},
    { on: "mitten-2", text: "The lane is quiet. She asks where the second mitten was.", choices: [
      { label: "By the cat", reply: "She says that cat keeps lost things.", yen: 10 },
      { label: "On the stones", reply: "She says stones are honest.", yen: 10 }
    ]},
    { on: "mitten-3", text: "Both mittens are back. She asks what you will remember.", choices: [
      { label: "Her cold hands", reply: "The ending matches the first hello.", flag: "ending-hands", minoGift: true, yen: 15 },
      { label: "The quiet lane", reply: "The ending is the lane, and the same small gift.", flag: "ending-lane", minoGift: true, yen: 10 }
    ]}
  ]}
];
const LOCALS = STORIES;

const FESTIVALS = [
  { id: "shibuya", name: "Shibuya", nameJa: "渋谷", test: (p) => /渋谷|神宮前|道玄坂|代々木/.test((p.areaJa || "") + (p.nameJa || "")) },
  { id: "yanaka", name: "Yanaka", nameJa: "谷中", test: (p) => /谷中|千駄木/.test((p.areaJa || "") + (p.nameJa || "")) },
  { id: "shinjuku", name: "Shinjuku", nameJa: "新宿", test: (p) => /新宿/.test((p.areaJa || "") + (p.nameJa || "")) },
  { id: "asakusa", name: "Asakusa", nameJa: "浅草", test: (p) => /浅草|鷲/.test((p.areaJa || "") + (p.nameJa || "")) }
];
function isoWeek(d) {
  const date = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const day = date.getUTCDay() || 7;
  date.setUTCDate(date.getUTCDate() + 4 - day);
  const start = new Date(Date.UTC(date.getUTCFullYear(), 0, 1));
  const week = Math.ceil((((date - start) / 86400000) + 1) / 7);
  return date.getUTCFullYear() + "-W" + String(week).padStart(2, "0");
}
function festivalNow() {
  const week = isoWeek(new Date());
  if (!state.festival || state.festival.week !== week) {
    const n = Number(week.slice(-2)) || 0;
    const place = FESTIVALS[n % FESTIVALS.length];
    state.festival = { week: week, id: place.id, progress: 0, done: false };
  }
  return state.festival;
}
function festivalSpec() {
  const fest = festivalNow();
  return FESTIVALS.find((f) => f.id === fest.id) || FESTIVALS[0];
}
function noteFestival(place) {
  if (!place) return "";
  const fest = festivalNow();
  if (fest.done) return "";
  const spec = festivalSpec();
  if (!spec.test(place)) return "";
  fest.progress += 1;
  if (fest.progress >= 3) {
    fest.done = true;
    state.yen += 200;
    if (!state.ownedWear) state.ownedWear = [];
    if (!state.ownedWear.includes("happi")) state.ownedWear.push("happi");
    giveToy({ id: "happi", name: "Festival coat", nameJa: "法被" });
    return "done";
  }
  return "lantern";
}
function seasonId() {
  if (typeof state !== "undefined" && state.seasonPick) return state.seasonPick;
  const m = new Date().getMonth();
  if (m >= 2 && m <= 4) return "sakura";
  if (m >= 5 && m <= 7) return "natsu";
  if (m >= 8 && m <= 10) return "momiji";
  return "fuyu";
}
const SEASON_LABEL = { sakura: "桜", natsu: "夏祭り", momiji: "紅葉", fuyu: "初詣" };
function seasonLine() {
  const id = seasonId();
  if (id === "sakura") return "Petals are stuck to your sleeve.";
  if (id === "natsu") return "A festival drum is somewhere past the next block.";
  if (id === "momiji") return "The ginkgo leaves are the color of canned tea.";
  if (typeof inWhen === "function" && inWhen({ ranges: [{ month: 12, from: 21, to: 22 }] })) {
    return "いちばん長い夜。あったかくして、ゆっくり帰ろう。";
  }
  return "The lights along the avenue are already on.";
}

const WARDROBE = [
  { id: "hat", nameJa: "帽子", name: "Hat", price: 200 },
  { id: "scarf", nameJa: "マフラー", name: "Scarf", price: 180 },
  { id: "umbrella", nameJa: "傘", name: "Umbrella", price: 220 },
  { id: "pack", nameJa: "リュック", name: "Pack", price: 260 },
  { id: "hanten", nameJa: "半纏", name: "Hanten", price: 240 },
  { id: "santa", nameJa: "サンタ帽", name: "Santa hat", price: 0 }
];

const STICKERS = [
  { id: "sakura", label: "桜" },
  { id: "cat", label: "猫" },
  { id: "rice", label: "おにぎり" },
  { id: "lantern", label: "提灯" },
  { id: "heart", label: "♥" }
];

function ownedDecor() {
  const items = [];
  (state.toys || []).forEach((t) => items.push({ id: t.id, nameJa: t.nameJa }));
  (state.capsules || []).forEach((id) => {
    const c = (typeof CAPSULES !== "undefined" ? CAPSULES : []).find((x) => x.id === id);
    if (c) items.push({ id: c.id, nameJa: c.nameJa });
  });
  (state.foods || []).forEach((f) => items.push({ id: "dish-" + f.id, nameJa: f.nameJa }));
  (state.charms || []).forEach((id) => {
    const c = (typeof CHARMS !== "undefined" ? CHARMS : []).find((x) => x.id === id);
    if (c) items.push({ id: c.id, nameJa: c.nameJa });
  });
  return items;
}

function renderHome() {
  if (!state.room) state.room = [];
  if (!state.photos) state.photos = [];
  if (!state.draft) state.draft = [];
  const view = document.getElementById("room-view");
  const shelf = document.getElementById("room-shelf");
  const blurb = document.getElementById("home-blurb");
  const album = document.getElementById("album");
  const stickers = document.getElementById("sticker-row");
  if (!view) return;
  blurb.textContent = "A one-room machiya. Tap something you own to set it on the shelf.";
  const placed = state.room.map((id) => {
    const item = ownedDecor().find((x) => x.id === id);
    return `<span class="room-item">${item ? item.nameJa : id}</span>`;
  }).join("") || `<span class="room-item faint">まだ何もない</span>`;
  const drafts = state.draft.map((s, i) => {
    const sticker = STICKERS.find((x) => x.id === s.id);
    if (!sticker) return "";
    return `<i class="sticker s-${s.id}" style="left:${12 + (i % 4) * 22}%;top:${18 + (i % 3) * 18}%">${sticker.label}</i>`;
  }).join("");
  const kagami = (state.toys || []).some((t) => t.id === "kagami-mochi") ? `<div class="kagami" aria-hidden="true"></div>` : "";
  const kotatsuHome = typeof seasonId === "function" && seasonId() === "fuyu" ? `<div class="kotatsu-home" aria-hidden="true"></div>` : "";
  const osechiOn = typeof inWhen === "function" && inWhen({ ranges: [{ month: 12, from: 28, to: 31 }, { month: 1, from: 1, to: 3 }] });
  const osechi = osechiOn || (state.toys || []).some((t) => t.id === "osechi-box") ? `<div class="osechi" aria-hidden="true"></div>` : "";
  const xmasMorning = typeof inWhen === "function" && inWhen({ month: 12, from: 25, to: 25 });
  const present = xmasMorning ? `<div class="xmas-present" aria-hidden="true"></div>` : "";
  if (xmasMorning && state.hour < 11) blurb.textContent = "Christmas morning. A tiny present waits, and the companion is still yawning.";
  view.innerHTML = `<div class="room">
      <div class="room-window"></div>
      ${kagami}
      ${osechi}
      ${present}
      ${kotatsuHome}
      <div class="room-shelf-art">${placed}</div>
      <div class="photo-frame">${drafts}</div>
    </div>`;
  const clothes = WARDROBE.map((w) => {
    const owned = (state.ownedWear || []).includes(w.id);
    const on = state.wear === w.id;
    const label = on ? "wearing" : owned ? "wear" : "¥" + w.price;
    return `<button class="toy${on ? " on" : ""}" type="button" data-wear="${w.id}"><b>${w.nameJa}</b><small>${label}</small></button>`;
  }).join("");
  shelf.innerHTML = `<p class="sub">Clothes</p><div class="toy-grid">${clothes}</div>` + ownedDecor().map((item) => {
    const on = state.room.includes(item.id) ? " on" : "";
    return `<button class="toy${on}" type="button" data-decor="${item.id}"><b>${item.nameJa}</b><small>${on ? "on the shelf" : "put away"}</small></button>`;
  }).join("") || "<p>Finish a quest or turn a capsule first.</p>";
  stickers.innerHTML = STICKERS.map((s) => `<button class="btn tiny" type="button" data-sticker="${s.id}">${s.label}</button>`).join("");
  const replay = typeof done === "function" && done("fireworks") ? `<button class="btn" id="album-hanabi" type="button">花火をもう一度 Replay the river show</button>` : "";
  album.innerHTML = replay + (state.photos || []).map((p, n) => `<div class="album-shot">${p.shot ? `<img alt="Kept scene" src="${p.shot}"/>` : ""}<b>写真 ${n + 1}</b><span>${(p.stickers || []).map((s) => (STICKERS.find((x) => x.id === s.id) || {}).label || "").join(" ")}</span></div>`).join("");
  document.getElementById("home").hidden = false;
}

function npcFace(id) {
  const skin = "#ffe3cf";
  if (id === "momo") {
    return `<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="36" r="18" fill="#f0a050"/><path d="M16 22 l8 10 4-8z M48 22 l-8 10 -4-8z" fill="#f0a050"/><circle cx="26" cy="36" r="2" fill="#5c4652"/><circle cx="38" cy="36" r="2" fill="#5c4652"/><ellipse cx="32" cy="42" rx="3" ry="2" fill="#e07a6a"/></svg>`;
  }
  const hair = id === "sato" ? "#cfc8bc" : id === "ken" ? "#5c4652" : "#3a3040";
  const extra = id === "aoi" ? `<rect x="18" y="44" width="28" height="10" rx="3" fill="#f28aaa"/>` : id === "ken" ? `<rect x="18" y="16" width="28" height="6" rx="2" fill="#fff"/>` : `<circle cx="24" cy="34" r="4" fill="none" stroke="#5c4652"/><circle cx="40" cy="34" r="4" fill="none" stroke="#5c4652"/>`;
  return `<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="28" r="14" fill="${hair}"/><circle cx="32" cy="36" r="16" fill="${skin}"/>${extra}<circle cx="26" cy="36" r="1.4" fill="#5c4652"/><circle cx="38" cy="36" r="1.4" fill="#5c4652"/><path d="M29 42 q3 3 6 0" fill="none" stroke="#c47a88" stroke-width="1"/></svg>`;
}
function npcChip(id) {
  const npc = LOCALS.find((n) => n.id === id);
  if (!npc) return "";
  const step = (state.locals && state.locals[id]) || 0;
  return `<div class="npc-line">${npcFace(id)}<p><b>${npc.nameJa}</b> ${heartsOf(step)}</p></div>`;
}
function taleOf(id) {
  if (!state.tales) state.tales = {};
  if (!state.tales[id]) state.tales[id] = { chapter: 0, log: [], flags: [] };
  return state.tales[id];
}
function storyOfferFor(missionId) {
  for (let n = 0; n < STORIES.length; n++) {
    const npc = STORIES[n];
    const prog = taleOf(npc.id);
    const chapter = npc.chapters[prog.chapter];
    if (chapter && chapter.on === missionId) {
      if (npc.acrossDays && prog.chapter > 0 && prog.day === dateKey()) return null;
      return { npc: npc, index: prog.chapter, chapter: chapter };
    }
  }
  return null;
}
function noteLocals(missionId) {
  const offer = storyOfferFor(missionId);
  state.storyOffer = offer;
  if (!offer) { state.speaker = ""; return ""; }
  state.speaker = offer.npc.id;
  return offer.npc.nameJa + ": " + offer.chapter.text;
}
function applyTale(choiceIndex) {
  const offer = state.storyOffer;
  if (!offer) return;
  const choice = offer.chapter.choices[choiceIndex];
  if (!choice) return;
  const prog = taleOf(offer.npc.id);
  prog.log.push(offer.chapter.text + " — " + choice.reply);
  if (choice.flag) prog.flags.push(choice.flag);
  if (choice.yen) state.yen += choice.yen;
  if (choice.senbei) {
    const soy = prog.flags.lastIndexOf("salty") > prog.flags.lastIndexOf("sweet");
    giveToy(soy
      ? { id: "senbei-soy", name: "Soy senbei bag", nameJa: "しょうゆせんべい" }
      : { id: "senbei-zarame", name: "Zarame senbei bag", nameJa: "ざらめせんべい" });
  }
  if (choice.manjuGift) {
    const beside = prog.flags.lastIndexOf("beside") > prog.flags.lastIndexOf("slope");
    giveToy(beside
      ? { id: "manju-paper", name: "Manju paper", nameJa: "まんじゅうの紙" }
      : { id: "slope-wrap", name: "Slope wrapper", nameJa: "坂の包み" });
  }
  if (choice.stampGift) {
    const calico = prog.flags.lastIndexOf("calico") > prog.flags.lastIndexOf("lantern");
    giveToy(calico
      ? { id: "stamp-calico", name: "Calico stamp", nameJa: "三毛猫の判" }
      : { id: "stamp-lantern", name: "Lantern stamp", nameJa: "提灯の判" });
  }
  if (choice.ferryGift) {
    const rope = prog.flags.lastIndexOf("rope") > prog.flags.lastIndexOf("bow");
    giveToy(rope
      ? { id: "ferry-rope", name: "A bit of rope", nameJa: "渡しの縄" }
      : { id: "bow-view", name: "Bow ticket", nameJa: "舳先の半券" });
  }
  if (choice.fukuGift) {
    const doll = prog.flags.lastIndexOf("doll") > prog.flags.lastIndexOf("look");
    giveToy(doll
      ? { id: "wood-doll", name: "Wooden doll", nameJa: "木の人形" }
      : { id: "shop-paper", name: "Shop paper", nameJa: "店の紙" });
  }
  if (choice.rinGift) {
    const secretLane = prog.flags.lastIndexOf("secret-lane") > prog.flags.lastIndexOf("smell");
    giveToy(secretLane
      ? { id: "lane-cloth", name: "Counter cloth", nameJa: "カウンターの布" }
      : { id: "smell-skewer", name: "Smell-map skewer", nameJa: "においの串" });
  }
  if (choice.soraGift) {
    const tail = prog.flags.lastIndexOf("warm") > prog.flags.lastIndexOf("park");
    giveToy(tail
      ? { id: "taiyaki-tail", name: "Taiyaki tail", nameJa: "たい焼きのしっぽ" }
      : { id: "pond-crumb", name: "Park crumb", nameJa: "公園のくず" });
  }
  if (choice.minoGift) {
    const hands = prog.flags.lastIndexOf("one") > prog.flags.lastIndexOf("stones");
    giveToy(hands
      ? { id: "red-mitten", name: "Spare mitten", nameJa: "予備のミトン" }
      : { id: "lane-thread", name: "Lane thread", nameJa: "路地の糸" });
  }
  if (choice.okamiGift) {
    const door = prog.flags.lastIndexOf("lanes") > prog.flags.lastIndexOf("sound");
    giveToy(door
      ? { id: "noren-cord", name: "Noren cord", nameJa: "のれんの紐" }
      : { id: "geta-charm", name: "Geta charm", nameJa: "下駄の守り" });
  }
  if (choice.dango) {
    const kusa = prog.flags.lastIndexOf("kusa") > prog.flags.lastIndexOf("mita");
    giveToy(kusa
      ? { id: "kusa-wrap", name: "Kusa wrapper", nameJa: "草だんごの包み" }
      : { id: "mita-stick", name: "Mitarashi stick", nameJa: "みたらしの串" });
  }
  if (choice.toy) giveToy(choice.toy);
  if (choice.rumor) {
    if (!state.rumors) state.rumors = [];
    if (!state.rumors.includes(choice.rumor)) state.rumors.push(choice.rumor);
    if (typeof buildMarkers === "function") buildMarkers();
  }
  prog.chapter += 1;
  prog.day = typeof dateKey === "function" ? dateKey() : "";
  if (!state.locals) state.locals = {};
  state.locals[offer.npc.id] = Math.min(4, prog.chapter);
  if (prog.chapter === 2) giveToy({ id: "friend-gift-" + offer.npc.id, name: "A small gift", nameJa: offer.npc.nameJa + "の贈り物" });
  if (prog.chapter >= 4) {
    state.yen += 120;
    if (typeof showToast === "function") showToast(offer.npc.nameJa + "から、お礼。 +¥120");
  }
  state.rewardLine = (state.rewardLine || "") + " " + choice.reply;
  state.storyOffer = null;
  save();
  chime();
  renderHud();
}
function heartsOf(n) {
  const v = n || 0;
  let s = "";
  for (let i = 0; i < 4; i++) s += i < v ? "♥" : "♡";
  return s;
}

const DISHES = {
  onigiri: ["おにぎり", "Onigiri"],
  ramen: ["ラーメン", "Ramen"],
  soba: ["立ちそば", "Standing soba"],
  vending: ["缶ジュース", "A can"],
  dagashi: ["駄菓子", "Dagashi"],
  depachika: ["デパ地下", "Depachika"],
  "taiyaki-street": ["たい焼き", "Taiyaki"],
  oden: ["おでん", "Oden"],
  "taiyaki-oji": ["たい焼き", "Taiyaki"],
  amazake: ["甘酒", "Amazake"],
  "amazake-yoko": ["甘酒", "Amazake"],
  "ningyo-yaki": ["人形焼", "Ningyo-yaki"],
  "xmas-patisserie": ["苺のケーキ", "Shortcake"],
  dango: ["草だんご", "Kusa dango"],
  omisoka: ["年越しそば", "Toshikoshi soba"],
  osechi: ["おせち", "Osechi"],
  "xmas-chicken": ["チキン", "Christmas chicken"],
  "konbini-chicken": ["チキン", "Konbini chicken"],
  "daikoku-yu": ["コーヒー牛乳", "Coffee milk"],
  "kichi-taiyaki": ["たい焼き", "Taiyaki"],
  "harmonica-taiyaki": ["たい焼き", "Amane taiyaki"],
  "kichi-menchi": ["メンチカツ", "Menchi-katsu"],
  "kagami-buy": ["鏡餅", "Kagami mochi"],
  "soba-prep": ["年越しそば", "Year-end soba"]
};

function noteDish(missionId, detail) {
  if (!DISHES[missionId]) return;
  if (!state.foods) state.foods = [];
  if (state.foods.some((f) => f.id === missionId)) return;
  state.foods.push({ id: missionId, nameJa: DISHES[missionId][0], name: DISHES[missionId][1], detail: detail || "" });
}

function noteEki(place) {
  if (!place || place.mission !== "station") return false;
  if (!state.eki) state.eki = [];
  if (state.eki.includes(place.id)) return false;
  state.eki.push(place.id);
  state.yen += 30;
  return true;
}

function dishesHtml() {
  const owned = state.foods || [];
  const rows = Object.keys(DISHES).map((id) => {
    const have = owned.find((f) => f.id === id);
    return `<div class="toy${have ? " on" : ""}"><b>${DISHES[id][0]}</b><small>${have ? DISHES[id][1] : "not yet"}</small></div>`;
  }).join("");
  return rows;
}

function ekiHtml() {
  const got = state.eki || [];
  return STATIONS.map((s) => {
    const have = got.includes(s.id);
    const locked = s.east && !state.east;
    return `<button class="train-row" data-eki="${s.id}" ${locked ? "disabled" : ""}>
      <span><b>${have ? "駅印 " : ""}${s.nameJa}</b><br><small style="color:var(--ink-soft)">${s.name}${locked ? " · east pass" : ""}</small></span>
      <span class="dist">${have ? "済" : "—"}</span></button>`;
  }).join("") + `<p class="sub">${got.length} / ${STATIONS.length} station stamps. Each new gate pays ¥30.</p>`;
}

const RALLY = [
  { id: "shibuya", nameJa: "渋谷", lat: 35.6595, lng: 139.7016 },
  { id: "shinjuku", nameJa: "新宿", lat: 35.6906, lng: 139.7005 },
  { id: "yanaka", nameJa: "谷中", lat: 35.72766, lng: 139.76697 },
  { id: "nezu", nameJa: "根津", lat: 35.72, lng: 139.76076 },
  { id: "asakusa", nameJa: "浅草", lat: 35.7124, lng: 139.7965 },
  { id: "ueno", nameJa: "上野", lat: 35.7142, lng: 139.7732 },
  { id: "kagura", nameJa: "神楽坂", lat: 35.7015, lng: 139.7412 },
  { id: "shimokita", nameJa: "下北沢", lat: 35.6616, lng: 139.6685 }
];
function noteRally() {
  if (!state.rally) state.rally = [];
  const h = here();
  RALLY.forEach((q) => {
    if (state.rally.includes(q.id) || dist(h, q) > 450) return;
    state.rally.push(q.id);
    if (typeof showToast === "function") showToast(q.nameJa + " のスタンプ");
    save();
  });
}
function rallyHtml() {
  const got = new Set(state.rally || []);
  return `<p class="sub">町のスタンプラリー</p><div class="passport">${RALLY.map((q) => `<span class="${got.has(q.id) ? "on" : ""}">${q.nameJa}</span>`).join("")}</div>`;
}
function passportHtml() {
  const wards = ["渋谷区", "新宿区", "世田谷区", "台東区", "千代田区", "中央区", "港区", "杉並区", "武蔵野市", "目黒区"];
  const got = new Set((state.stamps || []).map((s) => s.wardJa));
  return rallyHtml() + `<div class="passport">${wards.map((w) => `<span class="${got.has(w) ? "on" : ""}">${w}</span>`).join("")}</div>`;
}

function friendsHtml() {
  return STORIES.map((npc) => {
    const prog = (state.tales && state.tales[npc.id]) || { chapter: 0, log: [] };
    const log = (prog.log || []).map((line) => `<small>${line}</small>`).join("") || "<small>Not yet.</small>";
    return `<div class="toy${prog.chapter >= 4 ? " on" : ""}"><b>${npc.nameJa}</b><small>${heartsOf(prog.chapter)} · ${npc.role} · ${prog.chapter}/4</small>${log}</div>`;
  }).join("");
}
