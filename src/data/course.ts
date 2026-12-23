/**
 * Units and lessons. `bit` is the lesson's permanent slot in the saved cookie
 * (0 to 63): never change or reuse one.
 */
import { build, type Build } from './build.ts';
import { sections } from './sections.ts';

export interface Lesson {
  id: string;
  bit: number;
  title: string;
  words: number[];
  letters: number[];
  /** `pattern` puts the note on the Grammar page. */
  note: { title: string; body: string; pattern?: string; parts?: { my: string; say: string; en: string }[] };
  /** Sentences to put in order. Use only words and endings taught by now. */
  builds?: Build[];
  dialogue?: { who: string; my: string; say: string; en: string }[];
}

export interface Unit {
  id: number;
  title: string;
  can: string;
  /** Something to do with the unit's Burmese away from the site. In English only. */
  task: string;
  lessons: Lesson[];
}

export const units: Unit[] = [
  {
    id: 1,
    title: 'Greet and thank',
    can: 'I can greet someone, say how I am and say thank you.',
    task: 'Greet someone in Burmese and ask how they are. When they answer, thank them.',
    lessons: [
      {
        id: '1-1', bit: 0, title: 'Hello, and how are you?',
        words: [0, 1, 2], letters: [200, 201, 202],
        note: {
          title: 'One small ending asks a question',
          pattern: 'Statement, လား',
          body: 'Add လား to the end and you have a yes-or-no question. The rest stays the same.',
          parts: [
            { my: 'နေကောင်း', say: 'nay-kówn', en: 'be well' },
            { my: 'လား', say: 'láh', en: 'question ending' },
          ],
        },
      },
      {
        id: '1-2', bit: 1, title: 'Thank you',
        words: [4, 5, 8], letters: [203, 204, 240],
        note: {
          title: 'ပါ makes it polite',
          pattern: 'Action, ပါ, ending',
          body: 'You will see ပါ in many phrases. It softens what you say, so keep it in when you talk to people you don’t know well.',
          parts: [
            { my: 'ရ', say: 'yạh', en: 'be all right' },
            { my: 'ပါ', say: 'bah', en: 'polite' },
            { my: 'တယ်', say: 'deh', en: 'statement ending' },
          ],
        },
      },
      {
        id: '1-3', bit: 2, title: 'Yes and no',
        words: [6, 7, 3], letters: [260],
        note: {
          title: 'Say “not” by wrapping the word',
          pattern: 'မ, action, ဘူး',
          body: 'Put မ before the word and ဘူး after it. You need both halves.',
          parts: [
            { my: 'မ', say: 'muh', en: 'not' },
            { my: 'ဟုတ်', say: 'hoh’', en: 'be so' },
            { my: 'ဘူး', say: 'bóo', en: 'closes “not”' },
          ],
        },
        builds: [
          build('I’m not well', 'နေ|nay မ|muh ကောင်း|kówn ဘူး|bóo'),
        ],
        dialogue: [
          { who: 'A', my: 'မင်္ဂလာပါ', say: 'min-guh-lah-bah', en: 'Hello' },
          { who: 'B', my: 'မင်္ဂလာပါ', say: 'min-guh-lah-bah', en: 'Hello' },
          { who: 'A', my: 'နေကောင်းလား', say: 'nay-kówn-láh', en: 'How are you?' },
          { who: 'B', my: 'နေကောင်းပါတယ်', say: 'nay-kówn-bah-deh', en: 'I’m well' },
        ],
      },
    ],
  },
  {
    id: 2,
    title: 'Introduce yourself',
    can: 'I can say “I” and “you” politely and ask someone’s name.',
    task: 'Ask someone their name in Burmese.',
    lessons: [
      {
        id: '2-1', bit: 3, title: 'I and you',
        words: [9, 10, 11, 12], letters: [205, 206, 263, 264],
        note: {
          title: 'Choose by who is speaking',
          body: 'These words depend on the speaker, not on the person you are talking to. A man says ကျွန်တော် and ခင်ဗျား. A woman says ကျွန်မ and ရှင်.',
        },
      },
      {
        id: '2-2', bit: 4, title: 'What’s your name?',
        words: [13, 14, 15], letters: [207, 208, 265],
        note: {
          title: 'လဲ goes with question words',
          pattern: 'Question word, လဲ',
          body: 'Use လား for yes-or-no questions. Use လဲ when the question has a word like “what”, “who” or “how”.',
          parts: [
            { my: 'နာမည်', say: 'nahn-meh', en: 'name' },
            { my: 'ဘယ်လို', say: 'beh-loh', en: 'how' },
            { my: 'ခေါ်', say: 'hkaw', en: 'call' },
            { my: 'လဲ', say: 'léh', en: 'question ending' },
          ],
        },
        builds: [
          build('What’s your name?', 'နာမည်|nahn-meh ဘယ်လို|beh-loh ခေါ်|hkaw လဲ|léh'),
        ],
      },
      {
        id: '2-3', bit: 5, title: 'People around you',
        words: [16, 17, 18, 19, 20, 21], letters: [261, 262],
        note: {
          title: 'No “a”, no “the”',
          body: 'Burmese has no words for “a” or “the”. လူ can mean “a person” or “the person”, and the situation makes it clear.',
        },
      },
    ],
  },
  {
    id: 3,
    title: 'Ask what something is',
    can: 'I can point at something and ask what it is.',
    task: 'Point at three things near you and ask what each one is. Answer in Burmese when you know the word.',
    lessons: [
      {
        id: '3-1', bit: 6, title: 'What’s this?',
        words: [22, 23, 24, 25], letters: [209, 210, 242],
        note: {
          title: 'No word for “is”',
          pattern: 'This, what, လဲ',
          body: '“What’s this?” is just “this” and “what”, followed by the question ending.',
          parts: [
            { my: 'ဒါ', say: 'dah', en: 'this' },
            { my: 'ဘာ', say: 'bah', en: 'what' },
            { my: 'လဲ', say: 'léh', en: 'question ending' },
          ],
        },
        builds: [
          build('What’s this?', 'ဒါ|dah ဘာ|bah လဲ|léh', { extra: 'လား|láh' }),
        ],
      },
      {
        id: '3-2', bit: 7, title: 'Food and drink',
        words: [26, 27, 28, 29], letters: [211, 212, 214],
        note: {
          title: 'Small words build bigger ones',
          body: 'Many Burmese words are made from shorter ones, so new words often contain something you already know.',
          parts: [
            { my: 'သစ်', say: 'thi’', en: 'tree, wood' },
            { my: 'သီး', say: 'thée', en: 'fruit' },
          ],
        },
      },
      {
        id: '3-3', bit: 8, title: 'Around you',
        words: [30, 31, 32, 33], letters: [213, 241],
        note: {
          title: 'မ can mark a woman',
          body: 'Adding မ to ဆရာ makes it a female teacher. You saw the same ending in ကျွန်မ.',
        },
        dialogue: [
          { who: 'A', my: 'ဒါဘာလဲ', say: 'dah bah-léh', en: 'What’s this?' },
          { who: 'B', my: 'ရေ', say: 'yay', en: 'Water' },
          { who: 'A', my: 'ဒါဘာလဲ', say: 'dah bah-léh', en: 'What’s this?' },
          { who: 'B', my: 'လက်ဖက်ရည်', say: 'luh-hpeh’-yay', en: 'Tea' },
        ],
      },
    ],
  },
  {
    id: 4,
    title: 'Count to ten',
    can: 'I can count to ten and read Burmese numbers.',
    task: 'Count ten things around you out loud. Then count back down to one.',
    lessons: [
      {
        id: '4-1', bit: 9, title: 'One to five',
        words: [34, 35, 36, 37, 38], letters: [215, 216],
        note: {
          title: 'Burmese has its own digits',
          body: 'You will see ၁ ၂ ၃ on prices, buses and houses. They work exactly like 1 2 3, so ၁၂ is 12.',
        },
      },
      {
        id: '4-2', bit: 10, title: 'Six to ten',
        words: [39, 40, 41, 42, 43], letters: [243, 266],
        note: {
          title: 'Ten is “one ten”',
          body: 'တစ် shortens to “tuh” when something follows it. The same thing happens in other counting words.',
          parts: [
            { my: 'တစ်', say: 'tuh', en: 'one' },
            { my: 'ဆယ်', say: 'hseh', en: 'ten' },
          ],
        },
      },
      {
        id: '4-3', bit: 11, title: 'Day, night, year',
        words: [44, 45, 46], letters: [244, 267],
        note: {
          title: 'Same spelling, two meanings',
          body: 'နှစ် means both “two” and “year”. The words around it tell you which one is meant.',
        },
      },
    ],
  },
  {
    id: 5,
    title: 'Eat, drink, want and refuse',
    can: 'I can say what I want to eat, and say no.',
    task: 'At your next meal, say that you want to eat. Then say whether the food is hot or cold.',
    lessons: [
      {
        id: '5-1', bit: 12, title: 'Eat, will eat, don’t eat',
        words: [47, 48, 49, 50], letters: [217],
        note: {
          title: 'The ending carries the time',
          pattern: 'Action, တယ် or မယ်',
          body: 'စား stays the same and only the ending changes. တယ် is for now or in general, and မယ် is for later.',
          parts: [
            { my: 'စား', say: 'sáh', en: 'eat' },
            { my: 'ချင်', say: 'jin', en: 'want to' },
            { my: 'တယ်', say: 'deh', en: 'statement ending' },
          ],
        },
        builds: [
          build('I want to eat', 'စား|sáh ချင်|jin တယ်|deh', { extra: 'ဘူး|bóo' }),
          build('I don’t eat', 'မ|muh စား|sáh ဘူး|bóo', { extra: 'တယ်|deh' }),
        ],
      },
      {
        id: '5-2', bit: 13, title: 'Do you drink?',
        words: [51, 52, 53], letters: [245],
        note: {
          title: 'You can leave out “I” and “you”',
          body: 'သောက်လား is only “drink” and a question ending. When it’s clear who you mean, Burmese speakers usually leave the person out.',
        },
        builds: [
          build('Do you drink tea?', 'လက်ဖက်ရည်|luh-hpeh’-yay သောက်|thow’ လား|láh', { extra: 'လဲ|léh' }),
          build('I’ll drink water', 'ရေ|yay သောက်|thow’ မယ်|meh', { extra: 'တယ်|deh' }),
        ],
      },
      {
        id: '5-3', bit: 14, title: 'Good, hot, cold',
        words: [54, 55, 56, 57], letters: [],
        note: {
          title: 'Describing words act like verbs',
          body: 'You already know this one. နေကောင်းလား has ကောင်း, “good”, inside it.',
        },
        builds: [
          build('Is the water hot?', 'ရေ|yay ပူ|poo လား|láh', { extra: 'တယ်|deh' }),
          build('The rice is good', 'ထမင်း|htuh-mín ကောင်း|kówn တယ်|deh'),
        ],
        dialogue: [
          { who: 'A', my: 'သောက်လား', say: 'thow’-láh', en: 'Do you drink?' },
          { who: 'B', my: 'ဟုတ်ကဲ့', say: 'hoh’-kẹh', en: 'Yes' },
          { who: 'A', my: 'စားချင်လား', say: 'sáh-jin-láh', en: 'Do you want to eat?' },
          { who: 'B', my: 'မစားဘူး', say: 'muh-sáh-bóo', en: 'I don’t eat (it)' },
        ],
      },
    ],
  },
  {
    id: 6,
    title: 'Ask prices and count things',
    can: 'I can ask a price and order a number of things.',
    task: 'Order two glasses of water out loud, then ask how much it is.',
    lessons: [
      {
        id: '6-1', bit: 15, title: 'How much?',
        words: [58, 59, 60, 61], letters: [218, 219, 220],
        note: {
          title: 'ဘယ် starts many questions',
          body: 'ဘယ်လောက် is “how much”. You will meet ဘယ် again in “where” and you have seen it in “who”.',
        },
        builds: [
          build('How much is this?', 'ဒါ|dah ဘယ်လောက်|beh-low’ လဲ|léh', { extra: 'လား|láh' }),
        ],
      },
      {
        id: '6-2', bit: 16, title: 'Two glasses, please',
        words: [62, 63, 64, 65], letters: [246, 247],
        note: {
          title: 'Thing, number, counting word',
          pattern: 'Thing, number, counting word',
          body: 'English says “two glasses of water”. Burmese puts the thing first, then the number, then a counting word.',
          parts: [
            { my: 'ရေ', say: 'yay', en: 'water' },
            { my: 'နှစ်', say: 'hnuh', en: 'two' },
            { my: 'ခွက်', say: 'hkweh’', en: 'glass' },
          ],
        },
        builds: [
          build('Two glasses of water, please', 'ရေ|yay နှစ်|hnuh ခွက်|hkweh’ ပေး|páy ပါ|bah'),
          build('Three people', 'လူ|loo သုံး|thóhn ယောက်|yow’', { extra: 'ခွက်|hkweh’' }),
        ],
      },
      {
        id: '6-3', bit: 17, title: 'Size and colour',
        words: [66, 67, 68, 69, 70], letters: [],
        note: {
          title: 'Look closely at the signs',
          body: 'နီ is “red”. You will soon meet နီး, “near”. The two dots change the tone, and that changes the word.',
        },
        dialogue: [
          { who: 'A', my: 'ရေနှစ်ခွက်ပေးပါ', say: 'yay hnuh-hkweh’ páy-bah', en: 'Two glasses of water, please' },
          { who: 'B', my: 'ဟုတ်ကဲ့', say: 'hoh’-kẹh', en: 'Yes' },
          { who: 'A', my: 'ဘယ်လောက်လဲ', say: 'beh-low’-léh', en: 'How much?' },
        ],
      },
    ],
  },
  {
    id: 7,
    title: 'Find places',
    can: 'I can ask where something is and follow a simple answer.',
    task: 'Next time you walk somewhere, say left, right or straight at every turn.',
    lessons: [
      {
        id: '7-1', bit: 18, title: 'Where is it?',
        words: [71, 72, 73], letters: [221, 222],
        note: {
          title: 'One pattern for any place',
          pattern: 'Place, ဘယ်မှာလဲ',
          body: 'Swap the first word and you can ask for anywhere: the hotel, the hospital, the market.',
          parts: [
            { my: 'အိမ်သာ', say: 'ayn-thah', en: 'toilet' },
            { my: 'ဘယ်မှာ', say: 'beh-hmah', en: 'where' },
            { my: 'လဲ', say: 'léh', en: 'question ending' },
          ],
        },
        builds: [
          build('Where’s the market?', 'ဈေး|záy ဘယ်မှာ|beh-hmah လဲ|léh', { extra: 'လား|láh' }),
        ],
      },
      {
        id: '7-2', bit: 19, title: 'Left, right, straight',
        words: [74, 75, 76, 77, 78], letters: [223, 248],
        note: {
          title: 'ဘက် means “side”',
          body: 'Left and right both end in ဘက်. Look at the first part, because that is what tells you which way to turn.',
        },
      },
      {
        id: '7-3', bit: 20, title: 'Going somewhere',
        words: [79, 80, 81, 82, 83], letters: [],
        note: {
          title: 'Some words will sound familiar',
          body: 'ဟိုတယ် and တက္ကစီ come from “hotel” and “taxi”.',
        },
        builds: [
          build('Where’s the hospital?', 'ဆေးရုံ|hsáy-yohn ဘယ်မှာ|beh-hmah လဲ|léh'),
          build('I’ll go to the hotel', 'ဟိုတယ်|hoh-teh သွား|thwáh မယ်|meh', { extra: 'လား|láh' }),
        ],
        dialogue: [
          { who: 'A', my: 'အိမ်သာဘယ်မှာလဲ', say: 'ayn-thah beh-hmah-léh', en: 'Where’s the toilet?' },
          { who: 'B', my: 'ညာဘက်', say: 'nyah-beh’', en: 'Right' },
          { who: 'A', my: 'ကျေးဇူးတင်ပါတယ်', say: 'jáy-zóo-tin-bah-deh', en: 'Thank you' },
          { who: 'B', my: 'ရပါတယ်', say: 'yạh-bah-deh', en: 'That’s fine' },
        ],
      },
    ],
  },
  {
    id: 8,
    title: 'Fix a conversation that goes wrong',
    can: 'I can say I don’t understand and ask for help.',
    task: 'Next time you hear Burmese you can’t follow, even in a video, say that you don’t understand and ask the speaker to go slowly.',
    lessons: [
      {
        id: '8-1', bit: 21, title: 'I don’t understand',
        words: [84, 85, 86, 88], letters: [224],
        note: {
          title: 'The same “not” again',
          body: 'မ and ဘူး wrap around the word, just as they did in Unit 1.',
          parts: [
            { my: 'မ', say: 'muh', en: 'not' },
            { my: 'သိ', say: 'thẹe', en: 'know' },
            { my: 'ဘူး', say: 'bóo', en: 'closes “not”' },
          ],
        },
        builds: [
          build('I don’t understand', 'နား|náh မ|muh လည်|leh ဘူး|bóo', { extra: 'တယ်|deh' }),
        ],
      },
      {
        id: '8-2', bit: 22, title: 'Please help',
        words: [87, 89, 90], letters: [],
        note: {
          title: 'Ask politely with ပါ',
          pattern: 'Action, ပါ',
          body: 'Put ပါ after an action to make a polite request, as in ကူညီပါ and ပေးပါ.',
        },
      },
      {
        id: '8-3', bit: 23, title: 'Now, today, tomorrow',
        words: [91, 92, 93, 94, 95], letters: [],
        note: {
          title: 'Look for the word inside',
          body: 'ဒီနေ့ is “this” and “day”. မနက်ဖြန် begins with မနက်, “morning”.',
        },
        builds: [
          build('I’ll go tomorrow', 'မနက်ဖြန်|muh-neh’-hpyahn သွား|thwáh မယ်|meh', { extra: 'တယ်|deh' }),
          build('I want to eat now', 'အခု|uh-hkọo စား|sáh ချင်|jin တယ်|deh'),
        ],
        dialogue: [
          { who: 'A', my: 'နားမလည်ဘူး', say: 'náh-muh-leh-bóo', en: 'I don’t understand' },
          { who: 'A', my: 'ဖြည်းဖြည်းပြောပါ', say: 'hpyáy-byáy pyáw-bah', en: 'Speak slowly' },
          { who: 'B', my: 'ဟုတ်ကဲ့', say: 'hoh’-kẹh', en: 'Yes' },
          { who: 'A', my: 'ကျေးဇူးတင်ပါတယ်', say: 'jáy-zóo-tin-bah-deh', en: 'Thank you' },
        ],
      },
    ],
  },
  ...sections,
];

export const lessons = units.flatMap((unit) => unit.lessons.map((lesson) => ({ ...lesson, unit })));
