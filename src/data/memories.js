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
  brotherName: 'Vamshi',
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
 * All 13 personal photographs — captions crafted specifically to match
 * every actual photo while preserving original aspect ratios.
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
    title: 'That Genuine Smile',
    caption:
      'Vintage film warmth, relaxed on the sofa, and that effortless smile that instantly lights up every room you walk into.',
    layout: 'editorial',
    tilt: 0,
  },
  {
    id: 2,
    src: getPhoto(2),
    number: '02',
    chapter: 'The Early Years',
    title: 'Tiny Boss With a Toy Phone',
    caption:
      'Big curious eyes, wild baby curls, and already taking very important calls on a yellow toy phone—right where the whole story began.',
    layout: 'polaroid',
    tilt: -2.2,
  },
  {
    id: 3,
    src: getPhoto(3),
    number: '03',
    chapter: 'Style & Grace',
    title: 'Classic Black & White',
    caption:
      'Effortless style, quiet confidence, and timeless monochrome tones—framed right in the afternoon light.',
    layout: 'scrapbook',
    tilt: 1.6,
  },
  {
    id: 4,
    src: getPhoto(4),
    number: '04',
    chapter: 'In His Element',
    title: 'In The Zone',
    caption:
      'Headphones on, eyes locked on the timeline, completely immersed in creating something great. Your focus and passion are truly inspiring.',
    layout: 'polaroid',
    tilt: 1.8,
  },
  {
    id: 5,
    src: getPhoto(5),
    number: '05',
    chapter: 'City Nights',
    title: 'Chasing Bright Nights',
    caption:
      'Illuminated domes glowing behind, traffic blurring past, and you taking in the night with calm composure.',
    layout: 'cinematic',
    tilt: 0,
  },
  {
    id: 6,
    src: getPhoto(6),
    number: '06',
    chapter: 'Calm & Composed',
    title: 'Quiet Strength',
    caption:
      'Minimal, grounded, and effortlessly sharp—proof that sometimes the quietest frames leave the deepest impression.',
    layout: 'scrapbook',
    tilt: -1.8,
  },
  {
    id: 7,
    src: getPhoto(7),
    number: '07',
    chapter: 'Simple Days',
    title: 'Easygoing Energy',
    caption:
      'Surrounded by greenery and calm air—just being yourself, relaxed, warm, and genuinely at ease.',
    layout: 'polaroid',
    tilt: 1.4,
  },
  {
    id: 8,
    src: getPhoto(8),
    number: '08',
    chapter: 'Tradition Meets Craft',
    title: 'Sharp, Rooted & Creative',
    caption:
      'Crisp embroidered kurta, cool shades, arms folded by the desk—bringing warmth, style, and creative spirit wherever you go.',
    layout: 'editorial',
    tilt: 0,
  },
  {
    id: 9,
    src: getPhoto(9),
    number: '09',
    chapter: 'Pure Heart',
    title: 'The Softest Side of You',
    caption:
      'Holding a little one close under birthday balloons with the gentlest smile—a reminder of just how loving and caring your heart truly is.',
    layout: 'polaroid',
    tilt: -1.5,
  },
  {
    id: 10,
    src: getPhoto(10),
    number: '10',
    chapter: 'Wild & Free',
    title: 'Standing Strong Against the Waves',
    caption:
      'Barefoot on the dark rocks as the ocean bursts behind you—bold, smiling, and completely alive in the moment.',
    layout: 'cinematic',
    tilt: 0,
  },
  {
    id: 11,
    src: getPhoto(11),
    number: '11',
    chapter: 'Throwback Treasure',
    title: 'All Dressed Up & Unstoppable',
    caption:
      'Little dark jacket, proud stance, and the sweetest innocent gaze—a throwback frame that never fails to melt every heart.',
    layout: 'scrapbook',
    tilt: 1.8,
  },
  {
    id: 12,
    src: getPhoto(12),
    number: '12',
    chapter: 'Golden Hour',
    title: 'Golden Light Suits You',
    caption:
      'Sunset light catching every detail of the cream kurta—a frame that feels as warm, radiant, and genuine as the person inside it.',
    layout: 'polaroid',
    tilt: -2.0,
  },
  {
    id: 13,
    src: getPhoto(13),
    number: '13',
    chapter: 'Forever Frame',
    title: "Here's to Always Smiling",
    caption:
      'No matter where life takes you next, may you always carry this joy, this confidence, and this unmistakable smile.',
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
 * Section 4: Timeline milestones tailored cleanly to the photos
 * (no invented dates or unverified personal events)
 */
export const TIMELINE_ITEMS = [
  {
    id: 't1',
    label: 'The Beginning',
    mood: 'Sweet & Nostalgic',
    title: 'Little Curls & Big Curiosity',
    message:
      'From tiny toy phones and adorable dressed-up throwbacks to growing into the person we admire today, every step has been worth treasuring.',
    photo: MEMORIES[1],
  },
  {
    id: 't2',
    label: 'Your Craft',
    mood: 'In The Zone',
    title: 'Focused On What You Love',
    message:
      'Headphones on, eyes fixed on every detail—watching you pour your heart into your creative work is genuinely inspiring.',
    photo: MEMORIES[3],
  },
  {
    id: 't3',
    label: 'Your Style',
    mood: 'Grounded & Sharp',
    title: 'Quiet Confidence & Warmth',
    message:
      'Whether in classic black-and-white frames or traditional kurtas, you always carry yourself with effortless grace and a kind heart.',
    photo: MEMORIES[7],
  },
  {
    id: 't4',
    label: 'Wild Spirit',
    mood: 'Unforgettable',
    title: 'Bold Moments & City Lights',
    message:
      'From standing barefoot as ocean waves crash behind you to soaking in glowing city nights, you truly live every moment fully.',
    photo: MEMORIES[9],
  },
  {
    id: 't5',
    label: 'Here & Always',
    mood: 'Forever Family',
    title: 'May That Smile Never Fade',
    message:
      'Here is to every golden hour waiting ahead, every dream you are chasing, and a lifetime of brotherhood still to unfold.',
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
