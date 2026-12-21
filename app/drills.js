// New sentences for the listening drill (Listen › New sentences): things the learner has never heard,
// built only from words they already know. Not taught anywhere else, not on a review schedule.
// One set per unit, unlocked when that unit's words have been learned. The sentences in a set are close
// to each other on purpose: the wrong answers offered for one are the meanings of the others.
//   [Tagalog, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
// node tools/check_course.js checks these too.
(() => {
const S = (unit, ...items) => ({ unit, items: items.map(([th, en]) => [th, null, en]) });
window.SENTENCES = [
  S('greetings', ['Magandang gabi po, Lola!', 'Good evening, Grandma!'], ['Ako po si Jun.', 'My name is Jun.'], ['Kumusta ka na?', 'How are you now?'], ['Salamat, ingat!', 'Thank you, take care!']),
  S('getting-by', ['Hindi ko alam ang pangalan mo.', "I don't know your name."], ['Pakiulit po, dahan-dahan lang.', 'Say it again, please, slowly.'], ['Naiintindihan ko na.', 'I understand now.'], ['Paano sabihin ito sa Ingles?', 'How do you say this in English?']),
  S('numbers', ['Dalawampung taong gulang na ako.', "I'm twenty years old."], ['Tatlong libo.', 'Three thousand.'], ['Labing-apat.', 'Fourteen.'], ["Apatnapu't dalawa.", 'Forty-two.']),
  S('money', ['Magkano po ang isa?', 'How much is one?'], ['Mura ang mangga dito.', 'Mangoes are cheap here.'], ['Wala akong cash.', "I don't have cash."], ['Heto po ang limang daan.', "Here's five hundred."]),
  S('want-have-can', ['Ayaw ko ng kape.', "I don't want coffee."], ['May tanong ako.', 'I have a question.'], ['Kailangan ko ng pera.', 'I need money.'], ['Wala pong tubig dito.', "There's no water here."]),
  S('question-words', ['Kailan ka pupunta?', 'When are you going?'], ['Sino ang may gusto ng kape?', 'Who wants coffee?'], ['Bakit hindi?', 'Why not?'], ['Saan ka kumain?', 'Where did you eat?']),
  S('cafe', ['Dalawang mainit na tsaa po.', 'Two hot teas, please.'], ['Walang gatas, walang asukal.', 'No milk, no sugar.'], ['Gusto ko ng malamig na tubig.', 'I want cold water.'], ['Masarap ang tsaa dito.', 'The tea is good here.']),
  S('food', ['Hindi ako kumakain ng baboy.', "I don't eat pork."], ['Masarap ang inihaw na isda.', 'The grilled fish is delicious.'], ['Gutom ka na ba?', 'Are you hungry?'], ['Isa pang kanin po.', 'One more rice, please.']),
  S('market', ['Mas mura ang saging.', 'The bananas are cheaper.'], ['Isang kilong mangga po.', 'A kilo of mangoes, please.'], ['May pula po ba kayo?', 'Do you have a red one?'], ['Malaki ito para sa akin.', 'This is big for me.']),
  S('directions', ['Nasa tabi ng simbahan ang bangko.', 'The bank is next to the church.'], ['Kumanan ka sa kanto.', 'Turn right at the corner.'], ['Malayo ang palengke.', 'The market is far.'], ['Nasa likod ng eskuwelahan.', "It's behind the school."]),
  S('transport', ['Aalis ang bus ng alas-siyete.', 'The bus leaves at seven.'], ['Bababa po ako sa kanto.', "I'm getting off at the corner."], ['Sasakay tayo ng jeep.', "We'll take a jeepney."], ['Dito po ba ang terminal?', 'Is the terminal here?']),
  S('airport', ['Nasa loob ng maleta ang passport ko.', 'My passport is in the suitcase.'], ['Alas-nuwebe ang flight ko.', 'My flight is at nine.'], ['Tatlong linggo ako sa Pilipinas.', "I'm in the Philippines for three weeks."], ['Hinihintay ko ang bagahe ko.', "I'm waiting for my luggage."]),
  S('hotel', ['Nasa itaas ang kuwarto ninyo.', 'Your room is upstairs.'], ['Walang tuwalya sa kuwarto.', 'There are no towels in the room.'], ['Isang kuwarto para sa dalawang gabi.', 'One room for two nights.'], ['Sira po ang ilaw.', 'The light is broken.']),
  S('about-you', ['Taga-Maynila ang asawa ko.', 'My husband is from Manila.'], ['Hindi ako Pilipino.', "I'm not Filipino."], ['Nars ang nanay ko.', 'My mum is a nurse.'], ['Nakatira ako malapit dito.', 'I live near here.']),
  S('family', ['May dalawa akong kapatid.', 'I have two brothers and sisters.'], ['Guro ang tatay ko.', 'My dad is a teacher.'], ['Nakatira si lola sa probinsya.', 'Grandma lives in the province.'], ['Siya ang bunso.', "She's the youngest."]),
  S('free-time', ['Hindi ako marunong lumangoy.', "I can't swim."], ['Mahilig siya sa basketbol.', 'He likes basketball.'], ['Manood tayo ng basketbol.', "Let's watch basketball."], ['Gusto kong magbasa ng libro.', 'I want to read a book.']),
  S('days', ['Bukas ay Lunes.', 'Tomorrow is Monday.'], ['Kahapon ang birthday ko.', 'Yesterday was my birthday.'], ['Walang pasok sa Biyernes.', "There's no school on Friday."], ['Sa susunod na buwan ang Pasko.', 'Christmas is next month.']),
  S('telling-time', ['Alas-tres na ng hapon.', "It's three in the afternoon already."], ['Kumakain ako ng alas-sais.', 'I eat at six.'], ['Limang minuto na lang.', 'Just five more minutes.'], ['Mamaya na tayo umalis.', "Let's leave later."]),
  S('weather', ['Mainit bukas.', 'It will be hot tomorrow.'], ['Umulan kagabi.', 'It rained last night.'], ['Malakas ang hangin.', 'The wind is strong.'], ['Hindi malamig dito.', "It isn't cold here."]),
  S('feelings', ['Masaya ang mga bata.', 'The children are happy.'], ['Huwag kang matakot.', "Don't be scared."], ['Bakit ka galit sa akin?', 'Why are you angry with me?'], ['Pagod na si nanay.', 'Mum is tired.']),
  S('health', ['May lagnat ang anak ko.', 'My child has a fever.'], ['Masakit ang ngipin ko.', 'My tooth hurts.'], ['May gamot ka ba?', 'Do you have medicine?'], ['Magpahinga ka muna.', 'Get some rest first.']),
  S('phone', ['Tawagan mo ako bukas.', 'Call me tomorrow.'], ['Walang signal dito.', "There's no signal here."], ['Ano ang number ni Jun?', "What's Jun's number?"], ['I-text mo sa akin ang pangalan.', 'Text me the name.']),
  S('city', ['Malayo ang museo.', 'The museum is far.'], ['Sarado ang simbahan ngayon.', 'The church is closed today.'], ['Maraming tao sa mall.', 'There are a lot of people at the mall.'], ['Maganda ang ilog.', 'The river is beautiful.']),
  S('faith', ['Naniniwala ka ba sa Diyos?', 'Do you believe in God?'], ['Nasa simbahan si lola.', 'Grandma is at church.'], ['Nagdarasal kami araw-araw.', 'We pray every day.'], ['May misa bukas ng umaga.', "There's Mass tomorrow morning."]),
  S('manners', ['Kain na po kayo.', 'Please eat now.'], ['Salamat sa kape.', 'Thank you for the coffee.'], ['Pasensya na, busy ako.', "Sorry, I'm busy."], ['Para sa nanay mo ito.', 'This is for your mum.']),
  S('reactions', ['Totoo ba iyan?', 'Is that true?'], ['Sayang ang pagkain!', 'What a waste of food!'], ['Tama ka nga!', "You're right indeed!"], ['Naku, nakalimutan ko!', 'Oh no, I forgot!']),
  S('home', ['Nasa kusina ang pusa.', 'The cat is in the kitchen.'], ['Buksan mo ang pinto.', 'Open the door.'], ['Malaki ang bahay nila.', 'Their house is big.'], ['Nasa ibabaw ng mesa ang susi.', 'The key is on the table.']),
  S('problems', ['Nawala ang susi ko.', 'I lost my key.'], ['Nakalimutan ko ang pangalan niya.', 'I forgot his name.'], ['Walang kuryente sa bahay.', "There's no power at home."], ['Sira ang cellphone ko.', 'My phone is broken.']),
  S('opinions', ['Sa tingin ko, mahal ito.', 'I think this is expensive.'], ['Hindi mahirap ang Tagalog.', "Tagalog isn't difficult."], ['Sana umulan.', 'I hope it rains.'], ['Mas gusto ko ang kape.', 'I like coffee more.']),
  S('work', ['Nagtatrabaho siya sa ospital.', 'She works at a hospital.'], ['May trabaho ako bukas.', 'I have work tomorrow.'], ['Tapos na ang meeting.', 'The meeting is over.'], ['Naghahanap ng trabaho si Jun.', 'Jun is looking for a job.']),
  S('describing', ['Mabigat ang maleta mo.', 'Your suitcase is heavy.'], ['Matamis ang mangga.', 'The mango is sweet.'], ['Marumi ang kuwarto.', 'The room is dirty.'], ['Bagong kotse.', 'A new car.']),
  S('past', ['Bumili ako ng bagong sapatos.', 'I bought new shoes.'], ['Hindi ako pumunta.', "I didn't go."], ['Kumain na kami kanina.', 'We already ate earlier.'], ['Nakita ko ang nanay mo sa palengke.', 'I saw your mum at the market.']),
  S('future', ['Bibili ako ng tinapay bukas.', "I'll buy bread tomorrow."], ['Hindi siya pupunta.', "He won't go."], ['Kakain kami sa mall.', "We'll eat at the mall."], ['Babalik ako bukas.', "I'll be back tomorrow."]),
  S('doing-now', ['Nagluluto si nanay ng adobo.', 'Mum is cooking adobo.'], ['Kumakain ang aso.', 'The dog is eating.'], ['Natutulog pa siya.', "He's still sleeping."], ['Hinihintay kita.', "I'm waiting for you."]),
  S('comparing', ['Mas malamig sa Baguio.', "It's colder in Baguio."], ['Mas matangkad ang kuya ko.', 'My older brother is taller.'], ['Ito ang pinakamalaki.', 'This is the biggest one.'], ['Mas madali ito.', 'This one is easier.']),
  S('connectors', ['Gutom ako kasi hindi ako kumain.', "I'm hungry because I didn't eat."], ['Maliit pero maganda.', 'Small but beautiful.'], ['Kung mahal, ayaw ko.', "If it's expensive, I don't want it."], ['Uminom ka muna ng tubig.', 'Drink some water first.']),
  S('story', ['Isang araw, nawala ang aso.', 'One day, the dog got lost.'], ['Tumakbo ang bata sa bahay.', 'The child ran home.'], ['Sabi ni lola, kumain ka muna.', 'Grandma said, eat first.'], ['Biglang tumigil ang bus.', 'Suddenly the bus stopped.']),
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const set of window.SENTENCES) for (const it of set.items) if (!it[1]) it[1] = window.LANG.romanize(it[0]);
})();
