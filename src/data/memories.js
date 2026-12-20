/**
 * ============================================================
 *  PERSONALIZATION FILE — EDIT EVERYTHING HERE IN ONE PLACE
 * ============================================================
 *  1. Change `brotherName` to your brother's name.
 *  2. Replace files in `src/assets/photos/` (photo1.jpg ... photo13.jpg).
 *     Supports .jpg, .jpeg, .png, and .webp automatically!
 *  3. Customize the 13 captions, timeline labels, letter, and sender name below.
 *  4. Replace `src/assets/music/birthday-song.mp3` with your chosen song.
 */

const photoModules = import.meta.glob(
  '../assets/photos/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
  { eager: true, import: 'default' }
);

const musicModules = import.meta.glob(
  '../assets/music/*.{mp3,wav,m4a,ogg,MP3,WAV,M4A,OGG}',
  { eager: true, import: 'default' }
);

function getPhoto(num) {
  const target = `photo${num}`;
  for (const [path, url] of Object.entries(photoModules)) {
    const file = path.split('/').pop() || '';
    const stem = file.replace(/\.[^.]+$/, '').toLowerCase();
    if (stem === target) {
      return url;
    }
  }
  return '';
}

export const SITE_CONFIG = {
  brotherName: "[BROTHER'S NAME]",
  senderName: 'Your Sibling',
  occasionLine: 'A Personal Birthday Edition',
  heroSubtitle:
    "Today is not just your birthday. It's a celebration of the amazing person you are.",
  introHeading: 'Some People Make Life Special...',
  introSubheading: 'And for me, one of them is YOU.',
  introButton: 'OPEN YOUR BIRTHDAY GIFT',
  audioUrl:
    musicModules['../assets/music/birthday-song.mp3'] ||
    Object.values(musicModules)[0] ||
    '',
  audioLabel: 'Soft Birthday Melody',
};

/**
 * All 13 personal photographs — every single photo is rendered in Section 3
 * AND curated across the Hero, Timeline, and Final Surprise.
 *
 * layout options used inside Section 3:
 *  - 'polaroid'  : Classic white border with subtle tilt & caption
 *  - 'editorial' : Clean gallery frame with hairline gold border
 *  - 'scrapbook' : Washi-tape pinned memory card
 *  - 'cinematic' : Full-bleed wide editorial showcase frame
 */
export const MEMORIES = [
  {
    id: 1,
    src: getPhoto(1),
    number: '01',
    chapter: 'Opening Portrait',
    title: 'The Person This Is All For',
    caption:
      'One of my favorite photos of you — the calm strength, the genuine smile, and the heart behind it all.',
    layout: 'editorial',
    tilt: 0,
  },
  {
    id: 2,
    src: getPhoto(2),
    number: '02',
    chapter: 'Chapter One',
    title: 'Where Our Story Began',
    caption:
      'Looking back at where it all started still brings the warmest smile. Every chapter since has been better with you in it.',
    layout: 'polaroid',
    tilt: -2.2,
  },
  {
    id: 3,
    src: getPhoto(3),
    number: '03',
    chapter: 'Chapter One',
    title: 'Side by Side',
    caption:
      'Through every small win and every quiet day, knowing you are in my corner changes everything.',
    layout: 'scrapbook',
    tilt: 1.6,
  },
  {
    id: 4,
    src: getPhoto(4),
    number: '04',
    chapter: 'Chapter One',
    title: 'That Unforgettable Laugh',
    caption:
      'The kind of laughter that starts over nothing at all and turns into the funniest memory of the whole year.',
    layout: 'polaroid',
    tilt: 2.0,
  },
  {
    id: 5,
    src: getPhoto(5),
    number: '05',
    chapter: 'Chapter Two',
    title: 'Golden Light, Better Company',
    caption:
      'Some frames capture more than a moment — they hold the exact feeling of being exactly where you belong.',
    layout: 'cinematic',
    tilt: 0,
  },
  {
    id: 6,
    src: getPhoto(6),
    number: '06',
    chapter: 'Chapter Two',
    title: 'Partners in Mischief',
    caption:
      'Half of our best stories begin with a terrible idea and end with us laughing too hard to explain what happened.',
    layout: 'scrapbook',
    tilt: -1.8,
  },
  {
    id: 7,
    src: getPhoto(7),
    number: '07',
    chapter: 'Chapter Two',
    title: 'The Quiet Simple Days',
    caption:
      'No grand occasion needed — somehow the most ordinary afternoons turn into my favorite memories with you.',
    layout: 'polaroid',
    tilt: 1.4,
  },
  {
    id: 8,
    src: getPhoto(8),
    number: '08',
    chapter: 'Chapter Two',
    title: 'Unspoken Understanding',
    caption:
      'A single glance across the room says more than a hundred words ever could. Classic sibling language.',
    layout: 'editorial',
    tilt: 0,
  },
  {
    id: 9,
    src: getPhoto(9),
    number: '09',
    chapter: 'Chapter Three',
    title: 'Little Adventures',
    caption:
      'Taking the scenic route, finding unexpected joy, and turning every outing into a story worth retelling.',
    layout: 'polaroid',
    tilt: -1.5,
  },
  {
    id: 10,
    src: getPhoto(10),
    number: '10',
    chapter: 'Chapter Three',
    title: 'One for the Forever Album',
    caption:
      'If I could bottle one feeling and keep it forever, it would look and feel a whole lot like this snapshot.',
    layout: 'cinematic',
    tilt: 0,
  },
  {
    id: 11,
    src: getPhoto(11),
    number: '11',
    chapter: 'Chapter Three',
    title: 'Steady Through Every Season',
    caption:
      'No matter how busy or loud life gets, you have always been someone I can genuinely count on.',
    layout: 'scrapbook',
    tilt: 1.8,
  },
  {
    id: 12,
    src: getPhoto(12),
    number: '12',
    chapter: 'Chapter Three',
    title: 'Stories We Still Tell',
    caption:
      'We have replayed this memory a dozen times, and somehow it still gets a little funnier every single time.',
    layout: 'polaroid',
    tilt: -2.0,
  },
  {
    id: 13,
    src: getPhoto(13),
    number: '13',
    chapter: 'Forever',
    title: 'Always & Beyond',
    caption:
      'No matter where the next chapters lead us, this bond remains one of the greatest gifts of my life.',
    layout: 'editorial',
    tilt: 0,
  },
];

