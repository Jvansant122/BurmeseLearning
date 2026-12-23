/**
 * Every word and phrase the site teaches.
 *
 * `n` is the item's permanent slot in the saved-progress cookie. Never change,
 * reuse or renumber one: add new words with the next free number (see the
 * README). Position in this file does not matter.
 *
 * `say` is an English-style pronunciation. It does not show tone.
 * `check: true` marks a phrase not confirmed in a reliable source.
 */
export interface Word {
  n: number;
  my: string;
  say: string;
  en: string;
  digit?: string;
  check?: boolean;
}

export const words: Word[] = [
  // Unit 1: Greet and thank
  { n: 0, my: 'မင်္ဂလာပါ', say: 'min-guh-lah-bah', en: 'Hello' },
  { n: 1, my: 'နေကောင်းလား', say: 'nay-kown-lah', en: 'How are you?' },
  { n: 2, my: 'နေကောင်းပါတယ်', say: 'nay-kown-bah-deh', en: 'I’m well', check: true },
  { n: 3, my: 'နေမကောင်းဘူး', say: 'nay-muh-kown-boo', en: 'I’m not well' },
  { n: 4, my: 'ကျေးဇူးတင်ပါတယ်', say: 'jay-zoo-tin-bah-deh', en: 'Thank you' },
  { n: 5, my: 'ရပါတယ်', say: 'yah-bah-deh', en: 'That’s fine' },
  { n: 6, my: 'ဟုတ်ကဲ့', say: 'hoh’-keh', en: 'Yes' },
  { n: 7, my: 'မဟုတ်ဘူး', say: 'muh-hoh’-boo', en: 'No' },
  { n: 8, my: 'ခွင့်ပြုပါ', say: 'hkwin-pyoo-bah', en: 'Excuse me' },
  // Unit 2: Introduce yourself
  { n: 9, my: 'ကျွန်တော်', say: 'juh-naw', en: 'I (a man speaking)' },
  { n: 10, my: 'ကျွန်မ', say: 'juh-mah', en: 'I (a woman speaking)' },
  { n: 11, my: 'ခင်ဗျား', say: 'hkuh-myah', en: 'You (a man speaking)' },
  { n: 12, my: 'ရှင်', say: 'shin', en: 'You (a woman speaking)' },
  { n: 13, my: 'နာမည်', say: 'nahn-meh', en: 'Name', check: true },
  { n: 14, my: 'နာမည်ဘယ်လိုခေါ်လဲ', say: 'nahn-meh beh-loh hkaw-leh', en: 'What’s your name?', check: true },
  { n: 15, my: 'ဘယ်သူ', say: 'buh-thoo', en: 'Who' },
  { n: 16, my: 'အမေ', say: 'uh-may', en: 'Mother' },
  { n: 17, my: 'အဖေ', say: 'uh-hpay', en: 'Father' },
  { n: 18, my: 'ကလေး', say: 'hkuh-lay', en: 'Child' },
  { n: 19, my: 'လူ', say: 'loo', en: 'Person' },
  { n: 20, my: 'ယောက်ျား', say: 'yow’-jah', en: 'Man' },
  { n: 21, my: 'မိန်းမ', say: 'mayn-mah', en: 'Woman' },
  // Unit 3: Ask what something is
  { n: 22, my: 'ဒါ', say: 'dah', en: 'This, that' },
  { n: 23, my: 'ဘာ', say: 'bah', en: 'What' },
  { n: 24, my: 'ဒါဘာလဲ', say: 'dah bah-leh', en: 'What’s this?', check: true },
  { n: 25, my: 'ရေ', say: 'yay', en: 'Water' },
  { n: 26, my: 'ထမင်း', say: 'htuh-min', en: 'Rice' },
  { n: 27, my: 'လက်ဖက်ရည်', say: 'luh-hpeh’-yay', en: 'Tea' },
  { n: 28, my: 'ငါး', say: 'ngah', en: 'Fish' },
  { n: 29, my: 'သစ်သီး', say: 'thi’-thee', en: 'Fruit' },
  { n: 30, my: 'ခွေး', say: 'hkway', en: 'Dog' },
  { n: 31, my: 'သစ်ပင်', say: 'thi’-pin', en: 'Tree' },
  { n: 32, my: 'ဆရာ', say: 'hsuh-yah', en: 'Teacher (a man)' },
  { n: 33, my: 'ဆရာမ', say: 'hsuh-yah-mah', en: 'Teacher (a woman)' },
  // Unit 4: Count to ten
  { n: 34, my: 'တစ်', say: 'ti’', en: 'One', digit: '၁' },
  { n: 35, my: 'နှစ်', say: 'hni’', en: 'Two', digit: '၂' },
  { n: 36, my: 'သုံး', say: 'thohn', en: 'Three', digit: '၃' },
  { n: 37, my: 'လေး', say: 'lay', en: 'Four', digit: '၄' },
  { n: 38, my: 'ငါး', say: 'ngah', en: 'Five', digit: '၅' },
  { n: 39, my: 'ခြောက်', say: 'chow’', en: 'Six', digit: '၆' },
  { n: 40, my: 'ခုနစ်', say: 'hkoon-hni’', en: 'Seven', digit: '၇' },
  { n: 41, my: 'ရှစ်', say: 'shi’', en: 'Eight', digit: '၈' },
  { n: 42, my: 'ကိုး', say: 'koh', en: 'Nine', digit: '၉' },
  { n: 43, my: 'တစ်ဆယ်', say: 'tuh-hseh', en: 'Ten', digit: '၁၀' },
  { n: 44, my: 'နေ့', say: 'nay', en: 'Day' },
  { n: 45, my: 'ည', say: 'nyah', en: 'Night' },
  { n: 46, my: 'နှစ်', say: 'hni’', en: 'Year' },
  // Unit 5: Eat, drink, want and refuse
  { n: 47, my: 'စားတယ်', say: 'sah-deh', en: 'Eat' },
  { n: 48, my: 'စားမယ်', say: 'sah-meh', en: 'Will eat' },
  { n: 49, my: 'မစားဘူး', say: 'muh-sah-boo', en: 'Don’t eat' },
  { n: 50, my: 'စားချင်တယ်', say: 'sah-jin-deh', en: 'Want to eat' },
  { n: 51, my: 'သောက်လား', say: 'thow’-lah', en: 'Do you drink?' },
  { n: 52, my: 'သောက်နေတယ်', say: 'thow’-nay-deh', en: 'Is drinking' },
  { n: 53, my: 'ရှိတယ်', say: 'shee-deh', en: 'There is, have' },
  { n: 54, my: 'ကောင်း', say: 'kown', en: 'Good' },
  { n: 55, my: 'ပူ', say: 'poo', en: 'Hot' },
  { n: 56, my: 'အေး', say: 'ay', en: 'Cold' },
  { n: 57, my: 'အိပ်', say: 'ay’', en: 'Sleep' },
  // Unit 6: Ask prices and count things
  { n: 58, my: 'ဘယ်လောက်လဲ', say: 'beh-low’-leh', en: 'How much?' },
  { n: 59, my: 'ကျပ်', say: 'ja’', en: 'Kyat (the currency)' },
  { n: 60, my: 'ဈေး', say: 'zay', en: 'Market' },
  { n: 61, my: 'ငွေ', say: 'ngway', en: 'Money' },
  { n: 62, my: 'ပေးပါ', say: 'pay-bah', en: 'Please give', check: true },
  { n: 63, my: 'တစ်ခု', say: 'tuh-hkoo', en: 'One thing', check: true },
  { n: 64, my: 'လူသုံးယောက်', say: 'loo thohn-yow’', en: 'Three people', check: true },
  { n: 65, my: 'ရေနှစ်ခွက်', say: 'yay hnuh-hkweh’', en: 'Two glasses of water', check: true },
  { n: 66, my: 'ကြီး', say: 'jee', en: 'Big' },
  { n: 67, my: 'သေး', say: 'thay', en: 'Small' },
  { n: 68, my: 'နီ', say: 'nee', en: 'Red' },
  { n: 69, my: 'ဖြူ', say: 'hpyoo', en: 'White' },
  { n: 70, my: 'မည်း', say: 'meh', en: 'Black' },
  // Unit 7: Find places
  { n: 71, my: 'ဘယ်မှာ', say: 'beh-hmah', en: 'Where' },
  { n: 72, my: 'အိမ်သာ', say: 'ayn-thah', en: 'Toilet' },
  { n: 73, my: 'အိမ်သာဘယ်မှာလဲ', say: 'ayn-thah beh-hmah-leh', en: 'Where’s the toilet?', check: true },
  { n: 74, my: 'ဘယ်ဘက်', say: 'beh-beh’', en: 'Left' },
  { n: 75, my: 'ညာဘက်', say: 'nyah-beh’', en: 'Right' },
  { n: 76, my: 'တည့်တည့်', say: 'teh-deh', en: 'Straight' },
  { n: 77, my: 'နီး', say: 'nee', en: 'Near' },
  { n: 78, my: 'ဝေး', say: 'way', en: 'Far' },
  { n: 79, my: 'လေဆိပ်', say: 'lay-zay’', en: 'Airport' },
  { n: 80, my: 'ဟိုတယ်', say: 'hoh-teh', en: 'Hotel' },
  { n: 81, my: 'ဆေးရုံ', say: 'hsay-yohn', en: 'Hospital' },
  { n: 82, my: 'တက္ကစီ', say: 'te’-kuh-see', en: 'Taxi' },
  { n: 83, my: 'သွားမယ်', say: 'thwah-meh', en: 'Will go', check: true },
  // Unit 8: Fix a conversation that goes wrong
  { n: 84, my: 'နားမလည်ဘူး', say: 'nah-muh-leh-boo', en: 'I don’t understand' },
  { n: 85, my: 'မသိဘူး', say: 'muh-thee-boo', en: 'I don’t know' },
  { n: 86, my: 'တောင်းပန်ပါတယ်', say: 'town-bahn-bah-deh', en: 'Sorry' },
  { n: 87, my: 'ကူညီပါ', say: 'koo-nyee-bah', en: 'Please help' },
  { n: 88, my: 'ဖြည်းဖြည်းပြောပါ', say: 'hpyay-byay pyaw-bah', en: 'Speak slowly', check: true },
  { n: 89, my: 'လမ်းပျောက်နေတယ်', say: 'lahn-pyow’-nay-deh', en: 'I’m lost' },
  { n: 90, my: 'ဆရာဝန်', say: 'hsuh-yah-wun', en: 'Doctor' },
  { n: 91, my: 'ဒီနေ့', say: 'dee-nay', en: 'Today' },
  { n: 92, my: 'မနက်ဖြန်', say: 'muh-neh’-hpyahn', en: 'Tomorrow' },
  { n: 93, my: 'အခု', say: 'uh-hkoo', en: 'Now' },
  { n: 94, my: 'မနက်', say: 'muh-neh’', en: 'Morning' },
  { n: 95, my: 'ညနေ', say: 'nyah-nay', en: 'Evening' },
];
