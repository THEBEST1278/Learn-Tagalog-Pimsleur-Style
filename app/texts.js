// Short texts to read (Letters › Read › Short texts): signs, messages and a story, from words of the course.
// after: the unit that has most of its words. voice: who reads it ('male', 'female'; null: the learner's own voice).
//   lines: [Tagalog, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
//   questions: [question, right answer, wrong, wrong]; a number stands for that line of the text (0: the first)
window.TEXTS = [
  { key: "signs", level: "A1", after: "directions", voice: null, title: "Signs in town", kind: "Signs", lines: [
    ["bukas", null, "Open"],
    ["sarado ngayon", null, "Closed today"],
    ["labasan", null, "Exit"],
    ["CR", null, "Toilet"],
    ["botika", null, "Pharmacy"],
  ], questions: [
    ["Which sign shows the way out?", 2, 0, 4],
    ["You have a headache. Which sign do you look for?", 4, 3, 2],
    ["Which one tells you to come back tomorrow?", 1, 0, 3],
  ] },
  { key: "hello-note", level: "A1", after: "about-you", voice: "female", title: "Liza introduces herself", kind: "An introduction", lines: [
    ["kumusta! ako si Liza.", null, "Hello! My name is Liza."],
    ["nakatira ako sa Maynila.", null, "I live in Manila."],
    ["tatlumpung taong gulang na ako, at guro ako.", null, "I'm thirty, and I'm a teacher."],
    ["may asawa na ako, at dalawa ang anak ko.", null, "I'm married and I have two children."],
    ["gusto ko ang musika.", null, "I like music."],
  ], questions: [
    ["How old is Liza?", "Thirty", "Twenty", "Fifty"],
    ["What is her job?", "She's a teacher", "She's a doctor", "She's a student"],
    ["How many children does she have?", "Two", "One", "Three"],
  ] },
  { key: "late-friend", level: "A1", after: "telling-time", voice: "male", title: "A friend who's late", kind: "A message", lines: [
    ["kumusta! pasensya na, late ako.", null, "Hi! Sorry, I'm late."],
    ["ang lakas ng ulan.", null, "It's raining a lot."],
    ["nasa bus ako.", null, "I'm on the bus."],
    ["sampung minuto na lang, nasa café na ako.", null, "I'll be at the café in ten minutes."],
    ["gutom na gutom na ako! kita tayo!", null, "I'm very hungry! See you soon!"],
  ], questions: [
    ["What's the weather like?", "It's raining", "It's sunny", "It's snowing"],
    ["How is your friend coming?", "By bus", "By train", "On foot"],
    ["Where are you meeting?", "At the café", "At the station", "At the hotel"],
  ] },
  { key: "shopping-list", level: "A1", after: "market", voice: "female", title: "A shopping list", kind: "A note", lines: [
    ["pumunta ka sa palengke, please.", null, "Please go to the market."],
    ["kailangan natin ng tinapay, gatas at itlog.", null, "We need bread, milk and eggs."],
    ["at isang kilo ng kamatis.", null, "And a kilo of tomatoes."],
    ["huwag kang bumili ng isda: ang mahal!", null, "Don't buy fish: it's too expensive."],
    ["salamat! kita tayo mamayang gabi.", null, "Thank you! See you this evening."],
  ], questions: [
    ["How many tomatoes should you buy?", "One kilo", "Half a kilo", "Two kilos"],
    ["What should you not buy?", "Fish", "Eggs", "Bread"],
    ["When will you see each other?", "This evening", "Tomorrow", "On Sunday"],
  ] },
  { key: "trip-message", level: "A2", after: "past", voice: "female", title: "A message from Cebu", kind: "A message", lines: [
    ["kumusta! nasa Cebu na ako ngayon.", null, "Hi! I'm in Cebu now."],
    ["unang beses ko dito, at ang ganda!", null, "This is my first time here, and it's very beautiful."],
    ["pumunta ako sa museo kahapon.", null, "Yesterday I went to the museum."],
    ["ang sarap ng pagkain, at mura lang.", null, "The food is very good, and it's cheap."],
    ["uulan bukas, kaya nasa hotel lang ako.", null, "Tomorrow it will rain, so I'm staying at the hotel."],
    ["miss na kita!", null, "I miss you!"],
  ], questions: [
    ["What did your friend do yesterday?", "Went to the museum", "Went to the market", "Went to the beach"],
    ["How is the food?", "Good and cheap", "Good but expensive", "Not very good"],
    ["Why stay at the hotel tomorrow?", "It will rain", "It will be too hot", "The museum is closed"],
  ] },
  { key: "get-well", level: "A2", after: "health", voice: "female", title: "A message from Grandma", kind: "A message", lines: [
    ["kumusta, anak! kumusta ka ngayon?", null, "Hello, my dear! How are you today?"],
    ["sabi ng nanay mo, may lagnat ka.", null, "Your mum says you have a fever."],
    ["uminom ka ng tsaa at matulog ka nang matagal.", null, "Drink tea and sleep a lot."],
    ["huwag kang pumasok sa trabaho bukas.", null, "Don't go to work tomorrow."],
    ["ipagdarasal kita.", null, "I'm praying for you."],
    ["magpagaling ka! pagpalain ka ng Diyos!", null, "Get well soon. God bless you!"],
  ], questions: [
    ["What does Mum say?", "You have a fever", "You have a headache", "You're late"],
    ["What should you drink?", "Tea", "Coffee", "Milk"],
    ["What shouldn't you do tomorrow?", "Go to work", "Sleep a lot", "Drink tea"],
  ] },
  { key: "lost-wallet", level: "A2", after: "story", voice: null, title: "The lost wallet", kind: "A story", lines: [
    ["isang araw, pumunta si Ana sa palengke.", null, "One day Ana went to the market."],
    ["bigla niyang sinabi: \"nasaan ang pitaka ko?\"", null, "Suddenly she said: “Where is my wallet?”"],
    ["nag-aalala siya.", null, "She was very worried."],
    ["sabi ng isang lalaki: \"sa iyo ba ang pitakang ito?\"", null, "A man said: “Is this your wallet?”"],
    ["\"oo! salamat!\" sabi ni Ana.", null, "“Yes! Thank you!” said Ana."],
    ["sa huli, masaya siya. \"salamat sa Diyos!\"", null, "In the end she was happy. “Thank God!”"],
  ], questions: [
    ["Where did Ana go?", "To the market", "To the bank", "To the hotel"],
    ["What was missing?", "Her wallet", "Her phone", "Her key"],
    ["Who had it?", "A man", "A friend", "Her husband"],
  ] },
];
for (const t of window.TEXTS) for (const l of t.lines) if (!l[1]) l[1] = window.LANG.romanize(l[0]);
