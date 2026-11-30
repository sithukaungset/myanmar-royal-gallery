export type FigureRole = 'king' | 'queen' | 'hero' | 'scholar' | 'cartoon'

export type Figure = {
  id: string
  nameEn: string
  nameMm: string
  titleEn: string
  titleMm: string
  eraEn: string
  eraMm: string
  role: FigureRole
  palette: {
    skin: string
    robe: string
    trim: string
    crown: string
  }
  bioEn: string
  bioMm: string
  greetings: string[]
  replies: { keywords: string[]; answer: string }[]
  fallback: string
  position: [number, number, number]
}

export const figures: Figure[] = [
  {
    id: 'anawrahta',
    nameEn: 'Anawrahta',
    nameMm: 'အနော်ရထာ',
    titleEn: 'Founder of the Pagan Empire',
    titleMm: 'ပုဂံအင်ပါယာ တည်ထောင်သူ',
    eraEn: 'Pagan · 1044–1077',
    eraMm: 'ပုဂံခေတ် · ၁၀၄၄–၁၀၇၇',
    role: 'king',
    palette: {
      skin: '#c48a5a',
      robe: '#7a1218',
      trim: '#d4af37',
      crown: '#f0d78c',
    },
    bioEn:
      'Anawrahta united the Irrawaddy valley, embraced Theravada Buddhism, and raised Bagan into a sacred city of temples that still define Myanmar’s skyline.',
    bioMm:
      'အနော်ရထာသည် ဧရာဝတီမြစ်ဝှမ်းကို စုစည်းပြီး ထေရဝါဒဗုဒ္ဓဘာသာကို မြှင့်တင်ကာ ပုဂံကို ဘုရားစေတီများဖြင့် တောက်ပသော မြို့တော်အဖြစ် တည်ထောင်ခဲ့သည်။',
    greetings: [
      'Welcome, traveler. Bagan’s temples still keep watch over the land.',
      'You stand before the first great unifier of Myanmar. Speak freely.',
    ],
    replies: [
      {
        keywords: ['buddh', 'dhamma', 'temple', 'bagan', 'religion'],
        answer:
          'I brought the Tipitaka from Thaton and set Buddhism at the heart of the kingdom. Every pagoda is a vow made in brick and devotion.',
      },
      {
        keywords: ['unite', 'empire', 'war', 'kingdom', 'power'],
        answer:
          'A kingdom endures when faith and law walk together. I bound the valley with roads, rice, and reverence.',
      },
      {
        keywords: ['hello', 'hi', 'greet', 'who'],
        answer: 'I am Anawrahta of Pagan. Ask of temples, unity, or the dhamma.',
      },
    ],
    fallback:
      'History answers those who listen. Ask me of Bagan, Buddhism, or how a scattered land became one realm.',
    position: [-6, 0, 0],
  },
  {
    id: 'kyansittha',
    nameEn: 'Kyansittha',
    nameMm: 'ကျန်စစ်သား',
    titleEn: 'Pagan’s Golden-Age King',
    titleMm: 'ပုဂံရွှေခေတ် မင်းကြီး',
    eraEn: 'Pagan · 1084–1112',
    eraMm: 'ပုဂံခေတ် · ၁၀၈၄–၁၁၁၂',
    role: 'king',
    palette: {
      skin: '#c48a5a',
      robe: '#1f3d6b',
      trim: '#c9a227',
      crown: '#e8c76b',
    },
    bioEn:
      'Kyansittha ruled during Bagan’s cultural bloom. His reign left inscriptions, diplomacy, and monuments that still speak of a confident Burmese court.',
    bioMm:
      'ကျန်စစ်သားသည် ပုဂံ၏ ယဉ်ကျေးမှု ရွှေခေတ်ကို အုပ်စိုးခဲ့သည်။ သူ၏ ကျောက်စာများနှင့် သံတမန်ရေးရာများသည် ထိုခေတ်၏ ဂုဏ်ကို ဖော်ပြနေဆဲဖြစ်သည်။',
    greetings: [
      'Peace upon you. In my day, stone and song carried the court’s voice.',
      'I am Kyansittha. Ask what the inscriptions still remember.',
    ],
    replies: [
      {
        keywords: ['love', 'queen', 'wife', 'romance'],
        answer:
          'Courts remember conquests; hearts remember names. Even a king bows to destiny in love.',
      },
      {
        keywords: ['temple', 'ananda', 'art', 'culture'],
        answer:
          'The Ananda Pagoda rose in my time like a white mountain of faith. Art is how a people pray in public.',
      },
      {
        keywords: ['hello', 'hi', 'who'],
        answer: 'I am Kyansittha of Pagan. Speak of culture, diplomacy, or the Ananda.',
      },
    ],
    fallback:
      'Ask me of golden-age Bagan, inscriptions, or the temples that outlived our battles.',
    position: [-3.6, 0, 0.4],
  },
  {
    id: 'bayinnaung',
    nameEn: 'Bayinnaung',
    nameMm: 'ဘုရင့်နောင်',
    titleEn: 'Conqueror of the Toungoo Empire',
    titleMm: 'တောင်ငူအင်ပါယာ၏ အောင်စစ်သေနာပတိ',
    eraEn: 'Toungoo · 1550–1581',
    eraMm: 'တောင်ငူခေတ် · ၁၅၅၀–၁၅၈၁',
    role: 'king',
    palette: {
      skin: '#b9895d',
      robe: '#5c0f14',
      trim: '#f2c14e',
      crown: '#ffd76a',
    },
    bioEn:
      'Bayinnaung forged the largest mainland Southeast Asian empire of his age, linking Burma, Shan states, and much of the Chao Phraya basin under Toungoo rule.',
    bioMm:
      'ဘုရင့်နောင်သည် မြန်မာ၊ ရှမ်းပြည်များနှင့် ယိုးဒယားဒေသအများအပြားကို တောင်ငူအုပ်ချုပ်မှုအောက်တွင် စုစည်းကာ ထိုခေတ်၏ အကြီးဆုံး ကုန်းတွင်းအင်ပါယာကို တည်ဆောက်ခဲ့သည်။',
    greetings: [
      'Stand tall. Empires are built by courage and kept by order.',
      'I am Bayinnaung. Ask of campaigns, allies, and the weight of a crown.',
    ],
    replies: [
      {
        keywords: ['war', 'battle', 'conquer', 'army', 'empire'],
        answer:
          'Victory is only the first half of rule. The harder half is binding many peoples under one law without breaking them.',
      },
      {
        keywords: ['thailand', 'siam', 'ayutthaya', 'shan'],
        answer:
          'I marched far beyond the Irrawaddy. Distance tests a king; loyalty decides whether the map holds.',
      },
      {
        keywords: ['hello', 'hi', 'who'],
        answer: 'I am Bayinnaung of Toungoo. Ask of empire, war, or kingship.',
      },
    ],
    fallback:
      'Ask me of conquest, the Toungoo realm, or what it costs to hold a vast map together.',
    position: [-1.2, 0, 0],
  },
  {
    id: 'supayalat',
    nameEn: 'Queen Supayalat',
    nameMm: 'စုဘုရားလတ်',
    titleEn: 'Last Queen of the Konbaung Dynasty',
    titleMm: 'ကုန်းဘောင်မင်းဆက်၏ နောက်ဆုံး မိဖုရား',
    eraEn: 'Konbaung · 1859–1925',
    eraMm: 'ကုန်းဘောင်ခေတ် · ၁၈၅၉–၁၉၂၅',
    role: 'queen',
    palette: {
      skin: '#d0a074',
      robe: '#8b1e3f',
      trim: '#efc35a',
      crown: '#ffe08a',
    },
    bioEn:
      'Supayalat stood beside King Thibaw as the British annexed Upper Burma in 1885. Exile ended the Konbaung court, yet her defiance remains vivid in Myanmar memory.',
    bioMm:
      'စုဘုရားလတ်သည် သီပေါမင်းနှင့်အတူ ၁၈၈၅ တွင် အထက်မြန်မာပြည် ကိုလိုနီသိမ်းပိုက်ခံရစဉ် ရပ်တည်ခဲ့သည်။ ပြည်ပသို့ ပြည်နှင်ဒဏ်ခံရသော်လည်း သူမ၏ သတ္တိသည် မြန်မာ့သမိုင်းတွင် ထင်ရှားနေဆဲဖြစ်သည်။',
    greetings: [
      'Approach with respect. A queen remembers every silence of the court.',
      'I am Supayalat. Ask of Mandalay, exile, and a throne taken by empire.',
    ],
    replies: [
      {
        keywords: ['exile', 'british', 'colony', 'annex', 'india', 'ratnagiri'],
        answer:
          'They took the throne and the palace gardens. Exile could not take the dignity of a dynasty that refused to kneel lightly.',
      },
      {
        keywords: ['thibaw', 'king', 'husband', 'palace', 'mandalay'],
        answer:
          'Mandalay was our world of teak and gold. When the court fell, a whole way of being Burmese royalty went into memory.',
      },
      {
        keywords: ['hello', 'hi', 'who'],
        answer: 'I am Queen Supayalat. Ask of the last court, exile, or Mandalay.',
      },
    ],
    fallback:
      'Ask me of the last Konbaung court, exile, or how a queen faces the end of an age.',
    position: [1.2, 0, 0.3],
  },
  {
    id: 'alaungpaya',
    nameEn: 'Alaungpaya',
    nameMm: 'အလောင်းဘုရား',
    titleEn: 'Founder of the Konbaung Dynasty',
    titleMm: 'ကုန်းဘောင်မင်းဆက် တည်ထောင်သူ',
    eraEn: 'Konbaung · 1752–1760',
    eraMm: 'ကုန်းဘောင်ခေတ် · ၁၇၅၂–၁၇၆၀',
    role: 'king',
    palette: {
      skin: '#c48a5a',
      robe: '#2d5016',
      trim: '#d6b356',
      crown: '#f3d27a',
    },
    bioEn:
      'Rising from Shwebo, Alaungpaya expelled rival powers and founded the Konbaung dynasty that shaped late precolonial Myanmar.',
    bioMm:
      'အလောင်းဘုရားသည် ရွှေဘိုမှ ထွက်ပေါ်လာပြီး ပြိုင်ဘက်အင်အားများကို နှိမ်နင်းကာ မြန်မာ့နောက်ဆုံး မင်းဆက်ကြီးဖြစ်သော ကုန်းဘောင်ကို တည်ထောင်ခဲ့သည်။',
    greetings: [
      'From Shwebo I rose. Destiny favors the bold who organize a people.',
      'I am Alaungpaya. Ask of renewal after chaos.',
    ],
    replies: [
      {
        keywords: ['shwebo', 'found', 'dynasty', 'konbaung'],
        answer:
          'A dynasty begins wherever courage meets a people ready to follow. Shwebo was my forge.',
      },
      {
        keywords: ['war', 'enemy', 'french', 'manipur', 'mon'],
        answer: 'Threats came from many sides. Speed and unity were my armor.',
      },
      {
        keywords: ['hello', 'hi', 'who'],
        answer: 'I am Alaungpaya, founder of Konbaung. Ask of founding and restoration.',
      },
    ],
    fallback:
      'Ask me of Shwebo, founding a dynasty, or rebuilding after disorder.',
    position: [3.6, 0, 0],
  },
  {
    id: 'aungsan',
    nameEn: 'Aung San',
    nameMm: 'ဗိုလ်ချူပ်အောင်ဆန်း',
    titleEn: 'Architect of Independence',
    titleMm: 'လွတ်လပ်ရေး ဗိသုကာ',
    eraEn: 'Modern · 1915–1947',
    eraMm: 'ခေတ်သစ် · ၁၉၁၅–၁၉၄၇',
    role: 'hero',
    palette: {
      skin: '#b9895d',
      robe: '#1b3a2f',
      trim: '#c4a35a',
      crown: '#8f7340',
    },
    bioEn:
      'General Aung San led Myanmar toward independence from British rule and sought a union of nationalities. His vision still anchors modern political memory.',
    bioMm:
      'ဗိုလ်ချူပ်အောင်ဆန်းသည် ဗြိတိသျှကိုလိုနီအုပ်ချုပ်မှုမှ လွတ်လပ်ရေးရရှိရန် ဦးဆောင်ခဲ့ပြီး တိုင်းရင်းသားစုံလင်သော ပြည်ထောင်စုကို မျှော်မှန်းခဲ့သည်။',
    greetings: [
      'Independence is a beginning, not a finish line. What do you wish to ask?',
      'I am Aung San. Speak of freedom, unity, and the price of both.',
    ],
    replies: [
      {
        keywords: ['independent', 'freedom', 'british', 'colony'],
        answer:
          'Freedom without unity frays. Unity without justice becomes a cage. We needed both.',
      },
      {
        keywords: ['panglong', 'ethnic', 'union', 'national'],
        answer:
          'At Panglong we tried to write a promise: many peoples, one political home. Promises demand keepers in every generation.',
      },
      {
        keywords: ['hello', 'hi', 'who'],
        answer: 'I am Aung San. Ask of independence, Panglong, or the future we tried to start.',
      },
    ],
    fallback:
      'Ask me of independence, national unity, or what a young country owes its people.',
    position: [6, 0, 0.2],
  },
  {
    id: 'uthant',
    nameEn: 'U Thant',
    nameMm: 'ဦးသန့်',
    titleEn: 'United Nations Secretary-General',
    titleMm: 'ကုလသမဂ္ဂ အထွေထွေအတွင်းရေးမှူးချုပ်',
    eraEn: 'Modern · 1909–1974',
    eraMm: 'ခေတ်သစ် · ၁၉၀၉–၁၉၇၄',
    role: 'scholar',
    palette: {
      skin: '#c48a5a',
      robe: '#243b55',
      trim: '#b7c4d4',
      crown: '#6e7f91',
    },
    bioEn:
      'U Thant, a Burmese diplomat and educator, served as UN Secretary-General during the Cold War, guiding the world body through crisis with quiet resolve.',
    bioMm:
      'ဦးသန့်သည် မြန်မာသံတမန်နှင့် ပညာရေးသမားဖြစ်ပြီး စစ်အေးခေတ်တွင် ကုလသမဂ္ဂ အထွေထွေအတွင်းရေးမှူးချုပ်အဖြစ် ကမ္ဘာ့အကျပ်အတည်းများကို တည်ငြိမ်စွာ ကိုင်တွယ်ခဲ့သည်။',
    greetings: [
      'Dialogue is the softest power that still moves nations. Welcome.',
      'I am U Thant. Ask of diplomacy, peace, and patient courage.',
    ],
    replies: [
      {
        keywords: ['un', 'united nations', 'peace', 'diplomat', 'war'],
        answer:
          'The UN cannot force the hearts of nations, but it can keep a room open when shouting would close every door.',
      },
      {
        keywords: ['myanmar', 'burma', 'home', 'yangon'],
        answer:
          'I carried Burma’s quiet dignity onto the world stage. A small country can still speak for a large conscience.',
      },
      {
        keywords: ['hello', 'hi', 'who'],
        answer: 'I am U Thant. Ask of the United Nations, diplomacy, or peacekeeping.',
      },
    ],
    fallback:
      'Ask me of the United Nations, Cold War diplomacy, or how patience serves peace.',
    position: [0, 0, 2.2],
  },
  {
    id: 'bobo',
    nameEn: 'Bo Bo',
    nameMm: 'ဘိုဘို',
    titleEn: 'Beloved Myanmar Cartoon Hero',
    titleMm: 'ချစ်စရာ မြန်မာကာတွန်း ဇာတ်ကောင်',
    eraEn: 'Cartoon · modern classic',
    eraMm: 'ကာတွန်း · ခေတ်သစ်ဂန္ထဝင်',
    role: 'cartoon',
    palette: {
      skin: '#f3c9a4',
      robe: '#34b84a',
      trim: '#2f6bff',
      crown: '#ff8fb8',
    },
    bioEn:
      'Bo Bo is one of Myanmar’s most familiar cartoon heroes—curious, brave, and always tumbling into colorful adventures that generations of kids grew up watching and reading.',
    bioMm:
      'ဘိုဘိုသည် မြန်မာ့ကာတွန်းလောကတွင် အကျော်ကြားဆုံး ဇာတ်ကောင်များထဲမှ တစ်ဦးဖြစ်ပြီး စူးစမ်းလိုစိတ်၊ ရဲစွမ်းသတ္တိနှင့် ရောင်စုံစွန့်စားခန်းများဖြင့် ကလေးမျိုးဆက်များ ကြီးပြင်းလာစဉ် ချစ်ခင်ခဲ့ကြသည်။',
    greetings: [
      'Hey! I’m Bo Bo—ready for a puzzle, a joke, or a wild little adventure?',
      'Bo Bo reporting for fun! Ask me anything… especially if it sounds exciting!',
    ],
    replies: [
      {
        keywords: ['adventure', 'story', 'cartoon', 'comic', 'fun', 'puzzle'],
        answer:
          'Every adventure starts with a curious step! I love puzzles, strange journeys, and stories that make kids laugh and think.',
      },
      {
        keywords: ['friend', 'kids', 'child', 'play'],
        answer:
          'Friends make every story brighter. Stick with me and we can turn an ordinary day into a comic-book quest!',
      },
      {
        keywords: ['hello', 'hi', 'who'],
        answer: 'I’m Bo Bo—Myanmar’s cheerful cartoon explorer. Ask about adventures, friends, or fun!',
      },
    ],
    fallback:
      'Ask me about cartoon adventures, puzzles, friends, or whatever sounds fun today!',
    position: [-2.1, 0, 5.5],
  },
  {
    id: 'tootpi',
    nameEn: 'Toot Pi',
    nameMm: 'တွတ်ပီ',
    titleEn: 'Myine Yazar — King of the Jungle',
    titleMm: 'မြိုင်ရာဇာ — တော၏ဘုရင်',
    eraEn: 'Comic · since 1986',
    eraMm: 'ကာတွန်း · ၁၉၈၆ မှစ၍',
    role: 'cartoon',
    palette: {
      skin: '#e6b48a',
      robe: '#f7f4ef',
      trim: '#c45a4a',
      crown: '#2ecc40',
    },
    bioEn:
      'Toot Pi, the Myine Yazar created by Swe Min (Danubyu) in 1986, is Myanmar’s legendary jungle hunter from Kyone Dine—brave, humorous, and unexpectedly kind to animals.',
    bioMm:
      'ဆွေမင်း (ဓနုဖြူ) က ၁၉၈၆ တွင် ဖန်တီးခဲ့သော မြိုင်ရာဇာ တွတ်ပီသည် ကျုံးဒိုင်းရွာမှ ထင်ရှားသော တောမုဆိုးဖြစ်ပြီး ရဲရင့်မှု၊ ဟာသအရသာနှင့် တိရစ္ဆာန်များအပေါ် ထူးခြားသော ကရုဏာတို့ဖြင့် နာမည်ကြီးသည်။',
    greetings: [
      'Countrywide-acclaimed hunter, Toot Pi, at your service! Bad luck… today? Or good luck?',
      'From the Bago hills I come. Ask of the jungle, hunting, or Kyone Dine.',
    ],
    replies: [
      {
        keywords: ['hunt', 'jungle', 'forest', 'animal', 'elephant', 'tiger', 'bago'],
        answer:
          'I know the Bago range like my own longyi fold. A true hunter spares mothers and cubs—strength without mercy is just noise in the trees.',
      },
      {
        keywords: ['bike', 'village', 'kyone', 'hat', 'longyi', 'comic', 'cartoon'],
        answer:
          'White shirt, hitched longyi, tiny hat, black boots—that’s the look. Bike Kalay and Kyone Dine keep my stories lively!',
      },
      {
        keywords: ['hello', 'hi', 'who', 'luck'],
        answer:
          'I am Toot Pi, Myine Yazar! Ask of the jungle, animals, or my village of Kyone Dine.',
      },
    ],
    fallback:
      'Ask me of hunting, jungle animals, Kyone Dine, or why a tiny hat still fits a big legend.',
    position: [2.1, 0, 5.5],
  },
]

export function replyForFigure(figure: Figure, message: string): string {
  const text = message.toLowerCase().trim()
  if (!text) return figure.fallback

  for (const entry of figure.replies) {
    if (
      entry.keywords.some((keyword) => {
        const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
        const pattern =
          keyword.length <= 3
            ? new RegExp(`(?:^|\\W)${escaped}(?:$|\\W)`, 'i')
            : new RegExp(escaped, 'i')
        return pattern.test(text)
      })
    ) {
      return entry.answer
    }
  }

  return figure.fallback
}
