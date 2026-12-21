// Songs for the Song tab. Only words that are free to use: a verb chant written for this app, and three
// traditional songs with no known author that every Filipino child knows: Bahay Kubo, Leron Leron Sinta and
// Sitsiritsit. (A modern song needs its writer's permission; one without it can still be "words only", with
// sections: [], teaching its vocabulary while the lyrics are read at the source.)
//   sections: lines of th (Tagalog), en (meaning), gloss: [English, Tagalog] pairs in English order, so
//             the meaning lights up word by word. rom (pronunciation guide) comes from app/lang.js.
//   words: key vocabulary, taught at the start of the song lesson (also added to Words as a unit)
// node tools/check_course.js checks these too. Every line should be checked by a native speaker.
window.SONGS = [
 {
  "id": "chant",
  "title": "Kain, kumain, kumakain",
  "titleEn": "The verb chant",
  "artist": "A verb chant · written for this app",
  "source": "",
  "video": "",
  "about": "One root, and the whole of time: eating, ate, is eating, will eat. Clap the root, then keep the beat while the word grows. Once your mouth knows this pattern, hundreds of verbs are yours.",
  "sections": [
   {
    "name": "Chant",
    "lines": [
     {
      "th": "Kain, kumain, kumakain, kakain",
      "en": "eating, ate, is eating, will eat",
      "gloss": [
       [
        "eating",
        "Kain"
       ],
       [
        "ate",
        "kumain"
       ],
       [
        "is eating",
        "kumakain"
       ],
       [
        "will eat",
        "kakain"
       ]
      ]
     },
     {
      "th": "Bili, bumili, bumibili, bibili",
      "en": "buying, bought, is buying, will buy",
      "gloss": [
       [
        "buying",
        "Bili"
       ],
       [
        "bought",
        "bumili"
       ],
       [
        "is buying",
        "bumibili"
       ],
       [
        "will buy",
        "bibili"
       ]
      ]
     },
     {
      "th": "Luto, nagluto, nagluluto, magluluto",
      "en": "cooking, cooked, is cooking, will cook",
      "gloss": [
       [
        "cooking",
        "Luto"
       ],
       [
        "cooked",
        "nagluto"
       ],
       [
        "is cooking",
        "nagluluto"
       ],
       [
        "will cook",
        "magluluto"
       ]
      ]
     },
     {
      "th": "Tulog, natulog, natutulog, matutulog",
      "en": "sleep, slept, is sleeping, will sleep",
      "gloss": [
       [
        "sleep",
        "Tulog"
       ],
       [
        "slept",
        "natulog"
       ],
       [
        "is sleeping",
        "natutulog"
       ],
       [
        "will sleep",
        "matutulog"
       ]
      ]
     },
     {
      "th": "Kanina, ngayon, mamaya, bukas",
      "en": "earlier, now, later, tomorrow",
      "gloss": [
       [
        "earlier",
        "Kanina"
       ],
       [
        "now",
        "ngayon"
       ],
       [
        "later",
        "mamaya"
       ],
       [
        "tomorrow",
        "bukas"
       ]
      ]
     }
    ]
   }
  ],
  "words": [
   {
    "id": "song-is-buying",
    "en": "is buying",
    "th": "Bumibili"
   },
   {
    "id": "song-will-cook",
    "en": "will cook",
    "th": "Magluluto"
   },
   {
    "id": "song-sleep",
    "en": "sleep",
    "th": "Tulog"
   }
  ],
  "more": [
   {
    "id": "song-will-sleep",
    "en": "will sleep",
    "th": "Matutulog"
   }
  ]
 },
 {
  "id": "bahay-kubo",
  "title": "Bahay Kubo",
  "titleEn": "The Little Hut",
  "artist": "A folk song · traditional",
  "source": "",
  "video": "",
  "about": "The first song of every Filipino child: a small house on stilts, made of bamboo and palm leaves, and everything that grows around it. It is a list of vegetables, and people race to sing it without running out of breath.",
  "sections": [
   {
    "name": "Verse",
    "lines": [
     {
      "th": "Bahay kubo, kahit munti",
      "en": "the little hut, even though it is tiny",
      "gloss": [
       [
        "the little hut",
        "Bahay kubo"
       ],
       [
        "even though",
        "kahit"
       ],
       [
        "tiny",
        "munti"
       ]
      ]
     },
     {
      "th": "Ang halaman doon ay sari-sari",
      "en": "the plants there are of all kinds",
      "gloss": [
       [
        "the plants",
        "Ang halaman"
       ],
       [
        "there",
        "doon"
       ],
       [
        "of all kinds",
        "sari-sari"
       ]
      ]
     },
     {
      "th": "Singkamas at talong, sigarilyas at mani",
      "en": "turnips and aubergines, winged beans and peanuts",
      "gloss": [
       [
        "turnips",
        "Singkamas"
       ],
       [
        "and",
        "at"
       ],
       [
        "aubergines",
        "talong"
       ],
       [
        "winged beans",
        "sigarilyas"
       ],
       [
        "peanuts",
        "mani"
       ]
      ]
     },
     {
      "th": "Sitaw, bataw, patani",
      "en": "string beans, hyacinth beans, lima beans",
      "gloss": [
       [
        "string beans",
        "Sitaw"
       ],
       [
        "hyacinth beans",
        "bataw"
       ],
       [
        "lima beans",
        "patani"
       ]
      ]
     },
     {
      "th": "Kundol, patola, upo't kalabasa",
      "en": "wax gourd, sponge gourd, bottle gourd and squash",
      "gloss": [
       [
        "wax gourd",
        "Kundol"
       ],
       [
        "sponge gourd",
        "patola"
       ],
       [
        "bottle gourd and",
        "upo't"
       ],
       [
        "squash",
        "kalabasa"
       ]
      ]
     },
     {
      "th": "At saka mayroon pang labanos, mustasa",
      "en": "and then there are also radishes, mustard greens",
      "gloss": [
       [
        "and then",
        "At saka"
       ],
       [
        "there are also",
        "mayroon pang"
       ],
       [
        "radishes",
        "labanos"
       ],
       [
        "mustard greens",
        "mustasa"
       ]
      ]
     },
     {
      "th": "Sibuyas, kamatis, bawang at luya",
      "en": "onions, tomatoes, garlic and ginger",
      "gloss": [
       [
        "onions",
        "Sibuyas"
       ],
       [
        "tomatoes",
        "kamatis"
       ],
       [
        "garlic",
        "bawang"
       ],
       [
        "and",
        "at"
       ],
       [
        "ginger",
        "luya"
       ]
      ]
     },
     {
      "th": "Sa paligid-ligid ay puno ng linga",
      "en": "and all around it is full of sesame",
      "gloss": [
       [
        "all around",
        "Sa paligid-ligid"
       ],
       [
        "full of",
        "puno ng"
       ],
       [
        "sesame",
        "linga"
       ]
      ]
     }
    ]
   }
  ],
  "words": [
   {
    "id": "song-plant",
    "en": "a plant",
    "th": "Halaman"
   },
   {
    "id": "song-all-kinds",
    "en": "of all kinds",
    "th": "Sari-sari"
   },
   {
    "id": "song-onion",
    "en": "an onion",
    "th": "Sibuyas"
   },
   {
    "id": "song-garlic",
    "en": "garlic",
    "th": "Bawang"
   }
  ],
  "more": [
   {
    "id": "song-tomato",
    "en": "a tomato",
    "th": "Kamatis"
   },
   {
    "id": "song-ginger",
    "en": "ginger",
    "th": "Luya"
   }
  ]
 },
 {
  "id": "leron",
  "title": "Leron, Leron, Sinta",
  "titleEn": "Leron, My Love",
  "artist": "A folk song · traditional",
  "source": "",
  "video": "",
  "about": "A song for picking fruit. Someone climbs the papaya tree with a little basket to win a sweetheart, the branch breaks, and that is that: look for another one.",
  "sections": [
   {
    "name": "First verse",
    "lines": [
     {
      "th": "Leron, Leron, sinta",
      "en": "Leron, Leron, my love",
      "gloss": [
       [
        "Leron",
        "Leron"
       ],
       [
        "my love",
        "sinta"
       ]
      ]
     },
     {
      "th": "Buko ng papaya",
      "en": "buds of the papaya",
      "gloss": [
       [
        "buds",
        "Buko"
       ],
       [
        "of the papaya",
        "ng papaya"
       ]
      ]
     },
     {
      "th": "Dala-dala'y buslo",
      "en": "carrying a little basket",
      "gloss": [
       [
        "carrying",
        "Dala-dala'y"
       ],
       [
        "a little basket",
        "buslo"
       ]
      ]
     },
     {
      "th": "Sisidlan ng bunga",
      "en": "to put the fruit in",
      "gloss": [
       [
        "to put in",
        "Sisidlan"
       ],
       [
        "the fruit",
        "ng bunga"
       ]
      ]
     },
     {
      "th": "Pagdating sa dulo",
      "en": "on reaching the tip",
      "gloss": [
       [
        "on reaching",
        "Pagdating"
       ],
       [
        "the tip",
        "sa dulo"
       ]
      ]
     },
     {
      "th": "Nabali ang sanga",
      "en": "the branch broke",
      "gloss": [
       [
        "the branch",
        "ang sanga"
       ],
       [
        "broke",
        "Nabali"
       ]
      ]
     },
     {
      "th": "Kapos-kapalaran",
      "en": "out of luck",
      "gloss": [
       [
        "out of luck",
        "Kapos-kapalaran"
       ]
      ]
     },
     {
      "th": "Humanap ng iba",
      "en": "look for another",
      "gloss": [
       [
        "look for",
        "Humanap"
       ],
       [
        "another",
        "ng iba"
       ]
      ]
     }
    ]
   }
  ],
  "words": [
   {
    "id": "song-sweetheart",
    "en": "a sweetheart, my love (in songs)",
    "th": "Sinta"
   },
   {
    "id": "song-basket",
    "en": "a little basket",
    "th": "Buslo"
   },
   {
    "id": "song-fruit",
    "en": "a fruit",
    "th": "Bunga"
   }
  ],
  "more": [
   {
    "id": "song-branch",
    "en": "a branch",
    "th": "Sanga"
   },
   {
    "id": "song-another",
    "en": "another one",
    "th": "Iba"
   }
  ]
 },
 {
  "id": "sitsiritsit",
  "title": "Sitsiritsit",
  "titleEn": "The Butterfly Song",
  "artist": "A folk song · traditional",
  "source": "",
  "video": "",
  "about": "A teasing song from old Manila, full of insects and nonsense. Sitsiritsit is only a sound. The woman in the street struts like a rooster, and whoever won’t sell on credit will be eaten by the ants.",
  "sections": [
   {
    "name": "First verse",
    "lines": [
     {
      "th": "Sitsiritsit, alibangbang",
      "en": "sitsiritsit, butterfly",
      "gloss": [
       [
        "sitsiritsit",
        "Sitsiritsit"
       ],
       [
        "butterfly",
        "alibangbang"
       ]
      ]
     },
     {
      "th": "Salaginto at salagubang",
      "en": "the golden beetle and the brown beetle",
      "gloss": [
       [
        "the golden beetle",
        "Salaginto"
       ],
       [
        "and",
        "at"
       ],
       [
        "the brown beetle",
        "salagubang"
       ]
      ]
     },
     {
      "th": "Ang babae sa lansangan",
      "en": "the woman in the street",
      "gloss": [
       [
        "the woman",
        "Ang babae"
       ],
       [
        "in the street",
        "sa lansangan"
       ]
      ]
     },
     {
      "th": "Kung gumiri'y parang tandang",
      "en": "when she struts, she is like a rooster",
      "gloss": [
       [
        "when",
        "Kung"
       ],
       [
        "she struts",
        "gumiri'y"
       ],
       [
        "like",
        "parang"
       ],
       [
        "a rooster",
        "tandang"
       ]
      ]
     }
    ]
   },
   {
    "name": "Second verse",
    "lines": [
     {
      "th": "Santo Niño sa Pandakan",
      "en": "the Holy Child of Pandacan",
      "gloss": [
       [
        "the Holy Child",
        "Santo Niño"
       ],
       [
        "of Pandacan",
        "sa Pandakan"
       ]
      ]
     },
     {
      "th": "Puto-seko sa tindahan",
      "en": "dry rice cakes in the shop",
      "gloss": [
       [
        "dry rice cakes",
        "Puto-seko"
       ],
       [
        "in the shop",
        "sa tindahan"
       ]
      ]
     },
     {
      "th": "Kung ayaw mong magpautang",
      "en": "if you don't want to give credit",
      "gloss": [
       [
        "if",
        "Kung"
       ],
       [
        "you don't want",
        "ayaw mong"
       ],
       [
        "to give credit",
        "magpautang"
       ]
      ]
     },
     {
      "th": "Uubusin ka ng langgam",
      "en": "the ants will finish you off",
      "gloss": [
       [
        "the ants",
        "ng langgam"
       ],
       [
        "will finish you off",
        "Uubusin ka"
       ]
      ]
     }
    ]
   }
  ],
  "words": [
   {
    "id": "song-street",
    "en": "the street",
    "th": "Lansangan"
   },
   {
    "id": "song-like",
    "en": "like, as if",
    "th": "Parang"
   },
   {
    "id": "song-ant",
    "en": "an ant",
    "th": "Langgam"
   }
  ],
  "more": [
   {
    "id": "song-rooster",
    "en": "a rooster",
    "th": "Tandang"
   },
   {
    "id": "song-credit",
    "en": "to give credit, to lend",
    "th": "Magpautang"
   }
  ]
 }
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const song of window.SONGS) {
  for (const sec of song.sections || []) for (const line of sec.lines) if (!line.rom) line.rom = window.LANG.romanize(line.th);
  for (const w of [...song.words, ...(song.more || [])]) if (!w.rom) w.rom = window.LANG.romanize(w.th);
}

// Each song's words become a Words unit (key words first), so they get spaced repetition like everything else.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Song · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
