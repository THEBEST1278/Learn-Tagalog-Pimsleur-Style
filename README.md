# Learn Tagalog by Ear

*Matuto ng Tagalog sa pakikinig*

A free, audio-first course in **Tagalog** (*Filipino*, as people speak it in Manila) for English
speakers. It works like Pimsleur and Anki combined: **you learn by listening and speaking, with no reading
required at the start**. Every phrase comes with a **pronunciation guide in English letters**: *magandang
umaga* is *ma-gan-DANG oo-MA-ga*, *siya* is *sha*, and the stressed syllable is in capitals.

It is built from [Learn Thai by Ear](https://github.com/newhopelaw/learn-thai) by NewhopeLaw, by way of
Learn Hebrew by Ear, Learn Korean by Ear and Learn Indonesian by Ear: the same method and engine, adapted
for Tagalog.

## How to use it

1. **Every day: Words.** Press Start. About 15 minutes.
2. **After each unit: Talk.** Its lesson puts the words in a conversation. Hands free, 20 to 30 minutes.
3. **From the second week: Sounds.** How verbs are built, and the few sounds that surprise.
4. **A few minutes, when you can: Listen › Tricky sounds.**

The **Today** card on the Words tab always says what's next. See [docs/FIRST-MONTH.md](docs/FIRST-MONTH.md).

## Pronunciation

- **The pronunciation guide** is made by `app/lang.js`. Tagalog is written almost exactly as it is said, but
  normal spelling hides two things: **where the weight falls** (*BOO-kas*, tomorrow; *boo-KAS*, open) and **the
  catch in the throat** at the end of some words (*heen-DEE'*, no). The rule is the last syllable but one; the
  words that differ are listed in `MARKED`, with the accents a dictionary uses: *á* for the weight on the end,
  *à* for a catch, *â* for both. `SAID` holds the words said otherwise (*mga* is *ma-NGA*), and `ENGLISH` the
  English words that keep their own spelling.
- **The computer voices read normal spelling**, without accents: with them they drop letters. So a voice can
  now and then put the weight in the wrong place. Trust the guide, and please report the word.
- **Sounds** ([app/letters.js](app/letters.js)): 31 cards in 7 groups: the vowels, vowels together, *ng*, letters
  that surprise, the ends of words, where the weight falls, and reading it all. **Read** shows phrases you
  know by ear in Tagalog spelling.
- **Sounds › Word building** ([app/tones.js](app/tones.js)): 12 cards that show how verbs and new words are made
  from a root (*kain*, *kumain*, *kumakain*, *kakain*).
- **Listen › Tricky sounds:** 19 pairs a sound apart: *ng* or *n* (*ngayon* / *nayon*), *k* or *g* (*kulay* /
  *gulay*), with or without *h* (*hilaw* / *ilaw*), one vowel (*kanan* / *kanin*), and words that sound alike
  (*tayo* / *kayo*).

## The method

- **Words** is audio flashcards with spaced repetition. Every phrase has two cards: *What does this
  mean?* (Tagalog → English) and *How do you say…?* (English → Tagalog).
- **Polite from the first day.** *Po* and *kayo* are taught beside the friendly *ka* and *mo*, and the English
  prompt says which one is wanted. Family words (*Kuya*, *Ate*, *Lola*) are used as people use them.
- **Taglish.** English words that Filipinos really use (*traffic*, *text*, *birthday*) are in the course, not
  hidden.
- **Two voices.** Tagalog hardly changes for a man or a woman; the few words that do (*Amerikano* /
  *Amerikana*) and the learner's name, Marco or Liza, follow the voice you chose.
- **Talk** is a Pimsleur-style lesson for each unit, built around a conversation
  ([app/dialogues.js](app/dialogues.js)).
- **Word stories and families** (Words › Families): *aral* in *mag-aral*, *nag-aaral* and *paaralan*, and the words
  that came from Spanish, Malay, Sanskrit, Chinese and English.
- **Songs:** a verb chant, *Bahay Kubo*, *Leron, Leron, Sinta* and *Sitsiritsit*.

### The voices

Microsoft's Filipino neural voices, Angelo (called Marco here) and Blessica (Liza), made with
[edge-tts](https://github.com/rany2/edge-tts) (`tools/generate_audio.py`). Recordings by native speakers
replace them phrase by phrase: record on [record.html](record.html), steps in
[docs/RECORDING-GUIDE.md](docs/RECORDING-GUIDE.md).

## Status

- **A1, Units 1 to 31** and **A2, Units 32 to 37**: 681 phrases, 37 conversations, 148 new sentences for
  listening, 4 songs, 31 sound cards, 12 word-building cards, 19 sound pairs, 101 word stories and 21 word
  families.
- Every phrase should be checked by a native speaker: [docs/REVIEW.md](docs/REVIEW.md) lists the ones
  we are least sure of.

## Project layout

```
index.html              the app (the home page)
app/lang.js             everything about Tagalog the engine needs: voices, sound rules, pronunciation guide
app/course.js           course content: units and phrases  ← add material here
app/dialogues.js        a conversation for each unit's Talk lesson
app/lexicon.js          the meaning of each word, for the word card
app/letters.js          the sounds, for the Sounds tab
app/tones.js            the word-building cards and the sound sets for Tricky sounds
app/drills.js           sentences for Listen: New sentences, Build, Fill in the blank, Write what you hear
app/texts.js            short texts to read, with questions (Letters › Read)
app/etymology.js        word stories and word families
app/songs.js            the songs
app/app.js              player, scheduling, speech, sessions (from the Thai course)
audio/male, audio/female    computer voice recordings (tools/generate_audio.py)
audio/native            native speaker recordings (tools/add_native.py)
tools/tl.py             the word rules the tools share with app/lang.js
worker/                 sync between devices (a Cloudflare Worker)
```

### Adding phrases

```js
I('want-tea', 'tea, please (politely)', 'Tsaa po.'),
I('my-name', 'my name is {Marco|Liza}', 'Ako si {Marco|Liza}.'),   // the male voice's form | the female voice's form
```

Then:

```sh
pip install edge-tts
node tools/check_course.js          # catch mistakes: duplicates, word meanings
python tools/generate_audio.py      # computer voices for every new phrase
node tools/recording_list.js        # update the recording lists
sh tools/bump.sh                    # new version, so installed apps update themselves
```

## Anki deck

The whole course (not the songs) is also an Anki deck, with subdecks for the units, the sounds, the
conversations, the new sentences and the word families, and the same recordings (a native speaker's
where there is one). `.github/workflows/anki.yml` rebuilds it whenever the course or its audio changes
and attaches it to the [anki release](../../releases/tag/anki); the Words and Help tabs link to it. To
build it yourself: `pip install genanki && python tools/make_anki.py`.

## Publishing

Plain static files: nothing to build. **Settings › Pages**, branch `main`, folder `/ (root)`. Sync
between devices runs on a small Cloudflare Worker (`worker/`, `syncUrl` in `app/lang.js`); to redeploy:
`cd worker && npm install && npx wrangler deploy`.

## License

CC BY-SA 4.0, as the Thai course it is built from. See [LICENSE](LICENSE).
