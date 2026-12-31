
export type MediaKind = 'photo' | 'video';

export interface Memory {
  id: string;
  title: string;
  kind: MediaKind;
  url: string;
  note: string;
}

export interface MemoryPage {
  id: string;
  heading: string;
  subtitle: string;
  emoji: string;
  memories: Memory[];
}

// ==========================================
// LOCAL MEDIA FILES
// All media is stored in public/memories/
// ==========================================

export const PAGES: MemoryPage[] = [

  // ==========================================
  // PAGE 1: THE SMILE
  // ==========================================

  {
    id: 'first-meeting',
    heading: 'The Smile',
    subtitle: 'Tap each line to open it',
    emoji: '🌸',

    memories: [
      {
        id: 'meet-1',
        title: 'The Smile You Have',
        kind: 'photo',
        url: '/memories/mine_phool.jpeg',
        note: 'Waah Ye muskaaaaaaaannnnnn',
      },
      {
        id: 'meet-2',
        title: 'Thoda Cute banna chaahiye',
        kind: 'photo',
        url: '/memories/cute_capture.jpeg',
        note: '50Rs Kat Overacting ka',
      },
      {
        id: 'meet-3',
        title: 'Favourite Photos',
        kind: 'photo',
        url: '/memories/child.jpeg',
        note: 'One of my favourite photo of yours kitni shant hai tum isme',
      },
    ],
  },

  // ==========================================
  // PAGE 2: OUR FAVORITE MOMENTS
  // ==========================================

  {
    id: 'favorite-moments',
    heading: 'Your Happy Moments',
    subtitle: 'Click a memory to open it',
    emoji: '💖',

    memories: [
      {
        id: 'fav-1',
        title: 'Cutting Cake',
        kind: 'photo',
        url: '/memories/cake.jpeg',
        note: 'Happy to you hai tumhara to',
      },
      {
        id: 'fav-2',
        title: 'Holding Gun',
        kind: 'photo',
        url: '/memories/puja_gun.jpeg',
        note: 'Uda dungiiiiiiii',
      },
      {
        id: 'fav-3',
        title: 'Your Saree day ufff',
        kind: 'photo',
        url: '/memories/puja_sare.jpeg',
        note: 'Sareee me kya lajwaab lagti ho, tum tum lagti ho',
      },
    ],
  },

  // ==========================================
  // PAGE 3: CUTEST VIDEOS OF YOU
  // ==========================================

  {
    id: 'cute-videos',
    heading: 'Cutest Videos of You',
    subtitle: 'Tap a title to play the clip',
    emoji: '🎬',

    memories: [
      {
        id: 'vid-1',
        title: 'When you danced freeely',
        kind: 'video',
        url: '/memories/dance.mp4',
        note: 'Dance Basantiiiiiiii',
      },
      {
        id: 'vid-2',
        title: 'Born Fire ❌ Bauni Fire ✅',
        kind: 'video',
        url: '/memories/sorry.mp4',
        note: 'ye gussail Katili Aankheinnn se hume na dekho, hhume dar lagta haiiii , sorryyryryryryr',
      },
      {
        id: 'vid-3',
        title: 'Chori Choro se kamm hai ke',
        kind: 'video',
        url: 'memories/chori.mp4',
        note: 'Hume dara sake zamane me dum nahi hum se zamana hai zamane se hum nahi',
      },
    ],
  },

  // ==========================================
  // PAGE 4: THE LITTLE THINGS
  // ==========================================

  {
    id: 'little-things',
    heading: 'The Zaruri cheeze',
    subtitle: '',
    emoji: '✨',

    memories: [
      {
        id: 'little-1',
        title: 'Your Close',
        kind: 'photo',
        url: '/memories/bhai_mummy.jpeg',
        note: 'Aur ye Rahe Tumhare priya bhratashreee and mata shree jaldi tummhara bhai aise hi fir ekdum chamak dhamak maar tmko roast pe roast kkrega kr bhi rha hoga ab to aur tumhari mummy khilao unko chocolate ekdum',
      },
      {
        id: 'little-2',
        title: 'Your inspiration',
        kind: 'photo',
        url: '/memories/family.jpeg',
        note: 'This is why you are working hard, being tired but no regrets they proud of you, keep doing. Bhai theek hone ke baad ghar bhi sambhal jayega thora tem lgta hai but everything gonna okayyyyyyyy aur jldi nahi horha to tum krlegi.',
      },
      {
        id: 'little-3',
        title: 'Bharat Mata Ki',
        kind: 'video',
        url: '/memories/jai_mata_di.mp4',
        note: 'Aur Ladki Jai Mata Di, Prem Se Bolo, .......',
      },
    ],
  },

];
