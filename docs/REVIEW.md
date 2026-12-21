# Checking the Tagalog: a guide for native speakers

The course was written by a non-native speaker, so every phrase needs a native speaker's eye before
learners rely on it. The phrases are in [app/course.js](../app/course.js), and the conversations for the
Talk lessons are in [app/dialogues.js](../app/dialogues.js).

## What to look for

For each phrase, please check:

1. **Would people in Manila actually say it this way?** The course teaches polite everyday speech, with *po*
   and *kayo* or the friendly *ka* and *mo* as the English prompt says, and with the English words people
   really use. If people would say it differently, change it.
2. **The pronunciation guide** under each phrase (*maganda* → *ma-gan-DA*), above all **the stress and the
   catch in the throat**. Spelling doesn't show them, so they come from the list `MARKED` in
   [app/lang.js](../app/lang.js), written as in a dictionary: *sikát*, *punò*, *hindî*. A word that isn't there
   is read with the weight on the last syllable but one. Add or correct a word there.
3. **The English meaning** and the short notes the narrator reads.
4. **The computer voice.** Listen to the phrase in the app: if the voice says a word wrong, note it. A
   recording of yours (see [RECORDING-GUIDE.md](RECORDING-GUIDE.md)) replaces it.

Edit the file on GitHub (the pencil icon) or open an issue with the phrase id (like `hello`) and the
correction. After changing a phrase, run `node tools/check_course.js` and `python tools/generate_audio.py`.

Also worth a look:

- **The sounds** in [app/letters.js](../app/letters.js): the key words and how each sound is described
  for an English speaker.
- **Word building and the sound sets** in [app/tones.js](../app/tones.js).
- **New sentences** in [app/drills.js](../app/drills.js): short sentences built from known words.
- **Word stories and families** in [app/etymology.js](../app/etymology.js). Please flag any that are wrong.
- **Songs** in [app/songs.js](../app/songs.js).
- **Word meanings** in [app/lexicon.js](../app/lexicon.js).

## Please check these first

These are the phrases the author is least sure of:

| Phrase id | Question |
|---|---|
| the guide | The stress of every word in `MARKED`, and of the words that should be there and aren't |
| `nice-to-meet` | *Ikinagagalak kong makilala ka*: too formal to teach first? |
| `god-bless` | *Pagpalain ka ng Diyos*: or does everyone just say *God bless*? |
| `peace-with-you` | *Sumaiyo ang kapayapaan*, as said at Mass |
| `church-sunday` | *Nagsisimba ako tuwing Linggo* |
| Unit 25 | Are *Tuloy po kayo*, *Upo po kayo* and *Kain po kayo* what you'd say at your door? |
| `bless`, `elders` | Is *Mano po* explained fairly? |
| Units 32 to 34 | The verb forms: finished, going on, not begun |
| Taglish | Where the course uses an English word (*flight*, *traffic*, *load*), is it the one people use? |
| `leron` (song) | *Leron, Leron, Sinta*: *buko* or *bunga ng papaya* in the version you know? |
| `sitsiritsit` (song) | The words and the meaning given for *gumiri'y parang tandang* |
| `chant` (song) | *Kain, kumain, kumakain*: a chant written for this course. Natural? |
