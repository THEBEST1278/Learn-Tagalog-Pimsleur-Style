// The language this app teaches: Tagalog (Filipino). Everything the engine (app.js) needs to know about it is here.
//
// The pronunciation guide is made here from the spelling. Tagalog is written almost exactly as it is said;
// what the spelling hides is the stress and the catch in the throat (glottal stop) at the end of some words.
// Those are listed in MARKED with the accents dictionaries use:
//   no accent       stress on the last syllable but one, the usual case (lalaki la-LA-kee)
//   á (mabilís)     stress on that syllable (ma-bee-LEES)
//   à (punò)        stress on the last but one, and a catch at the end (POO-no')
//   â (salitâ)      stress on the last, and a catch at the end (sa-lee-TA')
// The guide spells each word with English letters, the stressed syllable in capitals, the catch as '.
//   i is ee, u is oo, ay is ai as in Thai, aw is ow as in now, ng is the ng of sing (ngayon nga-YON),
//   ts is ch, sy and siy are sh, dy and diy are j. The words ng and mga are said nang and ma-NGA.
(function () {
  const VOW = 'aeiou';
  const isV = c => VOW.includes(c);
  const lower = s => String(s).toLowerCase();
  const upper = s => String(s).toUpperCase();

  // Words whose stress is not on the last syllable but one, or that end in a catch, with their accents.
  const MARKED = `
    aalís abót akó akóng alas-diyés alas-dós alas-saís alas-trés alibangbáng almusál alám alín alíng alís amá amérika antók
    anumán anák anó anóng apatnapú't aráy asúl awà bababâ babalík babâ bagyó bagót bahalà bahâ bahò bakâ balík bangkâ bangó
    bansâ baryá batà bató baít bentiladór bibilhín bibilí bigláng biglâ bigáy bilhín bilí binigyán bohól buksán bumibilí
    bumilí bundók bunsô busló busóg básketbol búhay cebú dalawampú't dalawampúng dalawampû dalawá dalawáng dalá dalá-dalá
    dalá-dalá'y damít daratíng dasál datíng daán daáng diláw doktór doón dumatíng dámay edád eskuwelahán gabí gabí-gabí
    galíng galít gamót gandá gandáng gawâ gawín ginagawâ ginawâ gisíng gulóng gumirí'y gurò gustó gutóm halagá halimbawà
    halo-halò halò handâ hanggáng haráp hatinggabí hatì hesús hiláw hindî hinihintáy hinóg hiyâ hubád ibababâ ibabâ ibibigáy
    ibigáy ibinigáy ibá ibáng ika-labindalawá ikinagagalák iká ikáw ilán iláng inaantók inglés inumín inyó iná inís inóm
    ipagdarasál ipinanganák isdâ isá isáng itaás itlóg itó itóng iyák iyán iyó iyón iyóng kaarawán kabá kagabí kailán
    kalamansî kaliwâ kamukhâ kamí kamíng kantá kapatíd kapé kararatíng kasí kauntî kawawà kayó kayóng kinakabahán kitá
    kumaliwâ kumantá kumustá kundól labanós labindalawá labing-isá labinlimá labás labí labín lagnát lahát lakás lakí lalò
    lamán langgám langóy larô layò lechón lerón likód limampû limá limáng linggó linggó-linggó lingá loób lumabás lumakí
    lumangóy lumà lungkót lungsód lutò maangháng mababaít mabaít mabigát mabilís madalî mag-alalá mag-inglés mag-paskó
    magalíng magandá magandáng magbasá magdalá maghuhubád magkaibá magkakapatíd magkasing-edád maglulutò maglutò magpagalíng
    magpahingá magtindá magíng mahalagá mahál makikiraán makiníg malakás malakí malakíng malamíg malayò maliít malungkót malî
    mamayáng mamayâ manggá manoód manî manók mariníg marumí masaktán masakít masaráp masayá matamís matandáng matandâ
    matangkád mauná mauuná mayroón minamahál motór mukhâ mulâ muntî músika nabalì nagbabakasyón nagbabasá nagbubukás
    nagdarasál naghihintáy naglalabá naglalakád naglalarô naglulutò naglutò nagmamadalî nagsisimbá nagsisimulâ nahihiyâ
    naiintindihán nakakabagót nakakainís nakakapuntá nakakatawá nakapulá nakapuntá nakaraán nakatirá nakaupô nakikirámay nakú
    namán naniniwalà nanonoód nanoód nariníg nasaán nasirà natikmán nawalâ nawawalâ ngayón ngayóng nilulutò nilá ninyó
    ninyóng nitó noón noóng opò ospitál paalís paaralán pabilí pagdatíng paglalakbáy pagpalaín pagód pahingá pakiabót
    pakisará pakiturò pakí palabás panahón pangakò panginoón papuntá papuntáng paskó patanì patayín patingín patáy patíd
    pinakamaangháng pinakamagandá pinakamalakí pinaká pinggán pintô pináy pinóy pitakà pitó pulá pulís pulô pumuntá pumupuntá
    puntá punô pupuntá pusà putî saká sakáy sakít salagintô sampû sandalî sangá sangág sari-sarì sariwà sará saráp sasakáy
    sayá sayáw saán sigáng sikát silá simbá simbáng simulâ sinangág singkamás sinigáng sintá sipón sirâ sisidlán siyudád
    suklî sumaiyó sundô susunduín susunód susì sábado tabí tag-ulán taga-amérika taga-cebú taga-cánada taga-lutò taga-saán
    takbó talagá talóng tambáy tamà tandáng tanghalì tanóng tapós tatlumpú't tatlumpúng tatlumpû tatló tatlóng tawíd taón
    taóng tikmán tinanóng tindá tingnán tingín tirá tiwalà totoó totoóng tsaá tuláy tulò tulóy tumakbó tumawíd tumitingín
    turò tuwíng ubó ulán uláng ulít umaalís umakyát umalís umiinóm umiiyák uminóm umulán umupô umuulán umuwî upô uulán uuwî
    uwî wakás walumpúng waláng walâ waló yatà
  `.split(/\s+/).filter(Boolean);
  const BASE = { á: 'a', é: 'e', í: 'i', ó: 'o', ú: 'u', à: 'a', è: 'e', ì: 'i', ò: 'o', ù: 'u', â: 'a', ê: 'e', î: 'i', ô: 'o', û: 'u' };
  const plain = s => s.replace(/[áéíóúàèìòùâêîôû]/g, c => BASE[c]);
  const ACCENT = Object.fromEntries(MARKED.map(w => [plain(w), w]));
  // English words Filipinos use as they are, and say much as in English: the guide leaves them alone.
  const ENGLISH = new Set(`
    abroad aircon airport allergic assignment baby bag beach beer bill birthday boss brownout bus busy card cash cellphone
    charge check-out coffee congrats cute day delayed embassy england entrance exam excuse extra facebook flat flight good
    hello iced jeep joke juice jun last late load lowbat mall me meeting menu miss morning number off office order passport
    password plastic please post price proud reservation retired rice send signal sim single take-out teacher terminal tess
    text time traffic tricycle wifi wow wrong
  `.split(/\s+/).filter(Boolean));
  // Words said other than their letters suggest: the guide, then after | the same syllables as written.
  const SAID = {
    ng: 'nang', mga: 'ma-NGA|m-ga', atm: 'ay-tee-EM|a-t-m', cr: 'see-AR|c-r', tv: 'tee-VEE|t-v', y: 'ee', okay: 'oh-KAY|o-kay',
    quiapo: 'KYA-po|quia-po', baguio: 'BAG-yo|ba-guio', petsa: 'PET-sa|pet-sa', katoliko: 'ka-TO-lee-ko|ka-to-li-ko',
  };

  // ---- letters to sounds ----
  // Each sound: { s: the letters it is written with, c: the sound, v: is it a vowel }.
  const GLIDE = { s: 'sh', d: 'j', t: 'ch' };
  function sounds(w) {
    const out = [];
    for (let i = 0; i < w.length; i++) {
      const c = w[i], rest = w.slice(i + 1);
      if (c === "'" || c === '’') { if (out.length) out[out.length - 1].s += c; continue; }
      if (c === 'n' && w[i + 1] === 'g') { out.push({ s: 'ng', c: 'ng', v: false }); i++; if (w[i + 1] === 'l') out.push({ s: '', c: 'g', v: false }); continue; } // Ingles: eeng-gles
      if (c === 't' && w[i + 1] === 's') { out.push({ s: 'ts', c: 'ch', v: false }); i++; continue; }
      if (c === 'c' && w[i + 1] === 'h') { out.push({ s: 'ch', c: 'ch', v: false }); i++; continue; }
      // siya, diyan, niya, buwan, kuwarto: the little i or u is not a syllable of its own
      if (!isV(c)) {
        const m = !(c === 'h' && rest.startsWith('iy')) && (rest.match(/^(iy(?=[aeiou])|uw(?=[ae]))/) || (GLIDE[c] && rest.match(/^y(?=[aeiou])/)));
        if (m) { const y = m[0] !== 'uw'; out.push({ s: c + m[0], c: y ? GLIDE[c] || c + 'y' : c + 'w', v: false }); i += m[0].length; continue; }
      }
      out.push({ s: c, c: c === 'ñ' ? 'ny' : c === 'c' && 'ei'.includes(w[i + 1] || '-') ? 's' : c, v: isV(c) });
    }
    // ay, aw, oy, iw, uy, ey before a consonant or at the end are one sound (bahay, araw, tuloy)
    for (let i = 0; i + 1 < out.length; i++) {
      const two = out[i].c + out[i + 1].c;
      if (out[i].v && ['ay', 'aw', 'oy', 'iw', 'uy', 'ey'].includes(two) && !(out[i + 2] && out[i + 2].v)) out.splice(i, 2, { s: out[i].s + out[i + 1].s, c: two, v: true });
    }
    return out;
  }
  // Syllables: one consonant between vowels starts the next syllable; two are split, unless the second is r
  // after a hard sound (li-tra-to); of three, the last two start it (es-kwe-la). Two vowels are two syllables.
  function split(t) {
    const nuc = t.map((x, i) => (x.v ? i : -1)).filter(i => i >= 0);
    const cuts = [0];
    for (let j = 0; j + 1 < nuc.length; j++) {
      const a = nuc[j], b = nuc[j + 1], n = b - a - 1;
      const cluster = n >= 2 && 'rl'.includes(t[b - 1].c) && 'pbtdkgf'.includes(t[b - 2].c) && (t[b - 1].c === 'r' || n > 2);
      cuts.push(n === 0 ? b : cluster ? b - 2 : b - 1);
    }
    return cuts.map((c, i) => t.slice(c, cuts[i + 1] ?? t.length));
  }
  const SOUND = { i: 'ee', u: 'oo', ay: 'ai', aw: 'ow', iw: 'eew', uy: 'ooy', ey: 'ay', c: 'k', f: 'f', q: 'k', x: 'ks', z: 's' };
  const spell = (g, k) => (g[k].c === 'e' ? (g[k + 1] ? 'e' : 'eh') : SOUND[g[k].c] ?? g[k].c);

  function syllablesOf(word) {
    word = word.replace(/’/g, "'");
    const bare = lower(plain(word));
    const said = SAID[bare];
    if (ENGLISH.has(bare)) return [{ ch: word, text: bare, stressed: true }];
    if (said) {
      const [guide, letters] = said.split('|');
      const g = guide.split('-'), l = (letters || bare).split('-');
      let pos = 0;
      return g.map((s, i) => {
        const ch = g.length === 1 ? word : i === g.length - 1 ? word.slice(pos) : word.slice(pos, pos + l[i].length);
        pos += (l[i] || '').length;
        return { ch, text: lower(s), stressed: g.length < 2 || s !== lower(s) };
      });
    }
    // An English word with a Tagalog piece in front: i-text, mag-charge.
    const cut = bare.indexOf('-');
    if (cut > 0 && ENGLISH.has(bare.slice(cut + 1))) {
      return [...syllablesOf(word.slice(0, cut)).map((x, i, a) => ({ ...x, ch: i === a.length - 1 ? x.ch + '-' : x.ch, stressed: false })), { ch: word.slice(cut + 1), text: bare.slice(cut + 1), stressed: false }];
    }
    // The accents, by position (the accented form has the same letters).
    const marked = plain(word) !== word ? lower(word) : ACCENT[bare] || bare;
    const parts = bare.split('-');
    const twice = parts.length === 2 && parts[0] === parts[1];
    const syls = []; // { g: sounds, at: where it starts in the word, part }
    let at = 0;
    parts.forEach((p, pi) => {
      for (const g of p ? split(sounds(p)) : []) { syls.push({ g, at, part: pi }); at += g.reduce((n, x) => n + x.s.length, 0); }
      at += 1; // the hyphen
    });
    const n = syls.length;
    const accentIn = (s, set) => [...marked.slice(s.at, s.at + s.g.reduce((k, x) => k + x.s.length, 0))].some(c => set.includes(c));
    const stress = new Set(syls.map((s, j) => (accentIn(s, 'áéíóúâêîôû') ? j : -1)).filter(j => j >= 0));
    if (!stress.size) {
      if (n) stress.add(Math.max(0, n - 2));
      if (twice) { const k = syls.filter(s => s.part === 0).length; stress.add(Math.max(0, k - 2)); if (k === 1) { stress.clear(); stress.add(0); stress.add(1); } }
    }
    return syls.map((s, j) => {
      const len = s.g.reduce((a, x) => a + x.s.length, 0);
      const next = j + 1 < n ? syls[j + 1].at : word.length;
      return { ch: word.slice(s.at, j + 1 < n ? next : word.length), text: s.g.map((x, k) => spell(s.g, k)).join('') + (accentIn(s, 'àèìòùâêîôû') ? "'" : ''), stressed: stress.has(j) };
    });
  }
  // One word in the guide: its syllables joined with hyphens, the stressed one in capitals.
  function word(wd) {
    if (!/[a-zñ]/i.test(wd)) return wd;
    const s = syllablesOf(wd);
    return s.map(x => (s.length > 1 && x.stressed ? x.text.toUpperCase() : x.text)).join('-').replace(/'-/g, '-');
  }
  // Names keep their capital when they start a sentence (any other capital there is lowered, so a word
  // has one recording and one meaning however it is written). tools/tl.py reads this list too.
  const NAMES = ['marco', 'liza', 'tess', 'jun', 'rosa', 'quiapo', 'baguio', 'boracay', 'cebu', 'palawan', 'bohol', 'makati', 'maynila', 'pilipinas', 'pilipino', 'pilipina', 'pinoy', 'pinay', 'amerikano', 'amerikana', 'tagalog', 'ingles', 'lunes', 'martes', 'miyerkules', 'huwebes', 'biyernes', 'sabado', 'hunyo', 'pasko', 'diyos', 'facebook', 'pandakan', 'santo', 'niño', 'leron', 'hesus', 'katoliko', 'kristiyano', 'kristiyana', 'bibliya', 'panginoon'];
  // Words written alike and said two ways: which one it is, from the word after it.
  //   bukas  BOO-kas tomorrow, boo-KAS open · kita kee-TA I to you, KEE-ta seeing · taong ta-ONG year, TA-ong person
  const ALIKE = [[/\b([Bb])ukas(?= (ang|ba|pa)\b)/g, '$1ukás'], [/\b([Kk])ita(?= tayo)/g, '$1íta'], [/\btaong(?= tumulong)/g, 'táong']];
  const LET = 'A-Za-zÑñ';
  const WORD = new RegExp(`[${LET}]+(?:['’][${LET}]+)?(?:-[${LET}]+)*`, 'g');

  const api = {
    code: 'tl',
    bcp47: 'fil-PH',
    name: 'Tagalog',
    dir: 'ltr',
    // The two people in every conversation (Microsoft's voices Angelo and Blessica, until native
    // recordings replace them).
    speakers: { male: 'Marco', female: 'Liza' },
    testPhrase: 'Kumusta! Ako si Marco.',
    notLetters: new RegExp(`[^${LET}'’-]`, 'g'),
    wordRe: new RegExp(`[${LET}]`),
    // The guide has one unit per word.
    romUnit: /[^\s—–]+/g,
    plainReading: false,
    stripPoints: s => s,
    lower,
    upper,
    // Speech recognition: compare without capitals or punctuation.
    speechNorm: s => lower(s).replace(/[\s.,!?…'’"“”«»:;()—–-]/g, ''),
    syncUrl: 'https://learn-tagalog-sync.businessempire767.workers.dev',

    // Letters › Sounds: which characters of `text` spell the sound of the card `it` (it.spell: the ways
    // to write it, e.g. ['ng']).
    part(it, text) {
      const on = [...text].map(() => false);
      const low = lower(text);
      for (const s of it.spell || [lower(it.th)]) {
        let i = low.indexOf(s);
        while (i >= 0) { for (let k = i; k < i + s.length; k++) on[k] = true; i = low.indexOf(s, i + 1); }
      }
      return on;
    },

    // The Sounds tab: what the letters say, and how words are built.
    letters: {
      tab: 'Sounds',
      kinds: { vowel: 'sound', cons: 'sound', end: 'sound', spell: 'spelling' },
      intro: k => 'This is said like this:',
      ask: k => 'How do you say this?',
      which: k => 'Which letters spell this sound? Picture them.',
      soundAsk: it => 'How is this said?',
      soundIntro: n => `${n} sounds, a few new ones each round`,
      spoken: true,
      today: 'Five minutes on Tagalog sounds and spelling.',
    },

    // The pronunciation guide: English letters, one unit per word, the stressed syllable in capitals.
    romanize(text) {
      let t = String(text || '');
      for (const [re, to] of ALIKE) t = t.replace(re, to);
      return t.replace(new RegExp(WORD.source.replace(/ñ/g, 'ñáéíóúàèìòùâêîôû'), 'g'), w => word(w)).replace(/[“”]/g, '"');
    },
    // The key of a word's own recording and meaning: the word itself, with the capital lowered when it
    // is only there because the sentence starts (not for names).
    wordKey(text, from, to) {
      const w = text.slice(from, to).replace(api.notLetters, '').replace(/^[-'’]+|[-'’]+$/g, '');
      const at = from + Math.max(0, text.slice(from, to).search(api.wordRe));
      const before = text.slice(0, at).replace(/[\s"“”'()—–-]+$/, '');
      const starts = !before || /[.!?…:]$/.test(before);
      const bare = lower(w).replace(/['’].*$/, '');
      return starts && /^[A-ZÑ]/.test(w) && !NAMES.includes(bare) && !/^[A-Z]{2,}$/.test(w) ? lower(w.charAt(0)) + w.slice(1) : w;
    },
    // Syllables of a word: [{ ch, text, stressed }] (ch as written, text in the guide).
    syllables(w) { return syllablesOf(w); },
    word,

    // Tagalog hardly changes for a man or a woman. The forms are for the learner's own name ({Marco|Liza})
    // and the few words from Spanish that do ({Amerikano|Amerikana}).
    //   {m|f}      the speaker's form: male | female
    //   {>m|f}     the listener's form: to a man | to a woman
    fillForms(s, speakerFemale, listenerFemale) {
      return s
        .replace(/\{>([^|{}]*)\|([^|{}]*)\}/g, (m, man, woman) => (listenerFemale ? woman : man))
        .replace(/\{([^|{}>]*)\|([^|{}]*)\}/g, (m, man, woman) => (speakerFemale ? woman : man));
    },
  };
  if (typeof window !== 'undefined') window.LANG = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
