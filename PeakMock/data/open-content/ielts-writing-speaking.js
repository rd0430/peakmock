// IELTS Writing & Speaking prompts.
// Task 1 charts are drawn as SVG files in public/img/writing/.
// Data sources are listed on each test; prompts are PeakMock originals.

const ORIGINAL = { name: 'PeakMock original prompt', url: '', license: 'CC BY 4.0' };

const task2 = (id, title, prompt, category) => ({
  id: `open-ielts-w2-${id}`,
  exam: 'IELTS',
  section: 'Writing',
  part: 'Task 2',
  title,
  category,
  difficulty: 'Medium',
  durationMinutes: 40,
  thumbnail: 'book',
  source: ORIGINAL,
  prompt: `${prompt}\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.`,
  minWords: 250,
  questions: []
});

const speaking = (id, title, part1, part2, part3) => ({
  id: `open-ielts-s-${id}`,
  exam: 'IELTS',
  section: 'Speaking',
  part: 'Full Speaking',
  title,
  category: 'Speaking Parts 1–3',
  difficulty: 'Medium',
  durationMinutes: 14,
  thumbnail: 'family',
  source: ORIGINAL,
  prompt: [
    'PART 1 (4–5 minutes)',
    ...part1.map((q) => `• ${q}`),
    '',
    'PART 2 — Cue card (1 minute to prepare, 1–2 minutes to speak)',
    part2,
    '',
    'PART 3 (4–5 minutes)',
    ...part3.map((q) => `• ${q}`)
  ].join('\n'),
  minWords: 0,
  questions: []
});

