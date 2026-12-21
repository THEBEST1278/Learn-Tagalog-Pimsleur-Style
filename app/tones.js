// Tagalog has no tones. The engine's tone tools (from the Thai course) stay switched off: check() never
// finds a tone. What is used here:
//   CHANGES – Sounds › Word building: how Tagalog makes words, and above all verbs, from a root (kain,
//             eating; kumain, kumakain, kakain), one card for each pattern.
//   SOUNDS  – the pairs for Listen › Tricky sounds: words one sound apart; KINDS, their labels. Never two
//             words that differ only in stress: the computer voices can't be told which one is meant.
//   { key, title, note, words: [[Tagalog, pronunciation, meaning], ...] }   (pronunciation from the spelling)
// Every word should be checked by a native speaker (docs/REVIEW.md).
(function () {
  const R = th => (typeof window !== 'undefined' && window.LANG ? window.LANG.romanize(th) : require('./lang.js').romanize(th));
  const W = (th, en) => [th, R(th), en];
  const CHANGES = [
    { key: 'um', title: '-um-: the doer, one', note: 'The root is kain, eating. Slip -um- in after the first sound and you have a verb: kumain, ate. Say the first part twice for what is going on, and leave the -um- out for what is still to come.',
      words: [W('kain', 'eating; eat!'), W('kumain', 'ate; to eat'), W('kumakain', 'is eating'), W('kakain', 'will eat')] },
    { key: 'um-vowel', title: 'um- before a vowel', note: 'If the root starts with a vowel, um- goes in front: alis, leaving; umalis, left.',
      words: [W('alis', 'leaving'), W('umalis', 'left'), W('umaalis', 'is leaving'), W('aalis', 'will leave')] },
    { key: 'mag', title: 'mag-, nag-: the doer, two', note: 'Other roots take mag-. Mag- is to do it, or do it! Nag-, with an n, says it has begun: nagluto, cooked; nagluluto, is cooking. With m again and doubled it is the future: magluluto.',
      words: [W('magluto', 'to cook'), W('nagluto', 'cooked'), W('nagluluto', 'is cooking'), W('magluluto', 'will cook')] },
    { key: 'ma', title: 'ma-, na-: it happens to you', note: 'Sleeping, hearing, watching, being afraid: ma- verbs. The n is again the sign that it has begun.',
      words: [W('matulog', 'to sleep'), W('natulog', 'slept'), W('natutulog', 'is sleeping'), W('matutulog', 'will sleep')] },
    { key: 'in', title: '-in: the thing done', note: 'Here the thing matters more than who does it: kainin mo ang isda, eat the fish. When it has begun, the -in moves inside: kinain, eaten. Tagalog uses these far more than English uses its passive.',
      words: [W('kainin', 'to eat it'), W('kinain', 'ate it'), W('kinakain', 'is eating it'), W('kakainin', 'will eat it')] },
    { key: 'i', title: 'i-: what you put, give or send', note: 'I- in front, for things that move away from you. It loves English words too: i-text, i-send, i-charge.',
      words: [W('bigay', 'a gift, giving'), W('ibigay', 'to give it'), W('ibinigay', 'gave it'), W('ibibigay', 'will give it')] },
    { key: 'an', title: '-an: a place', note: '-an makes the place where it happens, or the person or thing it is done to.',
      words: [W('simba', 'worship'), W('simbahan', 'a church'), W('aral', 'study'), W('paaralan', 'a school'), W('labas', 'outside'), W('labasan', 'an exit')] },
    { key: 'maka', title: 'naka-, maka-: managed to', note: 'Did you get to do it? Hindi ako nakapunta: I didn’t manage to go. It is not the same as hindi ako pumunta, I didn’t go.',
      words: [W('pumunta', 'went'), W('nakapunta', 'managed to go, has been'), W('kumain', 'ate'), W('nakakain', 'managed to eat')] },
    { key: 'ma-adj', title: 'ma-: full of it', note: 'In front of a quality, ma- makes a describing word. Take it away again and you have the exclamation: ang ganda!',
      words: [W('ganda', 'beauty'), W('maganda', 'beautiful'), W('init', 'heat'), W('mainit', 'hot'), W('sarap', 'deliciousness'), W('masarap', 'delicious')] },
    { key: 'compare', title: 'mas, pinaka-: more, the most', note: 'Mas, from Spanish, is more. Pinaka- in front of the word is the most.',
      words: [W('malaki', 'big'), W('mas malaki', 'bigger'), W('pinakamalaki', 'the biggest'), W('pinakamaganda', 'the most beautiful')] },
    { key: 'ka', title: 'ka-: a fellow', note: 'Ka- is somebody who shares it with you.',
      words: [W('trabaho', 'work'), W('katrabaho', 'a workmate'), W('sama', 'going along'), W('kasama', 'a companion; together with'), W('mukha', 'a face'), W('kamukha', 'looking like')] },
    { key: 'link', title: 'The little tie', note: 'A describing word and its thing are tied together: with -ng after a vowel, with na after a consonant. Either one may come first.',
      words: [W('magandang umaga', 'good morning'), W('malaking bahay', 'a big house'), W('maliit na bahay', 'a small house'), W('bahay na maliit', 'a small house, too')] },
  ];

  // Words one sound apart, for Listen › Tricky sounds.
  const SOUNDS = [
    { key: 'ng-1', kind: 'ng', title: 'ng or n', words: [W('ngayon', 'now, today'), W('nayon', 'a village')] },
    { key: 'ng-2', kind: 'ng', title: 'ng or n', words: [W('ulang', 'a river prawn'), W('ulan', 'rain')] },
    { key: 'ng-3', kind: 'ng', title: 'ng or n', words: [W('lamang', 'only'), W('laman', 'flesh; what is inside')] },
    { key: 'voice-1', kind: 'voice', title: 'k or g', words: [W('kulay', 'a colour'), W('gulay', 'vegetables')] },
    { key: 'voice-2', kind: 'voice', title: 'p or b', words: [W('pala', 'a shovel'), W('bala', 'a bullet')] },
    { key: 'voice-3', kind: 'voice', title: 'p or b', words: [W('pato', 'a duck'), W('bato', 'a stone')] },
    { key: 'voice-4', kind: 'voice', title: 't or d', words: [W('tulo', 'a drip'), W('dulo', 'the end, the tip')] },
    { key: 'h-1', kind: 'h', title: 'with or without h', words: [W('hilaw', 'raw'), W('ilaw', 'a light')] },
    { key: 'h-2', kind: 'h', title: 'with or without h', words: [W('hipon', 'shrimps'), W('ipon', 'savings')] },
    { key: 'vowel-1', kind: 'vowel', title: 'one vowel apart', words: [W('mesa', 'a table'), W('misa', 'a church mass')] },
    { key: 'vowel-2', kind: 'vowel', title: 'one vowel apart', words: [W('bahay', 'a house'), W('buhay', 'life; alive')] },
    { key: 'vowel-3', kind: 'vowel', title: 'one vowel apart', words: [W('kanan', 'right (the side)'), W('kanin', 'cooked rice')] },
    { key: 'vowel-4', kind: 'vowel', title: 'one vowel apart', words: [W('kanina', 'earlier today'), W('kanino', 'whose')] },
    { key: 'vowel-5', kind: 'vowel', title: 'one vowel apart', words: [W('isa', 'one'), W('asa', 'hope')] },
    { key: 'alike-1', kind: 'alike', title: 'easy to mix up', words: [W('tayo', 'we, you too'), W('kayo', 'you (several, or politely)')] },
    { key: 'alike-2', kind: 'alike', title: 'easy to mix up', words: [W('pito', 'seven'), W('piso', 'a peso')] },
    { key: 'alike-3', kind: 'alike', title: 'easy to mix up', words: [W('araw', 'the sun; a day'), W('ayaw', 'not want')] },
    { key: 'alike-4', kind: 'alike', title: 'easy to mix up', words: [W('malaki', 'big'), W('lalaki', 'a man')] },
    { key: 'alike-5', kind: 'alike', title: 'easy to mix up', words: [W('malapit', 'near'), W('maliit', 'small')] },
  ];
  const KINDS = { ng: 'ng or n', voice: 'p or b, t or d, k or g', h: 'with or without h', vowel: 'one vowel apart', alike: 'words that sound alike' };

  const api = {
    check: () => null,
    tagFor: () => '',
    CONTRASTS: [], CHANGES, SOUNDS, KINDS,
    CHART: { heads: [], cols: [], rows: {} },
    LIST: [], LABEL: {}, SHORT: {}, CONTOUR: {}, TONE_NAMES: {}, TONE_HOW: {}, TONE_SHORT: {}, BY_SYLLABLE: true,
    SIGN_NAMES: {}, CLASS_NAMES: {}, MARK_NAMES: {},
  };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