/**
 * Hero & Final Surprise featured photos
 */
export const HERO_PHOTO = MEMORIES[0];
export const FINAL_PHOTO = MEMORIES[12];

/**
 * Section 4: Timeline milestones (no invented dates or specific events)
 */
export const TIMELINE_ITEMS = [
  {
    id: 't1',
    label: 'The Early Days',
    mood: 'Sweet & Nostalgic',
    title: 'Growing Up Together',
    message:
      'From tiny disagreements to sharing the same roof, every early chapter quietly built a bond that time can never undo.',
    photo: MEMORIES[1],
  },
  {
    id: 't2',
    label: 'The Funny Chapter',
    mood: 'Chaos & Laughter',
    title: 'Inside Jokes Nobody Else Gets',
    message:
      'Teasing each other relentlessly, making faces at the worst possible times, and laughing until our sides actually hurt.',
    photo: MEMORIES[5],
  },
  {
    id: 't3',
    label: 'The Quiet Moments',
    mood: 'Meaningful',
    title: 'Always Showing Up',
    message:
      'Even in the moments we do not say much, just knowing my brother has my back has always meant more than words.',
    photo: MEMORIES[7],
  },
  {
    id: 't4',
    label: 'The Good Times',
    mood: 'Unforgettable',
    title: 'Ordinary Days Turned Golden',
    message:
      'Some of the best memories were never planned — they just happened whenever we were in the same place at the same time.',
    photo: MEMORIES[9],
  },
  {
    id: 't5',
    label: 'Here & Always',
    mood: 'Forever Bond',
    title: 'And So Many Chapters Ahead',
    message:
      'Here is to every dream you are chasing, every laugh waiting ahead, and a lifetime of brotherhood still to unfold.',
    photo: MEMORIES[12],
  },
];

/**
 * Section 5: Letter text — exact heartfelt message requested
 */
export const LETTER_PARAGRAPHS = [
  'Life gives us many relationships, but having a brother like you is one of its greatest gifts.',
  "We may fight, tease each other, laugh at silly things, and sometimes disagree, but no matter what happens, you'll always have a special place in my life.",
  'Thank you for every memory, every laugh, every little moment, and for being YOU.',
  'I may not always express it, but I am genuinely lucky to have you as my brother.',
  'Keep smiling, keep growing, and keep achieving everything you dream of.',
  'Happy Birthday, Brother! ❤️',
];

/**
 * Section 6: Why You Are Special cards
 */
export const SPECIAL_CARDS = [
  {
    id: 'support',
    title: 'My Forever Support.',
    subtitle:
      'The steady voice that believes in me even when things feel uncertain.',
    icon: 'shield',
    accent: '#26364A',
  },
  {
    id: 'crime',
    title: 'My Partner in Crime.',
    subtitle:
      'The only person who turns questionable ideas into the greatest stories.',
    icon: 'sparkles',
    accent: '#8B5E5E',
  },
  {
    id: 'memory',
    title: 'My Best Memory Maker.',
    subtitle:
      'The one who somehow makes every ordinary day worth remembering forever.',
    icon: 'camera',
    accent: '#B69A65',
  },
  {
    id: 'friend',
    title: 'My Built-in Best Friend.',
    subtitle:
      'No introductions needed — a lifelong friendship gifted from the very start.',
    icon: 'smile',
    accent: '#26364A',
  },
  {
    id: 'brother',
    title: 'My Forever Brother.',
    subtitle:
      'Across every mile and every season, family first and always in my heart.',
    icon: 'heart',
    accent: '#8B5E5E',
  },
];
