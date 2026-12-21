// Tagalog sounds and spelling, for the Sounds tab. Tagalog uses the English alphabet, and almost every letter
// has one sound, always, so once you know a handful of them you can read anything aloud. What the spelling
// doesn't show is the stress, and the catch in the throat at the end of some words: the guide shows both.
//
// Each item is one sound.
//   th      – how it is written (shown big)
//   name    – a key word with it, said by the Tagalog voice
//   rom     – the key word in the pronunciation guide (from app/lang.js)
//   kind    – 'vowel', 'cons', 'end' or 'spell'
//   sound   – the sound in the guide, short: shown big on the card
//   say     – what the English narrator says about it
//   example – a phrase with it {th, en}
//   spell   – the letters that spell it, to light them up in the example
// Every example should be checked by a native speaker (docs/REVIEW.md).

(() => {
  const S = (key, kind, th, name, sound, say, example, spell) => ({ id: 'L:' + key, th, name, kind, sound, say, example, spell: spell || [window.LANG.lower(th)] });
  const ex = (th, en) => ({ th, en });

  window.LETTERS = {
    groups: [
      {
        key: 'vowels', title: 'Sounds 1 · Vowels',
        items: [
          S('a', 'vowel', 'a', 'apat', 'a', 'A is a, as in father, short and clear, even at the end of a word. Never the lazy uh of English sofa', ex('Tama ka.', 'You’re right.')),
          S('e', 'vowel', 'e', 'kape', 'eh', 'E is eh, as in bed, and it stays still: don’t let it glide to ay. It mostly comes in words from Spanish and English', ex('Kape at tsaa.', 'Coffee and tea.')),
          S('i', 'vowel', 'i', 'init', 'ee', 'I is ee, as in see, but short', ex('Ang init dito!', 'It’s so hot here!')),
          S('o', 'vowel', 'o', 'oo', 'o', 'O is o, with rounded lips, and it stays still: don’t let it glide to oh-oo', ex('Opo, dito po.', 'Yes, here.')),
          S('u', 'vowel', 'u', 'ulo', 'oo', 'U is oo, as in food, but short. Never the yoo of music', ex('Umuulan ulit.', 'It’s raining again.')),
        ],
      },
      {
        key: 'pairs', title: 'Sounds 2 · Vowels together',
        items: [
          S('two', 'vowel', 'aa, oo', 'maaga', 'a-a', 'Two vowels written together are two syllables, each said, with a tiny catch between them, as in uh-oh: maaga, early, is ma-A-ga; oo, yes, is O-o', ex('Oo, maaga pa.', 'Yes, it’s still early.'), ['aa', 'oo']),
          S('ay', 'vowel', 'ay', 'bahay', 'ai', 'Ay runs together as in Thai: bahay, a house', ex('Nasa bahay si nanay.', 'Mum is at home.')),
          S('aw', 'vowel', 'aw', 'araw', 'ow', 'Aw is ow, as in now, never the aw of saw: araw, the sun, a day', ex('Ayaw ko ng araw.', 'I don’t want the sun.')),
          S('oy', 'vowel', 'oy, uy', 'tuloy', 'oy', 'Oy is as in boy, and uy is oo sliding into ee: tuloy, come in; uy, hey', ex('Uy, tuloy ka!', 'Hey, come in!'), ['oy', 'uy']),
        ],
      },
      {
        key: 'ng', title: 'Sounds 3 · ng',
        items: [
          S('ng-end', 'cons', '-ng', 'tulong', 'ng', 'Ng is the end of sing, one sound, with no g after it: tulong, help', ex('Kailangan ko ng tulong.', 'I need help.'), ['ng']),
          S('ng-start', 'cons', 'ng-', 'ngayon', 'ng', 'It can also start a syllable, or a word. Say sing-ayon without the si: ngayon, now', ex('Ngipin ko ngayon.', 'My tooth, now.'), ['ng']),
          S('ngg', 'cons', 'ngg', 'hanggang', 'ng-g', 'With another g after it you hear both, as in finger: hanggang, until', ex('Hanggang bukas!', 'Until tomorrow!'), ['ngg']),
          S('ng-word', 'spell', 'ng', 'ng', 'nang', 'On its own, the little word ng, of, is said nang. You will meet it in almost every sentence', ex('Isang baso ng tubig.', 'A glass of water.'), [' ng ']),
          S('mga', 'spell', 'mga', 'mga', 'ma-nga', 'The three letters m g a are said ma-NGA. In front of a word it makes it many: mga bata, children', ex('Ang mga bata.', 'The children.')),
        ],
      },
      {
        key: 'letters', title: 'Sounds 4 · Letters that surprise',
        items: [
          S('r', 'cons', 'r', 'araw', 'r', 'R is tapped once with the tip of the tongue, like the quick tt in American butter', ex('Araw-araw akong naglalaro.', 'I play every day.')),
          S('h', 'cons', 'h', 'hindi', 'h', 'H is always said, in front and in the middle: hindi, no; bahay, a house', ex('Hindi mahal.', 'Not expensive.')),
          S('ts', 'cons', 'ts', 'tsaa', 'ch', 'Ts is ch, as in church: tsaa, tea; tsinelas, flip-flops', ex('Tsaa o tsokolate?', 'Tea or chocolate?')),
          S('sy', 'cons', 'siy, sy', 'siyempre', 'sh', 'Siy and sy before a vowel run together into sh: siya, he or she, is sha; siyempre, of course', ex('Siyempre, siya iyon!', 'Of course, it’s him!'), ['siy', 'sy']),
          S('dy', 'cons', 'diy, dy', 'diyan', 'j', 'In the same way diy and dy are j: diyan, there, is jan; Diyos, God, is jos', ex('Diyan lang.', 'Just there.'), ['diy', 'dy']),
          S('d-r', 'cons', 'd → r', 'dito', 'd', 'Between two vowels a d often turns into r: din, also, but ako rin, me too. You will hear both, and nobody minds', ex('Ako rin, nandito rin.', 'Me too, here too.'), ['rin']),
          S('p-f', 'cons', 'p, f', 'Pilipino', 'p', 'Old Tagalog had no f or v, so many people say p and b: Pilipino, and a cup of kape, from café', ex('Pilipino ako.', 'I’m Filipino.'), ['p']),
        ],
      },
      {
        key: 'ends', title: 'Sounds 5 · Ends of words',
        items: [
          S('catch', 'end', '’', 'wala', 'a’', 'Some words stop suddenly at the end, with a catch in the throat, as in the middle of uh-oh: wala, none; hindi, no. The spelling doesn’t show it. This guide writes it with an apostrophe: wa-LA’', ex('Wala na.', 'There’s none left.'), ['a']),
          S('final-ptk', 'end', '-t, -k, -p', 'anak', 'k', 'P, t and k at the end of a word are only closed, not popped: anak, a child; apat, four', ex('Apat ang anak ko.', 'I have four children.'), ['k', 't']),
          S('puff', 'end', 'p, t, k', 'pito', 'p', 'At the start of a word, p, t and k have no puff of air, as in English spin, still, skin: pito, seven', ex('Pito, tatlo, kape.', 'Seven, three, coffee.'), ['p', 't', 'k']),
        ],
      },
      {
        key: 'stress', title: 'Sounds 6 · Where the weight falls',
        items: [
          S('stress-1', 'spell', 'ba-BA-e', 'babae', 'ba-BA-eh', 'Most words lean on the last syllable but one: babae, a woman, is ba-BA-eh; lalaki, a man, is la-LA-kee', ex('Isang babae at isang lalaki.', 'A woman and a man.'), ['ba', 'la']),
          S('stress-2', 'spell', 'ma-gan-DA', 'maganda', 'ma-gan-DA', 'Many others lean on the last: maganda, beautiful, is ma-gan-DA. The spelling won’t tell you which, so learn it with the word', ex('Magandang umaga!', 'Good morning!'), ['gan', 'ma']),
          S('stress-3', 'spell', 'BU-kas', 'bukas', 'BOO-kas', 'Sometimes only the weight tells two words apart: BOO-kas is tomorrow, boo-KAS is open. The sentence nearly always makes it clear', ex('Bukas ang palengke.', 'The market is open.'), ['bukas']),
        ],
      },
      {
        key: 'spelling', title: 'Sounds 7 · Reading it all',
        items: [
          S('hyphen', 'spell', '-', 'mag-aral', 'mag-A-ral', 'A hyphen inside a word is a tiny stop. It keeps mag-aral, to study, from running together', ex('Mag-aral ka!', 'Study!'), ['-']),
          S('twice', 'spell', '×2', 'araw-araw', 'twice', 'A word said twice with a hyphen: araw, a day; araw-araw, every day; linggo-linggo, every week', ex('Araw-araw, linggo-linggo.', 'Every day, every week.'), ['-']),
          S('apostrophe', 'spell', '’t', 'dalawampu\'t isa', 't', 'An apostrophe means something was left out: dalawampu at isa, twenty and one, becomes dalawampu’t isa', ex('Tatlumpu\'t dalawa.', 'Thirty-two.'), ['\'t']),
          S('taglish', 'spell', 'Taglish', 'Mag-text ka', 'English', 'People mix English into Tagalog in the same sentence, all day long. They call it Taglish. English words keep their English spelling, and take Tagalog pieces: mag-text, nag-drive', ex('Nag-text ka na ba?', 'Have you texted yet?'), ['text']),
        ],
      },
    ],
  };

  // The pronunciation guide comes from app/lang.js.
  for (const g of window.LETTERS.groups) for (const it of g.items) {
    it.rom = window.LANG.romanize(it.name);
    it.example.rom = window.LANG.romanize(it.example.th);
  }
})();
