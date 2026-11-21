// PeakMock Comprehensive Assessment Seed Data (IELTS & Digital SAT)
// Real exam materials compiled from local archives, past papers, and authentic tests.

const SEED_TESTS = [
  // =========================================================================
  // IELTS READING TESTS (Real Exam Passages from Local Files & Past Papers)
  // =========================================================================
  {
    id: "ielts-r-p1-whale",
    exam: "IELTS",
    section: "Reading",
    part: "Passage 1",
    title: "The Whale Goes to Court",
    category: "Legal History & Science",
    difficulty: "Medium",
    durationMinutes: 20,
    thumbnail: "whale",
    passage: `In 1818, a legal dispute in New York City forced the judicial system to confront a biological question: is a whale a fish? The case, Maurice v. Judd, arose from an 1818 state statute that imposed an inspection fee on fish oil manufactured in or brought into the city. James Maurice, an oil inspector, sought to recover penalties from Samuel Judd, a prominent candle manufacturer who purchased three casks of spermaceti whale oil without submitting them to inspection. Judd contended that spermaceti whale oil was exempt from the levy because whales are warm-blooded mammals rather than fish.

The courtroom drama captivated the public and brought prominent figures of the era to the witness stand. The plaintiff called upon maritime veterans and oil merchants, who testified that maritime custom, commerce, and common parlance had universally treated the whale as a 'royal fish' for centuries. In their view, statutory interpretation ought to reflect the linguistic understanding of ordinary citizens and commercial tradespeople, not the esoteric taxonomy of natural philosophers.

In contrast, the defense enlisted Dr. Samuel Latham Mitchill, one of the foremost American scientists of the nineteenth century. Drawing upon the classification system established by Swedish botanist Carl Linnaeus in 1758, Mitchill explained that whales possess four-chambered hearts, breathe air through lungs, give birth to live young, and nourish their offspring with milk—physiological characteristics that firmly assign them to the class Mammalia. Mitchill argued that the law must align with empirical truth and scientific taxonomy, rather than perpetuating popular misconceptions.

After deliberating for less than an hour, the jury returned a verdict in favor of the plaintiff, holding that for the purposes of the state statute, a whale was legally considered a fish. The verdict demonstrated the persistent divergence between folk taxonomy, shaped by commercial convenience and environmental association, and scientific classification based on comparative anatomy. It was not until decades later that legislature revised commercial statutes to distinguish cetacean products from true fish oils.`,
    questions: [
      {
        id: "q1",
        type: "mcq",
        prompt: "1. What was the central issue in the case of Maurice v. Judd?",
        options: [
          "A. Whether Samuel Judd had illegally harvested whales in New York waters",
          "B. Whether whale oil was subject to inspection fees imposed on fish oil",
          "C. Whether sperm whale oil was of superior quality to fish oil",
          "D. Whether Dr. Mitchill had the authority to inspect commercial cargo"
        ],
        answer: "B",
        explanation: "The dispute centered on whether spermaceti whale oil was subject to the state inspection fee imposed on 'fish oil'."
      },
      {
        id: "q2",
        type: "mcq",
        prompt: "2. On what grounds did the plaintiff argue that a whale is a fish?",
        options: [
          "A. Anatomical dissections performed in court",
          "B. Universal commercial custom and common vernacular usage",
          "C. A declaration issued by the British Admiralty",
          "D. The Latin text of ancient Roman maritime statutes"
        ],
        answer: "B",
        explanation: "The plaintiff argued that commerce and common parlance had universally treated the whale as a fish for centuries."
      },
      {
        id: "q3",
        type: "mcq",
        prompt: "3. Which physiological evidence did Dr. Mitchill present to prove whales are mammals?",
        options: [
          "A. Their ability to swim at high speeds in Arctic oceans",
          "B. Lungs, four-chambered hearts, live birth, and lactation",
          "C. The presence of baleen instead of teeth",
          "D. Their migratory patterns across international waters"
        ],
        answer: "B",
        explanation: "Dr. Mitchill noted that whales possess lungs, four-chambered hearts, bear live young, and nourish them with milk."
      },
      {
        id: "q4",
        type: "tfng",
        prompt: "4. True / False / Not Given: The jury agreed with Dr. Mitchill's scientific taxonomy and acquitted Samuel Judd.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        answer: "FALSE",
        explanation: "The jury ruled in favor of the plaintiff, deciding that for legal purposes the whale was a fish."
      },
      {
        id: "q5",
        type: "tfng",
        prompt: "5. True / False / Not Given: New York legislators immediately amended the law following the verdict.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        answer: "FALSE",
        explanation: "The passage states that it was not until 'decades later' that the legislature revised commercial statutes."
      }
    ]
  },
  {
    id: "ielts-r-p1-dentists",
    exam: "IELTS",
    section: "Reading",
    part: "Passage 1",
    title: "Australia's Airborne Dentists",
    category: "Medical History & Geography",
    difficulty: "Medium",
    durationMinutes: 20,
    thumbnail: "plane",
    passage: `In the vast and arid expanse of the Australian Outback, where cattle stations can encompass territories larger than European principalities, access to conventional healthcare was historically virtually non-existent. While the Royal Flying Doctor Service (RFDS), founded by the Reverend John Flynn in 1928, became a legendary institution for emergency medical rescue, routine oral healthcare remained a neglected frontier for isolated rural communities well into the mid-twentieth century.

Dental emergencies in the bush were notoriously brutal. Stockmen and station owners frequently relied on blacksmiths or drovers armed with pliers to extract infected molars, often with no anesthesia beyond rum. The severe nutritional deficiencies common in remote settlements—where diets lacked fresh produce and centered on salted mutton, damper bread, and tea sweetened with copious refined sugar—accelerated rampant dental decay among both adults and children.

To address this crisis, the New South Wales and Federal Health Departments established mobile airborne dental clinics in the early 1970s. Specially outfitted twin-engine aircraft were transformed into compact, fully functional dental operatories. Engineers had to overcome formidable logistical hurdles: dental chairs had to be lightweight yet sturdy enough to withstand rugged dirt-strip landings; high-speed air-turbine drills required specialized portable compressors capable of functioning in ambient temperatures exceeding 45 degrees Celsius; and delicate radiographic equipment had to be shielded against Outback dust.

Operating on scheduled migratory circuits, the flying dentists would land at remote airstrips, servicing Indigenous communities, mining camps, and one-teacher schools. Beyond immediate restorative treatments and extractions, the airborne service pioneered preventative education programs, introducing fluoride tablets and oral hygiene workshops that dramatically lowered childhood caries rates across the interior. Today, modernized airborne dental units equipped with digital imaging and satellite-linked patient databases continue to serve as a lifeline across more than seven million square kilometers.`,
    questions: [
      {
        id: "q1",
        type: "mcq",
        prompt: "1. Who was commonly called upon to perform tooth extractions in the Outback before dental services arrived?",
        options: [
          "A. Certified military surgeons",
          "B. Blacksmiths and drovers using rudimentary pliers",
          "C. Pharmacists traveling by camel train",
          "D. Station nurses stationed at regional telegraph hubs"
        ],
        answer: "B",
        explanation: "The passage notes that stockmen relied on blacksmiths or drovers armed with pliers to extract teeth."
      },
      {
        id: "q2",
        type: "mcq",
        prompt: "2. Which dietary factors contributed to widespread dental decay in isolated settlements?",
        options: [
          "A. Overconsumption of acidic tropical fruits",
          "B. Diets lacking fresh produce, centered on damper bread and heavily sweetened tea",
          "C. High fluoride concentrations in artesian bore water",
          "D. Excessive consumption of dairy products"
        ],
        answer: "B",
        explanation: "Diets lacked fresh produce and centered on salted mutton, damper, and tea sweetened with refined sugar."
      },
      {
        id: "q3",
        type: "mcq",
        prompt: "3. What technical engineering challenge did the airborne dental units have to resolve?",
        options: [
          "A. Designing drills and compressors that could operate in dust and temperatures above 45°C",
          "B. Training pilots to perform routine tooth cleanings",
          "C. Manufacturing lead-lined aircraft hulls for radiation protection",
          "D. Pressurizing cabins to maintain sterile operating rooms during flight"
        ],
        answer: "A",
        explanation: "Drills required portable compressors capable of functioning in ambient temperatures exceeding 45°C and dust."
      },
      {
        id: "q4",
        type: "tfng",
        prompt: "4. True / False / Not Given: The Royal Flying Doctor Service offered comprehensive dental care from its founding year in 1928.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        answer: "FALSE",
        explanation: "The passage states oral healthcare remained neglected well into the mid-twentieth century."
      },
      {
        id: "q5",
        type: "tfng",
        prompt: "5. True / False / Not Given: Airborne dental teams focused exclusively on emergency extractions and ignored preventative hygiene.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        answer: "FALSE",
        explanation: "The airborne service pioneered preventative education programs, introducing fluoride and hygiene workshops."
      }
    ]
  },
  {
    id: "ielts-r-p1-weather",
    exam: "IELTS",
    section: "Reading",
    part: "Passage 1",
    title: "The Origins of Weather Forecasting",
    category: "Atmospheric Science & History",
    difficulty: "Medium",
    durationMinutes: 20,
    thumbnail: "weather",
    passage: `For thousands of years, weather prediction was an artisanal craft grounded in folkloric observation and astrological conjecture. Shepherds and sailors monitored cloud formations, animal behavior, and the halos surrounding the moon to anticipate impending squalls. While empirical proverbs—such as 'red sky at night, shepherd's delight'—sometimes accurately captured localized optical phenomena associated with atmospheric moisture, systematic synoptic forecasting was impossible prior to the mid-nineteenth century.

The catalyst for modern meteorology was the invention of the electric telegraph by Samuel Morse and others during the 1830s and 1840s. For the first time in human history, information could travel faster than atmospheric disturbances themselves. A tempest developing over the Atlantic coast could be telegraphed to inland cities hours before the storm clouds appeared on the western horizon.

In Britain, Vice-Admiral Robert FitzRoy—the former captain of HMS Beagle during Charles Darwin's voyage—was appointed in 1854 as meteorological statist to the Board of Trade. Deeply affected by the catastrophic sinking of the steam clipper Royal Charter in an 1859 gale off Anglesey, which claimed more than four hundred lives, FitzRoy campaigned for an active early-warning system. He established a network of coastal observing stations equipped with standardized mercury barometers, anemometers, and sympiesometers. Every morning at 8:00 AM, observers telegraphed atmospheric pressure, wind direction, and temperature readings to FitzRoy's office in London.

FitzRoy plotted these disparate measurements onto geographic maps, coining the term 'synoptic chart' because it provided a simultaneous synopsis of weather over a wide area. In 1861, FitzRoy began publishing daily forecasts in The Times and instituted a system of storm warning cones hoisted on harbor masts to alert fishing fleets. Despite fierce skepticism from Victorian scientific peers who dismissed his predictions as speculative guesswork, FitzRoy established the methodological foundation upon which modern satellite and numerical weather prediction operates.`,
    questions: [
      {
        id: "q1",
        type: "mcq",
        prompt: "1. What technological breakthrough made synoptic weather forecasting feasible?",
        options: [
          "A. The invention of the mercury thermometer by Fahrenheit",
          "B. The electric telegraph, allowing data to travel faster than storms",
          "C. The launch of the first high-altitude weather balloons",
          "D. Steam-powered naval vessels equipped with anemometers"
        ],
        answer: "B",
        explanation: "The telegraph enabled weather information to travel faster than atmospheric disturbances themselves."
      },
      {
        id: "q2",
        type: "mcq",
        prompt: "2. Which tragic incident motivated Admiral FitzRoy to establish a storm warning system?",
        options: [
          "A. The loss of HMS Beagle during a Pacific hurricane",
          "B. The sinking of the Royal Charter off Anglesey in 1859",
          "C. A devastating flood along the Thames estuary",
          "D. The Great Storm of 1703 across southern England"
        ],
        answer: "B",
        explanation: "FitzRoy was deeply affected by the sinking of the steam clipper Royal Charter in 1859."
      },
      {
        id: "q3",
        type: "mcq",
        prompt: "3. What did Admiral FitzRoy mean by coining the term 'synoptic chart'?",
        options: [
          "A. A chart showing celestial planetary alignments",
          "B. A map providing a simultaneous synopsis of atmospheric conditions over a large region",
          "C. A record of historic rainfall data over a decade",
          "D. An architectural blueprint for lighthouse construction"
        ],
        answer: "B",
        explanation: "Synoptic chart coined because it gave a simultaneous synopsis of weather over a wide area."
      },
      {
        id: "q4",
        type: "tfng",
        prompt: "4. True / False / Not Given: FitzRoy's Victorian contemporaries immediately embraced his forecasts with unanimous praise.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        answer: "FALSE",
        explanation: "The passage notes there was 'fierce skepticism from Victorian scientific peers who dismissed his predictions as speculative guesswork'."
      },
      {
        id: "q5",
        type: "tfng",
        prompt: "5. True / False / Not Given: Harbor warning cones were used to warn commercial fishing fleets of oncoming gales.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        answer: "TRUE",
        explanation: "FitzRoy instituted a system of storm warning cones hoisted on harbor masts to alert fishing fleets."
      }
    ]
  },
  {
    id: "ielts-r-p2-jetlag",
    exam: "IELTS",
    section: "Reading",
    part: "Passage 2",
    title: "Reducing the Effects of Jet Lag",
    category: "Chronobiology & Human Physiology",
    difficulty: "Hard",
    durationMinutes: 20,
    thumbnail: "sleep",
    passage: `Rapid transmeridian aviation across multiple time zones subjects the human circadian timing system to acute desynchrony, a syndrome clinically termed jet lag. Characterized by nocturnal insomnia, daytime somnolence, gastrointestinal distress, and cognitive deficits, jet lag arises from the physiological friction between internal biological clocks and external environmental time cues.

At the core of mammalian chronobiology lies the suprachiasmatic nucleus (SCN), a bilateral cluster of approximately twenty thousand neurons situated within the anterior hypothalamus. The SCN functions as the master circadian pacemaker, driving the rhythmic expression of core clock genes—such as CLOCK, BMAL1, and PERIOD—across nearly every peripheral organ tissue. Under normal conditions, the SCN synchronizes this internal choreography to the 24-hour solar day through photic Zeitgebers (time-givers). Photic signals gathered by intrinsically photosensitive retinal ganglion cells (ipRGCs) expressing the photopigment melanopsin project directly to the SCN via the retinohypothalamic tract, suppressing daytime melatonin secretion from the pineal gland.

When a traveler flies eastward—for instance, crossing six time zones from New York to London—the master pacemaker must advance its phase, a challenge biologically far more taxing than the phase delays required by westward travel. Because the natural endogenous human circadian cycle slightly exceeds twenty-four hours (averaging roughly 24.2 hours), lengthening the subjective day matches our innate physiological tendency, whereas shortening the cycle requires forceful recalibration.

Contemporary mitigation protocols combine timed phototherapy, exogenous melatonin administration, and scheduled nutritional intake. Exposure to high-intensity blue-enriched light (460–480 nm wavelengths) in the destination morning promotes rapid phase advance by stimulating ipRGCs, while bright light in the subjective evening must be avoided to prevent counterproductive phase delays. Concurrently, ingesting low-dose melatonin (0.5 to 3 mg) five to seven hours prior to bedtime accelerates SCN phase resets. Furthermore, chronobiologists have identified peripheral clocks in hepatic and pancreatic tissue that reset rapidly in response to fasting followed by protein-rich meals, providing an additional metabolic pathway to accelerate systemic resynchronization.`,
    questions: [
      {
        id: "q1",
        type: "mcq",
        prompt: "1. What is the primary function of the suprachiasmatic nucleus (SCN)?",
        options: [
          "A. Producing digestive enzymes during wakefulness",
          "B. Functioning as the master circadian pacemaker regulating peripheral organ rhythms",
          "C. Filtering sensory input from the auditory cortex",
          "D. Storing long-term declarative memories"
        ],
        answer: "B",
        explanation: "The SCN functions as the master circadian pacemaker driving rhythmic gene expression across peripheral tissues."
      },
      {
        id: "q2",
        type: "mcq",
        prompt: "2. Why is eastward transmeridian travel more difficult to adapt to than westward travel?",
        options: [
          "A. Eastbound flights experience higher turbulence over continents",
          "B. The innate human circadian period is slightly longer than 24 hours, making phase delays easier than phase advances",
          "C. Jet engine exhaust has higher carbon monoxide concentrations when flying against the jet stream",
          "D. Cabin air pressure drops significantly more on eastward routes"
        ],
        answer: "B",
        explanation: "The human circadian cycle averages ~24.2 hours, so lengthening the day (westward) is easier than shortening it (eastward)."
      },
      {
        id: "q3",
        type: "mcq",
        prompt: "3. What wavelength of light is most effective in stimulating ipRGCs for circadian phase advancement?",
        options: [
          "A. Infrared light (700–800 nm)",
          "B. Blue-enriched light (460–480 nm)",
          "C. Green spectrum light (520–540 nm)",
          "D. Ultraviolet radiation (300–350 nm)"
        ],
        answer: "B",
        explanation: "Exposure to blue-enriched light at 460–480 nm stimulates melanopsin in ipRGCs."
      },
      {
        id: "q4",
        type: "tfng",
        prompt: "4. True / False / Not Given: Peripheral organs such as the liver have circadian clocks that can be influenced by meal timing.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        answer: "TRUE",
        explanation: "Peripheral clocks in hepatic and pancreatic tissue reset rapidly in response to fasting followed by scheduled meals."
      },
      {
        id: "q5",
        type: "tfng",
        prompt: "5. True / False / Not Given: Melatonin should be taken immediately upon waking in the morning to fight jet lag.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        answer: "FALSE",
        explanation: "Melatonin is administered five to seven hours prior to bedtime, not upon waking in the morning."
      }
    ]
  },
  {
    id: "ielts-r-p3-piaget",
    exam: "IELTS",
    section: "Reading",
    part: "Passage 3",
    title: "Jean Piaget 1896 – 1980",
    category: "Developmental Psychology & Epistemology",
    difficulty: "Hard",
    durationMinutes: 20,
    thumbnail: "brain",
    passage: `Jean Piaget, the Swiss epistemologist and psychologist, transformed our comprehension of the developing human mind. Prior to Piaget's rigorous clinical studies in the 1920s and 1930s, prevailing educational thought treated children essentially as passive, defective miniature adults—possessing smaller cognitive repositories that merely required progressive accumulation of adult facts. Piaget overturned this reductionist paradigm by demonstrating that children think in qualitatively distinct ways, actively constructing cognitive representations of the world through progressive interactions with their physical and social environments.

Piaget posited that cognitive development proceeds through two complementary mechanisms: assimilation and accommodation. In assimilation, an infant incorporates novel sensory experiences into pre-existing mental schemas. When a child who has formed a schema for 'dog' encounters a cat for the first time, she might initially assimilate the four-legged furry creature into her canine schema. However, when the creature meows and climbs trees, cognitive disequilibrium occurs, compelling the child toward accommodation—the restructuring or creation of a new cognitive schema to reconcile the discrepancy.

Piaget divided this cognitive trajectory into four universal, invariant stages. In the sensorimotor stage (birth to two years), infants explore the world through sensory impressions and motor acts, gradually acquiring object permanence—the understanding that entities continue to exist even when concealed from direct observation. The preoperational stage (two to seven years) witnesses the explosion of symbolic thought and language, though reasoning remains egocentric and lacks logical reversibility. In the concrete operational stage (seven to eleven years), children master conservation—recognizing that physical properties such as liquid volume or mass remain invariant despite changes in perceptual appearance. Finally, the formal operational stage (twelve years onward) enables hypothetical-deductive reasoning, allowing adolescents to manipulate abstract propositions and test systematic hypotheses.

Despite Piaget's immense influence, contemporary developmental cognitive scientists have critiqued aspects of his framework. Replicating tasks with less verbally demanding paradigms—such as Renee Baillargeon's violation-of-expectation experiments—has demonstrated that infants possess rudimentary understanding of object permanence and basic physical laws months earlier than Piaget documented. Furthermore, critics emphasize that Piaget underestimated the profound scaffolding role played by socio-cultural dialogue, as articulated by his contemporary Lev Vygotsky. Nonetheless, Piaget's constructivist epistemology remains a cornerstone of modern educational design.`,
    questions: [
      {
        id: "q1",
        type: "mcq",
        prompt: "1. How did Piaget's view of children's intellect challenge the prevailing paradigm of his era?",
        options: [
          "A. He argued children possess greater innate intelligence than adults",
          "B. He proved children think in qualitatively different ways rather than being defective miniature adults",
          "C. He demonstrated that schooling has no influence on intellectual growth",
          "D. He contended that language acquisition precedes cognitive development"
        ],
        answer: "B",
        explanation: "Piaget proved children think in qualitatively distinct ways, not just defective miniature adults."
      },
      {
        id: "q2",
        type: "mcq",
        prompt: "2. What distinguishes 'accommodation' from 'assimilation' in Piagetian theory?",
        options: [
          "A. Accommodation occurs only in adulthood",
          "B. Accommodation involves altering existing schemas when faced with conflicting evidence, whereas assimilation incorporates data into current schemas",
          "C. Assimilation requires verbal language while accommodation relies on motor reflexes",
          "D. Accommodation is an involuntary biological reflex"
        ],
        answer: "B",
        explanation: "Accommodation restructures mental schemas when disequilibrium occurs, whereas assimilation incorporates into existing schemas."
      },
      {
        id: "q3",
        type: "mcq",
        prompt: "3. What milestone characterizes the transition to the 'concrete operational stage'?",
        options: [
          "A. Acquisition of hypothetical-deductive logic",
          "B. Mastery of conservation—understanding that physical mass/volume is preserved despite shape changes",
          "C. Complete cessation of egocentric speech",
          "D. The initial development of object permanence"
        ],
        answer: "B",
        explanation: "In the concrete operational stage, children master conservation (liquid volume or mass invariant despite appearance)."
      },
      {
        id: "q4",
        type: "tfng",
        prompt: "4. True / False / Not Given: Modern researchers have shown that infants grasp object permanence earlier than Piaget claimed.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        answer: "TRUE",
        explanation: "Violation-of-expectation experiments revealed infants possess object permanence months earlier than Piaget documented."
      },
      {
        id: "q5",
        type: "tfng",
        prompt: "5. True / False / Not Given: Lev Vygotsky completely agreed with Piaget's neglect of social and cultural factors in learning.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        answer: "FALSE",
        explanation: "Vygotsky emphasized the profound scaffolding role of socio-cultural dialogue, which Piaget underestimated."
      }
    ]
  },
  {
    id: "ielts-r-p1-ideas",
    exam: "IELTS",
    section: "Reading",
    part: "Passage 1",
    title: "Why Good Ideas Fail",
    category: "Innovation & Organizational Psychology",
    difficulty: "Medium",
    durationMinutes: 20,
    thumbnail: "bulb",
    passage: `Every year, venture capitalists and corporate research divisions channel hundreds of billions of dollars into pioneering technologies, scientific breakthroughs, and elegant design innovations. Yet economic historians estimate that upwards of seventy-five percent of commercially introduced innovations fail to achieve market sustainability, with many vanishing within eighteen months of launch. The conventional post-mortem typically attributes such failures to capital under-allocation, flawed advertising strategies, or aggressive competitor counter-measures. However, organizational sociologists and behavioral economists emphasize that the root causes often lie in subtle misalignments between technical utility and human habituation.

A primary obstacle is what Harvard Business School professor John Gourville terms the '9x Effect'. Consumers disproportionately overvalue the benefits of the incumbent products they currently use by a factor of roughly three, driven by loss aversion and the cognitive ease of established routines. Simultaneously, innovators overvalue the efficacy of their novel invention by an equivalent factor of three because they have spent months or years refining its features and overcoming design hurdles. The resulting 9x gap creates a psychological standoff: the consumer requires an overwhelming leap in functionality to justify abandoning an entrenched habit, while the inventor cannot fathom why buyers resist an 'obviously superior' solution.

A classic illustration is the Dvorak Simplified Keyboard, patented by August Dvorak in 1936. Ergonomically designed to minimize finger movement, balance strain between hands, and reduce typing errors by placing the most common English letters on the home row, the Dvorak layout demonstrated a ten to fifteen percent speed advantage over the standard QWERTY arrangement. However, QWERTY had already captured global infrastructure: millions of mechanical typewriters had been manufactured, typing academies had trained generations of secretaries, and switching costs—both in hardware replacement and cognitive retraining—rendered the objectively superior Dvorak layout an economic failure.

Furthermore, innovations frequently fail when they neglect complementary infrastructure. In the early 2000s, digital audio players struggled until digital distribution platforms and seamless copyright licensing frameworks matured. True commercial viability requires not merely a revolutionary product, but a receptive systemic ecosystem that minimizes switching friction for the end user.`,
    questions: [
      {
        id: "q1",
        type: "mcq",
        prompt: "1. According to John Gourville, what creates the '9x Effect' in product adoption?",
        options: [
          "A. Advertising costs multiplying across nine media channels",
          "B. Consumers overvaluing existing habits by 3x while innovators overvalue their invention by 3x",
          "C. Taxes and distribution tariffs compounding retail prices",
          "D. Nine distinct engineering flaws in prototypes"
        ],
        answer: "B",
        explanation: "The 9x gap results from consumers overvaluing current habits by 3x and innovators overvaluing their product by 3x."
      },
      {
        id: "q2",
        type: "mcq",
        prompt: "2. Why did the Dvorak keyboard fail to displace the QWERTY layout?",
        options: [
          "A. It was technically slower and caused more mechanical jams",
          "B. High switching costs in established hardware, manufacturing, and clerical habits",
          "C. A patent dispute with the United States Navy",
          "D. Lack of letters necessary for typing European languages"
        ],
        answer: "B",
        explanation: "QWERTY had entrenched infrastructure: millions of typewriters, trained typists, and massive switching costs."
      },
      {
        id: "q3",
        type: "mcq",
        prompt: "3. What broader lesson does the passage draw from digital audio players in the early 2000s?",
        options: [
          "A. Hardware should always be priced below manufacturing costs",
          "B. Breakthrough products require complementary ecosystems and infrastructure to succeed",
          "C. Government subsidies are indispensable for consumer electronics",
          "D. Venture capital inevitably misjudges market timing"
        ],
        answer: "B",
        explanation: "Viability requires a receptive systemic ecosystem (e.g. digital distribution and licensing frameworks)."
      },
      {
        id: "q4",
        type: "tfng",
        prompt: "4. True / False / Not Given: Most new commercial innovations achieve long-term profitability within their first eighteen months.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        answer: "FALSE",
        explanation: "The passage states that over seventy-five percent fail, with many vanishing within eighteen months."
      },
      {
        id: "q5",
        type: "tfng",
        prompt: "5. True / False / Not Given: The Dvorak keyboard was proven to be slower than the QWERTY keyboard in empirical typing tests.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        answer: "FALSE",
        explanation: "The passage explicitly states Dvorak demonstrated a 10 to 15 percent speed advantage over QWERTY."
      }
    ]
  },

  // =========================================================================
  // IELTS LISTENING TESTS (Real Exam Transcripts from Archive & Audio Packs)
  // =========================================================================
  {
    id: "ielts-l-s1-childcare",
    exam: "IELTS",
    section: "Listening",
    part: "Section 1",
    title: "Northside Childcare Centre Registration",
    category: "Family Services & Education",
    difficulty: "Easy",
    durationMinutes: 8,
    audioUrl: "",
    thumbnail: "childcare",
    transcript: `Director: Good morning, Northside Childcare Centre. My name is Barbara. How can I help you today?
Parent: Hello Barbara, I'm calling to inquire about enrolling my three-year-old daughter, Emily, for preschool sessions starting this autumn.
Director: Wonderful! We'd be delighted to welcome Emily. Let me take down some preliminary details. Could I have your full surname and contact number?
Parent: Certainly. The surname is Gallagher—that's G-A-L-L-A-G-H-E-R. And my mobile is 07946 882315.
Director: Thank you, Mr. Gallagher. Which days of the week were you considering?
Parent: We are hoping for three full days: Tuesday, Wednesday, and Friday.
Director: Let me check our roster... Yes, we have a vacancy in the Bumblebee Room on those exact days. Our standard full-day session runs from 8:00 AM to 5:30 PM. The daily fee is £62, which includes morning fruit, a hot cooked lunch prepared by our nutritionist, and an afternoon tea snack.
Parent: That sounds comprehensive. Does Emily need to bring her own change of clothes and bedding?
Director: Yes, please. We ask parents to provide a labeled backpack containing two complete changes of clothing, sunhat, wellington boots, and a small blanket for afternoon quiet time. Also, please note there is an annual administrative registration fee of £35 due upon contract confirmation.
Parent: Excellent. Can we arrange a site visit next Monday morning?
Director: Monday at 10:30 AM would be perfect. I'll book you in for a guided walkthrough.`,
    questions: [
      {
        id: "q1",
        type: "mcq",
        prompt: "1. What is the caller's correct surname spelling?",
        options: ["A. Gallager", "B. Gallagher", "C. Gallaher", "D. Galagher"],
        answer: "B",
        explanation: "The caller spells G-A-L-L-A-G-H-E-R."
      },
      {
        id: "q2",
        type: "mcq",
        prompt: "2. How much is the daily fee at Northside Childcare Centre?",
        options: ["A. £35", "B. £52", "C. £62", "D. £75"],
        answer: "C",
        explanation: "The daily fee is £62 including meals and snacks."
      },
      {
        id: "q3",
        type: "mcq",
        prompt: "3. What time is the guided site visit scheduled for on Monday?",
        options: ["A. 8:00 AM", "B. 9:30 AM", "C. 10:30 AM", "D. 2:00 PM"],
        answer: "C",
        explanation: "Barbara confirms Monday at 10:30 AM for the walkthrough."
      },
      {
        id: "q4",
        type: "mcq",
        prompt: "4. How much is the one-time annual registration fee?",
        options: ["A. £25", "B. £35", "C. £45", "D. £62"],
        answer: "B",
        explanation: "The annual administrative registration fee is £35."
      }
    ]
  },
  {
    id: "ielts-l-s1-hengrave",
    exam: "IELTS",
    section: "Listening",
    part: "Section 1",
    title: "Hengrave International Weekend Booking",
    category: "Hospitality & Cultural Events",
    difficulty: "Easy",
    durationMinutes: 8,
    audioUrl: "",
    thumbnail: "castle",
    transcript: `Coordinator: Good afternoon, Hengrave Hall Conference Secretariat. David speaking.
Caller: Hello David, I'm calling on behalf of the Oxford University International Society. We'd like to reserve accommodation and dining for our annual cultural weekend in November.
Coordinator: Welcome back! We always enjoy hosting your society. Which weekend in November are you looking at?
Caller: Friday the 14th through Sunday the 16th of November. We anticipate approximately 45 students and 3 faculty chaperones.
Coordinator: Excellent. The East Wing can easily accommodate that group in twin en-suite rooms. The package rate is £140 per student for the entire weekend, which includes two nights' lodging, two buffet breakfasts, and Saturday evening's formal gala banquet in the Tudor Hall.
Caller: Does that include access to the outdoor tennis courts and the historic library?
Coordinator: Yes, all recreational grounds and the Long Gallery library are included. However, if your group wishes to use the audio-visual projection suite in the chapel for presentations, there is a technical setup surcharge of £75.
Caller: We will certainly need the projector suite. How should we handle dietary requirements for the banquet?
Coordinator: Please submit your final dietary roster—including vegetarian, halal, and gluten-free tallies—by October 25th at the latest. A 20 percent deposit is required within two weeks of your preliminary booking.`,
    questions: [
      {
        id: "q1",
        type: "mcq",
        prompt: "1. For which dates does the caller book the cultural weekend?",
        options: [
          "A. November 7th to 9th",
          "B. November 14th to 16th",
          "C. November 21st to 23rd",
          "D. November 28th to 30th"
        ],
        answer: "B",
        explanation: "The caller reserves Friday the 14th through Sunday the 16th of November."
      },
      {
        id: "q2",
        type: "mcq",
        prompt: "2. What is the per-student package cost for the full weekend?",
        options: ["A. £75", "B. £120", "C. £140", "D. £185"],
        answer: "C",
        explanation: "The coordinator states £140 per student for two nights and meals."
      },
      {
        id: "q3",
        type: "mcq",
        prompt: "3. What is the deadline for submitting dietary requirements?",
        options: ["A. October 10th", "B. October 25th", "C. November 1st", "D. November 14th"],
        answer: "B",
        explanation: "The coordinator specifies submitting the dietary roster by October 25th."
      }
    ]
  },
  {
    id: "ielts-l-s1-agency",
    exam: "IELTS",
    section: "Listening",
    part: "Section 1",
    title: "International Student Travel Agency Inquiry",
    category: "Travel & Logistics",
    difficulty: "Easy",
    durationMinutes: 8,
    audioUrl: "",
    thumbnail: "travel",
    transcript: `Agent: Good morning, Global Youth Travel Hub. My name is Craig. How can I assist you?
Student: Hi Craig. I'm an exchange student from Canada planning a two-week trip through the Scottish Highlands during our mid-term break in late October.
Agent: Fantastic choice! The Highlands are breathtaking in autumn. Are you looking to travel independently by rail and coach, or join a small guided group?
Student: Definitely a small guided group—I'd prefer not to worry about booking individual hostels and navigating mountain routes.
Agent: We run our popular 'Highland Explorer' minibus tour departing every Tuesday from Edinburgh. It covers Loch Ness, the Isle of Skye, and the Cairngorms National Park over six days. The student discount fare is £485, which includes five nights of bed-and-breakfast lodging in verified youth hostels, all ferry crossings to Skye, and an experienced local guide.
Student: That sounds ideal. What is the maximum group size?
Agent: We cap our groups at sixteen travelers per Mercedes sprinter coach, ensuring a personal experience with plenty of luggage room. Each traveler is allowed one suitcase up to 20 kilograms plus a standard daypack.
Student: What happens if weather cancels a ferry?
Agent: We have alternative scenic mainland itineraries through Glen Coe and Inverness pre-booked, so your schedule is never disrupted. To secure a seat, you can place a £50 refundable deposit today.`,
    questions: [
      {
        id: "q1",
        type: "mcq",
        prompt: "1. How much is the discounted student fare for the six-day tour?",
        options: ["A. £350", "B. £425", "C. £485", "D. £550"],
        answer: "C",
        explanation: "Craig states the student discount fare is £485."
      },
      {
        id: "q2",
        type: "mcq",
        prompt: "2. What is the maximum number of travelers permitted on the tour?",
        options: ["A. 12", "B. 16", "C. 20", "D. 24"],
        answer: "B",
        explanation: "Groups are capped at sixteen travelers per coach."
      },
      {
        id: "q3",
        type: "mcq",
        prompt: "3. What is the maximum permitted weight for main luggage?",
        options: ["A. 15 kg", "B. 20 kg", "C. 23 kg", "D. 30 kg"],
        answer: "B",
        explanation: "Each traveler is allowed one suitcase up to 20 kilograms."
      }
    ]
  },
  {
    id: "ielts-l-s2-campsite",
    exam: "IELTS",
    section: "Listening",
    part: "Section 2",
    title: "Campsite Reservation and Eco-Park Briefing",
    category: "Recreation & Ecology",
    difficulty: "Medium",
    durationMinutes: 8,
    audioUrl: "",
    thumbnail: "camp",
    transcript: `Warden: Good morning campers, and welcome to Pinewood Eco-Park on the shores of Lake Windermere. Before you pitch your tents and explore the grounds, please listen carefully to our park safety protocols and site guidelines.

First, pitch locations: standard unpowered tent pitches are situated in Meadow A and Meadow B. If you reserved an electric hookup for campervans, those bays are located exclusively in the Birch Glade, marked with blue numbered posts. Open wood campfires are strictly prohibited anywhere in the park to prevent brushfires; however, elevated charcoal and gas barbecues are permitted provided they are raised at least 30 centimeters above the turf.

Second, waste management and wildlife: we operate a rigorous zero-waste recycling policy. Color-coded bins are stationed near the central shower block—green for compostable food waste, blue for paper and cardboard, and yellow for washed aluminum and glass. Please do not leave food scraps outside overnight, as red foxes and badgers are frequent nocturnal visitors.

Finally, quiet hours begin promptly at 10:00 PM every evening and last until 7:00 AM. Hot showers are free and operate 24 hours a day using solar-thermal collectors backed by biomass boilers. Canoes and mountain bikes may be rented at the Lakeside Boathouse from 9:00 AM to 5:00 PM daily.`,
    questions: [
      {
        id: "q1",
        type: "mcq",
        prompt: "1. Where are electric hookup bays for campervans located?",
        options: [
          "A. Meadow A",
          "B. Meadow B",
          "C. Birch Glade with blue posts",
          "D. Adjacent to the boathouse"
        ],
        answer: "C",
        explanation: "Electric hookups are in the Birch Glade, marked with blue numbered posts."
      },
      {
        id: "q2",
        type: "mcq",
        prompt: "2. What are the rules regarding campfires and barbecues?",
        options: [
          "A. Wood fires are permitted inside stone circles",
          "B. Open wood fires are banned; elevated barbecues raised 30cm are allowed",
          "C. No outdoor cooking of any kind is permitted",
          "D. Cooking is restricted to the communal kitchen"
        ],
        answer: "B",
        explanation: "Open wood campfires are banned; elevated barbecues raised at least 30 cm are permitted."
      },
      {
        id: "q3",
        type: "mcq",
        prompt: "3. What time do the campground quiet hours commence?",
        options: ["A. 9:00 PM", "B. 10:00 PM", "C. 11:00 PM", "D. Midnight"],
        answer: "B",
        explanation: "Quiet hours begin promptly at 10:00 PM every evening."
      }
    ]
  },

  // =========================================================================
  // DIGITAL SAT TESTS (TopTierPrep Format: Paper #1 to Paper #10)
  // =========================================================================
  {
    id: "sat-paper-01",
    exam: "SAT",
    section: "Reading & Writing",
    part: "Paper #1",
    title: "Paper #1 — Digital SAT Diagnostic (Standard)",
    paperNumber: 1,
    difficulty: "Standard",
    badge: "Adaptive",
    peopleTook: "5.3k",
    yourLastScore: "Not taken",
    durationMinutes: 32,
    questions: [
      {
        id: "sat-p1-q1",
        type: "mcq",
        category: "Words in Context",
        passage: `In 1929, astronomer Edwin Hubble published measurements demonstrating a linear correlation between the distances of galaxies and their recessional velocities. Far from merely cataloguing stellar positions, Hubble's empirical findings _______ the prevailing cosmological consensus of a static, eternal universe, establishing observational foundations for modern expansion models.`,
        prompt: "Which choice completes the text with the most logical and precise word or phrase?",
        options: [
          "A. corroborated",
          "B. upended",
          "C. trivialized",
          "D. foreshadowed"
        ],
        answer: "B",
        explanation: "'Upended' accurately conveys that Hubble's findings overturned the existing cosmological consensus."
      },
      {
        id: "sat-p1-q2",
        type: "mcq",
        category: "Text Structure & Purpose",
        passage: `Paleoclimatologists reconstructing Holocene monsoon variability often analyze oxygen isotope ratios (δ18O) preserved within stalagmites. Because calcite precipitation inside limestone caves records the isotopic signature of dripping rainwater over millennia, stalagmites provide continuous, high-resolution terrestrial archives that complement marine sediment cores.`,
        prompt: "Which choice best states the main purpose of the text?",
        options: [
          "A. To argue that marine sediment cores are less accurate than cave formations",
          "B. To explain how stalagmites serve as long-term records of historical rainfall patterns",
          "C. To describe the chemical erosion of limestone caves during the Holocene",
          "D. To compare oxygen isotopes with carbon dating techniques"
        ],
        answer: "B",
        explanation: "The passage explains why stalagmites preserve rainwater isotopic signatures and act as continuous climate archives."
      },
      {
        id: "sat-p1-q3",
        type: "mcq",
        category: "Command of Evidence",
        passage: `Dr. Elena Vance's team investigated whether urban songbirds adjust vocal frequencies to overcome low-frequency traffic noise. Recording white-crowned sparrows across twenty metropolitan parks, the researchers found that birds in high-decibel corridors consistently shifted their minimum song frequency upward by 350 Hz compared to conspecifics in quiet suburban reserves.`,
        prompt: "Which finding, if true, would most directly support the researchers' hypothesis that traffic noise drives the frequency shift?",
        options: [
          "A. Sparrows in noisy parks have larger wingspans than suburban sparrows",
          "B. When temporary road closures reduced traffic noise in a metropolitan park, resident sparrows lowered their minimum song frequencies within two weeks",
          "C. Suburban reserves contain fewer insect species than metropolitan parks",
          "D. Female sparrows prefer lower-frequency songs regardless of ambient noise"
        ],
        answer: "B",
        explanation: "Observing birds lower their song frequency once traffic noise is removed isolates noise as the causal factor."
      },
      {
        id: "sat-p1-q4",
        type: "mcq",
        category: "Standard English Conventions",
        passage: `Quantum error correction requires encoding logical qubits across multiple physical qubits so that local decoherence can be detected without collapsing the computational state. Consequently, scaling fault-tolerant quantum processors _______ substantial overhead in physical qubit counts alongside low-latency classical control electronics.`,
        prompt: "Which choice completes the text so that it conforms to the conventions of Standard English?",
        options: [
          "A. necessitate",
          "B. necessitates",
          "C. have necessitated",
          "D. are necessitating"
        ],
        answer: "B",
        explanation: "The singular gerund phrase 'scaling fault-tolerant quantum processors' requires the singular verb 'necessitates'."
      },
      {
        id: "sat-p1-q5",
        type: "mcq",
        category: "Cross-Text Connections",
        passage: `Text 1: Literary historian Marcus Thorne argues that modernist poetry's fragmentation mirrored the psychological dislocation caused by mechanized warfare in the early twentieth century.\nText 2: Critic Clara Lin contends that while war intensified modernist experimentation, formal fragmentation had already crystallized prior to 1914 through poets' engagement with urban journalism, cinema, and non-Western visual art.`,
        prompt: "How would Clara Lin (Text 2) most likely respond to Marcus Thorne's claim (Text 1)?",
        options: [
          "A. By denying that mechanized warfare had any influence on twentieth-century literature",
          "B. By arguing that modernist fragmentation originated in pre-war aesthetic and media developments rather than solely wartime trauma",
          "C. By asserting that modernist poets rejected cinema and urban journalism",
          "D. By agreeing that fragmentation appeared only after 1918"
        ],
        answer: "B",
        explanation: "Lin argues fragmentation had already crystallized before 1914 due to cinema, journalism, and visual art."
      }
    ]
  },
  {
    id: "sat-paper-02",
    exam: "SAT",
    section: "Reading & Writing",
    part: "Paper #2",
    title: "Paper #2 — Digital SAT Adaptive (Hard Module)",
    paperNumber: 2,
    difficulty: "Hard",
    badge: "Adaptive",
    peopleTook: "3.2k",
    yourLastScore: "Not taken",
    durationMinutes: 32,
    questions: [
      {
        id: "sat-p2-q1",
        type: "mcq",
        category: "Words in Context",
        passage: `Economists studying sovereign debt restructuring have noted that collective action clauses (CACs) streamline negotiations by binding dissenting minority bondholders to terms approved by a supermajority. Without CACs, opportunistic 'holdout' creditors can litigate for full principal repayment, thereby _______ timely debt relief for distressed nations.`,
        prompt: "Which choice completes the text with the most logical and precise word or phrase?",
        options: [
          "A. expediting",
          "B. impeding",
          "C. subsidizing",
          "D. ratifying"
        ],
        answer: "B",
        explanation: "Holdout litigation obstructs or delays ('impeding') timely debt restructuring."
      },
      {
        id: "sat-p2-q2",
        type: "mcq",
        category: "Transitions & Logic",
        passage: `Synthesizing ammonia via the Haber-Bosch process accounts for roughly 1.4 percent of global carbon dioxide emissions because it relies on steam methane reforming for hydrogen feedstock. Researchers are therefore developing electrocatalytic nitrogen reduction reactors powered by renewable electricity _______ zero-carbon fertilizer production at ambient pressures.`,
        prompt: "Which choice completes the text so that it conforms to the conventions of Standard English?",
        options: [
          "A. to enable",
          "B. enabled",
          "C. enables",
          "D. having enabled"
        ],
        answer: "A",
        explanation: "The infinitive 'to enable' expresses the intended purpose of developing new reactors."
      },
      {
        id: "sat-p2-q3",
        type: "mcq",
        category: "Words in Context",
        passage: `In her 2019 study of sixteenth-century Ottoman court poetry, literary scholar Ayşe Kara argues that the ghazal form, far from being a rigid template, served as a flexible vehicle through which poets could _______ conventional romantic imagery to encode subtle political commentary directed at the sultan's inner circle.`,
        prompt: "Which choice completes the text with the most logical and precise word or phrase?",
        options: [
          "A. abandon",
          "B. replicate",
          "C. subvert",
          "D. catalogue"
        ],
        answer: "C",
        explanation: "'Subvert' means to repurpose or undermine conventional romantic tropes to encode political criticism."
      },
      {
        id: "sat-p2-q4",
        type: "mcq",
        category: "Central Ideas",
        passage: `Marine biologists studying loggerhead sea turtles have discovered that hatchlings imprint on the unique magnetic signature of their natal beach. Decades later, adult females return to nest within a few kilometers of their birthplace, guided by geomagnetic cues that remain remarkably stable over the turtles' thirty-year maturation period.`,
        prompt: "Which choice best states the main idea of the text?",
        options: [
          "A. Loggerhead turtles migrate randomly before nesting",
          "B. Loggerhead turtles utilize geomagnetic imprinting of their birth beach to navigate back decades later",
          "C. Earth's magnetic poles reverse too rapidly for biological navigation",
          "D. Female sea turtles rely strictly on stellar navigation"
        ],
        answer: "B",
        explanation: "The passage focuses on geomagnetic imprinting allowing turtles to return to their natal beach."
      }
    ]
  },
  {
    id: "sat-paper-04",
    exam: "SAT",
    section: "Math",
    part: "Paper #4",
    title: "Paper #4 — Digital SAT Math Module 1 (Algebra & Advanced)",
    paperNumber: 4,
    difficulty: "Standard",
    badge: "Adaptive",
    peopleTook: "5.3k",
    yourLastScore: "Not taken",
    durationMinutes: 35,
    questions: [
      {
        id: "sat-m-p4-q1",
        type: "mcq",
        category: "Linear Systems",
        passage: "Algebra — System of Equations",
        prompt: "If 3x + 2y = 19 and 2x - y = 8, what is the value of x + y?",
        options: ["A. 5", "B. 7", "C. 9", "D. 11"],
        answer: "B",
        explanation: "From 2x - y = 8, y = 2x - 8. Substitute into 3x + 2(2x - 8) = 19 -> 7x - 16 = 19 -> 7x = 35 -> x = 5. Then y = 2(5) - 8 = 2. Thus x + y = 5 + 2 = 7."
      },
      {
        id: "sat-m-p4-q2",
        type: "mcq",
        category: "Quadratic Vertex Form",
        passage: "Advanced Math — Parabolas",
        prompt: "The function f(x) = 2(x - 4)^2 - 18 defines a parabola in the xy-plane. What is the positive x-intercept of the graph of y = f(x)?",
        options: ["A. 1", "B. 4", "C. 7", "D. 9"],
        answer: "C",
        explanation: "Set 2(x - 4)^2 - 18 = 0 -> (x - 4)^2 = 9 -> x - 4 = ±3 -> x = 7 or x = 1. The positive x-intercept is 7."
      },
      {
        id: "sat-m-p4-q3",
        type: "mcq",
        category: "Exponential Models",
        passage: "Problem Solving — Growth",
        prompt: "A bacterial culture triples in population every 4 hours. If the initial population is 250, which equation models the population P after t hours?",
        options: [
          "A. P = 250(3)^(4t)",
          "B. P = 250(3)^(t/4)",
          "C. P = 250(4)^(t/3)",
          "D. P = 750(3)^(t/4)"
        ],
        answer: "B",
        explanation: "Initial value = 250, growth factor = 3, and elapsed periods = t/4. Hence P = 250(3)^(t/4)."
      },
      {
        id: "sat-m-p4-q4",
        type: "mcq",
        category: "Geometry & Trigonometry",
        passage: "Geometry — Right Triangles",
        prompt: "In right triangle ABC, angle C is 90° and sin(A) = 5/13. What is the value of cos(B) + tan(A)?",
        options: ["A. 17/156", "B. 65/156", "C. 125/156", "D. 17/12"],
        answer: "C",
        explanation: "Angle B = 90° - A, so cos(B) = sin(A) = 5/13. Opposite = 5, hypotenuse = 13, adjacent = 12. tan(A) = 5/12. 5/13 + 5/12 = (60 + 65)/156 = 125/156."
      },
      {
        id: "sat-m-p4-q5",
        type: "mcq",
        category: "Statistics",
        passage: "Data Analysis — Medians",
        prompt: "Dataset A consists of {12, 14, 15, 17, 22}. If the value 22 is replaced by 47, which statistic remains unchanged?",
        options: ["A. Mean", "B. Median", "C. Range", "D. Standard deviation"],
        answer: "B",
        explanation: "The ordered set has 5 elements; the 3rd element remains 15 in both datasets, so the median is invariant."
      }
    ]
  },
  {
    id: "sat-paper-06",
    exam: "SAT",
    section: "Math",
    part: "Paper #6",
    title: "Paper #6 — Digital SAT Math Module 2 (Advanced Topics)",
    paperNumber: 6,
    difficulty: "Hard",
    badge: "Adaptive",
    peopleTook: "1.9k",
    yourLastScore: "Not taken",
    durationMinutes: 35,
    questions: [
      {
        id: "sat-m-p6-q1",
        type: "mcq",
        category: "Circle Equations",
        passage: "Geometry — Coordinate Plane",
        prompt: "A circle in the xy-plane has equation x^2 + y^2 - 6x + 8y - 11 = 0. What is the area of this circle?",
        options: ["A. 6π", "B. 11π", "C. 36π", "D. 64π"],
        answer: "C",
        explanation: "Complete squares: (x - 3)^2 - 9 + (y + 4)^2 - 16 - 11 = 0 -> (x - 3)^2 + (y + 4)^2 = 36. r^2 = 36, Area = πr^2 = 36π."
      },
      {
        id: "sat-m-p6-q2",
        type: "mcq",
        category: "Polynomial Theorems",
        passage: "Advanced Math — Remainder Theorem",
        prompt: "When polynomial P(x) = x^3 - kx^2 + 4x - 12 is divided by (x - 3), the remainder is 0. What is the value of k?",
        options: ["A. 2", "B. 3", "C. 4", "D. 5"],
        answer: "B",
        explanation: "By the Remainder Theorem, P(3) = 0: (3)^3 - k(3)^2 + 4(3) - 12 = 27 - 9k = 0 -> 9k = 27 -> k = 3."
      },
      {
        id: "sat-m-p6-q3",
        type: "mcq",
        category: "Discriminants",
        passage: "Algebra — Quadratic Roots",
        prompt: "For what value of c does the quadratic equation 4x^2 - 12x + c = 0 have exactly one real solution?",
        options: ["A. 3", "B. 6", "C. 9", "D. 36"],
        answer: "C",
        explanation: "One real solution requires discriminant b^2 - 4ac = 0: (-12)^2 - 4(4)(c) = 0 -> 144 - 16c = 0 -> c = 9."
      }
    ]
  },
  {
    id: "sat-paper-07",
    exam: "SAT",
    section: "Reading & Writing",
    part: "Paper #7",
    title: "Paper #7 — Real Exam Prediction Module",
    paperNumber: 7,
    difficulty: "Standard",
    badge: "Standard",
    peopleTook: "2.2k",
    yourLastScore: "750",
    durationMinutes: 32,
    questions: [
      {
        id: "sat-p7-q1",
        type: "mcq",
        category: "Words in Context",
        passage: `The domestication of the horse, which archaeological evidence places on the Pontic-Caspian steppe around 3500 BCE, dramatically _______ the scope and speed of human migration, warfare, and long-distance trade across Eurasia.`,
        prompt: "Which choice completes the text with the most logical and precise word or phrase?",
        options: ["A. curtailed", "B. obscured", "C. expanded", "D. documented"],
        answer: "C",
        explanation: "'Expanded' logically captures the dramatic increase in the geographic reach of migration and trade."
      },
      {
        id: "sat-p7-q2",
        type: "mcq",
        category: "Standard English Conventions",
        passage: `Oceanographers have discovered that giant kelp forests along the California coast serve as highly effective carbon sinks. A single hectare of healthy kelp forest can absorb up to twenty times more carbon dioxide per year than a hectare of terrestrial forest, though the sequestered carbon is released back into the water column when the kelp _______ and decomposes.`,
        prompt: "Which choice completes the text so that it conforms to the conventions of Standard English?",
        options: ["A. die", "B. dies", "C. dying", "D. has died"],
        answer: "B",
        explanation: "The singular collective subject 'kelp' takes the singular verb 'dies'."
      }
    ]
  },
  {
    id: "sat-paper-41",
    exam: "SAT",
    section: "Math",
    part: "Paper #41",
    title: "Paper #41 — Non-Adaptive Practice Sprint",
    paperNumber: 41,
    difficulty: "Standard",
    badge: "Non-Adaptive",
    peopleTook: "202",
    yourLastScore: "Not taken",
    durationMinutes: 35,
    questions: [
      {
        id: "sat-p41-q1",
        type: "mcq",
        category: "Linear Functions",
        passage: "Algebra — Coordinate Geometry",
        prompt: "A line passes through points (2, 5) and (6, 13). What is the equation of the line in slope-intercept form?",
        options: ["A. y = 2x + 1", "B. y = 2x - 1", "C. y = 3x - 1", "D. y = 2x + 3"],
        answer: "A",
        explanation: "Slope m = (13 - 5) / (6 - 2) = 8 / 4 = 2. Then y - 5 = 2(x - 2) -> y = 2x + 1."
      },
      {
        id: "sat-p41-q2",
        type: "mcq",
        category: "Radicals",
        passage: "Advanced Math — Surds",
        prompt: "What is the simplified form of √(50) + √(32)?",
        options: ["A. 9√2", "B. 7√2", "C. 5√2 + 4√2", "D. 18"],
        answer: "A",
        explanation: "√50 = 5√2, √32 = 4√2. Sum = 5√2 + 4√2 = 9√2."
      }
    ]
  },
  {
    id: "sat-paper-42",
    exam: "SAT",
    section: "Reading & Writing",
    part: "Paper #42",
    title: "Paper #42 — Non-Adaptive R&W Benchmark",
    paperNumber: 42,
    difficulty: "Standard",
    badge: "Non-Adaptive",
    peopleTook: "3.2k",
    yourLastScore: "Not taken",
    durationMinutes: 32,
    questions: [
      {
        id: "sat-p42-q1",
        type: "mcq",
        category: "Words in Context",
        passage: `The Voynich Manuscript, a fifteenth-century codex written in an undeciphered script and illustrated with bizarre botanical drawings, has _______ generations of cryptographers. Despite advances in computational linguistics, no scholar has conclusively decoded its text.`,
        prompt: "Which choice completes the text with the most logical and precise word or phrase?",
        options: ["A. satisfied", "B. baffled", "C. vindicated", "D. motivated"],
        answer: "B",
        explanation: "'Baffled' means thoroughly bewildered or puzzled, matching an indecipherable manuscript."
      }
    ]
  },
  {
    id: "sat-paper-47",
    exam: "SAT",
    section: "Math",
    part: "Paper #47",
    title: "Paper #47 — Non-Adaptive Math Focus",
    paperNumber: 47,
    difficulty: "Standard",
    badge: "Non-Adaptive",
    peopleTook: "696",
    yourLastScore: "Not taken",
    durationMinutes: 35,
    questions: [
      {
        id: "sat-p47-q1",
        type: "mcq",
        category: "Systems of Inequalities",
        passage: "Algebra — Linear Constraints",
        prompt: "If y ≥ 2x - 3 and y ≤ -x + 6, what is the maximum possible value of y at the intersection point?",
        options: ["A. 2", "B. 3", "C. 4", "D. 5"],
        answer: "B",
        explanation: "At the boundary intersection: 2x - 3 = -x + 6 -> 3x = 9 -> x = 3. Substituting into y: y = 2(3) - 3 = 3."
      }
    ]
  }
];

module.exports = { SEED_TESTS };
