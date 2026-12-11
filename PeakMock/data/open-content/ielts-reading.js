// IELTS Academic Reading — open-source based materials.
// Passages are written by PeakMock using facts from Wikipedia articles
// (CC BY-SA 4.0). Each test lists its source article. Questions are original.

const WIKI = (title) => ({
  name: `Wikipedia — ${title.replace(/_/g, ' ')}`,
  url: `https://en.wikipedia.org/wiki/${title}`,
  license: 'CC BY-SA 4.0'
});

const TFNG = ['TRUE', 'FALSE', 'NOT GIVEN'];

module.exports = [
  {
    id: 'open-ielts-r-honeybee',
    exam: 'IELTS',
    section: 'Reading',
    part: 'Passage 1',
    title: 'The Hidden Language of the Honey Bee',
    category: 'Biology & Agriculture',
    difficulty: 'Medium',
    durationMinutes: 20,
    thumbnail: 'nature',
    source: WIKI('Western_honey_bee'),
    passage: `A healthy honey bee hive in midsummer is a crowded place. Between 40,000 and 80,000 insects may live inside a single colony, yet the community functions with remarkable order. At its centre is one fertile female, the queen. Around her are tens of thousands of female workers, which normally do not reproduce, and a small number of males, known as drones, whose main role is to mate with queens from other colonies.

The queen's productivity is extraordinary. At the height of the season she may lay more than 2,500 eggs in a single day, a quantity that weighs more than her own body. Early in her life she leaves the hive on so-called nuptial flights, during which she mates with anywhere from one to seventeen drones. These flights are usually completed within about two weeks of her emergence, and the sperm she collects must last for the rest of her life.

When a colony becomes too large, it reproduces by swarming. Before this happens, the workers raise one to two dozen new queens. The old queen then departs with a large proportion of the adult workers to look for a new home, leaving the original nest to one of her daughters. Scientists still disagree about exactly what share of the workers leave; estimates range from about half to roughly two-thirds.

Perhaps the most famous feature of honey bee behaviour is the way foragers share information about food. The Austrian scientist Karl von Frisch spent decades decoding this system, and in 1973 he was awarded the Nobel Prize in Physiology or Medicine for his work. Von Frisch identified two main signals. In the "round dance", a returning forager circles on the comb to announce that food is close, within about 50 metres of the hive, but the dance carries no information about direction. The "waggle dance" is more sophisticated: the angle of the dancer's straight run relative to vertical indicates the direction of the food relative to the sun, while the duration of the waggling indicates the distance.

The economic importance of these insects is enormous because of their role in pollination. In 2000, researchers at Cornell University estimated that honey bees contributed US$14.6 billion to the value of American food crops, and a 2005 estimate put their worldwide commercial value at just under $200 billion. The single largest managed pollination event on the planet takes place each year in the almond orchards of California, where growers typically need two hives per acre. More than a third of all the managed honey bees in the United States are transported there for the almond bloom.

This dependence has made recent losses a matter of serious concern. In the early 1990s, infestations of the parasitic Varroa mite severely reduced bee populations in North America and Europe. Then, in 2006 and 2007, American beekeepers reported a puzzling new problem: worker bees were abandoning hives in large numbers, leaving the queen and the stored food behind. The phenomenon was named colony collapse disorder, and it has been the subject of intensive research ever since. No single cause has been agreed upon; pesticides, parasites, viruses and poor nutrition have all been investigated as possible contributors.`,
    questions: [
      { id: 'q1', type: 'tfng', prompt: '1. A single queen may produce a daily quantity of eggs heavier than herself.', options: TFNG, answer: 'TRUE', explanation: 'The passage says she may lay more than 2,500 eggs a day, "a quantity that weighs more than her own body".' },
      { id: 'q2', type: 'tfng', prompt: '2. A queen mates with drones repeatedly throughout her life.', options: TFNG, answer: 'FALSE', explanation: 'Mating flights happen early and are completed within about two weeks; the sperm "must last for the rest of her life".' },
      { id: 'q3', type: 'tfng', prompt: '3. Experts agree that exactly two-thirds of the workers leave with the old queen.', options: TFNG, answer: 'FALSE', explanation: 'Scientists still disagree; estimates range from about half to roughly two-thirds.' },
      { id: 'q4', type: 'tfng', prompt: '4. Drones also take part in collecting nectar.', options: TFNG, answer: 'NOT GIVEN', explanation: 'The passage only says their main role is mating; foraging by drones is not discussed.' },
      { id: 'q5', type: 'mcq', prompt: '5. What information does the round dance provide?', options: ['A. The direction of food relative to the sun', 'B. That food is near the hive', 'C. The exact distance to the food', 'D. That the colony is about to swarm'], answer: 'B', explanation: 'The round dance announces food within about 50 metres but gives no direction.' },
      { id: 'q6', type: 'mcq', prompt: '6. In the waggle dance, distance is shown by', options: ['A. the angle of the straight run', 'B. the number of circles made', 'C. how long the bee waggles', 'D. the position of the sun'], answer: 'C', explanation: '"The duration of the waggling indicates the distance."' },
      { id: 'q7', type: 'mcq', prompt: '7. Why are honey bees taken to California each year?', options: ['A. To escape the Varroa mite', 'B. To pollinate almond orchards', 'C. To produce almond-flavoured honey', 'D. To be studied by Cornell researchers'], answer: 'B', explanation: 'The almond bloom is the largest managed pollination event in the world.' },
      { id: 'q8', type: 'gap', prompt: '8. Karl von Frisch received a Nobel Prize in the year ______. (NUMBER)', options: [], answer: '1973', explanation: 'He was awarded the prize in 1973.' },
      { id: 'q9', type: 'gap', prompt: '9. Almond growers usually need ______ hives for every acre. (ONE WORD OR A NUMBER)', options: [], answer: 'two|2', explanation: '"Growers typically need two hives per acre."' },
      { id: 'q10', type: 'gap', prompt: '10. In the early 1990s, bee numbers fell because of a parasite called the ______ mite. (ONE WORD)', options: [], answer: 'Varroa', explanation: 'Infestations of the parasitic Varroa mite reduced populations.' },
      { id: 'q11', type: 'gap', prompt: '11. A healthy midsummer colony may contain up to ______ bees. (NUMBER)', options: [], answer: '80000|80,000', explanation: 'Paragraph 1: between 40,000 and 80,000.' },
      { id: 'q12', type: 'tfng', prompt: '12. Researchers have identified a single main cause of colony collapse disorder.', options: TFNG, answer: 'FALSE', explanation: '"No single cause has been agreed upon".' },
      { id: 'q13', type: 'mcq', prompt: '13. What was unusual about the behaviour seen in colony collapse disorder?', options: ['A. Queens left the hive with most workers', 'B. Workers left the hive, leaving the queen and food behind', 'C. Bees stopped performing the waggle dance', 'D. Drones attacked the workers'], answer: 'B', explanation: 'Final paragraph.' }
    ]
  },

  {
    id: 'open-ielts-r-printing',
    exam: 'IELTS',
    section: 'Reading',
    part: 'Passage 2',
    title: 'How Movable Type Changed Europe',
    category: 'History of Technology',
    difficulty: 'Medium',
    durationMinutes: 20,
    thumbnail: 'history',
    source: WIKI('Printing_press'),
    passage: `A. Around 1440, in the German city of Mainz, a goldsmith named Johannes Gutenberg developed a machine that would transform the circulation of knowledge in Europe. His invention combined several existing technologies — the screw press used for making wine and olive oil, oil-based inks, and a method of casting individual metal letters in large numbers. Gutenberg's type case is estimated to have contained around 290 separate compartments for letters and symbols. The earliest written record of his experiments is not a book at all but a lawsuit brought against him in 1439 by his former business partners.

B. Gutenberg was not the first person to print with movable type. In China, the craftsman Bi Sheng created movable characters made of baked clay in the eleventh century, during the Song dynasty. In Korea, printers went further and produced metal type; the oldest surviving book printed with metal movable type, known as the Jikji, dates from 1377, more than seventy years before Gutenberg's work. However, the thousands of characters needed to write Chinese made movable type less practical in East Asia than the small alphabet used in European languages, and woodblock printing remained dominant there for centuries.

C. In Europe, by contrast, the technology spread with astonishing speed. For several years Gutenberg's workshop was the only one of its kind, but by 1480 printers were already active in about 110 places, and by the end of the fifteenth century roughly 270 European cities had printing presses. Italy was particularly receptive: by 1500 there were print shops in 77 of its cities and towns. The growth in output was even more striking. Historians estimate that European presses had produced more than 20 million copies of books by 1500, and between 150 and 200 million by 1600.

D. Speed was the key commercial advantage. A hand-operated press of around 1600 could produce between 1,500 and 3,600 impressions in a working day. In comparison, manual woodblock printing could produce roughly 1,500 to 2,000 double sheets per day, and copying by hand was slower by far. As books became cheaper, they reached new readers, particularly among the urban middle classes, and literacy rates gradually rose.

E. The press also changed the nature of authorship. For the first time, writers could become famous across the continent within their own lifetimes. The Dutch scholar Erasmus sold at least 750,000 copies of his works before his death in 1536. The religious reformer Martin Luther made even more dramatic use of the new medium: between 1518 and 1520 alone, around 300,000 printed copies of his writings were distributed, helping his ideas to spread far beyond the reach of any preacher. Publishers such as Aldus Manutius in Venice, meanwhile, made classical Greek texts widely available in affordable printed editions.

F. The technology soon travelled beyond Europe. The first press in the Americas was set up in Mexico City by Juan Pablos in 1539, and Jesuit missionaries established a press in Goa, India, in 1556. Centuries later, in 1997, a panel of journalists compiling a list for Time Life magazine named Gutenberg's invention the most important event of the second millennium.`,
    questions: [
      { id: 'q1', type: 'mcq', prompt: '1. Which paragraph explains why movable type was less useful in East Asia?', options: ['A. Paragraph A', 'B. Paragraph B', 'C. Paragraph C', 'D. Paragraph D'], answer: 'B', explanation: 'Paragraph B mentions the thousands of characters needed for Chinese.' },
      { id: 'q2', type: 'mcq', prompt: '2. Which paragraph compares the daily output of different printing methods?', options: ['A. Paragraph B', 'B. Paragraph C', 'C. Paragraph D', 'D. Paragraph E'], answer: 'C', explanation: 'Paragraph D compares impressions per day with woodblock printing.' },
      { id: 'q3', type: 'mcq', prompt: '3. The first written evidence of Gutenberg\'s work is', options: ['A. a printed Bible', 'B. a legal case', 'C. a letter to a partner', 'D. a list of letters in his type case'], answer: 'B', explanation: 'The earliest record is "a lawsuit brought against him in 1439".' },
      { id: 'q4', type: 'tfng', prompt: '4. The Jikji was printed before Gutenberg\'s press was developed.', options: TFNG, answer: 'TRUE', explanation: 'It dates from 1377, more than seventy years earlier.' },
      { id: 'q5', type: 'tfng', prompt: '5. Gutenberg\'s workshop had competitors in Mainz from the very beginning.', options: TFNG, answer: 'FALSE', explanation: 'For several years his workshop was "the only one of its kind".' },
      { id: 'q6', type: 'tfng', prompt: '6. Erasmus earned more money from his books than Luther.', options: TFNG, answer: 'NOT GIVEN', explanation: 'Sales figures are given, but income is never compared.' },
      { id: 'q7', type: 'tfng', prompt: '7. Printing in the Americas started in the sixteenth century.', options: TFNG, answer: 'TRUE', explanation: 'Juan Pablos set up a press in Mexico City in 1539.' },
      { id: 'q8', type: 'gap', prompt: '8. By 1500, Italy had print shops in ______ cities and towns. (NUMBER)', options: [], answer: '77', explanation: 'Paragraph C: "77 of its cities and towns".' },
      { id: 'q9', type: 'gap', prompt: '9. Bi Sheng made his characters from baked ______. (ONE WORD)', options: [], answer: 'clay', explanation: 'Paragraph B: "movable characters made of baked clay".' },
      { id: 'q10', type: 'gap', prompt: '10. Aldus Manutius was based in the city of ______. (ONE WORD)', options: [], answer: 'Venice', explanation: 'Paragraph E: "Aldus Manutius in Venice".' },
      { id: 'q11', type: 'tfng', prompt: '11. Gutenberg\'s press combined technologies that already existed.', options: TFNG, answer: 'TRUE', explanation: 'Paragraph A lists the screw press, oil-based inks and metal casting.' },
      { id: 'q12', type: 'mcq', prompt: '12. Which paragraph describes how printing helped writers become famous?', options: ['A. Paragraph C', 'B. Paragraph D', 'C. Paragraph E', 'D. Paragraph F'], answer: 'C', explanation: 'Paragraph E: Erasmus and Luther.' },
      { id: 'q13', type: 'gap', prompt: '13. Jesuit missionaries set up a press in Goa in ______. (NUMBER)', options: [], answer: '1556', explanation: 'Paragraph F.' }
    ]
  },

  {
    id: 'open-ielts-r-ulughbeg',
    exam: 'IELTS',
    section: 'Reading',
    part: 'Passage 3',
    title: 'The Observatory of Ulugh Beg',
    category: 'History of Science — Central Asia',
    difficulty: 'Hard',
    durationMinutes: 20,
    thumbnail: 'history',
    source: WIKI('Ulugh_Beg_Observatory'),
    passage: `On a low hill on the outskirts of Samarkand, in present-day Uzbekistan, stand the remains of one of the most ambitious scientific buildings of the medieval world. The observatory was built in the 1420s on the orders of Ulugh Beg, the ruler of Samarkand, who was the son of Shah Rukh and the grandson of the conqueror Amir Timur. Unusually for a monarch, Ulugh Beg was himself a serious astronomer and mathematician, and he regarded the observatory as his most important project. Its foundations were laid in the early 1420s, and it is generally thought to have been completed around 1428, although historians continue to debate the exact date.

Ulugh Beg did not work alone. More than sixty mathematicians and astronomers were invited to Samarkand, creating what was in effect a research institute. The first director was Jamshid al-Kashi, a brilliant calculator; he was followed by Qadi Zada al-Rumi, and the last director was Ali Qushji. The design drew on an earlier tradition of Islamic observatories, particularly the one at Maragha in present-day Iran, which had been designed by Nasir al-Din al-Tusi in the thirteenth century.

The building itself was cylindrical, with a diameter of about 46 metres and a height of perhaps 30 to 33 metres, standing on a hill that raised it 21 metres above the surrounding ground. Its most remarkable feature was a gigantic instrument known as the Fakhri sextant, with a radius of just over 40 metres. At the time it was the largest astronomical instrument in the world. To prevent the structure from becoming dangerously tall, part of the sextant was built underground, in a trench about two metres wide. The scale was not mere display: because the arc was so large, each degree occupied roughly 70 centimetres, which meant that astronomers could read positions to a precision of a few seconds of arc.

The most celebrated product of this work was the Zij-i Sultani, a set of astronomical tables written in Persian and completed in 1437. It contained a catalogue of roughly a thousand stars, the first comprehensive star catalogue compiled from original observations since the time of Ptolemy. The tables also included trigonometric values of exceptional accuracy: the sine table was calculated to nine decimal places for most angles. Ulugh Beg's team measured the length of the tropical year as 365 days, 5 hours, 49 minutes and 15 seconds, a figure that differs from the modern value by only about 25 seconds. They also calculated the tilt of the Earth's axis at roughly 23.5 degrees.

The observatory's scientific life was short. In 1449 Ulugh Beg was murdered in a conspiracy involving his own son, Abd al-Latif, and the institution he had created soon fell into ruin. Its scholars dispersed; Ali Qushji eventually moved to Istanbul, taking with him knowledge that would influence later Ottoman science. For centuries the building's location was forgotten. It was not until 1908 that the Russian archaeologist Vassily Vyatkin, guided by an old document, uncovered the underground part of the great sextant. Today the site is a museum, and the curved trench of the instrument remains its most striking feature.`,
    questions: [
      { id: 'q1', type: 'ynng', prompt: '1. The writer suggests it was uncommon for a ruler to be a practising scientist.', options: ['YES', 'NO', 'NOT GIVEN'], answer: 'YES', explanation: '"Unusually for a monarch, Ulugh Beg was himself a serious astronomer".' },
      { id: 'q2', type: 'ynng', prompt: '2. Historians agree on the exact year the observatory was finished.', options: ['YES', 'NO', 'NOT GIVEN'], answer: 'NO', explanation: '"Historians continue to debate the exact date."' },
      { id: 'q3', type: 'ynng', prompt: '3. The Maragha observatory was larger than the one in Samarkand.', options: ['YES', 'NO', 'NOT GIVEN'], answer: 'NOT GIVEN', explanation: 'The size of Maragha is not mentioned.' },
      { id: 'q4', type: 'mcq', prompt: '4. Why was part of the Fakhri sextant placed below ground?', options: ['A. To protect it from earthquakes', 'B. To keep the building from being too tall', 'C. To observe stars during the day', 'D. To hide it from enemies'], answer: 'B', explanation: '"To prevent the structure from becoming dangerously tall".' },
      { id: 'q5', type: 'mcq', prompt: '5. What was the main advantage of the sextant\'s huge size?', options: ['A. It impressed foreign visitors', 'B. It allowed very precise readings', 'C. It could be used by many people at once', 'D. It required fewer assistants'], answer: 'B', explanation: 'Each degree was about 70 cm, allowing precision of a few seconds of arc.' },
      { id: 'q6', type: 'mcq', prompt: '6. What does the writer say about the Zij-i Sultani star catalogue?', options: ['A. It copied Ptolemy\'s observations', 'B. It was written in Arabic', 'C. It was based on new observations', 'D. It listed ten thousand stars'], answer: 'C', explanation: 'It was "compiled from original observations".' },
      { id: 'q7', type: 'gap', prompt: '7. The first director of the observatory was Jamshid ______. (ONE WORD)', options: [], answer: 'al-Kashi|al kashi|kashi', explanation: 'Paragraph 2.' },
      { id: 'q8', type: 'gap', prompt: '8. The Zij-i Sultani was completed in ______. (NUMBER)', options: [], answer: '1437', explanation: 'Paragraph 4.' },
      { id: 'q9', type: 'gap', prompt: '9. After the observatory\'s decline, Ali Qushji moved to ______. (ONE WORD)', options: [], answer: 'Istanbul', explanation: 'Paragraph 5.' },
      { id: 'q10', type: 'gap', prompt: '10. The remains of the sextant were found in 1908 by Vassily ______. (ONE WORD)', options: [], answer: 'Vyatkin', explanation: 'Paragraph 5.' },
      { id: 'q11', type: 'ynng', prompt: '11. The writer believes the size of the sextant was mainly for show.', options: ['YES', 'NO', 'NOT GIVEN'], answer: 'NO', explanation: '"The scale was not mere display".' },
      { id: 'q12', type: 'mcq', prompt: '12. How accurate was the team\'s measurement of the year?', options: ['A. Within about 25 seconds of the modern value', 'B. Within about 25 minutes', 'C. Exactly the same as the modern value', 'D. About one day too long'], answer: 'A', explanation: 'Paragraph 4.' },
      { id: 'q13', type: 'gap', prompt: '13. The observatory building had a diameter of about ______ metres. (NUMBER)', options: [], answer: '46', explanation: 'Paragraph 3.' },
      { id: 'q14', type: 'gap', prompt: '14. Today the observatory site is used as a ______. (ONE WORD)', options: [], answer: 'museum', explanation: 'Final paragraph.' }
    ]
  },

  {
    id: 'open-ielts-r-heatisland',
    exam: 'IELTS',
    section: 'Reading',
    part: 'Passage 1',
    title: 'Why Cities Are Warmer',
    category: 'Environment & Urban Planning',
    difficulty: 'Medium',
    durationMinutes: 20,
    thumbnail: 'city',
    source: WIKI('Urban_heat_island'),
    passage: `Cities cover only about half of one per cent of the Earth's land surface, yet they are home to more than half of the world's population. One consequence of this concentration is a phenomenon known as the urban heat island: built-up areas are noticeably warmer than the countryside that surrounds them.

The effect was first investigated in the 1810s by Luke Howard, an English pharmacist and amateur meteorologist who is better known today for naming the main types of cloud. Howard kept careful temperature records and found that the centre of London was on average 2.1 °C warmer at night than nearby rural areas. He did not give the phenomenon a name, but his observations are recognised as the first scientific description of it.

The main cause of the urban heat island is the replacement of natural land surfaces with artificial ones. Asphalt, brick and concrete absorb large amounts of solar energy during the day and release it slowly after dark; concrete, for example, can hold around 2,000 times as much heat as an equal volume of air. Tall buildings make the problem worse. Sunlight that strikes a street lined with high walls is reflected back and forth between surfaces instead of escaping into the sky, a process sometimes called the "urban canyon effect". Heat produced directly by human activity, such as vehicle engines and air-conditioning units, is a secondary factor. One study found that the waste heat released by air conditioners can raise night-time city temperatures by up to 1 °C — meaning that the very machines people use to stay cool help to make the city hotter.

In the United States, urban areas are typically 0.5 to 3.9 °C warmer than their surroundings during the day, and 1.1 to 2.8 °C warmer at night. The difference matters because high temperatures are dangerous. Research cited by public health specialists suggests that heat waves kill more Americans than hurricanes, floods and tornadoes combined, and the elderly and people living alone are at particular risk.

Fortunately, the problem can be reduced. Trees provide shade and release water vapour, and can lower air temperatures by around 5.6 °C and the temperature of surfaces beneath them by much more. However, cities are losing trees: a 2018 study by the US Forest Service estimated that American cities lose about 36 million trees every year. Another approach is to change the colour of roofs. A conventional asphalt roof reflects only 6 to 26 per cent of the sunlight that falls on it, whereas a so-called "cool roof" made of reflective material reflects at least 75 per cent. In a computer simulation of a 2018 heatwave in London, cool roofs reduced average outdoor temperatures by 1.2 °C, compared with just 0.3 °C for additional tree cover and 0.5 °C for solar panels. Most experts agree that no single measure is sufficient, and that a combination of strategies will be needed as the climate warms.`,
    questions: [
      { id: 'q1', type: 'tfng', prompt: '1. Luke Howard was a professional meteorologist.', options: TFNG, answer: 'FALSE', explanation: 'He was a pharmacist and "amateur meteorologist".' },
      { id: 'q2', type: 'tfng', prompt: '2. Howard invented the term "urban heat island".', options: TFNG, answer: 'FALSE', explanation: '"He did not give the phenomenon a name".' },
      { id: 'q3', type: 'tfng', prompt: '3. Waste heat from human activity is the main cause of urban heat islands.', options: TFNG, answer: 'FALSE', explanation: 'It is described as "a secondary factor".' },
      { id: 'q4', type: 'tfng', prompt: '4. Air conditioners can contribute to higher night-time temperatures.', options: TFNG, answer: 'TRUE', explanation: 'Waste heat can raise night temperatures by up to 1 °C.' },
      { id: 'q5', type: 'tfng', prompt: '5. Children are the group most at risk during heat waves.', options: TFNG, answer: 'NOT GIVEN', explanation: 'The passage mentions the elderly and people living alone; children are not discussed.' },
      { id: 'q6', type: 'mcq', prompt: '6. According to the London simulation, which measure lowered temperatures the most?', options: ['A. Planting more trees', 'B. Installing solar panels', 'C. Using cool roofs', 'D. Reducing air conditioning'], answer: 'C', explanation: 'Cool roofs: 1.2 °C, versus 0.3 °C and 0.5 °C.' },
      { id: 'q7', type: 'mcq', prompt: '7. What is the writer\'s conclusion?', options: ['A. Cool roofs alone will solve the problem', 'B. Several methods must be used together', 'C. Cities should stop using concrete', 'D. Tree planting is ineffective'], answer: 'B', explanation: '"A combination of strategies will be needed".' },
      { id: 'q8', type: 'gap', prompt: '8. Reflection of sunlight between tall buildings is called the urban ______ effect. (ONE WORD)', options: [], answer: 'canyon', explanation: 'Paragraph 3.' },
      { id: 'q9', type: 'gap', prompt: '9. Concrete can store about ______ times more heat than the same volume of air. (NUMBER)', options: [], answer: '2000|2,000', explanation: 'Paragraph 3.' },
      { id: 'q10', type: 'gap', prompt: '10. A cool roof reflects at least ______ per cent of sunlight. (NUMBER)', options: [], answer: '75', explanation: 'Paragraph 5.' },
      { id: 'q11', type: 'gap', prompt: '11. Cities cover about ______ per cent of the Earth\'s land surface. (NUMBER)', options: [], answer: '0.5|half|half of one|one half', explanation: 'Paragraph 1: about half of one per cent.' },
      { id: 'q12', type: 'gap', prompt: '12. Luke Howard is better known for naming the main types of ______. (ONE WORD)', options: [], answer: 'cloud|clouds', explanation: 'Paragraph 2.' },
      { id: 'q13', type: 'tfng', prompt: '13. American cities lose about 36 million trees every year.', options: TFNG, answer: 'TRUE', explanation: 'Final paragraph: the 2018 US Forest Service estimate.' }
    ]
  },

  {
    id: 'open-ielts-r-aralsea',
    exam: 'IELTS',
    section: 'Reading',
    part: 'Passage 2',
    title: 'The Shrinking of the Aral Sea',
    category: 'Geography & Environment',
    difficulty: 'Medium',
    durationMinutes: 20,
    thumbnail: 'nature',
    source: WIKI('Aral_Sea'),
    passage: `In 1960 the Aral Sea, which lies on the border between Kazakhstan and Uzbekistan, was the fourth-largest lake in the world. It covered about 68,000 square kilometres and held roughly 1,100 cubic kilometres of water. Fed by two great rivers, the Amu Darya in the south and the Syr Darya in the north-east, it supported a thriving fishing industry and moderated the harsh continental climate of the surrounding region.

Within a few decades, however, it had become one of the world's most notorious environmental disasters. In the early 1960s, Soviet planners decided to divert the water of both rivers to irrigate the desert for agriculture, above all for growing cotton. The scheme was, in narrow economic terms, a success: by 1988 Uzbekistan was the largest cotton exporter in the world. But the volume of water taken from the rivers doubled between 1960 and 2000, and far less reached the sea.

The result was a steady and accelerating decline. During the 1960s the water level fell by about 20 centimetres a year; in the 1970s the rate increased to 50–60 centimetres, and in the 1980s to 80–90 centimetres annually. Between 1960 and 1998 the surface area of the sea decreased by 60 per cent and its volume by 80 per cent. In 1987 the falling waters divided the lake into two separate bodies, the North Aral Sea and the much larger South Aral Sea. As the water evaporated, the remaining sea became saltier: salinity rose from about 10 grams per litre to around 30 grams per litre by 1990, approaching that of ocean water.

The consequences for local people were severe. At its peak the fishing industry had employed around 40,000 people, but commercial fishing had ended by 1987, and former ports were left many kilometres from the shore, surrounded by the rusting hulls of abandoned boats. Winds now carry salt and dust, contaminated with agricultural chemicals, from the exposed seabed across the region. Public health suffered: in 2009, child mortality in the area stood at 75 per 1,000, and more than a quarter of babies were born underweight.

Efforts to save part of the sea have produced mixed results. In 2005 Kazakhstan, with support from the World Bank, completed the Kok-Aral Dam, which separates the northern part of the lake from the southern basin. By 2008 the water level of the North Aral had risen by 12 metres compared with 2003, salinity had fallen, and fish stocks had begun to recover. The South Aral has fared far worse. Satellite images taken by NASA in August 2014 showed that its eastern basin had dried up completely for the first time in modern history; the area is now known as the Aralkum Desert. To stabilise the dry seabed and reduce dust storms, Kazakhstan announced in 2021 a plan to plant the drought-tolerant saxaul shrub across one million hectares.`,
    questions: [
      { id: 'q1', type: 'mcq', prompt: '1. Why was water diverted from the Amu Darya and Syr Darya?', options: ['A. To generate electricity', 'B. To supply growing cities', 'C. To irrigate crops such as cotton', 'D. To prevent flooding'], answer: 'C', explanation: 'Paragraph 2: to irrigate the desert, "above all for growing cotton".' },
      { id: 'q2', type: 'mcq', prompt: '2. What happened to the rate at which the water level fell?', options: ['A. It stayed the same each decade', 'B. It increased each decade', 'C. It slowed after 1970', 'D. It reversed in the 1980s'], answer: 'B', explanation: '20 cm → 50–60 cm → 80–90 cm per year.' },
      { id: 'q3', type: 'mcq', prompt: '3. What has been the effect of the Kok-Aral Dam?', options: ['A. Both parts of the sea have recovered', 'B. The North Aral has partly recovered', 'C. The South Aral has become less salty', 'D. Fishing has stopped in the north'], answer: 'B', explanation: 'North Aral water rose 12 m and fish stocks began to recover.' },
      { id: 'q4', type: 'tfng', prompt: '4. In 1960 the Aral Sea was the largest lake in Asia.', options: TFNG, answer: 'NOT GIVEN', explanation: 'It was the fourth-largest in the world; its rank in Asia is not given.' },
      { id: 'q5', type: 'tfng', prompt: '5. The sea divided into two parts in 1987.', options: TFNG, answer: 'TRUE', explanation: 'Paragraph 3.' },
      { id: 'q6', type: 'tfng', prompt: '6. By 1990 the Aral Sea was saltier than ocean water.', options: TFNG, answer: 'FALSE', explanation: 'Salinity reached about 30 g/L, "approaching" ocean water — not exceeding it.' },
      { id: 'q7', type: 'tfng', prompt: '7. The World Bank helped to fund the Kok-Aral Dam.', options: TFNG, answer: 'TRUE', explanation: '"With support from the World Bank".' },
      { id: 'q8', type: 'gap', prompt: '8. At its peak, the fishing industry employed about ______ people. (NUMBER)', options: [], answer: '40000|40,000', explanation: 'Paragraph 4.' },
      { id: 'q9', type: 'gap', prompt: '9. The dried eastern basin is now called the ______ Desert. (ONE WORD)', options: [], answer: 'Aralkum', explanation: 'Paragraph 5.' },
      { id: 'q10', type: 'gap', prompt: '10. Kazakhstan plans to plant ______ shrubs on the exposed seabed. (ONE WORD)', options: [], answer: 'saxaul', explanation: 'Paragraph 5.' },
      { id: 'q11', type: 'gap', prompt: '11. By 1988, Uzbekistan was the world\'s largest exporter of ______. (ONE WORD)', options: [], answer: 'cotton', explanation: 'Paragraph 2.' },
      { id: 'q12', type: 'tfng', prompt: '12. Winds from the dry seabed carry dust containing agricultural chemicals.', options: TFNG, answer: 'TRUE', explanation: 'Paragraph 4.' },
      { id: 'q13', type: 'tfng', prompt: '13. The South Aral Sea is expected to refill within twenty years.', options: TFNG, answer: 'NOT GIVEN', explanation: 'No prediction about refilling is made.' }
    ]
  },

  {
    id: 'open-ielts-r-penicillin',
    exam: 'IELTS',
    section: 'Reading',
    part: 'Passage 1',
    title: 'From Mould to Medicine: The Story of Penicillin',
    category: 'History of Medicine',
    difficulty: 'Medium',
    durationMinutes: 20,
    thumbnail: 'medicine',
    source: WIKI('History_of_penicillin'),
    passage: `In September 1928, the Scottish scientist Alexander Fleming returned from a holiday to his laboratory at St Mary's Hospital in London and noticed something unusual. One of the dishes in which he had been growing the bacterium Staphylococcus aureus had been contaminated by a blue-green mould, and around the mould there was a clear zone where no bacteria were growing. Fleming concluded that the mould was producing a substance that killed bacteria. On 7 March 1929 he named this substance "penicillin", after the mould, which is now known as Penicillium rubens. It is generally believed that the spores had drifted in from a laboratory on the floor below, where another researcher was working with moulds.

Fleming published his findings in 1929, but the paper attracted little attention, and he found it very difficult to purify the substance. For almost a decade, penicillin remained a laboratory curiosity. The breakthrough came at the University of Oxford, where in 1939 a team led by the Australian pathologist Howard Florey began a systematic study of antibacterial substances. The biochemist Ernst Chain had drawn the team's attention to Fleming's paper. Funding was modest at first — the Medical Research Council initially provided just £250 — but the Rockefeller Foundation in the United States later agreed to contribute US$5,000 a year for five years. Another team member, Norman Heatley, devised ingenious methods for extracting and purifying the drug.

On 25 May 1940 the team carried out a decisive experiment. Eight mice were infected with a deadly dose of bacteria, and four of them were then treated with penicillin. By the following morning all four untreated mice were dead, while the treated mice were alive. Florey is said to have described the result as "a miracle". The team published their results in the medical journal The Lancet in August 1940.

Treating humans was far harder, because enormous quantities of the drug were needed. The first patient was a police officer, Albert Alexander, who had developed a severe infection. Treatment began on 12 February 1941, and at first he improved dramatically. But supplies ran out, despite efforts to recover penicillin from his urine, and he died on 15 March. The tragedy showed that the drug worked but that mass production was essential.

Because wartime Britain lacked the industrial capacity, Florey and Heatley travelled to the United States. At a government laboratory in Peoria, Illinois, researchers searched for more productive strains of the mould. In 1943 a particularly productive strain was found on a mouldy cantaloupe melon bought in a local market. American production rose from 21 billion units in 1943 to an estimated 6,852 billion units in 1945, by which time penicillin was saving the lives of large numbers of wounded soldiers.

In 1945 Fleming, Florey and Chain shared the Nobel Prize in Physiology or Medicine. In his Nobel lecture, Fleming issued a warning that now seems prophetic: if people took too little of the drug, he said, bacteria could become resistant to it. Antibiotic resistance is today regarded as one of the most serious threats to global health.`,
    questions: [
      { id: 'q1', type: 'tfng', prompt: '1. Fleming deliberately added mould to his bacteria cultures.', options: TFNG, answer: 'FALSE', explanation: 'The dish "had been contaminated" accidentally.' },
      { id: 'q2', type: 'tfng', prompt: '2. Fleming\'s 1929 paper immediately interested many scientists.', options: TFNG, answer: 'FALSE', explanation: '"The paper attracted little attention".' },
      { id: 'q3', type: 'tfng', prompt: '3. Ernst Chain was Australian.', options: TFNG, answer: 'NOT GIVEN', explanation: 'Florey is described as Australian; Chain\'s nationality is not stated.' },
      { id: 'q4', type: 'tfng', prompt: '4. All the mice given penicillin survived the night.', options: TFNG, answer: 'TRUE', explanation: '"The treated mice were alive."' },
      { id: 'q5', type: 'mcq', prompt: '5. Why did Albert Alexander die?', options: ['A. Penicillin had no effect on his infection', 'B. He was allergic to the drug', 'C. There was not enough penicillin to continue treatment', 'D. The treatment began too late'], answer: 'C', explanation: '"Supplies ran out" after he first improved.' },
      { id: 'q6', type: 'mcq', prompt: '6. Why did Florey and Heatley go to the United States?', options: ['A. To receive the Nobel Prize', 'B. To find industrial capacity for mass production', 'C. To escape the war', 'D. To meet Fleming'], answer: 'B', explanation: 'Wartime Britain "lacked the industrial capacity".' },
      { id: 'q7', type: 'mcq', prompt: '7. What did Fleming warn about in his Nobel lecture?', options: ['A. The high cost of penicillin', 'B. The danger of bacteria becoming resistant', 'C. Side effects of the drug', 'D. Competition from other countries'], answer: 'B', explanation: 'Final paragraph.' },
      { id: 'q8', type: 'gap', prompt: '8. The Medical Research Council first gave the Oxford team £______. (NUMBER)', options: [], answer: '250', explanation: 'Paragraph 2.' },
      { id: 'q9', type: 'gap', prompt: '9. A productive strain of mould was discovered on a ______. (ONE WORD)', options: [], answer: 'cantaloupe|melon', explanation: 'Paragraph 5.' },
      { id: 'q10', type: 'gap', prompt: '10. The Oxford team published their mouse results in the journal The ______. (ONE WORD)', options: [], answer: 'Lancet', explanation: 'Paragraph 3.' },
      { id: 'q11', type: 'gap', prompt: '11. The Rockefeller Foundation agreed to give US$______ a year. (NUMBER)', options: [], answer: '5000|5,000', explanation: 'Paragraph 2.' },
      { id: 'q12', type: 'tfng', prompt: '12. Albert Alexander was a doctor at the Oxford hospital.', options: TFNG, answer: 'FALSE', explanation: 'He was a police officer.' },
      { id: 'q13', type: 'gap', prompt: '13. The government laboratory that found a better strain was in Peoria, ______. (ONE WORD)', options: [], answer: 'Illinois', explanation: 'Paragraph 5.' }
    ]
  },

  {
    id: 'open-ielts-r-coral',
    exam: 'IELTS',
    section: 'Reading',
    part: 'Passage 3',
    title: 'Coral Reefs: Cities Beneath the Sea',
    category: 'Marine Biology',
    difficulty: 'Hard',
    durationMinutes: 20,
    thumbnail: 'ocean',
    source: WIKI('Coral_reef'),
    passage: `Coral reefs occupy a tiny fraction of the ocean. Their total area is estimated at around 284,300 square kilometres — less than 0.1 per cent of the ocean's surface — and more than 90 per cent of that area lies in the Indo-Pacific region. Yet these structures support at least a quarter of all marine species, a concentration of life that has led biologists to describe them as the rainforests of the sea.

A reef is built by colonies of tiny animals called coral polyps, which secrete skeletons of calcium carbonate. Over thousands of years, these skeletons accumulate into massive formations. A healthy tropical reef grows upward by between 1 and 25 centimetres a year, and outward by 1 to 3 centimetres. The secret of this productivity lies in a partnership. Living inside the tissues of most reef-building corals are microscopic algae known as zooxanthellae — on average around a million of them in every cubic centimetre of coral. The algae carry out photosynthesis and pass much of the energy they produce to their host; corals obtain up to 90 per cent of their nutrients in this way. In return, the algae receive shelter and the waste products they need for growth. Because the algae depend on sunlight, reef-building corals are found mainly in clear, shallow water.

The origins of one type of reef puzzled scientists for a long time. Atolls are ring-shaped reefs that enclose a lagoon, often in the middle of a deep ocean far from any land. During the voyage of HMS Beagle in the 1830s, the young Charles Darwin proposed an explanation. He suggested that a reef first forms as a fringe around a volcanic island. As the island slowly sinks, the coral keeps growing upward, so that the fringe becomes a barrier reef separated from the shore by a lagoon. Eventually the island disappears beneath the water entirely, leaving only a ring of coral: an atoll. Darwin's theory, which depended on the gradual subsidence of the ocean floor, was largely confirmed by deep drilling in the twentieth century.

Today the main threat to reefs is rising ocean temperature. When water becomes too warm, corals expel their algae and turn white, a process known as bleaching. A bleached coral is not dead, but without its algae it is starving, and if high temperatures persist it will die. Bleaching events are often associated with El Niño, a climate pattern that recurs every four to seven years. Worryingly, the interval between severe warming events has shortened from around a decade to five or six years, leaving reefs less time to recover. Shallow tropical reefs are estimated to have declined by half since 1950, and global reef cover fell by 14 per cent between 2009 and 2018 alone.

The loss would be costly in human terms as well. Reefs protect coastlines from storms, support fisheries and attract tourists, and although estimates of their economic value vary widely, some recent studies put it in the trillions of dollars a year. The Great Barrier Reef off north-eastern Australia, which consists of more than 2,900 individual reefs and 900 islands stretching over some 2,300 kilometres, is the most famous example — and one of the most closely monitored.`,
    questions: [
      { id: 'q1', type: 'mcq', prompt: '1. Why are coral reefs compared to rainforests?', options: ['A. They cover a large area', 'B. They contain a great variety of life', 'C. They produce most of the world\'s oxygen', 'D. They grow very quickly'], answer: 'B', explanation: 'They support at least a quarter of all marine species.' },
      { id: 'q2', type: 'mcq', prompt: '2. Reef-building corals live mainly in shallow, clear water because', options: ['A. the water is warmer there', 'B. their algae need sunlight', 'C. there are fewer predators', 'D. calcium carbonate dissolves in deep water'], answer: 'B', explanation: '"Because the algae depend on sunlight".' },
      { id: 'q3', type: 'mcq', prompt: '3. According to Darwin, what is the correct order of reef formation?', options: ['A. atoll → barrier reef → fringing reef', 'B. barrier reef → fringing reef → atoll', 'C. fringing reef → barrier reef → atoll', 'D. fringing reef → atoll → barrier reef'], answer: 'C', explanation: 'Paragraph 3.' },
      { id: 'q4', type: 'tfng', prompt: '4. Darwin\'s explanation of atolls was later supported by drilling.', options: TFNG, answer: 'TRUE', explanation: '"Largely confirmed by deep drilling".' },
      { id: 'q5', type: 'tfng', prompt: '5. A bleached coral is already dead.', options: TFNG, answer: 'FALSE', explanation: '"A bleached coral is not dead".' },
      { id: 'q6', type: 'tfng', prompt: '6. Pollution from tourism is the main cause of coral bleaching.', options: TFNG, answer: 'FALSE', explanation: 'The main threat is rising ocean temperature.' },
      { id: 'q7', type: 'tfng', prompt: '7. Coral reefs in the Atlantic are recovering faster than those in the Pacific.', options: TFNG, answer: 'NOT GIVEN', explanation: 'No regional comparison of recovery is made.' },
      { id: 'q8', type: 'gap', prompt: '8. The algae living inside corals are called ______. (ONE WORD)', options: [], answer: 'zooxanthellae', explanation: 'Paragraph 2.' },
      { id: 'q9', type: 'gap', prompt: '9. Corals receive up to ______ per cent of their nutrients from algae. (NUMBER)', options: [], answer: '90', explanation: 'Paragraph 2.' },
      { id: 'q10', type: 'gap', prompt: '10. Global reef cover fell by ______ per cent between 2009 and 2018. (NUMBER)', options: [], answer: '14', explanation: 'Paragraph 4.' },
      { id: 'q11', type: 'gap', prompt: '11. Coral skeletons are made of calcium ______. (ONE WORD)', options: [], answer: 'carbonate', explanation: 'Paragraph 2.' },
      { id: 'q12', type: 'mcq', prompt: '12. What does the writer say about the interval between severe warming events?', options: ['A. It has become longer', 'B. It has become shorter', 'C. It has stayed at about ten years', 'D. It is impossible to measure'], answer: 'B', explanation: 'From around a decade to five or six years.' },
      { id: 'q13', type: 'gap', prompt: '13. Darwin proposed his theory of atolls during the voyage of HMS ______. (ONE WORD)', options: [], answer: 'Beagle', explanation: 'Paragraph 3.' },
      { id: 'q14', type: 'tfng', prompt: '14. Estimates of the economic value of reefs are all very similar.', options: TFNG, answer: 'FALSE', explanation: '"Estimates ... vary widely".' }
    ]
  }
];
