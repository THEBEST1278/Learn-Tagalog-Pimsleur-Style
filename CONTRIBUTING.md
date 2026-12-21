# Contributing

Corrections and new phrases are welcome. Open an issue or a pull request.

## Conventions

- **Audience:** English-speaking beginners. Keep explanations short and concrete.
- **Everyday Tagalog:** what people in Manila say, polite (*po*, *kayo*) or friendly (*ka*, *mo*), and say in the
  English prompt which one is wanted. English words where everyone uses them.
- **Spelling:** normal spelling, without accents: the computer voices stumble over them. Write numbers as words.
- **Forms:** what changes with the voice is written `{Marco|Liza}`, `{Amerikano|Amerikana}`; how you address
  the other person in a conversation can change with theirs: `{>Kuya|Ate}`.
- **Pronunciation guide:** leave `rom` out; `app/lang.js` makes it. A new word with the weight on its last
  syllable, or with a catch in the throat, goes in its `MARKED` list with an accent (*á*, *à*, *â*); an English
  word goes in `ENGLISH`; a word said otherwise than the rules give goes in `SAID`.
- **Notes:** a note can have Tagalog in it, in [square brackets]; the Tagalog voice says that part.
- **Check your work:** `node tools/check_course.js` catches duplicates, mismatched forms and missing word
  meanings.
- **Accuracy:** if you're not a native speaker, say so in your pull request so a native speaker can review.
