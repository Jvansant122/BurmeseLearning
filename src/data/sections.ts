/**
 * Units 9 to 18: ten themed vocabulary sections. Each adds ten words and one
 * grammar pattern, and stretches that pattern in its last lesson. Later units
 * keep using the earlier patterns.
 */
import type { Unit } from './course.ts';
import { build } from './build.ts';

export const sections: Unit[] = [
  {
    id: 9,
    title: 'Family',
    can: 'I can talk about my family and say who something belongs to.',
    task: 'Tell someone in Burmese which brothers and sisters you have, or say it aloud to yourself.',
    lessons: [
      {
        id: '9-1', bit: 24, title: 'Brothers and sisters',
        words: [96, 97, 98, 99], letters: [],
        note: {
          title: 'Older and younger matter',
          body: 'Burmese has no single word for “brother” or “sister”. You always say older or younger. A man calls his younger brother ညီ, but a woman says မောင်.',
          parts: [
            { my: 'ညီ', say: 'nyee', en: 'younger brother (a man speaking)' },
            { my: 'မောင်', say: 'mown', en: 'younger brother (a woman speaking)' },
          ],
        },
        builds: [
          build('Do you have an older brother?', 'အစ်ကို|uh-koh ရှိ|shẹe လား|láh'),
          build('I have an older sister', 'အစ်မ|uh-mạh ရှိ|shẹe တယ်|deh', { extra: 'လဲ|léh' }),
          build('I don’t have a younger sister', 'ညီမ|nyee-mạh မ|muh ရှိ|shẹe ဘူး|bóo'),
        ],
      },
      {
        id: '9-2', bit: 25, title: 'Sons and daughters',
        words: [100, 101, 102], letters: [],
        note: {
          title: 'ရဲ့ works like ’s',
          pattern: 'Owner, ရဲ့, thing',
          body: 'Put ရဲ့ between the owner and the thing, just where English puts ’s.',
          parts: [
            { my: 'ဆရာ', say: 'hsuh-yah', en: 'teacher' },
            { my: 'ရဲ့', say: 'yẹh', en: '’s' },
            { my: 'သား', say: 'tháh', en: 'son' },
          ],
        },
        builds: [
          build('The teacher’s son', 'ဆရာ|hsuh-yah ရဲ့|yẹh သား|tháh'),
          build('The child’s mother', 'ကလေး|hkuh-láy ရဲ့|yẹh အမေ|uh-may', { extra: 'လဲ|léh' }),
          build('The daughter’s name', 'သမီး|thuh-mée ရဲ့|yẹh နာမည်|nahn-meh'),
        ],
      },
      {
        id: '9-3', bit: 26, title: 'Grandparents and friends',
        words: [103, 104, 105], letters: [],
        note: {
          title: '“My” is one small dot',
          pattern: 'My, his and her: add the dot ့',
          body: 'A man’s “I” is ကျွန်တော်. Add the dot and it is “my”, said short and creaky. ကျွန်မ already sounds that way, so a woman’s “my” stays the same.',
          parts: [
            { my: 'ကျွန်တော့်', say: 'juh-nạw', en: 'my (a man speaking)' },
            { my: 'ကျွန်မ', say: 'juh-mạh', en: 'my (a woman speaking)' },
            { my: 'သူ', say: 'thoo', en: 'he, she' },
            { my: 'သူ့', say: 'thọo', en: 'his, her' },
          ],
        },
        builds: [
          build('This is my grandmother (a man speaking)', 'ဒါ|dah ကျွန်တော့်|juh-nạw အဖွား|uh-hpwáh ပါ|bah'),
          build('This is my friend (a woman speaking)', 'ဒါ|dah ကျွန်မ|juh-mạh သူငယ်ချင်း|thuh-ngeh-jín ပါ|bah'),
          build('What’s her name?', 'သူ့|thọo နာမည်|nahn-meh ဘယ်လို|beh-loh ခေါ်|hkaw လဲ|léh', { extra: 'လား|láh' }),
        ],
        dialogue: [
          { who: 'A', my: 'ဒါဘယ်သူလဲ', say: 'dah buh-thoo-léh', en: 'Who’s this?' },
          { who: 'B', my: 'ဒါကျွန်တော့်အစ်မပါ', say: 'dah juh-nạw uh-mạh-bah', en: 'This is my older sister' },
          { who: 'A', my: 'အစ်ကိုရှိလား', say: 'uh-koh shẹe-láh', en: 'Do you have an older brother?' },
          { who: 'B', my: 'မရှိဘူး', say: 'muh-shẹe-bóo', en: 'I don’t' },
        ],
      },
    ],
  },
  {
    id: 10,
    title: 'Food and cooking',
    can: 'I can order a dish and say what I don’t want in it.',
    task: 'Order your favourite meal in Burmese, and ask for one thing to be left out.',
    lessons: [
      {
        id: '10-1', bit: 27, title: 'Meat and eggs',
        words: [106, 107, 108, 109], letters: [],
        note: {
          title: 'Animal plus သား is meat',
          body: 'ကြက် is the bird and ကြက်သား is the meat. You met သား as “son”. Here it means “flesh”.',
          parts: [
            { my: 'ကြက်', say: 'jeh’', en: 'chicken' },
            { my: 'သား', say: 'tháh', en: 'flesh, meat' },
          ],
        },
        builds: [
          build('I want to eat chicken', 'ကြက်သား|jeh’-tháh စား|sáh ချင်|jin တယ်|deh', { extra: 'မယ်|meh' }),
          build('I don’t eat pork', 'ဝက်သား|weh’-tháh မ|muh စား|sáh ဘူး|bóo', { extra: 'တယ်|deh' }),
          build('Eggs, please', 'ကြက်ဥ|jeh’-ọo ပေး|páy ပါ|bah'),
        ],
      },
      {
        id: '10-2', bit: 28, title: 'Noodles and curry',
        words: [110, 111, 112], letters: [],
        note: {
          title: 'နဲ့ joins two things',
          pattern: 'A, နဲ့, B',
          body: 'နဲ့ can mean “and” or “with”. It goes between the two things, as in English.',
          parts: [
            { my: 'ထမင်း', say: 'htuh-mín', en: 'rice' },
            { my: 'နဲ့', say: 'nẹh', en: 'and, with' },
            { my: 'ဟင်း', say: 'hín', en: 'curry' },
          ],
        },
        builds: [
          build('Rice and curry, please', 'ထမင်း|htuh-mín နဲ့|nẹh ဟင်း|hín ပေး|páy ပါ|bah', { also: [[2, 1, 0, 3, 4]] }),
          build('I’ll eat noodles with chicken', 'ခေါက်ဆွဲ|hkow’-hswéh နဲ့|nẹh ကြက်သား|jeh’-tháh စား|sáh မယ်|meh', { extra: 'တယ်|deh', also: [[2, 1, 0, 3, 4]] }),
          build('The curry is good', 'ဟင်း|hín ကောင်း|kówn တယ်|deh', { extra: 'ဘူး|bóo' }),
        ],
      },
      {
        id: '10-3', bit: 29, title: 'Salt, sugar, chilli',
        words: [113, 114, 115], letters: [],
        note: {
          title: 'Say “don’t” with မ and နဲ့',
          pattern: 'မ, action, နဲ့',
          body: 'This is another နဲ့, spelled the same. With မ in front, it tells someone not to do something. Compare မ and ဘူး, which only say that something isn’t so.',
          parts: [
            { my: 'မ', say: 'muh', en: 'not' },
            { my: 'ထည့်', say: 'htẹh', en: 'put in' },
            { my: 'နဲ့', say: 'nẹh', en: 'closes “don’t”' },
          ],
        },
        builds: [
          build('Don’t put sugar in', 'သကြား|thuh-jáh မ|muh ထည့်|htẹh နဲ့|nẹh', { extra: 'ဘူး|bóo' }),
          build('Don’t put chilli in', 'ငရုတ်သီး|nguh-yoh’-thée မ|muh ထည့်|htẹh နဲ့|nẹh'),
          build('I’ll put salt in', 'ဆား|hsáh ထည့်|htẹh မယ်|meh', { extra: 'နဲ့|nẹh' }),
        ],
        dialogue: [
          { who: 'A', my: 'ဘာစားချင်လဲ', say: 'bah sáh-jin-léh', en: 'What do you want to eat?' },
          { who: 'B', my: 'ခေါက်ဆွဲစားမယ်', say: 'hkow’-hswéh sáh-meh', en: 'I’ll eat noodles' },
          { who: 'B', my: 'ငရုတ်သီးမထည့်နဲ့', say: 'nguh-yoh’-thée muh-htẹh-nẹh', en: 'Don’t put chilli in' },
          { who: 'A', my: 'ဟုတ်ကဲ့', say: 'hoh’-kẹh', en: 'Yes' },
        ],
      },
    ],
  },
  {
    id: 11,
    title: 'At home',
    can: 'I can say where people and things are at home.',
    task: 'Look around the room and say where three things are in Burmese.',
    lessons: [
      {
        id: '11-1', bit: 30, title: 'House and rooms',
        words: [116, 117, 118, 119], letters: [],
        note: {
          title: 'A word you know is hiding',
          body: 'အိမ်သာ, “toilet”, begins with အိမ်, “house”. Looking for small words you know makes long ones easier.',
        },
        builds: [
          build('Where’s the room?', 'အခန်း|uh-hkáhn ဘယ်မှာ|beh-hmah လဲ|léh', { extra: 'လား|láh' }),
          build('The house is big', 'အိမ်|ayn ကြီး|jée တယ်|deh'),
          build('The room isn’t small', 'အခန်း|uh-hkáhn မ|muh သေး|tháy ဘူး|bóo', { extra: 'တယ်|deh' }),
        ],
      },
      {
        id: '11-2', bit: 31, title: 'Table, chair, bed',
        words: [120, 121, 122], letters: [],
        note: {
          title: 'မှာ marks the place',
          pattern: 'Place, မှာ, ရှိတယ်',
          body: 'မှာ goes after the place and covers “in”, “at” and “on”. You already know it from ဘယ်မှာ, “where”.',
          parts: [
            { my: 'အိမ်', say: 'ayn', en: 'house, home' },
            { my: 'မှာ', say: 'hmah', en: 'in, at, on' },
            { my: 'ရှိတယ်', say: 'shẹe-deh', en: 'there is, is there' },
          ],
        },
        builds: [
          build('Mother is at home', 'အမေ|uh-may အိမ်|ayn မှာ|hmah ရှိ|shẹe တယ်|deh', { also: [[1, 2, 0, 3, 4]] }),
          build('There’s a bed in the room', 'အခန်း|uh-hkáhn မှာ|hmah ခုတင်|guh-din ရှိ|shẹe တယ်|deh', { also: [[2, 0, 1, 3, 4]] }),
          build('There isn’t a chair', 'ကုလားထိုင်|kuh-luh-htain မ|muh ရှိ|shẹe ဘူး|bóo', { extra: 'မှာ|hmah' }),
        ],
      },
      {
        id: '11-3', bit: 32, title: 'Kitchen and bathroom',
        words: [123, 124, 125], letters: [],
        note: {
          title: 'On, inside and under',
          pattern: 'Thing, position, မှာ',
          body: 'Put the position after the thing, then add မှာ. “On the table” comes out as “table, top, at”.',
          parts: [
            { my: 'ပေါ်', say: 'baw', en: 'on, top' },
            { my: 'ထဲ', say: 'déh', en: 'inside' },
            { my: 'အောက်', say: 'ow’', en: 'under' },
            { my: 'မှာ', say: 'hmah', en: 'in, at, on' },
          ],
        },
        builds: [
          build('There’s water on the table', 'စားပွဲ|zuh-bwéh ပေါ်|baw မှာ|hmah ရေ|yay ရှိ|shẹe တယ်|deh', { also: [[3, 0, 1, 2, 4, 5]] }),
          build('The dog is under the bed', 'ခွေး|hkwáy ခုတင်|guh-din အောက်|ow’ မှာ|hmah ရှိ|shẹe တယ်|deh', { also: [[1, 2, 3, 0, 4, 5]] }),
          build('Father is in the kitchen', 'အဖေ|uh-hpay မီးဖိုချောင်|mée-boh-jown ထဲ|déh မှာ|hmah ရှိ|shẹe တယ်|deh', { also: [[1, 2, 3, 0, 4, 5]] }),
        ],
        dialogue: [
          { who: 'A', my: 'အဖေဘယ်မှာလဲ', say: 'uh-hpay beh-hmah-léh', en: 'Where’s Father?' },
          { who: 'B', my: 'မီးဖိုချောင်ထဲမှာရှိတယ်', say: 'mée-boh-jown-déh-hmah shẹe-deh', en: 'He’s in the kitchen' },
          { who: 'A', my: 'ခွေးဘယ်မှာလဲ', say: 'hkwáy beh-hmah-léh', en: 'Where’s the dog?' },
          { who: 'B', my: 'စားပွဲအောက်မှာရှိတယ်', say: 'zuh-bwéh-ow’-hmah shẹe-deh', en: 'It’s under the table' },
        ],
      },
    ],
  },
  {
    id: 12,
    title: 'Getting around',
    can: 'I can say where I’m going, where I come from and how I travel.',
    task: 'Say in Burmese where you come from, and how you will travel to the next place you visit.',
    lessons: [
      {
        id: '12-1', bit: 33, title: 'Car, train, boat',
        words: [126, 127, 128, 129], letters: [],
        note: {
          title: 'နဲ့ also says how you travel',
          pattern: 'Vehicle, နဲ့, action',
          body: 'You know နဲ့ as “with”. Going “with a train” is how Burmese says “by train”.',
          parts: [
            { my: 'ရထား', say: 'yuh-htáh', en: 'train' },
            { my: 'နဲ့', say: 'nẹh', en: 'by, with' },
            { my: 'သွားမယ်', say: 'thwáh-meh', en: 'will go' },
          ],
        },
        builds: [
          build('I’ll go by train', 'ရထား|yuh-htáh နဲ့|nẹh သွား|thwáh မယ်|meh', { extra: 'တယ်|deh' }),
          build('I want to go by boat', 'လှေ|hlay နဲ့|nẹh သွား|thwáh ချင်|jin တယ်|deh'),
          build('I don’t go by car', 'ကား|káh နဲ့|nẹh မ|muh သွား|thwáh ဘူး|bóo', { extra: 'တယ်|deh' }),
        ],
      },
      {
        id: '12-2', bit: 34, title: 'Station and city',
        words: [130, 131, 132], letters: [],
        note: {
          title: 'ကို points where you’re going',
          pattern: 'Place, ကို, go',
          body: 'ကို comes after the place, not before it. English says “to Yangon”. Burmese says “Yangon to”.',
          parts: [
            { my: 'ရန်ကုန်', say: 'yahn-gohn', en: 'Yangon' },
            { my: 'ကို', say: 'goh', en: 'to' },
            { my: 'သွားမယ်', say: 'thwáh-meh', en: 'will go' },
          ],
        },
        builds: [
          build('I’ll go to Yangon', 'ရန်ကုန်|yahn-gohn ကို|goh သွား|thwáh မယ်|meh', { extra: 'နဲ့|nẹh' }),
          build('I want to go to the station', 'ဘူတာ|boo-dah ကို|goh သွား|thwáh ချင်|jin တယ်|deh'),
          build('I’ll go to the city tomorrow', 'မနက်ဖြန်|muh-neh’-hpyahn မြို့|myọh ကို|goh သွား|thwáh မယ်|meh', { also: [[1, 2, 0, 3, 4]] }),
        ],
      },
      {
        id: '12-3', bit: 35, title: 'Ticket, bag, road',
        words: [133, 134, 135], letters: [],
        note: {
          title: 'က points where you came from',
          pattern: 'Place, က, come',
          body: 'က is the partner of ကို. It also goes after the place.',
          parts: [
            { my: 'ဘယ်', say: 'beh', en: 'where, which' },
            { my: 'က', say: 'gạh', en: 'from' },
            { my: 'လာ', say: 'lah', en: 'come' },
            { my: 'လဲ', say: 'léh', en: 'question ending' },
          ],
        },
        builds: [
          build('Where do you come from?', 'ဘယ်|beh က|gạh လာ|lah လဲ|léh', { extra: 'ကို|goh' }),
          build('I come from Yangon', 'ရန်ကုန်|yahn-gohn က|gạh လာ|lah တယ်|deh', { extra: 'ကို|goh' }),
          build('Do you have a ticket?', 'လက်မှတ်|leh’-hma’ ရှိ|shẹe လား|láh', { extra: 'လဲ|léh' }),
        ],
        dialogue: [
          { who: 'A', my: 'ဘယ်ကလာလဲ', say: 'beh-gạh lah-léh', en: 'Where do you come from?' },
          { who: 'B', my: 'ရန်ကုန်ကလာတယ်', say: 'yahn-gohn-gạh lah-deh', en: 'I come from Yangon' },
          { who: 'A', my: 'လက်မှတ်ရှိလား', say: 'leh’-hma’ shẹe-láh', en: 'Do you have a ticket?' },
          { who: 'B', my: 'ရှိတယ်', say: 'shẹe-deh', en: 'I do' },
        ],
      },
    ],
  },
  {
    id: 13,
    title: 'Daily life',
    can: 'I can say what I’m doing, what I’ve done and what I haven’t done yet.',
    task: 'Say in Burmese two things you have finished today and one you haven’t done yet.',
    lessons: [
      {
        id: '13-1', bit: 36, title: 'Morning routine',
        words: [136, 137, 138, 139], letters: [],
        note: {
          title: 'နေ shows it’s happening now',
          pattern: 'Action, နေတယ်',
          body: 'Put နေ before the ending for something going on right now. You met it in သောက်နေတယ်, “is drinking”.',
          parts: [
            { my: 'ချက်', say: 'cheh’', en: 'cook' },
            { my: 'နေ', say: 'nay', en: 'in the middle of' },
            { my: 'တယ်', say: 'deh', en: 'statement ending' },
          ],
        },
        builds: [
          build('Mother is cooking', 'အမေ|uh-may ချက်|cheh’ နေ|nay တယ်|deh', { extra: 'မယ်|meh' }),
          build('The child is having a bath', 'ကလေး|hkuh-láy ရေချိုး|yay-chóh နေ|nay တယ်|deh'),
          build('I’ll brush my teeth now', 'အခု|uh-hkọo သွားတိုက်|thwáh-tai’ မယ်|meh', { extra: 'နေ|nay' }),
        ],
      },
      {
        id: '13-2', bit: 37, title: 'Work and rest',
        words: [140, 141, 142], letters: [],
        note: {
          title: 'ပြီးပြီ means it’s done',
          pattern: 'Action, ပြီးပြီ',
          body: 'Add ပြီးပြီ for something already finished. စားပြီးပြီလား, “have you eaten?”, is also a friendly way to say hello.',
          parts: [
            { my: 'စား', say: 'sáh', en: 'eat' },
            { my: 'ပြီး', say: 'pée', en: 'finish' },
            { my: 'ပြီ', say: 'bee', en: 'by now' },
          ],
        },
        builds: [
          build('Have you eaten?', 'စား|sáh ပြီး|pée ပြီ|bee လား|láh', { extra: 'တယ်|deh' }),
          build('I’ve already bathed', 'ရေချိုး|yay-chóh ပြီး|pée ပြီ|bee', { extra: 'မယ်|meh' }),
          build('Mother has already cooked', 'အမေ|uh-may ချက်|cheh’ ပြီး|pée ပြီ|bee', { extra: 'နေ|nay' }),
        ],
      },
      {
        id: '13-3', bit: 38, title: 'Read, write, watch',
        words: [143, 144, 145], letters: [],
        note: {
          title: 'သေး makes it “not yet”',
          pattern: 'မ, action, သေးဘူး',
          body: 'Slip သေး in before ဘူး and “not” becomes “not yet”. It’s spelled like သေး, “small”, but it’s a different word.',
          parts: [
            { my: 'မ', say: 'muh', en: 'not' },
            { my: 'ဖတ်', say: 'hpa’', en: 'read' },
            { my: 'သေး', say: 'tháy', en: 'yet' },
            { my: 'ဘူး', say: 'bóo', en: 'closes “not”' },
          ],
        },
        builds: [
          build('I haven’t eaten yet', 'မ|muh စား|sáh သေး|tháy ဘူး|bóo', { extra: 'ပြီ|bee' }),
          build('I haven’t read it yet', 'မ|muh ဖတ်|hpa’ သေး|tháy ဘူး|bóo'),
          build('My older brother hasn’t gone back yet', 'အစ်ကို|uh-koh မ|muh ပြန်|pyahn သေး|tháy ဘူး|bóo', { extra: 'တယ်|deh' }),
        ],
        dialogue: [
          { who: 'A', my: 'စားပြီးပြီလား', say: 'sáh-pée-bee-láh', en: 'Have you eaten?' },
          { who: 'B', my: 'မစားသေးဘူး', say: 'muh-sáh-tháy-bóo', en: 'Not yet' },
          { who: 'A', my: 'ဘာစားချင်လဲ', say: 'bah sáh-jin-léh', en: 'What do you want to eat?' },
          { who: 'B', my: 'ခေါက်ဆွဲစားချင်တယ်', say: 'hkow’-hswéh sáh-jin-deh', en: 'I want to eat noodles' },
        ],
      },
    ],
  },
  {
    id: 14,
    title: 'Clothes and shopping',
    can: 'I can shop for clothes and compare two things.',
    task: 'Pick two things you own and say in Burmese which is bigger and which is better.',
    lessons: [
      {
        id: '14-1', bit: 39, title: 'Things to wear',
        words: [146, 147, 148, 149], letters: [],
        note: {
          title: 'Clothes have their own counting word',
          pattern: 'Clothes, number, ထည်',
          body: 'Glasses of water use ခွက် and people use ယောက်. Pieces of clothing use ထည်. Shoes and trousers have different ones, so leave those for later.',
          parts: [
            { my: 'လုံချည်', say: 'lohn-jee', en: 'longyi' },
            { my: 'နှစ်', say: 'hnuh', en: 'two' },
            { my: 'ထည်', say: 'hteh', en: 'counting word for clothes' },
          ],
        },
        builds: [
          build('Two shirts, please', 'အင်္ကျီ|ín-jee နှစ်|hnuh ထည်|hteh ပေး|páy ပါ|bah'),
          build('How much is one longyi?', 'လုံချည်|lohn-jee တစ်|tuh ထည်|hteh ဘယ်လောက်|beh-low’ လဲ|léh', { extra: 'လား|láh' }),
          build('Do you have shoes?', 'ဖိနပ်|hpuh-na’ ရှိ|shẹe လား|láh', { extra: 'လဲ|léh' }),
        ],
      },
      {
        id: '14-2', bit: 40, title: 'Cheap or expensive?',
        words: [150, 151, 152], letters: [],
        note: {
          title: 'ပို means “more”',
          pattern: 'ပို, describing word',
          body: 'There’s no “bigger” or “better” to memorise. Put ပို before “big” or “good”.',
          parts: [
            { my: 'ဒါ', say: 'dah', en: 'this' },
            { my: 'ပို', say: 'poh', en: 'more' },
            { my: 'ကြီး', say: 'jée', en: 'big' },
            { my: 'တယ်', say: 'deh', en: 'statement ending' },
          ],
        },
        builds: [
          build('This is bigger', 'ဒါ|dah ပို|poh ကြီး|jée တယ်|deh', { extra: 'ဘူး|bóo' }),
          build('This shop is better', 'ဒီ|dee ဆိုင်|hsain ပို|poh ကောင်း|kówn တယ်|deh'),
          build('Is this smaller?', 'ဒါ|dah ပို|poh သေး|tháy လား|láh', { extra: 'တယ်|deh' }),
        ],
      },
      {
        id: '14-3', bit: 41, title: 'Blue, yellow, green',
        words: [153, 154, 155], letters: [],
        note: {
          title: 'ထက် means “than”',
          pattern: 'Thing, ထက်, ပို, describing word',
          body: 'ထက် comes after the thing you compare with. “Bigger than this” comes out as “this, than, more, big”.',
          parts: [
            { my: 'ဒါ', say: 'dah', en: 'this' },
            { my: 'ထက်', say: 'hteh’', en: 'than' },
            { my: 'ပို', say: 'poh', en: 'more' },
            { my: 'ကြီး', say: 'jée', en: 'big' },
          ],
        },
        builds: [
          build('Is it bigger than this?', 'ဒါ|dah ထက်|hteh’ ပို|poh ကြီး|jée လား|láh', { extra: 'တယ်|deh' }),
          build('It’s smaller than this', 'ဒါ|dah ထက်|hteh’ ပို|poh သေး|tháy တယ်|deh'),
          build('It’s better than chicken', 'ကြက်သား|jeh’-tháh ထက်|hteh’ ပို|poh ကောင်း|kówn တယ်|deh', { extra: 'နဲ့|nẹh' }),
        ],
        dialogue: [
          { who: 'A', my: 'ဒီဖိနပ်ဈေးကြီးတယ်', say: 'dee hpuh-na’ záy-jée-deh', en: 'These shoes are expensive' },
          { who: 'B', my: 'ဒါဈေးပိုပေါတယ်', say: 'dah záy poh-páw-deh', en: 'These are cheaper' },
          { who: 'A', my: 'အပြာရှိလား', say: 'uh-pyah shẹe-láh', en: 'Do you have blue?' },
          { who: 'B', my: 'ရှိတယ်', say: 'shẹe-deh', en: 'We do' },
        ],
      },
    ],
  },
  {
    id: 15,
    title: 'Days and time',
    can: 'I can say which day, what time and how often.',
    task: 'Say in Burmese one thing you do every day and the time you do it.',
    lessons: [
      {
        id: '15-1', bit: 42, title: 'Monday to Thursday',
        words: [156, 157, 158, 159], letters: [],
        note: {
          title: 'The time comes first',
          pattern: 'Time, then everything else',
          body: 'Start with when, then say the rest. After the name of a day, add နေ့, “day”.',
          parts: [
            { my: 'ကြာသပတေး', say: 'jah-thuh-puh-dáy', en: 'Thursday' },
            { my: 'နေ့', say: 'nạy', en: 'day' },
            { my: 'သွားမယ်', say: 'thwáh-meh', en: 'will go' },
          ],
        },
        builds: [
          build('I’ll go on Thursday', 'ကြာသပတေး|jah-thuh-puh-dáy နေ့|nạy သွား|thwáh မယ်|meh', { extra: 'တယ်|deh' }),
          build('I have work tomorrow', 'မနက်ဖြန်|muh-neh’-hpyahn အလုပ်|uh-loh’ ရှိ|shẹe တယ်|deh'),
          build('There’s no work on Tuesday', 'အင်္ဂါ|in-gah နေ့|nạy အလုပ်|uh-loh’ မ|muh ရှိ|shẹe ဘူး|bóo'),
        ],
      },
      {
        id: '15-2', bit: 43, title: 'Friday to Sunday',
        words: [160, 161, 162], letters: [],
        note: {
          title: 'တိုင်း means “every”',
          pattern: 'Time, တိုင်း',
          body: 'English puts “every” before the day. Burmese puts တိုင်း after it.',
          parts: [
            { my: 'နေ့', say: 'nạy', en: 'day' },
            { my: 'တိုင်း', say: 'dáin', en: 'every' },
          ],
        },
        builds: [
          build('I read every day', 'နေ့|nạy တိုင်း|dáin ဖတ်|hpa’ တယ်|teh', { extra: 'မယ်|meh' }),
          build('I bathe every morning', 'မနက်|muh-neh’ တိုင်း|táin ရေချိုး|yay-chóh တယ်|deh'),
          build('I go to the market every Saturday', 'စနေ|suh-nay နေ့|nạy တိုင်း|dáin ဈေး|záy သွား|thwáh တယ်|deh'),
        ],
      },
      {
        id: '15-3', bit: 44, title: 'What time is it?',
        words: [163, 164, 165], letters: [],
        note: {
          title: 'Number, နာရီ, မှာ',
          pattern: 'Number, နာရီ, မှာ',
          body: 'Put the number before နာရီ for “o’clock”. Then မှာ, the “at” you use for places, works for times too.',
          parts: [
            { my: 'သုံး', say: 'thóhn', en: 'three' },
            { my: 'နာရီ', say: 'nah-yee', en: 'o’clock' },
            { my: 'မှာ', say: 'hmah', en: 'at' },
            { my: 'ဘယ်နှ', say: 'beh-hnạh', en: 'how many' },
          ],
        },
        builds: [
          build('I’ll come at three o’clock', 'သုံး|thóhn နာရီ|nah-yee မှာ|hmah လာ|lah မယ်|meh', { extra: 'က|gạh' }),
          build('What time is it?', 'ဘယ်နှ|beh-hnạh နာရီ|nah-yee လဲ|léh', { extra: 'လား|láh' }),
          build('I get up at six o’clock', 'ခြောက်|chow’ နာရီ|nah-yee မှာ|hmah ထ|htạh တယ်|deh'),
        ],
        dialogue: [
          { who: 'A', my: 'ဘယ်နှနာရီလဲ', say: 'beh-hnạh-nah-yee-léh', en: 'What time is it?' },
          { who: 'B', my: 'ခြောက်နာရီ', say: 'chow’-nah-yee', en: 'Six o’clock' },
          { who: 'A', my: 'ရှစ်နာရီမှာသွားမယ်', say: 'shi’-nah-yee-hmah thwáh-meh', en: 'I’ll go at eight o’clock' },
          { who: 'B', my: 'ဟုတ်ကဲ့', say: 'hoh’-kẹh', en: 'Yes' },
        ],
      },
    ],
  },
  {
    id: 16,
    title: 'Body and health',
    can: 'I can say what hurts and what I have to do.',
    task: 'Pretend you’re at a clinic. Say in Burmese what hurts, then what you have to do.',
    lessons: [
      {
        id: '16-1', bit: 45, title: 'Where does it hurt?',
        words: [166, 167, 168, 169], letters: [],
        note: {
          title: 'Name the part, then say it hurts',
          pattern: 'Body part, နာတယ်',
          body: 'နာ works for most of the body. A headache is different: people say the head “bites”.',
          parts: [
            { my: 'လက်', say: 'leh’', en: 'hand' },
            { my: 'နာတယ်', say: 'nah-deh', en: 'hurts' },
            { my: 'ကိုက်', say: 'kai’', en: 'bite, ache' },
          ],
        },
        builds: [
          build('My hand hurts', 'လက်|leh’ နာ|nah တယ်|deh', { extra: 'မယ်|meh' }),
          build('Does your leg hurt?', 'ခြေထောက်|chay-dow’ နာ|nah လား|láh', { extra: 'လဲ|léh' }),
          build('I have a headache', 'ခေါင်း|gówn ကိုက်|kai’ တယ်|teh', { extra: 'ဘူး|bóo' }),
        ],
      },
      {
        id: '16-2', bit: 46, title: 'Taking medicine',
        words: [170, 171, 172], letters: [],
        note: {
          title: 'ရမယ် means “have to”',
          pattern: 'Action, ရမယ်',
          body: 'Slip ရ in before မယ် and “will” becomes “have to”. Burmese says you “drink” medicine, even a tablet.',
          parts: [
            { my: 'ဆေး', say: 'hsáy', en: 'medicine' },
            { my: 'သောက်', say: 'thow’', en: 'drink, take' },
            { my: 'ရ', say: 'yạh', en: 'have to' },
            { my: 'မယ်', say: 'meh', en: 'will' },
          ],
        },
        builds: [
          build('I have to take medicine', 'ဆေး|hsáy သောက်|thow’ ရ|yạh မယ်|meh', { extra: 'တယ်|deh' }),
          build('I have to rest', 'အနားယူ|uh-náh-yoo ရ|yạh မယ်|meh', { extra: 'ဘူး|bóo' }),
          build('I have to go to hospital', 'ဆေးရုံ|hsáy-yohn ကို|goh သွား|thwáh ရ|yạh မယ်|meh'),
        ],
      },
      {
        id: '16-3', bit: 47, title: 'Fever and cough',
        words: [173, 174, 175], letters: [],
        note: {
          title: 'မ and ရဘူး mean “not allowed”',
          pattern: 'မ, action, ရဘူး',
          body: 'Wrap the action in မ and ရဘူး to say someone mustn’t or can’t do it. And look twice at သွား: it means “tooth” as well as “go”.',
          parts: [
            { my: 'မ', say: 'muh', en: 'not' },
            { my: 'သွား', say: 'thwáh', en: 'go' },
            { my: 'ရ', say: 'yạh', en: 'be allowed' },
            { my: 'ဘူး', say: 'bóo', en: 'closes “not”' },
          ],
        },
        builds: [
          build('You mustn’t go', 'မ|muh သွား|thwáh ရ|yạh ဘူး|bóo', { extra: 'မယ်|meh' }),
          build('You mustn’t eat now', 'အခု|uh-hkọo မ|muh စား|sáh ရ|yạh ဘူး|bóo'),
          build('I have a fever now', 'အခု|uh-hkọo ဖျား|hpyáh နေ|nay တယ်|deh', { extra: 'မယ်|meh' }),
        ],
        dialogue: [
          { who: 'A', my: 'နေကောင်းလား', say: 'nay-kówn-láh', en: 'How are you?' },
          { who: 'B', my: 'နေမကောင်းဘူး', say: 'nay-muh-kówn-bóo', en: 'I’m not well' },
          { who: 'B', my: 'ဖျားနေတယ်', say: 'hpyáh-nay-deh', en: 'I have a fever' },
          { who: 'A', my: 'ဆေးသောက်ရမယ်', say: 'hsáy thow’-yạh-meh', en: 'You have to take medicine' },
        ],
      },
    ],
  },
  {
    id: 17,
    title: 'School and hobbies',
    can: 'I can say what I know how to do and what I can do.',
    task: 'Say in Burmese two things you know how to do and one you want to learn.',
    lessons: [
      {
        id: '17-1', bit: 48, title: 'Books and films',
        words: [176, 177, 178, 179], letters: [],
        note: {
          title: 'The action comes last',
          pattern: 'Thing, action, ending',
          body: 'English says “read a book”. Burmese says “book, read”. You’ve been doing this since ရေသောက်, “water, drink”.',
          parts: [
            { my: 'စာအုပ်', say: 'sah-oh’', en: 'book' },
            { my: 'ဖတ်', say: 'hpa’', en: 'read' },
            { my: 'တယ်', say: 'teh', en: 'statement ending' },
          ],
        },
        builds: [
          build('I’m reading a book', 'စာအုပ်|sah-oh’ ဖတ်|hpa’ နေ|nay တယ်|deh', { extra: 'မယ်|meh' }),
          build('I want to watch a film', 'ရုပ်ရှင်|yoh’-shin ကြည့်|jẹe ချင်|jin တယ်|deh'),
          build('The student goes to school', 'ကျောင်းသား|jówn-tháh ကျောင်း|jówn ကို|goh သွား|thwáh တယ်|deh', { extra: 'က|gạh' }),
        ],
      },
      {
        id: '17-2', bit: 49, title: 'Speaking Burmese',
        words: [180, 181, 182], letters: [],
        note: {
          title: 'တတ် is for skills you’ve learned',
          pattern: 'Action, တတ်တယ်',
          body: 'Use တတ် when you know how to do something because you learned it, such as speaking a language.',
          parts: [
            { my: 'ပြော', say: 'pyáw', en: 'speak' },
            { my: 'တတ်', say: 'da’', en: 'know how to' },
            { my: 'တယ်', say: 'teh', en: 'statement ending' },
          ],
        },
        builds: [
          build('Do you speak Burmese?', 'မြန်မာစကား|myuh-mah-zuh-gáh ပြော|pyáw တတ်|da’ လား|láh', { extra: 'လဲ|léh' }),
          build('I can speak Burmese', 'မြန်မာစကား|myuh-mah-zuh-gáh ပြော|pyáw တတ်|da’ တယ်|teh'),
          build('I can’t speak Burmese', 'မြန်မာစကား|myuh-mah-zuh-gáh မ|muh ပြော|pyáw တတ်|da’ ဘူး|bóo', { extra: 'တယ်|teh' }),
        ],
      },
      {
        id: '17-3', bit: 50, title: 'Playing and swimming',
        words: [183, 184, 185], letters: [],
        note: {
          title: 'နိုင် is for “able to”',
          pattern: 'Action, နိုင်တယ်',
          body: 'တတ် is about skill. နိုင် is about whether it’s possible: you’re free, strong enough or nothing is in the way.',
          parts: [
            { my: 'ကူညီ', say: 'koo-nyee', en: 'help' },
            { my: 'နိုင်', say: 'nain', en: 'be able to' },
            { my: 'လား', say: 'láh', en: 'question ending' },
          ],
        },
        builds: [
          build('Can you help?', 'ကူညီ|koo-nyee နိုင်|nain လား|láh', { extra: 'လဲ|léh' }),
          build('I can’t come tomorrow', 'မနက်ဖြန်|muh-neh’-hpyahn မ|muh လာ|lah နိုင်|nain ဘူး|bóo', { extra: 'မယ်|meh' }),
          build('I want to play football', 'ဘောလုံး|báw-lóhn ကစား|guh-záh ချင်|jin တယ်|deh'),
        ],
        dialogue: [
          { who: 'A', my: 'ရေကူးတတ်လား', say: 'yay-kóo-da’-láh', en: 'Do you know how to swim?' },
          { who: 'B', my: 'ရေမကူးတတ်ဘူး', say: 'yay-muh-kóo-da’-bóo', en: 'I don’t know how to swim' },
          { who: 'B', my: 'သင်ချင်တယ်', say: 'thin-jin-deh', en: 'I want to learn' },
          { who: 'A', my: 'မနက်ဖြန်လာနိုင်လား', say: 'muh-neh’-hpyahn lah-nain-láh', en: 'Can you come tomorrow?' },
        ],
      },
    ],
  },
  {
    id: 18,
    title: 'Weather and nature',
    can: 'I can talk about the weather, and use “if” and “because”.',
    task: 'Look outside. Say in Burmese what the weather is like, and what you’ll do if it rains.',
    lessons: [
      {
        id: '18-1', bit: 51, title: 'Sun, rain, wind',
        words: [186, 187, 188, 189], letters: [],
        note: {
          title: 'Hot and cold still work',
          body: 'You can already describe the weather with ပူ, အေး and ကောင်း. And နေ, “sun”, is spelled like the နေ in နေကောင်းလား.',
        },
        builds: [
          build('It’s hot today', 'ဒီနေ့|dee-nạy ပူ|poo တယ်|deh', { extra: 'မယ်|meh' }),
          build('It’ll be cold tomorrow', 'မနက်ဖြန်|muh-neh’-hpyahn အေး|áy မယ်|meh', { extra: 'တယ်|deh' }),
          build('The weather isn’t good', 'ရာသီဥတု|yah-thee-ọo-dọo မ|muh ကောင်း|kówn ဘူး|bóo'),
        ],
      },
      {
        id: '18-2', bit: 52, title: 'If it rains',
        words: [190, 191, 192], letters: [],
        note: {
          title: 'ရင် means “if”',
          pattern: 'Condition, ရင်, result',
          body: 'English starts with “if”. Burmese puts ရင် at the end of the “if” part, then says what happens.',
          parts: [
            { my: 'မိုးရွာ', say: 'móh-ywah', en: 'rain' },
            { my: 'ရင်', say: 'yin', en: 'if' },
            { my: 'ထီး', say: 'htée', en: 'umbrella' },
            { my: 'ယူ', say: 'yoo', en: 'take' },
          ],
        },
        builds: [
          build('If it rains, I won’t go', 'မိုးရွာ|móh-ywah ရင်|yin မ|muh သွား|thwáh ဘူး|bóo', { extra: 'မယ်|meh' }),
          build('If it rains, I’ll take an umbrella', 'မိုးရွာ|móh-ywah ရင်|yin ထီး|htée ယူ|yoo မယ်|meh'),
          build('If it’s hot, I’ll swim', 'ပူ|poo ရင်|yin ရေကူး|yay-kóo မယ်|meh', { extra: 'နဲ့|nẹh' }),
        ],
      },
      {
        id: '18-3', bit: 53, title: 'Sea, mountain, river',
        words: [193, 194, 195], letters: [],
        note: {
          title: 'လို့ means “because”',
          pattern: 'Reason, လို့, result',
          body: 'လို့ works just like ရင်. It ends the reason, and the result comes after.',
          parts: [
            { my: 'မိုးရွာ', say: 'móh-ywah', en: 'rain' },
            { my: 'လို့', say: 'lọh', en: 'because' },
            { my: 'မသွားဘူး', say: 'muh-thwáh-bóo', en: 'don’t go' },
          ],
        },
        builds: [
          build('Because it’s raining, I’m not going', 'မိုးရွာ|móh-ywah လို့|lọh မ|muh သွား|thwáh ဘူး|bóo', { extra: 'ရင်|yin' }),
          build('Because it’s hot, I’m drinking water', 'ပူ|poo လို့|lọh ရေ|yay သောက်|thow’ နေ|nay တယ်|deh'),
          build('I want to go to the sea', 'ပင်လယ်|pin-leh ကို|goh သွား|thwáh ချင်|jin တယ်|deh', { extra: 'က|gạh' }),
        ],
        dialogue: [
          { who: 'A', my: 'ပင်လယ်ကိုသွားချင်လား', say: 'pin-leh-goh thwáh-jin-láh', en: 'Do you want to go to the sea?' },
          { who: 'B', my: 'မိုးရွာနေတယ်', say: 'móh-ywah-nay-deh', en: 'It’s raining' },
          { who: 'A', my: 'မိုးမရွာရင်သွားမယ်', say: 'móh-muh-ywah-yin thwáh-meh', en: 'If it doesn’t rain, I’ll go' },
          { who: 'B', my: 'ကောင်းတယ်', say: 'kówn-deh', en: 'Good' },
        ],
      },
    ],
  },
];
