// IELTS Listening — original PeakMock scripts (free to use, CC BY 4.0).
// No recorded audio is needed: the test player reads the script aloud with the
// browser's built-in text-to-speech. Admins can attach a real MP3 at any time.
// Script format: one line per utterance, "SPEAKER: text". The transcript stays
// hidden until the candidate finishes the test.

const ORIGINAL = {
  name: 'PeakMock original script',
  url: '',
  license: 'CC BY 4.0'
};

module.exports = [
  {
    id: 'open-ielts-l-s1-gym',
    exam: 'IELTS',
    section: 'Listening',
    part: 'Section 1',
    title: 'Joining the Riverside Sports Centre',
    category: 'Everyday Conversation',
    difficulty: 'Easy',
    durationMinutes: 10,
    thumbnail: 'family',
    source: ORIGINAL,
    audioUrl: '',
    useTts: true,
    instructions: 'Complete the form. Write NO MORE THAN TWO WORDS AND/OR A NUMBER for each answer.',
    transcript: `RECEPTIONIST: Good morning, Riverside Sports Centre. How can I help you?
CALLER: Hi, I'd like to become a member, please. Could you tell me about the options?
RECEPTIONIST: Of course. We have three types of membership. The off-peak membership costs twenty-eight pounds a month and lets you use the centre before four p.m. on weekdays. The standard membership is forty-two pounds a month, with access at any time.
CALLER: And the third one?
RECEPTIONIST: That's the family membership, which is seventy-five pounds a month for two adults and up to three children.
CALLER: I think the standard one is best for me. I usually come after work.
RECEPTIONIST: Certainly. Can I take your name?
CALLER: Yes, it's Daniel Hargreaves. That's H-A-R-G-R-E-A-V-E-S.
RECEPTIONIST: Thank you. And your address?
CALLER: Forty-seven Mill Lane, Ashford.
RECEPTIONIST: And the postcode?
CALLER: TN24 8QL.
RECEPTIONIST: Lovely. Now, what's the best phone number to reach you on?
CALLER: My mobile: oh-seven-seven-one-five, three-six-two, nine-four-eight.
RECEPTIONIST: And how did you hear about us?
CALLER: A colleague recommended you. She goes to your yoga classes.
RECEPTIONIST: Great. Speaking of classes, standard members get two free classes a week. The most popular are spinning on Tuesdays and swimming lessons on Thursdays.
CALLER: Actually, I'm more interested in the climbing wall. Is that included?
RECEPTIONIST: The climbing wall requires a one-off induction session, which costs fifteen pounds. After that, it's free.
CALLER: Fine. When can I start?
RECEPTIONIST: Your membership can begin on Monday the third. Just bring a passport-sized photo for your card, and please remember to bring a padlock for the lockers.
CALLER: Perfect. Thanks very much.`,
    questions: [
      { id: 'q1', type: 'gap', prompt: '1. Off-peak membership: £______ per month', options: [], answer: '28|twenty-eight|twenty eight', explanation: '"The off-peak membership costs twenty-eight pounds a month".' },
      { id: 'q2', type: 'gap', prompt: '2. Off-peak members can use the centre before ______ on weekdays.', options: [], answer: '4 pm|4pm|4 p.m.|four pm|4|four', explanation: '"Before four p.m. on weekdays".' },
      { id: 'q3', type: 'gap', prompt: '3. Membership chosen: ______', options: [], answer: 'standard|standard membership', explanation: '"I think the standard one is best for me."' },
      { id: 'q4', type: 'gap', prompt: '4. Surname: ______', options: [], answer: 'Hargreaves', explanation: 'Spelled H-A-R-G-R-E-A-V-E-S.' },
      { id: 'q5', type: 'gap', prompt: '5. Address: 47 ______, Ashford', options: [], answer: 'Mill Lane', explanation: '"Forty-seven Mill Lane, Ashford."' },
      { id: 'q6', type: 'gap', prompt: '6. Heard about the centre from: a ______', options: [], answer: 'colleague', explanation: '"A colleague recommended you."' },
      { id: 'q7', type: 'gap', prompt: '7. Extra activity wanted: the ______', options: [], answer: 'climbing wall|climbing', explanation: '"I\'m more interested in the climbing wall."' },
      { id: 'q8', type: 'gap', prompt: '8. Induction session fee: £______', options: [], answer: '15|fifteen', explanation: '"A one-off induction session, which costs fifteen pounds."' },
      { id: 'q9', type: 'gap', prompt: '9. Start date: Monday the ______', options: [], answer: '3rd|third|3', explanation: '"Monday the third."' },
      { id: 'q10', type: 'gap', prompt: '10. Bring a photo and a ______ for the lockers.', options: [], answer: 'padlock', explanation: '"Please remember to bring a padlock for the lockers."' }
    ]
  },

  {
    id: 'open-ielts-l-s2-museum',
    exam: 'IELTS',
    section: 'Listening',
    part: 'Section 2',
    title: 'Volunteer Briefing at the City Museum',
    category: 'Social Monologue',
    difficulty: 'Medium',
    durationMinutes: 10,
    thumbnail: 'history',
    source: ORIGINAL,
    audioUrl: '',
    useTts: true,
    instructions: 'Choose the correct letter, A, B, C or D.',
    transcript: `GUIDE: Good morning, everyone, and welcome to the City Museum's volunteer programme. My name is Helen, and I coordinate the volunteers here. I'd like to start with a quick overview of the building and then explain what your duties will be.
GUIDE: The museum first opened in 1894, but the building you're standing in now is much newer. The original museum was damaged by fire in 1961, and this building opened in 1968. Last year we had just over two hundred thousand visitors, which was our best year ever.
GUIDE: As volunteers, your main job will be welcoming visitors and helping them find their way around. We don't expect you to be experts on every exhibit — the curators will do the specialist talks. However, we do ask you to learn the basic information about the three permanent galleries.
GUIDE: On the ground floor is the Natural History gallery, which is by far the most popular with families because of the dinosaur skeleton. The first floor has the Local History gallery, which includes a reconstruction of a Victorian schoolroom. And on the second floor there's the Textiles gallery, which is the quietest part of the museum, so it's a good place to send visitors who want somewhere calm.
GUIDE: Now, a few practical points. Volunteer shifts are four hours long, and we ask everyone to commit to at least one shift every fortnight. You'll sign in at the staff entrance on Mill Street, not at the main door. Please don't bring large bags, because staff lockers are quite small.
GUIDE: Lunch: volunteers get a thirty per cent discount in the café, and free tea and coffee in the staff room. You'll also receive free entry to all our temporary exhibitions, and you can bring one guest with you.
GUIDE: Finally, training. Everyone must complete a short first-aid course in their first month. It takes one afternoon, and the museum pays for it. After that, if you'd like to lead the children's activity sessions, there's an optional course on Saturday mornings.`,
    questions: [
      { id: 'q1', type: 'mcq', prompt: '1. When did the current museum building open?', options: ['A. 1894', 'B. 1961', 'C. 1968', 'D. 1986'], answer: 'C', explanation: '"This building opened in 1968."' },
      { id: 'q2', type: 'mcq', prompt: '2. What does Helen say about the number of visitors last year?', options: ['A. It was lower than expected', 'B. It was the highest ever', 'C. It was mostly families', 'D. It has stayed the same for years'], answer: 'B', explanation: '"Our best year ever."' },
      { id: 'q3', type: 'mcq', prompt: '3. What is the main duty of volunteers?', options: ['A. Giving specialist talks', 'B. Guarding the exhibits', 'C. Welcoming and directing visitors', 'D. Selling tickets'], answer: 'C', explanation: '"Welcoming visitors and helping them find their way around."' },
      { id: 'q4', type: 'mcq', prompt: '4. Which gallery is recommended for visitors who want a quiet place?', options: ['A. Natural History', 'B. Local History', 'C. Textiles', 'D. Temporary Exhibitions'], answer: 'C', explanation: 'The Textiles gallery is "the quietest part of the museum".' },
      { id: 'q5', type: 'mcq', prompt: '5. How often must volunteers work at least one shift?', options: ['A. Every week', 'B. Every two weeks', 'C. Every month', 'D. Every weekend'], answer: 'B', explanation: '"At least one shift every fortnight."' },
      { id: 'q6', type: 'mcq', prompt: '6. Why should volunteers avoid bringing large bags?', options: ['A. Bags are searched at the entrance', 'B. The lockers are small', 'C. Bags are not allowed in galleries', 'D. There is no cloakroom'], answer: 'B', explanation: '"Staff lockers are quite small."' },
      { id: 'q7', type: 'mcq', prompt: '7. What discount do volunteers get in the café?', options: ['A. 10%', 'B. 20%', 'C. 30%', 'D. 50%'], answer: 'C', explanation: '"A thirty per cent discount in the café."' },
      { id: 'q8', type: 'mcq', prompt: '8. What must all volunteers do in their first month?', options: ['A. Lead a children\'s session', 'B. Attend a first-aid course', 'C. Pay a training fee', 'D. Work on Saturdays'], answer: 'B', explanation: '"Everyone must complete a short first-aid course in their first month."' },
      { id: 'q9', type: 'mcq', prompt: '9. Who pays for the first-aid course?', options: ['A. The volunteers', 'B. The museum', 'C. A local charity', 'D. The city council'], answer: 'B', explanation: '"The museum pays for it."' },
      { id: 'q10', type: 'mcq', prompt: '10. When is the optional course for leading children\'s sessions held?', options: ['A. Weekday evenings', 'B. Sunday afternoons', 'C. Saturday mornings', 'D. During the first month only'], answer: 'C', explanation: '"There\'s an optional course on Saturday mornings."' }
    ]
  },

  {
    id: 'open-ielts-l-s3-project',
    exam: 'IELTS',
    section: 'Listening',
    part: 'Section 3',
    title: 'Planning a Group Research Project',
    category: 'Academic Discussion',
    difficulty: 'Medium',
    durationMinutes: 10,
    thumbnail: 'book',
    source: ORIGINAL,
    audioUrl: '',
    useTts: true,
    instructions: 'Choose the correct letter, A, B, C or D.',
    transcript: `TUTOR: So, Maya and Tom, you've chosen to research how students use the university library. Where are you with the project?
MAYA: Well, we started by looking at the library's own data. The number of books borrowed has fallen by about a third over five years, but visits to the building have actually gone up.
TOM: Which surprised us. We expected both numbers to fall.
TUTOR: Interesting. So what's your explanation?
MAYA: Our idea is that students now use the library mainly as a place to study, especially in groups, rather than as a place to get books.
TUTOR: That's plausible. How are you going to test it?
TOM: We were planning an online questionnaire, but we're worried about the response rate. Last term another group got only forty replies.
TUTOR: I'd suggest combining it with observation. Spend a few hours counting how many people are using each area of the library at different times of day.
MAYA: That's a good idea. We could do it on three different days.
TUTOR: Make sure one of them is during the exam period. Behaviour changes a lot then.
TOM: Right. And for the questionnaire, should we offer a prize to encourage people to reply?
TUTOR: A small one is fine — perhaps a voucher for the campus café. But keep the questionnaire short. Ten questions at most, or people will give up.
MAYA: What about the literature review? We've found lots of articles from the United States, but very few from Europe.
TUTOR: That's fine, but mention it as a limitation in your report. Now, deadlines: I'd like to see a draft of your methodology by the end of next week, and the final report is due on the twentieth of May.
TOM: And the presentation?
TUTOR: The presentations will be in the last week of term. Ten minutes each, plus five minutes for questions.`,
    questions: [
      { id: 'q1', type: 'mcq', prompt: '1. What did the library data show?', options: ['A. Both borrowing and visits had decreased', 'B. Borrowing had decreased but visits had increased', 'C. Borrowing had increased but visits had decreased', 'D. Both had increased'], answer: 'B', explanation: 'Books borrowed fell by a third; visits went up.' },
      { id: 'q2', type: 'mcq', prompt: '2. What is the students\' main hypothesis?', options: ['A. Students prefer e-books', 'B. The library is used mainly as a study space', 'C. Students cannot find the books they need', 'D. The library is too crowded'], answer: 'B', explanation: '"Students now use the library mainly as a place to study".' },
      { id: 'q3', type: 'mcq', prompt: '3. Why are the students worried about the questionnaire?', options: ['A. It is too expensive', 'B. Few people may reply', 'C. It takes too long to design', 'D. The tutor does not approve of it'], answer: 'B', explanation: 'They are worried about the response rate.' },
      { id: 'q4', type: 'mcq', prompt: '4. What does the tutor recommend adding?', options: ['A. Interviews with librarians', 'B. Observation of library use', 'C. A second questionnaire', 'D. Data from other universities'], answer: 'B', explanation: '"I\'d suggest combining it with observation."' },
      { id: 'q5', type: 'mcq', prompt: '5. Why should one observation day be in the exam period?', options: ['A. The library is busiest then', 'B. Student behaviour is different then', 'C. More staff are available', 'D. It is required by the university'], answer: 'B', explanation: '"Behaviour changes a lot then."' },
      { id: 'q6', type: 'mcq', prompt: '6. What is the maximum number of questions the tutor suggests?', options: ['A. Five', 'B. Ten', 'C. Fifteen', 'D. Forty'], answer: 'B', explanation: '"Ten questions at most".' },
      { id: 'q7', type: 'mcq', prompt: '7. What should the students say about the American articles?', options: ['A. They should not be used', 'B. They should be translated', 'C. Their dominance is a limitation', 'D. They are more reliable than European ones'], answer: 'C', explanation: '"Mention it as a limitation in your report."' },
      { id: 'q8', type: 'gap', prompt: '8. The final report is due on the ______ of May.', options: [], answer: '20th|twentieth|20', explanation: '"The final report is due on the twentieth of May."' },
      { id: 'q9', type: 'mcq', prompt: '9. What is the tutor\'s suggested prize for the questionnaire?', options: ['A. A book token', 'B. A café voucher', 'C. Cinema tickets', 'D. Extra course credit'], answer: 'B', explanation: '"Perhaps a voucher for the campus café."' },
      { id: 'q10', type: 'gap', prompt: '10. Each presentation will last ______ minutes, plus five minutes for questions.', options: [], answer: '10|ten', explanation: '"Ten minutes each, plus five minutes for questions."' }
    ]
  },

  {
    id: 'open-ielts-l-s4-sleep',
    exam: 'IELTS',
    section: 'Listening',
    part: 'Section 4',
    title: 'Lecture: Sleep and Memory',
    category: 'Academic Lecture',
    difficulty: 'Hard',
    durationMinutes: 10,
    thumbnail: 'medicine',
    source: ORIGINAL,
    audioUrl: '',
    useTts: true,
    instructions: 'Complete the notes. Write ONE WORD ONLY for each answer.',
    transcript: `LECTURER: Today I want to look at the relationship between sleep and memory, an area where research has advanced very quickly in the last thirty years.
LECTURER: Let's begin with the basic structure of sleep. A night's sleep is made up of repeated cycles, each lasting roughly ninety minutes. Within each cycle we pass through light sleep, deep sleep — which scientists call slow-wave sleep — and rapid eye movement, or REM, sleep, during which most vivid dreaming takes place.
LECTURER: For a long time, sleep was seen as a passive state, simply a period of rest. We now know that the brain is extremely active during sleep, and that one of its key tasks is consolidation — that is, the process by which new and fragile memories become stable and long-lasting.
LECTURER: Much of this work focuses on a structure called the hippocampus, which acts as a kind of temporary store for new information. During slow-wave sleep, the hippocampus appears to replay the day's experiences, and this information is gradually transferred to the cortex for long-term storage. Experiments with rats have shown that patterns of brain activity recorded while the animals learned a maze were repeated, at higher speed, while they slept.
LECTURER: Different types of memory seem to depend on different stages of sleep. Memory for facts benefits most from slow-wave sleep, whereas skills — such as playing a musical instrument — seem to be strengthened during lighter stages of sleep later in the night. This has a practical implication: if you cut your sleep short by getting up early, you may lose a disproportionate amount of this skill-related processing.
LECTURER: What about emotion? REM sleep seems to play a role in processing emotional experiences, helping to reduce the intensity of painful memories while keeping the information itself.
LECTURER: Finally, a word for students. Studies consistently show that staying awake all night to revise is counterproductive. Students who sleep after learning remember significantly more than those who stay awake. Even a short nap of around twenty minutes can produce measurable benefits.`,
    questions: [
      { id: 'q1', type: 'gap', prompt: '1. Each sleep cycle lasts about ______ minutes.', options: [], answer: '90|ninety', explanation: '"Each lasting roughly ninety minutes."' },
      { id: 'q2', type: 'gap', prompt: '2. Deep sleep is also called ______-wave sleep.', options: [], answer: 'slow', explanation: '"Slow-wave sleep".' },
      { id: 'q3', type: 'gap', prompt: '3. Sleep used to be considered a ______ state.', options: [], answer: 'passive', explanation: '"Sleep was seen as a passive state".' },
      { id: 'q4', type: 'gap', prompt: '4. The process that makes memories stable is called ______.', options: [], answer: 'consolidation', explanation: 'Stated directly.' },
      { id: 'q5', type: 'gap', prompt: '5. The ______ acts as a temporary store for new information.', options: [], answer: 'hippocampus', explanation: 'Stated directly.' },
      { id: 'q6', type: 'gap', prompt: '6. Long-term memories are stored in the ______.', options: [], answer: 'cortex', explanation: '"Transferred to the cortex".' },
      { id: 'q7', type: 'gap', prompt: '7. Experiments on ______ showed brain activity being replayed during sleep.', options: [], answer: 'rats', explanation: '"Experiments with rats".' },
      { id: 'q8', type: 'gap', prompt: '8. Learning ______ such as playing an instrument depends on lighter sleep stages.', options: [], answer: 'skills', explanation: '"Skills ... strengthened during lighter stages of sleep".' },
      { id: 'q9', type: 'gap', prompt: '9. REM sleep helps to process ______ experiences.', options: [], answer: 'emotional', explanation: '"Processing emotional experiences".' },
      { id: 'q10', type: 'gap', prompt: '10. A ______ of around twenty minutes can improve memory.', options: [], answer: 'nap', explanation: '"Even a short nap of around twenty minutes".' }
    ]
  }
];