module.exports = [
  // ---------------- WRITING TASK 1 ----------------
  {
    id: 'open-ielts-w1-aral',
    exam: 'IELTS',
    section: 'Writing',
    part: 'Task 1',
    title: 'Line Graph: Surface Area of the Aral Sea, 1960–2004',
    category: 'Line graph',
    difficulty: 'Medium',
    durationMinutes: 20,
    thumbnail: 'nature',
    imageUrl: '/img/writing/aral-sea-area.svg',
    source: { name: 'Data: Wikipedia — Aral Sea', url: 'https://en.wikipedia.org/wiki/Aral_Sea', license: 'CC BY-SA 4.0' },
    prompt: 'The graph below shows the surface area of the Aral Sea between 1960 and 2004.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.',
    minWords: 150,
    questions: []
  },
  {
    id: 'open-ielts-w1-urban',
    exam: 'IELTS',
    section: 'Writing',
    part: 'Task 1',
    title: 'Bar Chart: Share of World Population Living in Cities',
    category: 'Bar chart',
    difficulty: 'Medium',
    durationMinutes: 20,
    thumbnail: 'city',
    imageUrl: '/img/writing/urban-population.svg',
    source: { name: 'Data: UN DESA, World Urbanization Prospects 2018 (rounded)', url: 'https://population.un.org/wup/', license: 'Public statistics' },
    prompt: 'The chart below shows the percentage of the world\'s population living in urban areas in selected years, with a projection for 2050.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.',
    minWords: 150,
    questions: []
  },
  {
    id: 'open-ielts-w1-energy',
    exam: 'IELTS',
    section: 'Writing',
    part: 'Task 1',
    title: 'Table: Household Energy Use in Three Countries',
    category: 'Table',
    difficulty: 'Medium',
    durationMinutes: 20,
    thumbnail: 'city',
    imageUrl: '/img/writing/household-energy.svg',
    source: { name: 'Illustrative data created for practice', url: '', license: 'CC BY 4.0' },
    prompt: 'The table below shows how an average household\'s energy use was divided between five purposes in three countries.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.',
    minWords: 150,
    questions: []
  },

  // ---------------- WRITING TASK 2 ----------------
  task2('online-learning', 'Online Learning vs Classroom Learning',
    'Some people believe that university students should be able to study entirely online, while others think that attending classes in person is essential.\n\nDiscuss both views and give your own opinion.', 'Education — Discuss both views'),
  task2('remote-work', 'Working From Home',
    'More and more companies are allowing employees to work from home.\n\nDo the advantages of this trend outweigh the disadvantages?', 'Work — Advantages/Disadvantages'),
  task2('plastic', 'Reducing Plastic Waste',
    'Plastic waste is a serious problem in many countries.\n\nWhat are the causes of this problem, and what measures could be taken to solve it?', 'Environment — Problem/Solution'),
  task2('tourism', 'Tourism and Local Culture',
    'International tourism has brought enormous benefits to many places. At the same time, some people believe it threatens local cultures and the environment.\n\nTo what extent do you agree or disagree?', 'Tourism — Opinion'),
  task2('ai-jobs', 'Artificial Intelligence and Employment',
    'Some people think that artificial intelligence will create more jobs than it destroys. Others believe that it will lead to widespread unemployment.\n\nDiscuss both views and give your own opinion.', 'Technology — Discuss both views'),
  task2('sport-funding', 'Government Funding for Sport',
    'Some people think governments should spend money on professional sports teams and international events, while others think the money should be spent on sports facilities for ordinary people.\n\nDiscuss both views and give your own opinion.', 'Society — Discuss both views'),
  task2('elderly', 'Caring for Older People',
    'In many countries, the proportion of older people is steadily increasing.\n\nDoes this trend have more positive or negative effects on society?', 'Society — Positive/Negative'),
  task2('history-subject', 'Is History a Useful Subject?',
    'Some people think that studying history is a waste of time and that schools should focus on subjects such as science and technology.\n\nTo what extent do you agree or disagree?', 'Education — Opinion'),

  // ---------------- SPEAKING ----------------
  speaking('hometown', 'Speaking Test 1: Hometown & a Memorable Journey',
    ['Where is your hometown?', 'What do you like most about it?', 'Has your hometown changed much since you were a child?', 'Would you like to live there in the future? Why?'],
    'Describe a journey you remember well.\nYou should say:\n– where you went\n– how you travelled\n– who you went with\nand explain why you remember this journey well.',
    ['Why do people enjoy travelling to other countries?', 'How has tourism changed in your country in recent years?', 'Do you think people will travel more or less in the future? Why?', 'What are the effects of tourism on the environment?']),
  speaking('study', 'Speaking Test 2: Studies & a Useful Skill',
    ['Do you work or are you a student?', 'What subject do you enjoy most? Why?', 'Do you prefer studying alone or with other people?', 'What would you like to learn in the future?'],
    'Describe a skill you learned that has been useful to you.\nYou should say:\n– what the skill is\n– when and how you learned it\n– who helped you learn it\nand explain why this skill has been useful.',
    ['Which skills are most important for young people today?', 'Should schools teach practical skills such as cooking or managing money?', 'Is it better to learn from a teacher or from the internet?', 'Will the skills people need change in the next 20 years?']),
  speaking('technology', 'Speaking Test 3: Technology & a Useful App',
    ['How often do you use your phone?', 'What do you mainly use the internet for?', 'Do you think you spend too much time online?', 'Did you use computers much as a child?'],
    'Describe an app or website that you find useful.\nYou should say:\n– what it is\n– how you found out about it\n– how often you use it\nand explain why you find it useful.',
    ['How has technology changed the way people communicate?', 'Do older people find it difficult to use new technology? Why?', 'Should children\'s use of smartphones be limited?', 'What are the dangers of relying too much on technology?']),
  speaking('environment', 'Speaking Test 4: Nature & an Environmental Problem',
    ['Do you like spending time outdoors?', 'Is there a park near your home?', 'What is the weather like in your country?', 'Do you prefer the countryside or the city?'],
    'Describe an environmental problem in your country.\nYou should say:\n– what the problem is\n– what causes it\n– who is affected by it\nand explain what you think should be done about it.',
    ['Whose responsibility is it to protect the environment — individuals or governments?', 'How can schools teach children to care about nature?', 'Is it possible for economic growth and environmental protection to go together?', 'What environmental changes do you expect in the next fifty years?'])
];
