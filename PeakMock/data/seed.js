const SEED_TESTS = [
  // ================= IELTS READING =================
  {
    id: "ielts-r-p1-01",
    exam: "IELTS",
    section: "Reading",
    part: "Passage 1",
    title: "The Architecture of Roman Aqueducts",
    durationMinutes: 20,
    passage: `The engineering prowess of ancient Rome is nowhere more evident than in its extensive network of aqueducts. Designed to transport fresh water from distant springs and mountain streams into densely populated urban centers, these structures relied almost exclusively on gravity rather than mechanical pumping. Roman surveyors, known as libratores, utilized precision instruments such as the chorobates—a twenty-foot wooden beam fitted with plumb lines and a water trough—to maintain a remarkably consistent downward gradient, often dropping by as little as thirty centimeters per kilometer over distances exceeding eighty kilometers.

Contrary to popular belief, the iconic stone arches that span valleys represented only a minor fraction of the total aqueduct system. Roughly eighty percent of the conduits were constructed beneath the earth's surface as stone-lined trenches or rock-cut tunnels. Subterranean routing insulated the water supply from extreme seasonal temperatures, prevented evaporation, and safeguarded vital civic infrastructure against sabotage during military conflicts. Periodic vertical shafts, called putei, were excavated at regular intervals along the underground channels to allow maintenance crews to descend, clear mineral deposits, and repair structural fractures.

Upon reaching the city perimeter, water entered a primary distribution reservoir termed the castellum divisorium. From this central basin, lead or terracotta pipes channeled water into three distinct municipal tiers: public fountains and basins, imperial bathhouses, and private residences belonging to wealthy citizens who paid substantial licensing fees. During periods of severe drought, engineers could selectively restrict flow to private estates while preserving access to public fountains, ensuring civic stability and public hygiene across all social strata.`,
    questions: [
      {
        id: "q1",
        type: "mcq",
        prompt: "1. What primary physical principle enabled Roman aqueducts to transport water over long distances?",
        options: [
          "A. Hydraulic piston pumps stationed at intervals",
          "B. Continuous gravitational slope",
          "C. Pressurized bronze siphons",
          "D. Wind-driven water wheels"
        ],
        answer: "B",
        explanation: "The passage states that aqueducts 'relied almost exclusively on gravity rather than mechanical pumping'."
      },
      {
        id: "q2",
        type: "mcq",
        prompt: "2. Why were the majority of Roman aqueduct channels built underground?",
        options: [
          "A. Stone arches were too expensive to quarry",
          "B. Underground tunnels required no periodic maintenance",
          "C. Subterranean channels regulated temperature, reduced evaporation, and protected against attacks",
          "D. Roman law prohibited above-ground construction near farmland"
        ],
        answer: "C",
        explanation: "Paragraph 2 specifies insulation from extreme temperatures, prevention of evaporation, and protection against military sabotage."
      },
      {
        id: "q3",
        type: "mcq",
        prompt: "3. What was the function of 'putei' along the subterranean conduits?",
        options: [
          "A. Collecting rainwater from surface runoff",
          "B. Providing vertical access for inspection and cleaning",
          "C. Measuring water fees for private homeowners",
          "D. Filtering sediment before water entered the city"
        ],
        answer: "B",
        explanation: "Putei were vertical shafts allowing maintenance crews to descend, clear deposits, and repair fractures."
      },
      {
        id: "q4",
        type: "tfng",
        prompt: "4. True / False / Not Given: Public fountains were the first water tier to be shut off during droughts.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        answer: "FALSE",
        explanation: "Engineers restricted flow to private estates while preserving access to public fountains."
      },
      {
        id: "q5",
        type: "tfng",
        prompt: "5. True / False / Not Given: The chorobates used a water trough to verify horizontal leveling.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        answer: "TRUE",
        explanation: "Paragraph 1 explicitly describes the chorobates as 'fitted with plumb lines and a water trough'."
      }
    ]
  },
  {
    id: "ielts-r-p2-01",
    exam: "IELTS",
    section: "Reading",
    part: "Passage 2",
    title: "Mycorrhizal Networks and Forest Resource Sharing",
    durationMinutes: 20,
    passage: `Beneath the forest floor lies an intricate biological web composed of fungal hyphae intertwined with the root systems of vascular plants. Known as common mycorrhizal networks (CMNs), these symbiotic associations facilitate the bidirectional exchange of essential nutrients. In exchange for carbon-rich sugars synthesized by trees during photosynthesis, mycorrhizal fungi expand the effective surface area of plant roots by orders of magnitude, extracting scarce phosphorus, nitrogen, and trace minerals from tightly bound soil particles.

Recent isotopic tracing experiments conducted in temperate mixed forests have demonstrated that mature canopy trees—frequently termed 'hub trees'—transfer measurable quantities of carbon and defense-signaling compounds to shaded understory seedlings via shared fungal filaments. When a Douglas fir experiences defoliation by herbivorous insects, biochemical stress signals propagate through the mycorrhizal network within twenty-four hours, prompting neighboring pine trees to upregulate defensive resin production prior to direct insect contact.

Nevertheless, plant ecologists caution against overly anthropomorphic interpretations of cooperative forest altruism. Nutrient flux within CMNs is governed largely by source-sink concentration gradients and fungal resource allocation strategies rather than conscious botanical generosity. Fungi themselves retain substantial portions of translocated carbon and may preferentially direct phosphorus toward hosts offering higher carbohydrate returns, illustrating a dynamic equilibrium between mutualism and biological market competition.`,
    questions: [
      {
        id: "q1",
        type: "mcq",
        prompt: "1. What do plants supply to mycorrhizal fungi in this symbiotic relationship?",
        options: [
          "A. Soil phosphorus and nitrogen",
          "B. Photosynthetically produced sugars",
          "C. Defensive insect resins",
          "D. Underground water reserves"
        ],
        answer: "B",
        explanation: "Paragraph 1 notes fungi receive 'carbon-rich sugars synthesized by trees during photosynthesis'."
      },
      {
        id: "q2",
        type: "mcq",
        prompt: "2. How do neighboring trees respond when a hub tree suffers insect attack?",
        options: [
          "A. They shed their leaves prematurely",
          "B. They sever their fungal root connections",
          "C. They increase defensive resin synthesis after receiving biochemical signals",
          "D. They transfer nitrogen back to the damaged tree"
        ],
        answer: "C",
        explanation: "Stress signals prompt neighboring pines 'to upregulate defensive resin production prior to direct insect contact'."
      },
      {
        id: "q3",
        type: "tfng",
        prompt: "3. True / False / Not Given: All plant ecologists agree that trees consciously choose which seedlings to support.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        answer: "FALSE",
        explanation: "Paragraph 3 states ecologists caution against anthropomorphic interpretations and attribute transfer to source-sink gradients and fungal strategies."
      },
      {
        id: "q4",
        type: "tfng",
        prompt: "4. True / False / Not Given: Mycorrhizal fungi can favor host plants that provide greater amounts of carbohydrates.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        answer: "TRUE",
        explanation: "Fungi 'may preferentially direct phosphorus toward hosts offering higher carbohydrate returns'."
      }
    ]
  },
  {
    id: "ielts-r-p3-01",
    exam: "IELTS",
    section: "Reading",
    part: "Passage 3",
    title: "Cognitive Load Theory and Instructional Architecture",
    durationMinutes: 20,
    passage: `Formulated by educational psychologist John Sweller in the late 1980s, Cognitive Load Theory (CLT) posits that instructional design must align with the architectural constraints of human working memory. Unlike long-term memory, which possesses virtually limitless storage capacity organized into complex cognitive schemas, working memory is severely bottlenecked, capable of processing only a handful of novel information elements simultaneously for brief durations.

Sweller categorized cognitive load into three additive components: intrinsic, extraneous, and germane. Intrinsic load reflects the inherent conceptual complexity of the subject matter and the degree of element interactivity required to comprehend it; solving a multi-variable differential equation inherently imposes higher intrinsic load than memorizing isolated vocabulary items. Extraneous load, conversely, arises from suboptimal instructional presentation—such as splitting explanatory diagrams across separate pages or embedding decorative animations that divert attentional resources without aiding schema acquisition.

Effective pedagogy seeks to minimize extraneous load so that finite working memory bandwidth remains available for germane load—the deliberate cognitive effort devoted to constructing and automating schemas in long-term memory. Paradoxically, empirical studies reveal an 'expertise reversal effect': instructional scaffolds such as worked examples substantially accelerate learning among novices, yet the very same guidance impedes advanced learners by forcing them to cross-reference redundant information against already automated mental schemas.`,
    questions: [
      {
        id: "q1",
        type: "mcq",
        prompt: "1. According to CLT, what distinguishes long-term memory from working memory?",
        options: [
          "A. Long-term memory processes novel elements faster than working memory",
          "B. Long-term memory has vast storage structured into schemas, whereas working memory is strictly limited",
          "C. Working memory retains information permanently without rehearsal",
          "D. Working memory is unaffected by instructional design"
        ],
        answer: "B",
        explanation: "Paragraph 1 contrasts virtually limitless schema-based long-term memory with severely bottlenecked working memory."
      },
      {
        id: "q2",
        type: "mcq",
        prompt: "2. Which of the following is an example of 'extraneous load'?",
        options: [
          "A. The mathematical complexity of calculus",
          "B. Automating a problem-solving schema",
          "C. Distracting visual animations unrelated to the core concept",
          "D. High element interactivity in organic chemistry"
        ],
        answer: "C",
        explanation: "Decorative animations that divert attentional resources without aiding schema acquisition exemplify extraneous load."
      },
      {
        id: "q3",
        type: "mcq",
        prompt: "3. What does the 'expertise reversal effect' demonstrate?",
        options: [
          "A. Novices learn best without any worked examples",
          "B. Instructional scaffolds helpful to beginners can hinder experienced learners",
          "C. Intrinsic load disappears once a learner reaches mastery",
          "D. Working memory capacity doubles with age"
        ],
        answer: "B",
        explanation: "Worked examples accelerate novice learning but impede advanced learners due to redundant cross-referencing."
      },
      {
        id: "q4",
        type: "tfng",
        prompt: "4. True / False / Not Given: Reducing extraneous load frees cognitive capacity for schema construction.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        answer: "TRUE",
        explanation: "Minimizing extraneous load leaves finite working memory bandwidth available for germane load (schema construction)."
      }
    ]
  },

  // ================= NEW IELTS READING TESTS (7 more) =================
  {
    id: "ielts-r-p1-02",
    exam: "IELTS",
    section: "Reading",
    part: "Passage 1",
    title: "Coral Reef Bleaching and Marine Ecosystem Collapse",
    durationMinutes: 20,
    passage: `Coral reefs, often described as the rainforests of the ocean, occupy less than one percent of the marine environment yet support approximately twenty-five percent of all known marine species. These remarkable ecosystems owe their vibrant coloration and biological productivity to a mutualistic relationship between coral polyps and microscopic photosynthetic algae known as zooxanthellae. The algae reside within the transparent tissues of the coral, converting sunlight into organic compounds that supply up to ninety percent of the host coral's energy requirements. In return, the coral provides a protected habitat and access to dissolved nutrients essential for algal photosynthesis.

However, this delicate symbiosis is acutely sensitive to environmental perturbation. When sea surface temperatures exceed the seasonal maximum by as little as one to two degrees Celsius for a sustained period of four to six weeks, corals undergo a physiological stress response that triggers the expulsion of their zooxanthellae. Stripped of their algal partners, the coral tissues become transparent, revealing the white calcium carbonate skeleton beneath—a phenomenon known as coral bleaching. While bleaching does not immediately kill the coral, prolonged absence of zooxanthellae deprives the organism of its primary energy source, rendering it increasingly susceptible to starvation, disease, and structural erosion by boring organisms such as parrotfish and sea urchins.

The consequences of mass bleaching events extend far beyond the corals themselves. Reef-dependent fish populations decline as three-dimensional habitat complexity diminishes; juvenile fish lose critical nursery structures, and apex predators such as reef sharks face reduced prey availability. Coastal human communities that rely on reef fisheries for protein and income suffer cascading socioeconomic impacts, including food insecurity and loss of tourism revenue. Researchers at the Australian Institute of Marine Science documented that the Great Barrier Reef lost approximately fifty percent of its shallow-water coral cover between 1995 and 2017, driven primarily by back-to-back mass bleaching events in 2016 and 2017.

Current mitigation strategies focus on two fronts: global emissions reduction to limit further ocean warming, and localized reef management interventions such as marine protected areas, water quality improvement through agricultural runoff controls, and experimental assisted evolution programs that selectively breed thermally tolerant coral genotypes. While these efforts show promise in controlled laboratory settings, scaling them to protect the estimated 284,300 square kilometers of reef habitat worldwide remains a formidable scientific and logistical challenge.`,
    questions: [
      {
        id: "q1",
        type: "mcq",
        prompt: "1. What percentage of a coral's energy is typically provided by zooxanthellae?",
        options: [
          "A. Twenty-five percent",
          "B. Fifty percent",
          "C. Up to ninety percent",
          "D. One hundred percent"
        ],
        answer: "C",
        explanation: "The passage states zooxanthellae supply 'up to ninety percent of the host coral's energy requirements'."
      },
      {
        id: "q2",
        type: "mcq",
        prompt: "2. What triggers the expulsion of zooxanthellae from coral tissues?",
        options: [
          "A. Sudden drops in ocean salinity",
          "B. Sustained sea surface temperature increases of 1-2°C above the seasonal maximum",
          "C. Overpopulation of parrotfish on the reef",
          "D. Lack of dissolved carbon dioxide in the water"
        ],
        answer: "B",
        explanation: "The passage specifies that temperatures exceeding the seasonal maximum by 1-2°C for 4-6 weeks triggers bleaching."
      },
      {
        id: "q3",
        type: "mcq",
        prompt: "3. How much shallow-water coral cover did the Great Barrier Reef lose between 1995 and 2017?",
        options: [
          "A. Twenty-five percent",
          "B. Approximately fifty percent",
          "C. Seventy-five percent",
          "D. Ninety percent"
        ],
        answer: "B",
        explanation: "Researchers documented that the Great Barrier Reef lost approximately fifty percent of its shallow-water coral cover."
      },
      {
        id: "q4",
        type: "tfng",
        prompt: "4. True / False / Not Given: Coral bleaching causes immediate death of the coral organism.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        answer: "FALSE",
        explanation: "The passage states 'bleaching does not immediately kill the coral' but prolonged absence of zooxanthellae leads to starvation."
      },
      {
        id: "q5",
        type: "tfng",
        prompt: "5. True / False / Not Given: Assisted evolution programs have been successfully scaled to protect all reef habitats worldwide.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        answer: "FALSE",
        explanation: "The passage states that scaling these efforts 'remains a formidable scientific and logistical challenge'."
      },
      {
        id: "q6",
        type: "tfng",
        prompt: "6. True / False / Not Given: Coral reefs cover approximately one percent of the marine environment.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        answer: "TRUE",
        explanation: "The passage states reefs 'occupy less than one percent of the marine environment'."
      }
    ]
  },
  {
    id: "ielts-r-p2-02",
    exam: "IELTS",
    section: "Reading",
    part: "Passage 2",
    title: "The Evolution of Writing Systems",
    durationMinutes: 20,
    passage: `The development of writing stands as one of humanity's most transformative intellectual achievements, fundamentally altering the capacity for record-keeping, governance, cultural transmission, and abstract thought. The earliest known writing system, Sumerian cuneiform, emerged in Mesopotamia around 3400 BCE, initially as a practical accounting tool for temple administrators managing agricultural surpluses. These earliest inscriptions consisted of pictographic tokens pressed into wet clay tablets, each symbol representing a concrete object such as a sheep, a jar of grain, or a unit of land. Over several centuries, the pictographs became increasingly abstract and stylized, evolving into the wedge-shaped impressions characteristic of mature cuneiform.

Independently, and with no demonstrable contact with Mesopotamian scribes, the ancient Egyptians developed hieroglyphic writing around 3200 BCE. Egyptian hieroglyphs served a dual purpose: monumental inscriptions carved into temple walls and royal tombs conveyed religious and political authority, while a cursive adaptation known as hieratic script facilitated administrative correspondence on papyrus scrolls. The Rosetta Stone, discovered in 1799 during Napoleon's Egyptian campaign, proved instrumental in decipherment because it presented the same royal decree in hieroglyphic, demotic, and ancient Greek scripts.

Chinese script, which originated during the Shang Dynasty around 1200 BCE in the form of oracle bone inscriptions, represents the longest continuously used writing system in history. Unlike alphabetic systems that map individual sounds to letters, Chinese characters are logographic, with each symbol representing a morpheme or meaningful unit of language. This logographic structure enables speakers of mutually unintelligible Chinese dialects to share a common written medium, a feature that has contributed significantly to cultural and administrative unity across China's vast territory.

The transition from logographic and syllabic systems to alphabetic writing occurred around 1050 BCE when the Phoenicians developed a consonantal script of approximately twenty-two characters. The revolutionary efficiency of alphabetic writing—requiring mastery of far fewer symbols than cuneiform's estimated six hundred or Chinese script's several thousand—democratized literacy by reducing the years of training needed to achieve functional reading competence. Greek scribes subsequently adapted the Phoenician system by introducing dedicated vowel letters, creating the first true alphabet and establishing the foundation from which Latin, Cyrillic, and numerous modern scripts descend.`,
    questions: [
      {
        id: "q1",
        type: "mcq",
        prompt: "1. What was the original purpose of Sumerian cuneiform writing?",
        options: [
          "A. Recording religious hymns and prayers",
          "B. Managing agricultural accounts for temple administrators",
          "C. Communicating military strategies between city-states",
          "D. Creating literary works of fiction"
        ],
        answer: "B",
        explanation: "The passage states cuneiform emerged 'as a practical accounting tool for temple administrators managing agricultural surpluses'."
      },
      {
        id: "q2",
        type: "mcq",
        prompt: "2. Why is the Rosetta Stone significant to the study of Egyptian writing?",
        options: [
          "A. It was the oldest known hieroglyphic inscription",
          "B. It contained the same decree in three scripts, enabling decipherment",
          "C. It proved that Egyptian and Sumerian writing had a common origin",
          "D. It introduced vowel letters to the Egyptian writing system"
        ],
        answer: "B",
        explanation: "The Rosetta Stone presented the same royal decree in hieroglyphic, demotic, and ancient Greek scripts."
      },
      {
        id: "q3",
        type: "mcq",
        prompt: "3. What characteristic of Chinese script allows speakers of different dialects to communicate in writing?",
        options: [
          "A. Its alphabetic structure mapping sounds to letters",
          "B. Its logographic nature where each character represents a meaningful unit",
          "C. Its simplified syllabic system of only twenty-two characters",
          "D. Its use of pictographic images unchanged since the Shang Dynasty"
        ],
        answer: "B",
        explanation: "Chinese characters are logographic, enabling speakers of mutually unintelligible dialects to share a common written medium."
      },
      {
        id: "q4",
        type: "mcq",
        prompt: "4. How did the Phoenician alphabet 'democratize' literacy?",
        options: [
          "A. By eliminating the need for writing materials",
          "B. By requiring mastery of far fewer symbols than earlier systems",
          "C. By being the first system to include vowel letters",
          "D. By being freely distributed to all social classes"
        ],
        answer: "B",
        explanation: "Alphabetic writing required fewer symbols than cuneiform's 600 or Chinese script's thousands, reducing training time."
      },
      {
        id: "q5",
        type: "tfng",
        prompt: "5. True / False / Not Given: Egyptian hieroglyphic writing developed through direct contact with Mesopotamian scribes.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        answer: "FALSE",
        explanation: "The passage states Egyptian writing developed 'independently, and with no demonstrable contact with Mesopotamian scribes'."
      }
    ]
  },
  {
    id: "ielts-r-p3-02",
    exam: "IELTS",
    section: "Reading",
    part: "Passage 3",
    title: "Neuroplasticity: The Brain's Capacity for Reorganization",
    durationMinutes: 20,
    passage: `For much of the twentieth century, the prevailing neuroscientific orthodoxy held that the adult human brain was essentially a fixed organ—its neural circuitry hardwired during early critical periods of development and largely immutable thereafter. Damage to a specific cortical region, it was assumed, resulted in permanent and irreversible loss of the cognitive or motor functions that region controlled. This static model began to crumble in the 1960s when pioneering researchers such as Paul Bach-y-Rita demonstrated that blind patients could learn to interpret visual information through tactile stimulation of the skin on their backs, suggesting that the brain could reassign sensory processing duties across cortical territories.

The concept that emerged from these and subsequent experiments is now termed neuroplasticity—the brain's ability to reorganize its structural and functional architecture in response to experience, learning, injury, or environmental change. Neuroplasticity operates at multiple scales: at the synaptic level, repeated activation of neural pathways strengthens the efficiency of signal transmission through a process known as long-term potentiation (LTP), while unused connections are gradually pruned. At the cortical level, entire representational maps can expand or contract depending on the frequency and intensity of sensory input. Studies of professional violinists, for example, have revealed significantly enlarged cortical representations of the left hand fingers compared to non-musicians, reflecting decades of intensive fine motor practice.

Perhaps the most dramatic evidence of neuroplasticity comes from studies of patients recovering from stroke or traumatic brain injury. Constraint-induced movement therapy (CIMT), developed by neuroscientist Edward Taub, forces patients to use their impaired limb by physically restraining the unaffected one for up to ninety percent of waking hours over a two-week period. Functional MRI imaging reveals that this intensive practice drives adjacent healthy cortical tissue to assume functions previously governed by the damaged region—a process known as cortical remapping. Patients who undergo CIMT frequently recover significant motor function even years after their initial injury, contradicting the long-held clinical assumption that recovery plateaus within the first six months.

However, neuroplasticity is not an unqualified advantage. Maladaptive plasticity can produce chronic phantom limb pain in amputees when somatosensory cortex originally devoted to the missing limb is invaded by adjacent representations, generating confused and painful sensory signals. Tinnitus—the persistent perception of ringing in the ears without an external sound source—is similarly attributed to aberrant cortical reorganization following cochlear damage. Understanding both the constructive and destructive dimensions of neuroplasticity remains essential for developing targeted rehabilitation protocols.`,
    questions: [
      {
        id: "q1",
        type: "mcq",
        prompt: "1. What did the prevailing neuroscientific view hold about the adult brain before the 1960s?",
        options: [
          "A. It could regenerate damaged neurons through cell division",
          "B. Its neural circuitry was fixed and largely immutable after development",
          "C. It continuously created new cortical regions throughout life",
          "D. It was only affected by injury during the first six months"
        ],
        answer: "B",
        explanation: "The passage states the orthodoxy held that 'the adult human brain was essentially a fixed organ—its neural circuitry hardwired'."
      },
      {
        id: "q2",
        type: "mcq",
        prompt: "2. What does the violin study demonstrate about neuroplasticity?",
        options: [
          "A. Musicians have larger brains overall than non-musicians",
          "B. Intensive practice leads to enlarged cortical representations of heavily used body parts",
          "C. Musical training reverses age-related cognitive decline",
          "D. All skilled activities produce identical cortical changes"
        ],
        answer: "B",
        explanation: "Violinists show significantly enlarged cortical representations of left hand fingers from decades of intensive practice."
      },
      {
        id: "q3",
        type: "mcq",
        prompt: "3. How does Constraint-Induced Movement Therapy (CIMT) promote recovery?",
        options: [
          "A. By electrically stimulating damaged brain tissue",
          "B. By restraining the unaffected limb, forcing the impaired one to practice intensively",
          "C. By administering drugs that promote neural regeneration",
          "D. By surgically transplanting healthy cortical tissue"
        ],
        answer: "B",
        explanation: "CIMT 'forces patients to use their impaired limb by physically restraining the unaffected one'."
      },
      {
        id: "q4",
        type: "mcq",
        prompt: "4. What is 'maladaptive plasticity'?",
        options: [
          "A. The brain's inability to form any new neural connections",
          "B. Beneficial cortical reorganization following stroke",
          "C. Harmful reorganization that produces conditions like phantom limb pain or tinnitus",
          "D. Gradual loss of synaptic connections during normal aging"
        ],
        answer: "C",
        explanation: "Maladaptive plasticity produces phantom limb pain and tinnitus through aberrant cortical reorganization."
      },
      {
        id: "q5",
        type: "tfng",
        prompt: "5. True / False / Not Given: Recovery from stroke always plateaus within the first six months.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        answer: "FALSE",
        explanation: "CIMT patients recover significant motor function 'even years after their initial injury', contradicting the six-month assumption."
      },
      {
        id: "q6",
        type: "tfng",
        prompt: "6. True / False / Not Given: Long-term potentiation (LTP) weakens neural pathways through repeated activation.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        answer: "FALSE",
        explanation: "LTP 'strengthens the efficiency of signal transmission' through repeated activation, not weakens."
      }
    ]
  },
  {
    id: "ielts-r-p1-03",
    exam: "IELTS",
    section: "Reading",
    part: "Passage 1",
    title: "Urbanization in the Developing World",
    durationMinutes: 20,
    passage: `The pace of urbanization in developing nations during the twenty-first century has been unprecedented in human history. The United Nations projects that by 2050, nearly sixty-eight percent of the global population will reside in urban areas, with the vast majority of this growth concentrated in Africa and Asia. Lagos, Nigeria, which housed fewer than one million residents in 1960, surpassed fifteen million by 2020 and is forecast to reach twenty-four million by 2035, making it one of the world's fastest-growing megacities.

This rapid expansion brings both transformative opportunities and profound challenges. On the economic front, urban agglomeration generates productivity gains through what economists term agglomeration economies—the clustering of firms, workers, and infrastructure in dense geographic areas reduces transportation costs, facilitates knowledge spillovers between enterprises, and creates deep labor markets where employers can access specialized talent. Studies by the World Bank suggest that every doubling of city population density in developing countries correlates with a productivity increase of approximately six percent.

However, unplanned urban growth frequently outpaces the capacity of municipal governments to provide essential services. Informal settlements—commonly known as slums—proliferate on marginal land along floodplains, steep hillsides, and industrial waste sites, housing an estimated one billion people worldwide. Residents of these settlements typically lack access to potable water, sanitary sewage systems, reliable electricity, and secure land tenure. Health outcomes in informal settlements are significantly worse than in formal urban neighborhoods: waterborne diseases such as cholera and typhoid thrive where open drainage channels run adjacent to dwellings, and respiratory illness rates are elevated by indoor cooking with biomass fuels in poorly ventilated structures.

Progressive urban planning models implemented in cities such as Medellin, Colombia, and Kigali, Rwanda, demonstrate that targeted infrastructure investment—including cable car transit systems linking hillside communities to economic centers, formalized waste collection services, and community land titling programs—can substantially improve living standards without requiring wholesale relocation of informal settlement populations. These approaches emphasize participatory governance, incorporating residents' knowledge of local conditions into the design and prioritization of infrastructure upgrades.`,
    questions: [
      {
        id: "q1",
        type: "mcq",
        prompt: "1. What percentage of the global population is projected to live in urban areas by 2050?",
        options: [
          "A. Fifty percent",
          "B. Nearly sixty-eight percent",
          "C. Seventy-five percent",
          "D. Eighty-five percent"
        ],
        answer: "B",
        explanation: "The UN projects that 'nearly sixty-eight percent of the global population will reside in urban areas' by 2050."
      },
      {
        id: "q2",
        type: "mcq",
        prompt: "2. What are 'agglomeration economies'?",
        options: [
          "A. Government subsidies given to rural farmers who relocate to cities",
          "B. Productivity gains from clustering firms, workers, and infrastructure in dense areas",
          "C. Tax incentives for multinational corporations operating in megacities",
          "D. The economic costs of building highways between cities"
        ],
        answer: "B",
        explanation: "Agglomeration economies arise from 'the clustering of firms, workers, and infrastructure in dense geographic areas'."
      },
      {
        id: "q3",
        type: "mcq",
        prompt: "3. How many people worldwide are estimated to live in informal settlements?",
        options: [
          "A. One hundred million",
          "B. Five hundred million",
          "C. Approximately one billion",
          "D. Two billion"
        ],
        answer: "C",
        explanation: "Informal settlements house 'an estimated one billion people worldwide'."
      },
      {
        id: "q4",
        type: "tfng",
        prompt: "4. True / False / Not Given: Lagos had a population of over fifteen million people in 1960.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        answer: "FALSE",
        explanation: "Lagos 'housed fewer than one million residents in 1960' and surpassed fifteen million by 2020."
      },
      {
        id: "q5",
        type: "tfng",
        prompt: "5. True / False / Not Given: Medellin's cable car system required the complete relocation of informal settlement populations.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        answer: "FALSE",
        explanation: "These approaches 'can substantially improve living standards without requiring wholesale relocation'."
      }
    ]
  },
  {
    id: "ielts-r-p2-03",
    exam: "IELTS",
    section: "Reading",
    part: "Passage 2",
    title: "The Psychology of Decision Making Under Uncertainty",
    durationMinutes: 20,
    passage: `Classical economic theory assumes that human beings are rational agents who make decisions by systematically evaluating all available information, weighing probable outcomes, and selecting the option that maximizes expected utility. This idealized model, known as homo economicus, served as the foundation of economic modeling for over two centuries. However, beginning in the 1970s, psychologists Daniel Kahneman and Amos Tversky conducted a series of landmark experiments demonstrating that actual human decision-making deviates from rational optimization in systematic and predictable ways.

Kahneman and Tversky's Prospect Theory, published in 1979, introduced several key insights that reshaped behavioral economics. First, they demonstrated that people evaluate outcomes relative to a reference point—typically the status quo—rather than in absolute terms. A gain of one hundred dollars produces less psychological satisfaction than the distress caused by an equivalent loss of one hundred dollars, a phenomenon termed loss aversion. Empirical studies suggest that losses are weighted approximately twice as heavily as equivalent gains in most decision contexts.

Second, they documented the availability heuristic, whereby individuals estimate the probability of an event based on how easily relevant examples come to mind rather than on objective statistical frequency. Following extensive media coverage of a dramatic plane crash, for instance, travellers significantly overestimate the probability of aviation accidents relative to the statistically far more dangerous act of driving the same distance by car. This heuristic, while computationally efficient, introduces systematic bias into risk assessment.

Third, Kahneman and Tversky identified framing effects: the manner in which a choice is linguistically presented significantly influences the decision, even when the underlying mathematical probabilities remain identical. When a medical treatment is described as having a ninety percent survival rate, patients are far more likely to consent than when the same treatment is described as having a ten percent mortality rate. These findings have profound implications for public health communication, financial regulation, and policy design, where the architecture of choice—termed 'nudging' by behavioral economists Richard Thaler and Cass Sunstein—can guide populations toward beneficial decisions without restricting individual freedom.`,
    questions: [
      {
        id: "q1",
        type: "mcq",
        prompt: "1. What does the 'homo economicus' model assume about human decision-making?",
        options: [
          "A. People make decisions based primarily on emotional impulses",
          "B. People systematically evaluate information to maximize expected utility",
          "C. People always prefer the status quo over change",
          "D. People cannot process more than two options simultaneously"
        ],
        answer: "B",
        explanation: "Homo economicus assumes people 'systematically evaluate all available information, weigh probable outcomes, and select the option that maximizes expected utility'."
      },
      {
        id: "q2",
        type: "mcq",
        prompt: "2. According to loss aversion, how heavily are losses weighted relative to equivalent gains?",
        options: [
          "A. Losses and gains are weighted equally",
          "B. Losses are weighted approximately twice as heavily",
          "C. Gains are weighted three times more than losses",
          "D. The weighting depends entirely on income level"
        ],
        answer: "B",
        explanation: "The passage states 'losses are weighted approximately twice as heavily as equivalent gains'."
      },
      {
        id: "q3",
        type: "mcq",
        prompt: "3. What is the 'availability heuristic'?",
        options: [
          "A. A technique for calculating exact probabilities using statistical tables",
          "B. Estimating event probability based on how easily examples come to mind",
          "C. A method of presenting choices to maximize consent rates",
          "D. The tendency to prefer available options over unavailable ones"
        ],
        answer: "B",
        explanation: "The availability heuristic involves estimating probability 'based on how easily relevant examples come to mind'."
      },
      {
        id: "q4",
        type: "tfng",
        prompt: "4. True / False / Not Given: Framing effects only influence financial decisions, not medical ones.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        answer: "FALSE",
        explanation: "The passage provides a medical example where framing (survival rate vs mortality rate) significantly influences patient consent."
      },
      {
        id: "q5",
        type: "tfng",
        prompt: "5. True / False / Not Given: 'Nudging' restricts individual freedom of choice.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        answer: "FALSE",
        explanation: "Nudging 'can guide populations toward beneficial decisions without restricting individual freedom'."
      }
    ]
  },
  {
    id: "ielts-r-p3-03",
    exam: "IELTS",
    section: "Reading",
    part: "Passage 3",
    title: "Energy Storage Technologies for Renewable Power Grids",
    durationMinutes: 20,
    passage: `The fundamental challenge confronting the global transition to renewable electricity generation lies not in the production of clean energy itself—solar photovoltaic and wind turbine costs have plummeted by over eighty percent since 2010—but rather in the temporal mismatch between energy supply and demand. Solar panels generate electricity only during daylight hours, with peak output occurring around midday, while residential electricity consumption typically peaks during evening hours when households return from work. Wind power, though less diurnal, fluctuates unpredictably with atmospheric conditions. Without cost-effective, large-scale energy storage, grid operators must maintain fossil fuel backup generation capacity, undermining the emissions reduction potential of renewable deployment.

Lithium-ion batteries, which dominate the portable electronics and electric vehicle markets, have emerged as the leading short-duration grid storage technology, capable of discharging stored energy for two to four hours. Tesla's Hornsdale Power Reserve in South Australia, commissioned in 2017, demonstrated that utility-scale lithium-ion installations could respond to grid frequency deviations within milliseconds—far faster than conventional gas turbine peaking plants—thereby stabilizing supply during sudden demand surges or unexpected generation outages. Nevertheless, lithium-ion technology faces significant constraints for long-duration storage: battery degradation over charge-discharge cycles, reliance on geographically concentrated lithium and cobalt supply chains, and the environmental costs of mining these materials.

For storage durations exceeding eight hours, alternative technologies show considerable promise. Pumped hydroelectric storage, which accounts for over ninety percent of global installed storage capacity, operates by pumping water uphill to an elevated reservoir during periods of excess generation and releasing it through turbines during peak demand. While highly efficient and long-lived, pumped hydro requires specific geographical topography—paired reservoirs at different elevations—limiting deployment to suitable mountain or canyon sites.

Emerging technologies such as compressed air energy storage (CAES), liquid air energy storage (LAES), gravity-based systems using weighted blocks in abandoned mine shafts, and green hydrogen production via water electrolysis are racing to fill the long-duration storage gap. Green hydrogen, in particular, has attracted significant policy attention because it can be stored indefinitely in underground salt caverns, transported through repurposed natural gas pipelines, and converted back to electricity through fuel cells or gas turbines with water vapor as the only emission.`,
    questions: [
      {
        id: "q1",
        type: "mcq",
        prompt: "1. According to the passage, what is the main challenge in transitioning to renewable energy?",
        options: [
          "A. The high cost of manufacturing solar panels",
          "B. The temporal mismatch between renewable energy supply and demand",
          "C. Insufficient wind speeds in most global regions",
          "D. Lack of government subsidies for clean energy"
        ],
        answer: "B",
        explanation: "The fundamental challenge is 'the temporal mismatch between energy supply and demand'."
      },
      {
        id: "q2",
        type: "mcq",
        prompt: "2. What advantage does the Hornsdale Power Reserve demonstrate over conventional gas turbines?",
        options: [
          "A. Lower construction costs",
          "B. Greater total storage capacity",
          "C. Millisecond response time to grid frequency deviations",
          "D. Ability to operate continuously for weeks"
        ],
        answer: "C",
        explanation: "It could respond to grid frequency deviations 'within milliseconds—far faster than conventional gas turbine peaking plants'."
      },
      {
        id: "q3",
        type: "mcq",
        prompt: "3. What percentage of global installed storage capacity does pumped hydroelectric storage account for?",
        options: [
          "A. Fifty percent",
          "B. Seventy percent",
          "C. Over eighty percent",
          "D. Over ninety percent"
        ],
        answer: "D",
        explanation: "Pumped hydro 'accounts for over ninety percent of global installed storage capacity'."
      },
      {
        id: "q4",
        type: "tfng",
        prompt: "4. True / False / Not Given: Green hydrogen can only be stored for a maximum of thirty days.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        answer: "FALSE",
        explanation: "The passage states green hydrogen 'can be stored indefinitely in underground salt caverns'."
      },
      {
        id: "q5",
        type: "tfng",
        prompt: "5. True / False / Not Given: Lithium-ion battery costs have decreased by over eighty percent since 2010.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        answer: "NOT GIVEN",
        explanation: "The eighty percent cost reduction mentioned refers to 'solar photovoltaic and wind turbine costs', not lithium-ion batteries specifically."
      }
    ]
  },
  {
    id: "ielts-r-p1-04",
    exam: "IELTS",
    section: "Reading",
    part: "Passage 1",
    title: "The Ancient Silk Road: Commerce and Cultural Exchange",
    durationMinutes: 20,
    passage: `The Silk Road was not a single highway but rather an extensive network of overland and maritime trade routes connecting the Mediterranean world with East Asia, spanning roughly 6,400 kilometers at its greatest overland extent. Active from approximately the second century BCE until the fifteenth century CE, this network facilitated the exchange of commodities, technologies, religious beliefs, and artistic traditions across civilizations that might otherwise have developed in isolation. The term 'Silk Road' was itself coined much later, in 1877, by German geographer Ferdinand von Richthofen, who emphasized the westward trade in Chinese silk—a luxury commodity so prized in Rome that the Senate repeatedly attempted to ban its purchase to stem the outflow of gold and silver coinage.

The principal overland route departed from the Chinese capital of Chang'an (modern Xi'an), traversed the Hexi Corridor and the formidable Taklamakan Desert—where caravans navigated between northern and southern rim oases—crossed the Pamir Mountains, and descended through Central Asian trading cities such as Samarkand and Bukhara before reaching Persia and the eastern Mediterranean ports of Antioch and Tyre. Merchants rarely completed the entire journey themselves; instead, goods passed through successive intermediaries, with each trading hub adding value and extracting profit.

Beyond silk, the commodities flowing along these routes included Chinese porcelain, Indian spices, Central Asian horses, Persian glassware, and Roman gold coins. Perhaps more consequentially, the Silk Road served as a conduit for the transmission of technologies and ideas. Papermaking, invented in China around 105 CE, reached the Islamic world by the eighth century and Europe by the twelfth century, revolutionizing administrative record-keeping and intellectual culture. Buddhism spread from India to China and East Asia along Silk Road corridors, while Islam later expanded into Central and Southeast Asia through the same mercantile networks.

The gradual decline of overland Silk Road trade after the fifteenth century resulted from multiple converging factors: the fragmentation of the Mongol Empire, which had provided political stability and standardized customs regulations across the route; the devastating impact of the Black Death, which severely depopulated Central Asian trading cities; and the rise of European maritime powers, particularly Portugal and Spain, whose ocean-going vessels could transport goods between Asia and Europe more cheaply and in greater volume than overland caravans.`,
    questions: [
      {
        id: "q1",
        type: "mcq",
        prompt: "1. Who coined the term 'Silk Road' and when?",
        options: [
          "A. Marco Polo in the thirteenth century",
          "B. Ferdinand von Richthofen in 1877",
          "C. Chinese Emperor Wu in the second century BCE",
          "D. Arab merchants during the eighth century"
        ],
        answer: "B",
        explanation: "The term was 'coined in 1877, by German geographer Ferdinand von Richthofen'."
      },
      {
        id: "q2",
        type: "mcq",
        prompt: "2. How did goods typically travel along the Silk Road?",
        options: [
          "A. Single merchants completed the entire 6,400 km journey",
          "B. Goods passed through successive intermediaries at trading hubs",
          "C. Government-operated postal services transported all cargo",
          "D. Ships carried goods along river systems from China to Rome"
        ],
        answer: "B",
        explanation: "Merchants rarely completed the entire journey; 'goods passed through successive intermediaries'."
      },
      {
        id: "q3",
        type: "mcq",
        prompt: "3. Which of the following contributed to the decline of overland Silk Road trade?",
        options: [
          "A. China's decision to ban all foreign trade",
          "B. The invention of the printing press in Europe",
          "C. The fragmentation of the Mongol Empire and rise of European maritime powers",
          "D. The discovery of synthetic silk in European laboratories"
        ],
        answer: "C",
        explanation: "Decline resulted from Mongol Empire fragmentation, the Black Death, and 'the rise of European maritime powers'."
      },
      {
        id: "q4",
        type: "tfng",
        prompt: "4. True / False / Not Given: The Roman Senate tried to ban silk purchases to prevent gold outflow.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        answer: "TRUE",
        explanation: "The passage states 'the Senate repeatedly attempted to ban its purchase to stem the outflow of gold and silver coinage'."
      },
      {
        id: "q5",
        type: "tfng",
        prompt: "5. True / False / Not Given: Papermaking technology reached Europe directly from China without passing through the Islamic world.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        answer: "FALSE",
        explanation: "Papermaking 'reached the Islamic world by the eighth century and Europe by the twelfth century', passing through intermediaries."
      }
    ]
  },
  {
    id: "ielts-r-p2-04",
    exam: "IELTS",
    section: "Reading",
    part: "Passage 2",
    title: "The Science of Sleep and Memory Consolidation",
    durationMinutes: 20,
    passage: `Sleep, far from being a passive state of unconsciousness, is an active neurobiological process during which the brain performs essential maintenance and information processing functions. Research over the past three decades has established that sleep plays a critical role in memory consolidation—the process by which newly acquired information is stabilized and integrated into existing knowledge structures in long-term memory. Without adequate sleep, the brain's capacity to form durable memories is significantly impaired, with studies showing that subjects who are sleep-deprived for a single night exhibit a forty percent reduction in their ability to retain new factual information compared to well-rested controls.

The architecture of sleep consists of recurring ninety-minute cycles comprising two fundamentally distinct states: non-rapid eye movement (NREM) sleep, which progresses through three stages of increasing depth, and rapid eye movement (REM) sleep, characterized by vivid dreaming, muscular atonia, and high-frequency electroencephalographic activity resembling wakefulness. NREM slow-wave sleep, the deepest stage, is associated with the consolidation of declarative memories—facts, events, and episodic experiences. During this phase, synchronized oscillations known as sleep spindles and slow oscillations coordinate the transfer of recently encoded hippocampal memories to distributed neocortical storage sites, a process neuroscientists term systems consolidation.

REM sleep, by contrast, appears to preferentially consolidate procedural memories—motor skills, perceptual learning, and emotional experiences. Musicians who practice a new piece before sleeping show significantly improved performance the following morning compared to an equivalent period of waking rest, an effect that correlates with the duration of REM sleep obtained during the intervening night. Additionally, REM sleep facilitates creative problem-solving by forming novel associative connections between seemingly unrelated memory traces, which may explain the anecdotal phenomenon of waking with solutions to problems that seemed intractable the previous evening.

The implications of sleep research for educational practice are substantial. Adolescents, whose circadian rhythms are biologically shifted toward later sleep and wake times compared to adults, suffer chronic sleep deprivation when school start times are set before 8:30 AM. The American Academy of Pediatrics has recommended delaying secondary school start times, citing evidence that later starts are associated with improved academic performance, reduced traffic accidents, and lower rates of depression and anxiety among students.`,
    questions: [
      {
        id: "q1",
        type: "mcq",
        prompt: "1. By how much is memory retention reduced after a single night of sleep deprivation?",
        options: [
          "A. Ten percent",
          "B. Twenty-five percent",
          "C. Forty percent",
          "D. Sixty percent"
        ],
        answer: "C",
        explanation: "Sleep-deprived subjects show 'a forty percent reduction in their ability to retain new factual information'."
      },
      {
        id: "q2",
        type: "mcq",
        prompt: "2. Which type of memory is primarily consolidated during NREM slow-wave sleep?",
        options: [
          "A. Procedural memories such as motor skills",
          "B. Declarative memories such as facts and events",
          "C. Emotional memories and trauma responses",
          "D. Creative problem-solving abilities"
        ],
        answer: "B",
        explanation: "NREM slow-wave sleep 'is associated with the consolidation of declarative memories—facts, events, and episodic experiences'."
      },
      {
        id: "q3",
        type: "mcq",
        prompt: "3. Why does the American Academy of Pediatrics recommend later school start times?",
        options: [
          "A. Adolescents require more REM sleep than adults",
          "B. Adolescents' circadian rhythms are biologically shifted toward later sleep times",
          "C. Teachers perform better in the afternoon",
          "D. Morning traffic congestion reduces student attendance"
        ],
        answer: "B",
        explanation: "Adolescents' 'circadian rhythms are biologically shifted toward later sleep and wake times compared to adults'."
      },
      {
        id: "q4",
        type: "tfng",
        prompt: "4. True / False / Not Given: REM sleep helps form creative connections between unrelated memory traces.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        answer: "TRUE",
        explanation: "REM sleep 'facilitates creative problem-solving by forming novel associative connections between seemingly unrelated memory traces'."
      },
      {
        id: "q5",
        type: "tfng",
        prompt: "5. True / False / Not Given: Sleep cycles last approximately sixty minutes each.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        answer: "FALSE",
        explanation: "Sleep consists of 'recurring ninety-minute cycles', not sixty minutes."
      }
    ]
  },
  {
    id: "ielts-r-p3-04",
    exam: "IELTS",
    section: "Reading",
    part: "Passage 3",
    title: "Artificial Intelligence and the Future of Medical Diagnostics",
    durationMinutes: 20,
    passage: `The integration of artificial intelligence into clinical medicine has accelerated dramatically since 2016, when a deep learning algorithm trained on over one hundred thousand retinal fundus photographs demonstrated diagnostic accuracy comparable to board-certified ophthalmologists in detecting diabetic retinopathy—a leading cause of preventable blindness worldwide. Since then, AI systems have achieved expert-level performance across an expanding range of medical imaging tasks, including the detection of breast cancer in mammograms, identification of pneumonia in chest X-rays, and classification of skin lesions from dermatoscopic photographs.

These systems rely predominantly on convolutional neural networks (CNNs), a class of deep learning architectures designed to automatically learn hierarchical visual features from large labeled training datasets. During training, the network iteratively adjusts millions of internal parameters to minimize the difference between its predictions and the known diagnostic labels, effectively encoding pattern recognition capabilities that can exceed human perceptual limits. A landmark 2020 study published in Nature demonstrated that an AI model trained on mammographic images from approximately 90,000 women detected breast cancer with greater sensitivity and fewer false positives than the average radiologist, while maintaining comparable specificity.

Despite these technical achievements, the deployment of AI diagnostic tools in routine clinical practice faces substantial barriers. Algorithmic performance can degrade significantly when the patient population differs from the training data—a phenomenon known as distribution shift. Models trained predominantly on images from European and North American populations may exhibit reduced accuracy when applied to patients of different ethnic backgrounds, whose anatomical and pigmentation variations may not be adequately represented in the training corpus. Regulatory frameworks for AI-based medical devices remain fragmented and inconsistent across jurisdictions, creating uncertainty about liability when algorithmic recommendations contribute to misdiagnosis.

Furthermore, many deep learning models function as opaque 'black boxes' whose internal reasoning processes resist interpretation by clinicians, raising concerns about trust, accountability, and informed consent. The emerging field of explainable AI (XAI) seeks to address this limitation by developing methods that highlight the specific image regions or features driving an algorithmic prediction, enabling physicians to verify the clinical plausibility of AI outputs before incorporating them into treatment decisions.`,
    questions: [
      {
        id: "q1",
        type: "mcq",
        prompt: "1. What milestone did AI achieve in ophthalmology in 2016?",
        options: [
          "A. Performing robotic eye surgery without human supervision",
          "B. Detecting diabetic retinopathy with accuracy comparable to ophthalmologists",
          "C. Replacing all human ophthalmologists in developing countries",
          "D. Inventing a new imaging technology for retinal scanning"
        ],
        answer: "B",
        explanation: "A deep learning algorithm 'demonstrated diagnostic accuracy comparable to board-certified ophthalmologists in detecting diabetic retinopathy'."
      },
      {
        id: "q2",
        type: "mcq",
        prompt: "2. What is 'distribution shift' in the context of AI diagnostics?",
        options: [
          "A. The process of transferring AI models between hospitals",
          "B. Performance degradation when patients differ from the training data population",
          "C. The gradual improvement of AI accuracy over time",
          "D. A technique for balancing training datasets"
        ],
        answer: "B",
        explanation: "Distribution shift occurs when 'the patient population differs from the training data' causing reduced accuracy."
      },
      {
        id: "q3",
        type: "mcq",
        prompt: "3. What does the field of Explainable AI (XAI) aim to achieve?",
        options: [
          "A. Making AI models faster at processing medical images",
          "B. Highlighting the features driving algorithmic predictions so clinicians can verify them",
          "C. Replacing the need for medical training among physicians",
          "D. Reducing the cost of manufacturing AI hardware"
        ],
        answer: "B",
        explanation: "XAI develops 'methods that highlight the specific image regions or features driving an algorithmic prediction'."
      },
      {
        id: "q4",
        type: "tfng",
        prompt: "4. True / False / Not Given: The 2020 Nature study showed AI detected breast cancer with more false positives than the average radiologist.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        answer: "FALSE",
        explanation: "The AI model detected breast cancer 'with greater sensitivity and fewer false positives than the average radiologist'."
      },
      {
        id: "q5",
        type: "tfng",
        prompt: "5. True / False / Not Given: Regulatory frameworks for AI medical devices are consistent across all countries.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        answer: "FALSE",
        explanation: "Regulatory frameworks 'remain fragmented and inconsistent across jurisdictions'."
      }
    ]
  },

  // ================= IELTS LISTENING =================
  {
    id: "ielts-l-p1-01",
    exam: "IELTS",
    section: "Listening",
    part: "Part 1",
    title: "University Accommodation Office Inquiry",
    durationMinutes: 8,
    audioUrl: "",
    transcript: `Officer: Good morning, Northbridge University Housing Office. How can I assist you?
Student: Hello, I'm an incoming postgraduate student looking for on-campus studio accommodation starting this September. My name is Liam Vance.
Officer: Welcome, Liam. Let me check availability in St. Jude's Hall. We currently have two single studios left on the third floor. The weekly rent is £185, which includes electricity, heating, and high-speed fiber internet.
Student: Does that include a meal plan, or are the studios self-catered?
Officer: They are completely self-catered with a private kitchenette. However, you can purchase a dining hall pass separately for £45 per week. Also, please note there is a refundable security deposit of £350 due upon contract signing.
Student: That sounds reasonable. How close is St. Jude's Hall to the Engineering Faculty?
Officer: It's roughly a twelve-minute walk across the botanical courtyard, or four minutes by bicycle—we have covered cycle storage right behind the reception desk.`,
    questions: [
      {
        id: "q1",
        type: "mcq",
        prompt: "1. What is the weekly rent for a studio in St. Jude's Hall?",
        options: ["A. £145", "B. £185", "C. £225", "D. £350"],
        answer: "B",
        explanation: "The officer states the weekly rent is £185 including utilities and internet."
      },
      {
        id: "q2",
        type: "mcq",
        prompt: "2. How much is the refundable security deposit?",
        options: ["A. £45", "B. £185", "C. £350", "D. £500"],
        answer: "C",
        explanation: "A refundable security deposit of £350 is due upon contract signing."
      },
      {
        id: "q3",
        type: "mcq",
        prompt: "3. How long does it take to walk from St. Jude's Hall to the Engineering Faculty?",
        options: ["A. 4 minutes", "B. 8 minutes", "C. 12 minutes", "D. 20 minutes"],
        answer: "C",
        explanation: "It is roughly a twelve-minute walk across the botanical courtyard."
      }
    ]
  },
  {
    id: "ielts-l-p2-01",
    exam: "IELTS",
    section: "Listening",
    part: "Part 2",
    title: "Orientation to the Maritime Heritage Museum",
    durationMinutes: 8,
    audioUrl: "",
    transcript: `Good afternoon everyone, and welcome to the Harborview Maritime Heritage Museum. Before you begin exploring, I'd like to outline our floor layout and today's scheduled demonstrations. On the ground floor, directly past the ticket atrium, you will find the Shipbuilding Gallery, which houses original nineteenth-century timber hull models and navigation sextants. Please note that flash photography is strictly prohibited in the Textile and Map Wing on the second floor due to light-sensitive parchment charts. At 2:30 PM, our master riggers will host a live knot-tying and sail-mending workshop on the Outdoor Pier. Finally, lockers for large backpacks are located beside the East Courtyard café and require a £1 coin, which is returned when you retrieve your items.`,
    questions: [
      {
        id: "q1",
        type: "mcq",
        prompt: "1. Why is flash photography banned on the second floor?",
        options: [
          "A. To prevent crowding in narrow corridors",
          "B. Because parchment maps are sensitive to light",
          "C. Due to ongoing restoration scaffolding",
          "D. Because commercial filming is underway"
        ],
        answer: "B",
        explanation: "Light-sensitive parchment charts are housed in the second-floor Textile and Map Wing."
      },
      {
        id: "q2",
        type: "mcq",
        prompt: "2. Where will the 2:30 PM workshop take place?",
        options: [
          "A. The Ticket Atrium",
          "B. The Shipbuilding Gallery",
          "C. The Outdoor Pier",
          "D. The East Courtyard Café"
        ],
        answer: "C",
        explanation: "Master riggers host the live workshop on the Outdoor Pier at 2:30 PM."
      }
    ]
  },
  {
    id: "ielts-l-p3-01",
    exam: "IELTS",
    section: "Listening",
    part: "Part 3",
    title: "Seminar Discussion on Urban Heat Islands",
    durationMinutes: 8,
    audioUrl: "",
    transcript: `Tutor: Maya and Kenji, how is your joint presentation on urban heat island mitigation progressing?
Maya: Quite well, Dr. Foster. We compared surface temperature satellite datasets across four industrial districts before and after installing reflective white roof coatings.
Kenji: The albedo increase reduced afternoon rooftop temperatures by an average of 4.2 degrees Celsius. However, Maya noticed a methodological flaw when we tried to correlate that directly with pedestrian-level air temperature.
Maya: Exactly. Street-level temperatures depend heavily on canyon geometry and anthropogenic waste heat from vehicle traffic, not just roof reflectivity. So we decided to add a second dataset measuring street-tree canopy density to isolate the cooling variables properly.
Tutor: That's a very perceptive adjustment. Make sure you highlight that distinction in your methodology slide.`,
    questions: [
      {
        id: "q1",
        type: "mcq",
        prompt: "1. By how much did reflective roof coatings lower afternoon rooftop temperatures?",
        options: ["A. 1.8°C", "B. 2.4°C", "C. 4.2°C", "D. 6.0°C"],
        answer: "C",
        explanation: "Kenji notes afternoon rooftop temperatures fell by an average of 4.2 degrees Celsius."
      },
      {
        id: "q2",
        type: "mcq",
        prompt: "2. Why did Maya and Kenji add a dataset on street-tree canopy density?",
        options: [
          "A. Their satellite data for rooftops was corrupted",
          "B. Street-level air temperature is influenced by traffic heat and street geometry",
          "C. Dr. Foster required at least three graphs",
          "D. White roofs proved ineffective in winter"
        ],
        answer: "B",
        explanation: "Street-level temperatures depend on canyon geometry and traffic waste heat, requiring canopy data to isolate variables."
      }
    ]
  },
  {
    id: "ielts-l-p4-01",
    exam: "IELTS",
    section: "Listening",
    part: "Part 4",
    title: "Academic Lecture: Deep-Sea Hydrothermal Vents",
    durationMinutes: 8,
    audioUrl: "",
    transcript: `In today's marine geochemistry lecture, we examine hydrothermal vent ecosystems along mid-ocean ridges. Discovered in 1977 near the Galapagos Rift at depths exceeding 2,500 meters, these vents discharge superheated mineral-laden water reaching up to 400 degrees Celsius—prevented from boiling only by immense hydrostatic pressure. Remarkably, entire biological communities thrive around these vents without sunlight. Instead of photosynthesis, primary production relies on chemosynthesis: specialized bacteria oxidize hydrogen sulfide dissolved in the vent fluid to synthesize organic carbon compounds. Giant tubeworms, Riftia pachyptila, lack a digestive tract entirely and depend on symbiotic chemosynthetic bacteria housed within an internal organ called the trophosome.`,
    questions: [
      {
        id: "q1",
        type: "mcq",
        prompt: "1. What prevents 400°C vent water from boiling on the ocean floor?",
        options: [
          "A. High salinity levels",
          "B. Extreme hydrostatic pressure",
          "C. Rapid mixing with glacial currents",
          "D. Dissolved hydrogen sulfide"
        ],
        answer: "B",
        explanation: "The lecture states the water is prevented from boiling by immense hydrostatic pressure."
      },
      {
        id: "q2",
        type: "mcq",
        prompt: "2. How do giant tubeworms obtain nutrition without a digestive tract?",
        options: [
          "A. By absorbing sunlight filtered through clear water",
          "B. By filtering microscopic plankton",
          "C. Through symbiotic chemosynthetic bacteria inside their trophosome",
          "D. By consuming mineral precipitates directly"
        ],
        answer: "C",
        explanation: "They depend on symbiotic chemosynthetic bacteria housed within the trophosome."
      }
    ]
  },

  // ================= NEW IELTS LISTENING TESTS (6 more) =================
  {
    id: "ielts-l-p1-02",
    exam: "IELTS",
    section: "Listening",
    part: "Part 1",
    title: "Gym Membership Enrollment",
    durationMinutes: 8,
    audioUrl: "",
    transcript: `Receptionist: Good afternoon, Riverside Fitness Centre. How can I help you?
Caller: Hi, I'd like to inquire about joining your gym. My name is Sarah Chen.
Receptionist: Of course, Sarah. We currently offer three membership tiers. Our Basic plan is £32 per month, which gives you access to the main gym floor and changing facilities. The Standard plan is £48 per month and includes group fitness classes such as yoga, spinning, and body pump. Our Premium plan is £65 per month and adds unlimited swimming pool access, sauna use, and two personal training sessions per month.
Caller: Does the Standard plan include pool access?
Receptionist: I'm afraid not—pool and sauna access is exclusive to Premium members. However, Standard members can purchase individual swim passes for £4.50 each.
Caller: I see. And is there a joining fee?
Receptionist: Yes, there's a one-time joining fee of £25 for all tiers, but we're currently running a promotion where the joining fee is waived if you sign up for a twelve-month contract. Month-to-month contracts retain the £25 fee.
Caller: What are your opening hours?
Receptionist: We're open Monday to Friday from 6 AM to 10 PM, Saturdays 7 AM to 8 PM, and Sundays 8 AM to 6 PM. The pool closes one hour before the main gym on all days.`,
    questions: [
      {
        id: "q1",
        type: "mcq",
        prompt: "1. How much does the Standard membership cost per month?",
        options: ["A. £32", "B. £48", "C. £65", "D. £75"],
        answer: "B",
        explanation: "The receptionist states the Standard plan is £48 per month."
      },
      {
        id: "q2",
        type: "mcq",
        prompt: "2. What is the cost of an individual swim pass for Standard members?",
        options: ["A. £2.50", "B. £3.00", "C. £4.50", "D. £6.00"],
        answer: "C",
        explanation: "Standard members can purchase individual swim passes for £4.50 each."
      },
      {
        id: "q3",
        type: "mcq",
        prompt: "3. How can new members avoid paying the joining fee?",
        options: [
          "A. By signing up online",
          "B. By referring a friend",
          "C. By choosing the Premium plan",
          "D. By committing to a twelve-month contract"
        ],
        answer: "D",
        explanation: "The joining fee is waived if you sign up for a twelve-month contract."
      },
      {
        id: "q4",
        type: "mcq",
        prompt: "4. What time does the gym close on Sundays?",
        options: ["A. 4 PM", "B. 6 PM", "C. 8 PM", "D. 10 PM"],
        answer: "B",
        explanation: "The gym is open on Sundays from 8 AM to 6 PM."
      }
    ]
  },
  {
    id: "ielts-l-p1-03",
    exam: "IELTS",
    section: "Listening",
    part: "Part 1",
    title: "Car Insurance Telephone Claim",
    durationMinutes: 8,
    audioUrl: "",
    transcript: `Agent: Good morning, Atlas Motor Insurance claims department. My name is Rebecca. How may I assist you?
Caller: Hi Rebecca, my name is James Morton, policy number ATL-7749826. I need to report an accident that happened yesterday evening.
Agent: I'm sorry to hear that, Mr. Morton. Can you tell me the date and approximate time of the incident?
Caller: It was yesterday, the fourteenth of March, at around 6:45 PM.
Agent: And where exactly did the accident occur?
Caller: At the junction of Oakfield Road and Victoria Crescent, just outside the Westgate Shopping Centre.
Agent: Thank you. Can you describe what happened?
Caller: I was turning right at the junction when another vehicle ran a red light and hit the passenger side of my car. The other driver admitted fault at the scene, and two witnesses gave me their contact details.
Agent: That's very helpful. Were there any injuries?
Caller: My passenger, my wife, complained of neck pain, so we went to the hospital. The doctor said it was minor whiplash and prescribed painkillers. No overnight stay was needed.
Agent: I'll note that down. We'll need you to email photographs of the damage, the police report reference number, and the witness statements to claims@atlasinsurance.co.uk within seven working days.`,
    questions: [
      {
        id: "q1",
        type: "mcq",
        prompt: "1. What is Mr. Morton's policy number?",
        options: ["A. ATL-7749826", "B. ATL-7794826", "C. ATL-7749862", "D. ATL-7749286"],
        answer: "A",
        explanation: "The caller states his policy number is ATL-7749826."
      },
      {
        id: "q2",
        type: "mcq",
        prompt: "2. What time did the accident occur?",
        options: ["A. 5:45 PM", "B. 6:15 PM", "C. 6:45 PM", "D. 7:30 PM"],
        answer: "C",
        explanation: "The accident happened at approximately 6:45 PM."
      },
      {
        id: "q3",
        type: "mcq",
        prompt: "3. What injury did Mr. Morton's wife sustain?",
        options: [
          "A. A broken arm",
          "B. Minor whiplash",
          "C. A concussion",
          "D. No injuries at all"
        ],
        answer: "B",
        explanation: "The doctor diagnosed minor whiplash and prescribed painkillers."
      },
      {
        id: "q4",
        type: "mcq",
        prompt: "4. Within how many working days must Mr. Morton submit the documentation?",
        options: ["A. Three", "B. Five", "C. Seven", "D. Fourteen"],
        answer: "C",
        explanation: "Documentation must be emailed within seven working days."
      }
    ]
  },
  {
    id: "ielts-l-p2-02",
    exam: "IELTS",
    section: "Listening",
    part: "Part 2",
    title: "Welcome Talk at a Nature Reserve",
    durationMinutes: 8,
    audioUrl: "",
    transcript: `Good morning and welcome to the Thornwick Bay Nature Reserve. My name is Alison Drake and I'm the head warden here. Before we start the guided walk, let me give you some practical information about the reserve.

The reserve covers approximately 340 hectares and is home to over 200 species of birds, making it one of the premier birdwatching sites in the northeast of England. The main trail, which we'll be following today, is a circular route of approximately five kilometers and takes around two hours to complete at a leisurely pace. Please stay on the marked paths at all times, as the cliff edges can be unstable, particularly after heavy rainfall.

We have three observation hides positioned along the trail. The first, Tern Hide, overlooks the breeding colony of Arctic terns on the sea stacks—binoculars are available to borrow from the visitor centre free of charge. The second, Marsh Hide, provides views across the freshwater lagoon where you may spot avocets and lapwings. The third and final hide, Dune Hide, faces the sand dune system and is the best location for observing short-eared owls at dusk.

The café in the visitor centre serves hot and cold drinks and light meals until 4 PM. The gift shop closes at 5 PM. Please note that dogs are permitted in the car park and picnic areas only—they are not allowed on the trails during the nesting season, which runs from April through August.`,
    questions: [
      {
        id: "q1",
        type: "mcq",
        prompt: "1. How large is the Thornwick Bay Nature Reserve?",
        options: ["A. 140 hectares", "B. 240 hectares", "C. 340 hectares", "D. 440 hectares"],
        answer: "C",
        explanation: "The reserve covers approximately 340 hectares."
      },
      {
        id: "q2",
        type: "mcq",
        prompt: "2. How long does the circular trail take to complete?",
        options: ["A. One hour", "B. Around two hours", "C. Three hours", "D. Half a day"],
        answer: "B",
        explanation: "The trail takes around two hours to complete at a leisurely pace."
      },
      {
        id: "q3",
        type: "mcq",
        prompt: "3. Which hide is best for observing short-eared owls?",
        options: [
          "A. Tern Hide",
          "B. Marsh Hide",
          "C. Dune Hide",
          "D. The visitor centre balcony"
        ],
        answer: "C",
        explanation: "Dune Hide 'is the best location for observing short-eared owls at dusk'."
      },
      {
        id: "q4",
        type: "mcq",
        prompt: "4. During which months are dogs prohibited from the trails?",
        options: [
          "A. January through March",
          "B. April through August",
          "C. September through November",
          "D. All year round"
        ],
        answer: "B",
        explanation: "Dogs are not allowed on trails during nesting season, which runs from April through August."
      }
    ]
  },
  {
    id: "ielts-l-p3-02",
    exam: "IELTS",
    section: "Listening",
    part: "Part 3",
    title: "Student Discussion on Renewable Energy Research Project",
    durationMinutes: 8,
    audioUrl: "",
    transcript: `Professor Williams: So, Priya and Tom, you're doing your final-year dissertation on community-owned solar energy cooperatives. How's the research progressing?
Priya: We've completed the literature review and identified fifteen cooperatives across Germany, Denmark, and Scotland for our comparative case study.
Tom: The main challenge has been getting reliable financial data. Only eight of the fifteen cooperatives publish their annual accounts publicly, so we've had to send formal data-sharing requests to the remaining seven.
Professor Williams: Have you had any responses yet?
Priya: Yes, five have agreed and sent their data. Two haven't responded despite two follow-up emails, so we're considering excluding them and focusing on thirteen cooperatives instead.
Tom: We've also run into an interesting methodological question. Some cooperatives reinvest all profits into expanding their solar capacity, while others distribute dividends to members. This makes straightforward financial comparison difficult.
Professor Williams: That's a classic apples-and-oranges problem. I'd suggest you create two separate analytical categories and compare within each group rather than across them.
Priya: That's a great idea. We were also thinking of conducting semi-structured interviews with cooperative board members to understand governance models—not just the financial outcomes.
Professor Williams: Excellent. That qualitative dimension will strengthen the dissertation considerably. When is your submission deadline?
Tom: The final deadline is May the twenty-third, but we're aiming to have a complete draft ready by April the thirtieth for your feedback.`,
    questions: [
      {
        id: "q1",
        type: "mcq",
        prompt: "1. How many cooperatives did Priya and Tom initially identify for their study?",
        options: ["A. Eight", "B. Thirteen", "C. Fifteen", "D. Twenty"],
        answer: "C",
        explanation: "They identified fifteen cooperatives across Germany, Denmark, and Scotland."
      },
      {
        id: "q2",
        type: "mcq",
        prompt: "2. Why is direct financial comparison between cooperatives difficult?",
        options: [
          "A. They use different currencies",
          "B. Some reinvest profits while others distribute dividends to members",
          "C. The data covers different time periods",
          "D. The cooperatives are too small for meaningful analysis"
        ],
        answer: "B",
        explanation: "Some cooperatives reinvest all profits while others distribute dividends, making comparison difficult."
      },
      {
        id: "q3",
        type: "mcq",
        prompt: "3. What additional research method do Priya and Tom plan to use?",
        options: [
          "A. Laboratory experiments on solar panel efficiency",
          "B. Semi-structured interviews with cooperative board members",
          "C. A large-scale public survey of energy consumers",
          "D. Statistical analysis of national energy policies"
        ],
        answer: "B",
        explanation: "They plan to conduct semi-structured interviews with cooperative board members."
      },
      {
        id: "q4",
        type: "mcq",
        prompt: "4. When do they aim to have a complete draft ready?",
        options: [
          "A. March the fifteenth",
          "B. April the thirtieth",
          "C. May the twenty-third",
          "D. June the first"
        ],
        answer: "B",
        explanation: "They're aiming to have a complete draft ready by April the thirtieth."
      }
    ]
  },
  {
    id: "ielts-l-p4-02",
    exam: "IELTS",
    section: "Listening",
    part: "Part 4",
    title: "Lecture: The Economics of Water Scarcity",
    durationMinutes: 8,
    audioUrl: "",
    transcript: `Today I want to examine the economics of freshwater scarcity, a topic that sits at the intersection of environmental science, public policy, and development economics. According to the United Nations, approximately 2.2 billion people—roughly twenty-eight percent of the global population—currently lack access to safely managed drinking water services.

Water scarcity manifests in two distinct forms. Physical scarcity occurs when demand exceeds the renewable supply within a hydrological basin—a situation already affecting arid regions such as the Middle East, North Africa, and parts of Central Asia. Economic scarcity, by contrast, exists where sufficient water resources are available but inadequate infrastructure, governance failures, or poverty prevent populations from accessing them. Sub-Saharan Africa, despite receiving substantially more annual rainfall than the Middle East, suffers predominantly from economic water scarcity because fewer than forty percent of its rural communities have piped water connections.

The pricing of water presents a fundamental policy dilemma. Many governments treat water as a social good and subsidize its provision heavily, charging consumers well below the actual cost of treatment and distribution. While politically popular, below-cost pricing eliminates the economic incentive for conservation, encourages wasteful agricultural irrigation practices, and starves water utilities of revenue needed to maintain and expand infrastructure. South Africa's innovative response—a 'rising block tariff' system—provides each household with a free allocation of six thousand liters per month to meet basic needs, then charges progressively higher rates for consumption above that threshold, thereby balancing social equity with conservation incentives.`,
    questions: [
      {
        id: "q1",
        type: "mcq",
        prompt: "1. How many people worldwide currently lack safely managed drinking water services?",
        options: [
          "A. 1.1 billion",
          "B. Approximately 2.2 billion",
          "C. 3.5 billion",
          "D. 4 billion"
        ],
        answer: "B",
        explanation: "Approximately 2.2 billion people lack access to safely managed drinking water services."
      },
      {
        id: "q2",
        type: "mcq",
        prompt: "2. What type of water scarcity primarily affects Sub-Saharan Africa?",
        options: [
          "A. Physical scarcity due to low rainfall",
          "B. Economic scarcity due to inadequate infrastructure",
          "C. Seasonal scarcity limited to summer months",
          "D. Artificial scarcity created by export policies"
        ],
        answer: "B",
        explanation: "Sub-Saharan Africa suffers from economic water scarcity despite receiving substantial rainfall."
      },
      {
        id: "q3",
        type: "mcq",
        prompt: "3. How much free water does South Africa's 'rising block tariff' provide per household per month?",
        options: [
          "A. 2,000 liters",
          "B. 4,000 liters",
          "C. 6,000 liters",
          "D. 10,000 liters"
        ],
        answer: "C",
        explanation: "Each household receives a free allocation of six thousand liters per month."
      }
    ]
  },
  {
    id: "ielts-l-p4-03",
    exam: "IELTS",
    section: "Listening",
    part: "Part 4",
    title: "Lecture: The Microbiome and Human Health",
    durationMinutes: 8,
    audioUrl: "",
    transcript: `In this lecture, I want to explore one of the most exciting frontiers in biomedical research: the human microbiome—the trillions of bacteria, fungi, viruses, and other microorganisms that inhabit our bodies, predominantly in the gastrointestinal tract. Current estimates suggest that the human body harbors approximately 38 trillion bacterial cells, slightly outnumbering our own human cells. Collectively, the genes encoded by these microbial residents—the microbiome's metagenome—contain roughly 150 times more genetic information than the human genome itself.

Research over the past decade has dramatically expanded our understanding of the microbiome's influence on health. The gut microbiome plays a crucial role in nutrient metabolism, synthesizing essential vitamins such as vitamin K and several B vitamins that the human body cannot produce independently. It also trains and modulates the immune system: germ-free mice raised without any microbial colonization develop severely compromised immune responses, demonstrating that exposure to commensal bacteria during early life is essential for normal immunological development.

Perhaps most surprisingly, emerging research has revealed a bidirectional communication pathway between the gut microbiome and the central nervous system, termed the gut-brain axis. Studies in animal models have shown that specific bacterial strains can influence anxiety-like behavior, stress responses, and even cognitive function. Human clinical trials are now investigating whether targeted probiotic supplementation—sometimes called psychobiotics—can alleviate symptoms of depression and anxiety, with preliminary results showing modest but statistically significant improvements in mood scores among patients with mild to moderate depression.

The composition of an individual's microbiome is shaped by numerous factors including mode of birth delivery, breastfeeding duration, antibiotic exposure, diet, and geographic environment. The widespread use of broad-spectrum antibiotics, while essential for treating bacterial infections, can devastate microbial diversity, with some studies indicating that a single course of antibiotics can reduce gut bacterial species richness by approximately thirty percent, requiring up to six months for partial recovery.`,
    questions: [
      {
        id: "q1",
        type: "mcq",
        prompt: "1. Approximately how many bacterial cells does the human body harbor?",
        options: [
          "A. 10 trillion",
          "B. 38 trillion",
          "C. 100 trillion",
          "D. 150 trillion"
        ],
        answer: "B",
        explanation: "The body harbors approximately 38 trillion bacterial cells."
      },
      {
        id: "q2",
        type: "mcq",
        prompt: "2. What is the 'gut-brain axis'?",
        options: [
          "A. A surgical connection between the stomach and brain",
          "B. A bidirectional communication pathway between the gut microbiome and the central nervous system",
          "C. A type of probiotic supplement",
          "D. The nerve that controls digestion"
        ],
        answer: "B",
        explanation: "The gut-brain axis is 'a bidirectional communication pathway between the gut microbiome and the central nervous system'."
      },
      {
        id: "q3",
        type: "mcq",
        prompt: "3. By how much can a single course of antibiotics reduce gut bacterial species richness?",
        options: [
          "A. Ten percent",
          "B. Twenty percent",
          "C. Approximately thirty percent",
          "D. Fifty percent"
        ],
        answer: "C",
        explanation: "A single course of antibiotics can reduce gut bacterial species richness by approximately thirty percent."
      },
      {
        id: "q4",
        type: "mcq",
        prompt: "4. What are 'psychobiotics'?",
        options: [
          "A. Antibiotics that target brain infections",
          "B. Targeted probiotic supplements aimed at alleviating depression and anxiety",
          "C. Vitamins produced by gut bacteria",
          "D. Psychological therapies combined with medication"
        ],
        answer: "B",
        explanation: "Psychobiotics are targeted probiotic supplementation that may alleviate symptoms of depression and anxiety."
      }
    ]
  },

  // ================= IELTS WRITING =================
  {
    id: "ielts-w-t1-01",
    exam: "IELTS",
    section: "Writing",
    part: "Task 1",
    title: "Academic Task 1 — Global Renewable Electricity Generation (2010–2025)",
    durationMinutes: 20,
    minWords: 150,
    prompt: `You should spend about 20 minutes on this task.

The summary table below illustrates the share of total electricity generated from four renewable energy sources (Hydropower, Wind, Solar PV, and Bioenergy) across OECD countries between 2010 and 2025.

Data Summary:
- Hydropower: 2010 (13.2%) -> 2015 (12.8%) -> 2020 (13.0%) -> 2025 (12.6%)
- Wind Power: 2010 (2.8%) -> 2015 (5.6%) -> 2020 (9.4%) -> 2025 (14.8%)
- Solar PV: 2010 (0.4%) -> 2015 (2.1%) -> 2020 (5.3%) -> 2025 (11.2%)
- Bioenergy: 2010 (2.1%) -> 2015 (2.9%) -> 2020 (3.4%) -> 2025 (3.7%)

Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.`
  },
  {
    id: "ielts-w-t2-01",
    exam: "IELTS",
    section: "Writing",
    part: "Task 2",
    title: "Academic Task 2 — Automation, AI, and Higher Education Curricula",
    durationMinutes: 40,
    minWords: 250,
    prompt: `You should spend about 40 minutes on this task.

Write about the following topic:

As artificial intelligence and automation increasingly perform routine analytical and technical tasks, some educators argue that universities should shift their focus away from specialized technical training toward critical thinking, ethics, and interdisciplinary problem-solving.

To what extent do you agree or disagree with this view?

Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.`
  },
  {
    id: "ielts-w-t1-02",
    exam: "IELTS",
    section: "Writing",
    part: "Task 1",
    title: "Academic Task 1 — International Tourist Arrivals by Region",
    durationMinutes: 20,
    minWords: 150,
    prompt: `You should spend about 20 minutes on this task.

The bar chart below shows the number of international tourist arrivals (in millions) in five world regions in 2010 and 2019.

Data Summary:
- Europe: 2010 (489M) -> 2019 (746M)
- Asia-Pacific: 2010 (205M) -> 2019 (361M)
- Americas: 2010 (150M) -> 2019 (219M)
- Middle East: 2010 (54M) -> 2019 (65M)
- Africa: 2010 (50M) -> 2019 (70M)

Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.`
  },
  {
    id: "ielts-w-t2-02",
    exam: "IELTS",
    section: "Writing",
    part: "Task 2",
    title: "Academic Task 2 — Social Media and Mental Health",
    durationMinutes: 40,
    minWords: 250,
    prompt: `You should spend about 40 minutes on this task.

Write about the following topic:

Some people believe that social media platforms have a predominantly negative impact on mental health, particularly among young people, and should be more strictly regulated. Others argue that social media provides essential social connections and educational opportunities.

Discuss both views and give your own opinion.

Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.`
  },

  // ================= IELTS SPEAKING =================
  {
    id: "ielts-s-p1-01",
    exam: "IELTS",
    section: "Speaking",
    part: "Part 1",
    title: "Part 1 — Introduction & Everyday Academic Habits",
    durationMinutes: 5,
    prompt: `Examiner Questions (Answer all 3 questions clearly and naturally):
1. Do you prefer studying in a quiet library or in a place with some background noise? Why?
2. How has the way you organize your daily schedule changed over the past few years?
3. What kind of technological tool or application do you rely on most for learning?`
  },
  {
    id: "ielts-s-p2-01",
    exam: "IELTS",
    section: "Speaking",
    part: "Part 2",
    title: "Part 2 — Long Turn Cue Card (1 Min Prep + 2 Min Talk)",
    durationMinutes: 3,
    prompt: `Describe a complex problem you solved or a challenging project you completed recently.

You should say:
- what the problem or project was
- how you approached planning and executing the solution
- what obstacles you encountered along the way
and explain what you learned from this experience.`
  },
  {
    id: "ielts-s-p3-01",
    exam: "IELTS",
    section: "Speaking",
    part: "Part 3",
    title: "Part 3 — Abstract Discussion on Innovation & Society",
    durationMinutes: 5,
    prompt: `Examiner Two-Way Discussion Questions:
1. Why do some societies adopt technological innovations much more rapidly than others?
2. Should governments regulate emerging technologies before their societal impacts are fully understood, or does regulation stifle progress?
3. How might the definition of 'expertise' change in a world where information is instantaneously accessible?`
  },
  {
    id: "ielts-s-p1-02",
    exam: "IELTS",
    section: "Speaking",
    part: "Part 1",
    title: "Part 1 — Travel and Transportation",
    durationMinutes: 5,
    prompt: `Examiner Questions (Answer all 3 questions clearly and naturally):
1. What is your preferred mode of transportation for daily commuting, and why?
2. Have you ever traveled to a country where the culture was very different from your own? What surprised you most?
3. Do you think public transportation in your city has improved in recent years?`
  },
  {
    id: "ielts-s-p2-02",
    exam: "IELTS",
    section: "Speaking",
    part: "Part 2",
    title: "Part 2 — Describe a Person Who Inspired You",
    durationMinutes: 3,
    prompt: `Describe a person who has had a significant influence on your life.

You should say:
- who this person is and how you know them
- what qualities or achievements they are known for
- how they have influenced your decisions or behavior
and explain why you consider this person inspiring.`
  },
  {
    id: "ielts-s-p3-02",
    exam: "IELTS",
    section: "Speaking",
    part: "Part 3",
    title: "Part 3 — Education and the Future of Work",
    durationMinutes: 5,
    prompt: `Examiner Two-Way Discussion Questions:
1. Do you think university education will still be essential for career success in twenty years?
2. How should schools prepare students for jobs that don't yet exist?
3. Is it better to specialize in one field or to develop a broad range of skills? Why?`
  },

  // ================= DIGITAL SAT — READING & WRITING =================
  {
    id: "sat-rw-m1-01",
    exam: "SAT",
    section: "Reading & Writing",
    part: "Module 1",
    title: "Digital SAT — Reading & Writing Module 1",
    durationMinutes: 32,
    questions: [
      {
        id: "sat-rw-1",
        type: "mcq",
        passage: `In 1929, astronomer Edwin Hubble published measurements demonstrating a linear correlation between the distances of galaxies and their recessional velocities. Far from merely cataloguing stellar positions, Hubble's empirical findings _______ the prevailing cosmological consensus of a static, eternal universe, establishing observational foundations for modern expansion models.`,
        prompt: "Which choice completes the text with the most logical and precise word or phrase?",
        options: [
          "A. corroborated",
          "B. upended",
          "C. trivialized",
          "D. foreshadowed"
        ],
        answer: "B",
        explanation: "'Upended' accurately conveys that Hubble's findings overturned the existing belief in a static universe."
      },
      {
        id: "sat-rw-2",
        type: "mcq",
        passage: `Paleoclimatologists reconstructing Holocene monsoon variability often analyze oxygen isotope ratios (δ18O) preserved within stalagmites. Because calcite precipitation inside limestone caves records the isotopic signature of dripping rainwater over millennia, stalagmites provide continuous, high-resolution terrestrial archives that complement marine sediment cores.`,
        prompt: "Which choice best states the main purpose of the text?",
        options: [
          "A. To argue that marine sediment cores are less accurate than cave formations",
          "B. To explain how stalagmites serve as long-term records of historical rainfall patterns",
          "C. To describe the chemical erosion of limestone caves during the Holocene",
          "D. To compare oxygen isotopes with carbon dating techniques"
        ],
        answer: "B",
        explanation: "The passage explains why stalagmites preserve rainwater isotopic signatures and act as continuous terrestrial climate archives."
      },
      {
        id: "sat-rw-3",
        type: "mcq",
        passage: `While many nineteenth-century landscape painters idealized untouched wilderness, Winslow Homer frequently depicted the tense intersection between human labor and volatile coastal weather. In his late seascapes from Prouts Neck, Maine, crashing surf and darkened skies do not merely frame human figures; rather, they assert nature's formidable autonomy.`,
        prompt: "Based on the text, how does Homer's approach differ from that of many nineteenth-century landscape painters?",
        options: [
          "A. Homer avoided painting coastal regions in favor of urban industry",
          "B. Homer emphasized nature's raw power in relation to human effort rather than presenting an idealized scene",
          "C. Homer excluded all traces of human presence from his seascapes",
          "D. Homer relied exclusively on monochromatic palettes"
        ],
        answer: "B",
        explanation: "Unlike contemporaries who idealized wilderness, Homer portrayed the tense intersection of human labor and nature's formidable power."
      },
      {
        id: "sat-rw-4",
        type: "mcq",
        passage: `Dr. Elena Vance's team investigated whether urban songbirds adjust vocal frequencies to overcome low-frequency traffic noise. Recording white-crowned sparrows across twenty metropolitan parks, the researchers found that birds in high-decibel corridors consistently shifted their minimum song frequency upward by 350 Hz compared to conspecifics in quiet suburban reserves.`,
        prompt: "Which finding, if true, would most directly support the researchers' hypothesis that traffic noise drives the frequency shift?",
        options: [
          "A. Sparrows in noisy parks have larger wingspans than suburban sparrows",
          "B. When temporary road closures reduced traffic noise in a metropolitan park, resident sparrows lowered their minimum song frequencies within two weeks",
          "C. Suburban reserves contain fewer insect species than metropolitan parks",
          "D. Female sparrows prefer lower-frequency songs regardless of ambient noise"
        ],
        answer: "B",
        explanation: "Observing birds lower their song frequency once traffic noise is removed isolates ambient noise as the causal driver."
      },
      {
        id: "sat-rw-5",
        type: "mcq",
        passage: `Quantum error correction requires encoding logical qubits across multiple physical qubits so that local decoherence can be detected without collapsing the computational state. Consequently, scaling fault-tolerant quantum processors _______ substantial overhead in physical qubit counts alongside low-latency classical control electronics.`,
        prompt: "Which choice completes the text so that it conforms to the conventions of Standard English?",
        options: [
          "A. necessitate",
          "B. necessitates",
          "C. have necessitated",
          "D. are necessitating"
        ],
        answer: "B",
        explanation: "The singular gerund subject 'scaling fault-tolerant quantum processors' requires the singular verb 'necessitates'."
      }
    ]
  },
  {
    id: "sat-rw-m2-01",
    exam: "SAT",
    section: "Reading & Writing",
    part: "Module 2",
    title: "Digital SAT — Reading & Writing Module 2 (Adaptive Upper)",
    durationMinutes: 32,
    questions: [
      {
        id: "sat-rw2-1",
        type: "mcq",
        passage: `Economists studying sovereign debt restructuring have noted that collective action clauses (CACs) streamline negotiations by binding dissenting minority bondholders to terms approved by a supermajority. Without CACs, opportunistic 'holdout' creditors can litigate for full principal repayment, thereby _______ timely debt relief for distressed nations.`,
        prompt: "Which choice completes the text with the most logical and precise word or phrase?",
        options: [
          "A. expediting",
          "B. impeding",
          "C. subsidizing",
          "D. ratifying"
        ],
        answer: "B",
        explanation: "Holdout litigation obstructs or slows down ('impeding') timely debt restructuring."
      },
      {
        id: "sat-rw2-2",
        type: "mcq",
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
      },
      {
        id: "sat-rw2-3",
        type: "mcq",
        passage: `Synthesizing ammonia via the Haber-Bosch process accounts for roughly 1.4 percent of global carbon dioxide emissions because it relies on steam methane reforming for hydrogen feedstock. Researchers are therefore developing electrocatalytic nitrogen reduction reactors powered by renewable electricity _______ zero-carbon fertilizer production at ambient pressures.`,
        prompt: "Which choice completes the text so that it conforms to the conventions of Standard English?",
        options: [
          "A. to enable",
          "B. enabled",
          "C. enables",
          "D. having enabled"
        ],
        answer: "A",
        explanation: "The infinitive 'to enable' properly expresses the purpose of developing the reactors."
      }
    ]
  },

  // ================= NEW SAT READING & WRITING TESTS (6 more) =================
  {
    id: "sat-rw-m1-02",
    exam: "SAT",
    section: "Reading & Writing",
    part: "Module 1",
    title: "Digital SAT — Reading & Writing Module 1 (Test 2)",
    durationMinutes: 32,
    questions: [
      {
        id: "sat-rw-t2-1",
        type: "mcq",
        passage: `In her 2019 study of sixteenth-century Ottoman court poetry, literary scholar Ayşe Kara argues that the ghazal form, far from being a rigid template, served as a flexible vehicle through which poets could _______ conventional romantic imagery to encode subtle political commentary directed at the sultan's inner circle.`,
        prompt: "Which choice completes the text with the most logical and precise word or phrase?",
        options: [
          "A. abandon",
          "B. replicate",
          "C. subvert",
          "D. catalogue"
        ],
        answer: "C",
        explanation: "'Subvert' means to undermine or repurpose conventional imagery for a different purpose—encoding political commentary."
      },
      {
        id: "sat-rw-t2-2",
        type: "mcq",
        passage: `Marine biologists studying the navigation of loggerhead sea turtles have discovered that hatchlings imprint on the unique magnetic signature of their natal beach. Decades later, adult females return to nest within a few kilometers of their birthplace, guided by geomagnetic cues that remain remarkably stable over the turtles' thirty-year maturation period.`,
        prompt: "Which choice best states the main idea of the text?",
        options: [
          "A. Loggerhead turtles migrate randomly across ocean basins before nesting",
          "B. Loggerhead turtles use the magnetic signature of their birth beach to navigate back for nesting",
          "C. Geomagnetic fields change too rapidly for animals to use as navigational tools",
          "D. Marine biologists have failed to explain loggerhead nesting patterns"
        ],
        answer: "B",
        explanation: "The passage explains that turtles imprint on their natal beach's magnetic signature and use it to return decades later."
      },
      {
        id: "sat-rw-t2-3",
        type: "mcq",
        passage: `Sociologist Ramón Gutiérrez's landmark analysis of colonial New Mexico challenges the prevailing narrative that Spanish missionaries unilaterally imposed Catholicism on Pueblo communities. Gutiérrez demonstrates that Pueblo peoples selectively adopted certain Catholic rituals while _______ core elements of their own cosmological traditions, creating syncretic religious practices that persisted for centuries.`,
        prompt: "Which choice completes the text with the most logical and precise word or phrase?",
        options: [
          "A. relinquishing",
          "B. preserving",
          "C. publicizing",
          "D. condemning"
        ],
        answer: "B",
        explanation: "'Preserving' means they maintained their own traditions while selectively adopting Catholic rituals."
      },
      {
        id: "sat-rw-t2-4",
        type: "mcq",
        passage: `Although the pronghorn antelope of North America can sustain speeds exceeding 85 kilometers per hour over distances of several kilometers, no extant predator on the continent can match this velocity. Evolutionary biologists hypothesize that the pronghorn's extraordinary speed is a vestigial adaptation to predation pressure from now-extinct Pleistocene carnivores, such as the American cheetah.`,
        prompt: "Which choice best describes the function of the first sentence in the overall structure of the text?",
        options: [
          "A. It presents a puzzling observation that the second sentence offers an explanation for",
          "B. It contradicts a claim that the second sentence defends",
          "C. It provides background that the second sentence calls into question",
          "D. It introduces a methodology that the second sentence evaluates"
        ],
        answer: "A",
        explanation: "The first sentence presents the puzzle (pronghorn speed with no matching predator), and the second offers an evolutionary explanation."
      },
      {
        id: "sat-rw-t2-5",
        type: "mcq",
        passage: `The fermentation of grape juice into wine _______ a complex biochemical process in which yeast enzymes convert sugars into ethanol and carbon dioxide under anaerobic conditions. Temperature control during this process is critical: excessively high temperatures accelerate fermentation but degrade aromatic compounds, while temperatures below 10°C may halt yeast activity entirely.`,
        prompt: "Which choice completes the text so that it conforms to the conventions of Standard English?",
        options: [
          "A. involve",
          "B. involves",
          "C. are involving",
          "D. have involved"
        ],
        answer: "B",
        explanation: "The singular subject 'fermentation' requires the singular verb 'involves'."
      },
      {
        id: "sat-rw-t2-6",
        type: "mcq",
        passage: `Archaeologist María Rostworowski's research on the Inca Empire revealed that the mit'a labor system, often characterized by colonial-era chroniclers as a form of forced servitude, functioned within Andean cultural norms of reciprocal obligation. Communities contributed labor to state projects with the understanding that the Inca state would _______ provide food, chicha, and ceremonial gifts during the work period.`,
        prompt: "Which choice completes the text with the most logical and precise word or phrase?",
        options: [
          "A. reluctantly",
          "B. sporadically",
          "C. in turn",
          "D. nevertheless"
        ],
        answer: "C",
        explanation: "'In turn' conveys the reciprocal nature—communities gave labor, and the state reciprocated with provisions."
      }
    ]
  },
  {
    id: "sat-rw-m1-03",
    exam: "SAT",
    section: "Reading & Writing",
    part: "Module 1",
    title: "Digital SAT — Reading & Writing Module 1 (Test 3)",
    durationMinutes: 32,
    questions: [
      {
        id: "sat-rw-t3-1",
        type: "mcq",
        passage: `Neuroscientists at Stanford University have identified a population of neurons in the anterior cingulate cortex that fire selectively when a primate observes a conspecific experiencing pain—even when the observer itself is not in physical distress. These 'mirror pain neurons' suggest a neural basis for _______, the capacity to share and understand another individual's emotional state.`,
        prompt: "Which choice completes the text with the most logical and precise word or phrase?",
        options: [
          "A. apathy",
          "B. empathy",
          "C. sympathy",
          "D. antipathy"
        ],
        answer: "B",
        explanation: "'Empathy' is the capacity to share and understand another's emotional state, fitting the neural evidence described."
      },
      {
        id: "sat-rw-t3-2",
        type: "mcq",
        passage: `In her Pulitzer Prize-winning novel Beloved (1987), Toni Morrison draws on the historical case of Margaret Garner, an enslaved woman who attempted to kill her children rather than allow them to be returned to bondage. Morrison's fictional rendering transforms this documented event into a meditation on the psychological afterlife of slavery, exploring how trauma _______ across generations even after legal emancipation.`,
        prompt: "Which choice completes the text with the most logical and precise word or phrase?",
        options: [
          "A. diminishes",
          "B. reverberates",
          "C. originates",
          "D. dissipates"
        ],
        answer: "B",
        explanation: "'Reverberates' conveys that trauma echoes and continues across generations, matching the concept of intergenerational impact."
      },
      {
        id: "sat-rw-t3-3",
        type: "mcq",
        passage: `The island of Madagascar, which separated from the Indian subcontinent approximately 88 million years ago, exhibits extraordinarily high levels of biological endemism: roughly ninety percent of its plant species and over eighty percent of its mammals are found nowhere else on Earth. This biogeographic isolation has made Madagascar a natural laboratory for studying adaptive radiation.`,
        prompt: "Which choice best states the main purpose of the text?",
        options: [
          "A. To argue that Madagascar's wildlife is more diverse than that of any other island",
          "B. To explain why Madagascar's isolation makes it valuable for studying species diversification",
          "C. To describe the geological process by which Madagascar separated from India",
          "D. To compare Madagascar's endemic species with those of the Galapagos Islands"
        ],
        answer: "B",
        explanation: "The text explains that Madagascar's isolation led to high endemism, making it valuable for studying adaptive radiation."
      },
      {
        id: "sat-rw-t3-4",
        type: "mcq",
        passage: `Text 1: Economist Tyler Cowen argues that the period since the 1970s represents a 'Great Stagnation' in which the rate of transformative technological innovation has slowed despite increased research spending.\nText 2: Innovation scholar Mariana Mazzucato counters that transformative innovations continue but are increasingly driven by mission-oriented public investment—such as the internet, GPS, and mRNA vaccine platforms—whose economic impact is systematically undervalued by conventional productivity metrics.`,
        prompt: "How does Mazzucato's position (Text 2) relate to Cowen's claim (Text 1)?",
        options: [
          "A. She fully agrees that innovation has stagnated since the 1970s",
          "B. She argues that transformative innovation continues but its impact is undervalued by standard measures",
          "C. She claims that private companies, not governments, drive all major innovations",
          "D. She disputes that research spending has increased"
        ],
        answer: "B",
        explanation: "Mazzucato argues innovation continues through public investment but is 'systematically undervalued by conventional productivity metrics'."
      },
      {
        id: "sat-rw-t3-5",
        type: "mcq",
        passage: `When Mount Pinatubo erupted in the Philippines in June 1991, it injected approximately twenty million tons of sulfur dioxide into the stratosphere. The resulting aerosol layer reflected incoming solar radiation, _______ global average temperatures by roughly 0.5°C for the following two years—the largest volcanic cooling event of the twentieth century.`,
        prompt: "Which choice completes the text so that it conforms to the conventions of Standard English?",
        options: [
          "A. lowering",
          "B. lowered",
          "C. had lowered",
          "D. to lower"
        ],
        answer: "A",
        explanation: "The present participle 'lowering' correctly modifies the preceding clause as a result or consequence."
      }
    ]
  },
  {
    id: "sat-rw-m1-04",
    exam: "SAT",
    section: "Reading & Writing",
    part: "Module 1",
    title: "Digital SAT — Reading & Writing Module 1 (Test 4)",
    durationMinutes: 32,
    questions: [
      {
        id: "sat-rw-t4-1",
        type: "mcq",
        passage: `The Voynich Manuscript, a fifteenth-century codex written in an undeciphered script and illustrated with bizarre botanical and astronomical drawings, has _______ generations of cryptographers. Despite advances in computational linguistics and machine learning, no scholar has convincingly identified the language, cipher system, or intended meaning of the text.`,
        prompt: "Which choice completes the text with the most logical and precise word or phrase?",
        options: [
          "A. satisfied",
          "B. baffled",
          "C. vindicated",
          "D. motivated"
        ],
        answer: "B",
        explanation: "'Baffled' means to confuse or puzzle, fitting the context of an undeciphered manuscript that no one has decoded."
      },
      {
        id: "sat-rw-t4-2",
        type: "mcq",
        passage: `Behavioral ecologists studying the honeybee waggle dance have demonstrated that forager bees communicate not only the distance and direction of food sources but also the relative quality of nectar rewards. A longer, more vigorous waggle run indicates a richer food source, thereby recruiting more hive mates to that location.`,
        prompt: "Based on the text, what determines how many bees are recruited to a food source?",
        options: [
          "A. The age and experience of the forager bee",
          "B. The vigor and duration of the waggle dance, which signals nectar quality",
          "C. The distance of the food source from the hive",
          "D. The number of competing foragers already at the site"
        ],
        answer: "B",
        explanation: "A 'longer, more vigorous waggle run indicates a richer food source, thereby recruiting more hive mates'."
      },
      {
        id: "sat-rw-t4-3",
        type: "mcq",
        passage: `In classical Athens, the institution of ostracism allowed citizens to vote for the temporary banishment of any individual deemed a threat to democratic governance. Each voter inscribed a name on a pottery shard, or ostrakon; if a quorum of six thousand votes _______ cast, the individual with the most votes was exiled for ten years.`,
        prompt: "Which choice completes the text so that it conforms to the conventions of Standard English?",
        options: [
          "A. was",
          "B. were",
          "C. is",
          "D. has been"
        ],
        answer: "B",
        explanation: "'Votes' is plural, so the passive construction requires 'were cast'."
      },
      {
        id: "sat-rw-t4-4",
        type: "mcq",
        passage: `The placebo effect—the phenomenon in which patients experience genuine physiological improvement after receiving an inert treatment they believe to be active medication—poses a fundamental challenge to clinical trial methodology. Researchers must demonstrate that an experimental drug produces benefits _______ those attributable to the placebo response alone.`,
        prompt: "Which choice completes the text with the most logical and precise word or phrase?",
        options: [
          "A. inferior to",
          "B. identical to",
          "C. independent of",
          "D. exceeding"
        ],
        answer: "D",
        explanation: "'Exceeding' correctly conveys that the drug must produce benefits greater than placebo effects."
      },
      {
        id: "sat-rw-t4-5",
        type: "mcq",
        passage: `The fjords of western Norway were carved during the last glacial maximum, approximately 20,000 years ago, when massive ice sheets advanced from interior mountain ranges toward the Atlantic coast. As glaciers retreated, seawater flooded the deep, narrow valleys they had excavated, creating the dramatic coastal inlets that now _______ Norway's most recognizable geographic features.`,
        prompt: "Which choice completes the text so that it conforms to the conventions of Standard English?",
        options: [
          "A. constitute",
          "B. constitutes",
          "C. constituting",
          "D. has constituted"
        ],
        answer: "A",
        explanation: "The subject 'inlets' is plural and in present tense, requiring 'constitute'."
      }
    ]
  },
  {
    id: "sat-rw-m2-02",
    exam: "SAT",
    section: "Reading & Writing",
    part: "Module 2",
    title: "Digital SAT — Reading & Writing Module 2 (Test 2)",
    durationMinutes: 32,
    questions: [
      {
        id: "sat-rw2-t2-1",
        type: "mcq",
        passage: `Microplastics—synthetic polymer fragments smaller than five millimeters—have been detected in environments ranging from Arctic sea ice to the Mariana Trench. A 2022 study published in Environment International reported that microplastics were found in the bloodstreams of seventeen out of twenty-two healthy human volunteers, raising urgent questions about potential health _______.`,
        prompt: "Which choice completes the text with the most logical and precise word or phrase?",
        options: [
          "A. benefits",
          "B. regulations",
          "C. implications",
          "D. alternatives"
        ],
        answer: "C",
        explanation: "'Implications' means potential consequences, fitting the concern about health effects from microplastics in blood."
      },
      {
        id: "sat-rw2-t2-2",
        type: "mcq",
        passage: `Text 1: Historian Eric Hobsbawm contends that nationalism is a relatively modern invention, emerging in the late eighteenth century as political elites constructed national identities to legitimate the authority of newly formed states.\nText 2: Ethnosymbolist Anthony Smith argues that while modern nationalism is indeed recent, the ethnic identities, myths, and symbols upon which nations are built have deep pre-modern roots stretching back centuries or even millennia.`,
        prompt: "On what point do Hobsbawm (Text 1) and Smith (Text 2) disagree?",
        options: [
          "A. Whether nationalism exists as a political phenomenon",
          "B. Whether the cultural foundations of national identity predate the modern era",
          "C. Whether political elites play any role in shaping nationalism",
          "D. Whether nationalism has been beneficial for state formation"
        ],
        answer: "B",
        explanation: "Hobsbawm sees nationalism as a modern invention; Smith argues its cultural foundations have deep pre-modern roots."
      },
      {
        id: "sat-rw2-t2-3",
        type: "mcq",
        passage: `CRISPR-Cas9 gene-editing technology allows researchers to target specific DNA sequences with unprecedented precision. By designing a complementary guide RNA that directs the Cas9 enzyme to a predetermined genomic location, scientists can disable, correct, or insert genetic material _______ modifying only the intended sequence while leaving the remainder of the genome intact.`,
        prompt: "Which choice completes the text so that it conforms to the conventions of Standard English?",
        options: [
          "A. , thereby",
          "B. , but",
          "C. ; however,",
          "D. , because"
        ],
        answer: "A",
        explanation: "'Thereby' introduces a result clause, correctly showing that the method achieves precise targeting."
      },
      {
        id: "sat-rw2-t2-4",
        type: "mcq",
        passage: `Jazz pianist Thelonious Monk's compositions, characterized by angular melodies, dissonant harmonies, and percussive attack, initially bewildered both audiences and critics when they debuted in the 1940s. By the 1960s, however, pieces such as 'Round Midnight' and 'Straight, No Chaser' had become jazz standards, their once-controversial harmonic language now _______ as foundational to the genre's evolution.`,
        prompt: "Which choice completes the text with the most logical and precise word or phrase?",
        options: [
          "A. dismissed",
          "B. recognized",
          "C. obscured",
          "D. replicated"
        ],
        answer: "B",
        explanation: "'Recognized' means acknowledged, showing the shift from bewilderment to acceptance of Monk's work as foundational."
      },
      {
        id: "sat-rw2-t2-5",
        type: "mcq",
        passage: `When astronauts aboard the International Space Station grow lettuce under LED lighting as part of NASA's Veggie experiment, they test not only the feasibility of space-based food production but also the psychological benefits of tending living plants during long-duration missions. Research suggests that horticultural activities _______ measurable reductions in cortisol levels and improvements in reported mood among crew members.`,
        prompt: "Which choice completes the text so that it conforms to the conventions of Standard English?",
        options: [
          "A. produces",
          "B. produce",
          "C. is producing",
          "D. has produced"
        ],
        answer: "B",
        explanation: "The plural subject 'horticultural activities' requires the plural verb 'produce'."
      }
    ]
  },
  {
    id: "sat-rw-m2-03",
    exam: "SAT",
    section: "Reading & Writing",
    part: "Module 2",
    title: "Digital SAT — Reading & Writing Module 2 (Test 3)",
    durationMinutes: 32,
    questions: [
      {
        id: "sat-rw2-t3-1",
        type: "mcq",
        passage: `The domestication of the horse, which archaeological evidence places on the Pontic-Caspian steppe around 3500 BCE, dramatically _______ the scope and speed of human migration, warfare, and long-distance trade across Eurasia. Within two millennia, horse-mounted pastoral societies had spread from Central Asia to the edges of the Pacific and Atlantic coasts.`,
        prompt: "Which choice completes the text with the most logical and precise word or phrase?",
        options: [
          "A. curtailed",
          "B. obscured",
          "C. expanded",
          "D. documented"
        ],
        answer: "C",
        explanation: "'Expanded' logically describes how horse domestication increased the scope of human activities."
      },
      {
        id: "sat-rw2-t3-2",
        type: "mcq",
        passage: `Theoretical physicist Richard Feynman was renowned not only for his contributions to quantum electrodynamics, for which he shared the 1965 Nobel Prize, but also for his exceptional ability to explain complex scientific concepts through vivid analogies accessible to non-specialist audiences. His introductory lectures at Caltech, later published as The Feynman Lectures on Physics, remain widely used in university courses more than sixty years after their original delivery.`,
        prompt: "Which choice best describes the function of the second sentence?",
        options: [
          "A. It qualifies a claim made in the first sentence by noting an exception",
          "B. It provides evidence supporting the first sentence's characterization of Feynman as an exceptional communicator",
          "C. It introduces a new topic unrelated to the first sentence",
          "D. It challenges the first sentence's assertion about Feynman's scientific contributions"
        ],
        answer: "B",
        explanation: "The continued use of his lectures as textbooks supports the claim about his exceptional explanatory ability."
      },
      {
        id: "sat-rw2-t3-3",
        type: "mcq",
        passage: `Oceanographers have discovered that giant kelp forests along the California coast serve as highly effective carbon sinks. A single hectare of healthy kelp forest can absorb up to twenty times more carbon dioxide per year than a hectare of terrestrial forest, though the sequestered carbon is released back into the water column when the kelp _______ and decomposes.`,
        prompt: "Which choice completes the text so that it conforms to the conventions of Standard English?",
        options: [
          "A. die",
          "B. dies",
          "C. dying",
          "D. has died"
        ],
        answer: "B",
        explanation: "The singular subject 'kelp' (uncountable noun referring to the biomass) requires 'dies'."
      },
      {
        id: "sat-rw2-t3-4",
        type: "mcq",
        passage: `Zora Neale Hurston's novel Their Eyes Were Watching God (1937) was largely dismissed by contemporaries such as Richard Wright, who criticized its lack of explicit political protest. Decades later, Alice Walker's rediscovery of Hurston's work in the 1970s _______ a critical reassessment that recognized the novel's sophisticated exploration of Black female autonomy, oral storytelling traditions, and Southern vernacular as itself a form of resistance.`,
        prompt: "Which choice completes the text with the most logical and precise word or phrase?",
        options: [
          "A. prevented",
          "B. sparked",
          "C. complicated",
          "D. delayed"
        ],
        answer: "B",
        explanation: "'Sparked' means initiated, showing Walker's rediscovery triggered a critical reassessment of Hurston's work."
      },
      {
        id: "sat-rw2-t3-5",
        type: "mcq",
        passage: `Gravitational lensing occurs when the mass of a foreground galaxy bends light from a more distant source, creating multiple distorted images of that source. Astronomers use this phenomenon to map the distribution of dark matter, which cannot be observed directly but whose gravitational influence _______ detectable through its lensing effects on background galaxies.`,
        prompt: "Which choice completes the text so that it conforms to the conventions of Standard English?",
        options: [
          "A. are",
          "B. is",
          "C. were",
          "D. have been"
        ],
        answer: "B",
        explanation: "The subject 'influence' is singular, requiring 'is'."
      }
    ]
  },
  {
    id: "sat-rw-m2-04",
    exam: "SAT",
    section: "Reading & Writing",
    part: "Module 2",
    title: "Digital SAT — Reading & Writing Module 2 (Test 4)",
    durationMinutes: 32,
    questions: [
      {
        id: "sat-rw2-t4-1",
        type: "mcq",
        passage: `The Columbian Exchange—the widespread transfer of plants, animals, diseases, and technologies between the Americas and the Old World following Columbus's 1492 voyage—fundamentally reshaped global agriculture. Crops such as potatoes, maize, and tomatoes, previously unknown in Europe, became dietary staples that fueled population growth; conversely, wheat, sugarcane, and livestock species introduced to the Americas _______ indigenous ecosystems and agricultural practices.`,
        prompt: "Which choice completes the text with the most logical and precise word or phrase?",
        options: [
          "A. preserved",
          "B. transformed",
          "C. documented",
          "D. replicated"
        ],
        answer: "B",
        explanation: "'Transformed' accurately captures the fundamental change to indigenous ecosystems from Old World introductions."
      },
      {
        id: "sat-rw2-t4-2",
        type: "mcq",
        passage: `Architect Zaha Hadid, the first woman to receive the Pritzker Architecture Prize, was known for her dramatically curvilinear building designs that challenged the orthogonal conventions dominating twentieth-century modernism. Her Heydar Aliyev Center in Baku, Azerbaijan, features fluid forms with no sharp angles, as though the structure were a continuous organic surface rather than a collection of assembled geometric planes.`,
        prompt: "Based on the text, what distinguished Hadid's architectural style?",
        options: [
          "A. Her strict adherence to classical Greek proportions",
          "B. Her use of exclusively industrial materials like exposed steel",
          "C. Her fluid, curvilinear forms that departed from conventional angular modernist design",
          "D. Her focus on designing residential rather than public buildings"
        ],
        answer: "C",
        explanation: "Hadid was known for 'dramatically curvilinear building designs' that challenged 'orthogonal conventions'."
      },
      {
        id: "sat-rw2-t4-3",
        type: "mcq",
        passage: `Ancient Roman concrete, known as opus caementicium, has proven remarkably durable: structures such as the Pantheon and numerous harbor breakwaters remain intact after two millennia. Recent analysis reveals that seawater infiltrating Roman marine concrete triggers a mineral crystallization process that actually strengthens the material over time, _______ modern Portland cement, which degrades when exposed to saltwater.`,
        prompt: "Which choice completes the text with the most logical and precise word or phrase?",
        options: [
          "A. much like",
          "B. in addition to",
          "C. in contrast to",
          "D. as a result of"
        ],
        answer: "C",
        explanation: "'In contrast to' correctly signals the difference: Roman concrete strengthens in seawater while modern cement degrades."
      },
      {
        id: "sat-rw2-t4-4",
        type: "mcq",
        passage: `When researchers at the University of Tokyo trained machine learning algorithms to predict earthquake aftershock locations using stress-change data from 131 major earthquakes, the neural network outperformed the standard Coulomb failure stress model that _______ been the primary forecasting tool in seismology for over three decades.`,
        prompt: "Which choice completes the text so that it conforms to the conventions of Standard English?",
        options: [
          "A. have",
          "B. had",
          "C. has",
          "D. having"
        ],
        answer: "B",
        explanation: "'Had been' (past perfect) correctly indicates the model was the primary tool before the neural network outperformed it."
      },
      {
        id: "sat-rw2-t4-5",
        type: "mcq",
        passage: `Linguist Noam Chomsky's theory of Universal Grammar posits that the human capacity for language acquisition is innate rather than entirely learned, arguing that children are born with an internal set of grammatical principles common to all natural languages. Critics such as Michael Tomasello _______ this nativist view, contending that children acquire language primarily through social interaction, pattern recognition, and statistical learning from ambient speech.`,
        prompt: "Which choice completes the text with the most logical and precise word or phrase?",
        options: [
          "A. endorse",
          "B. contest",
          "C. summarize",
          "D. trivialize"
        ],
        answer: "B",
        explanation: "'Contest' means to challenge or dispute, fitting the context where critics oppose Chomsky's nativist view."
      }
    ]
  },

  // ================= DIGITAL SAT — MATH =================
  {
    id: "sat-math-m1-01",
    exam: "SAT",
    section: "Math",
    part: "Module 1",
    title: "Digital SAT — Math Module 1",
    durationMinutes: 35,
    questions: [
      {
        id: "sat-m-1",
        type: "mcq",
        passage: "Linear Systems & Algebra",
        prompt: "If 3x + 2y = 19 and 2x - y = 8, what is the value of x + y?",
        options: [
          "A. 5",
          "B. 7",
          "C. 9",
          "D. 11"
        ],
        answer: "B",
        explanation: "From 2x - y = 8, y = 2x - 8. Substituting into 3x + 2(2x - 8) = 19 gives 7x - 16 = 19 -> 7x = 35 -> x = 5, y = 2. Thus x + y = 7."
      },
      {
        id: "sat-m-2",
        type: "mcq",
        passage: "Quadratic Functions",
        prompt: "The function f(x) = 2(x - 4)^2 - 18 defines a parabola in the xy-plane. What is the positive x-intercept of the graph of y = f(x)?",
        options: [
          "A. 1",
          "B. 4",
          "C. 7",
          "D. 9"
        ],
        answer: "C",
        explanation: "Set 2(x - 4)^2 - 18 = 0 -> (x - 4)^2 = 9 -> x - 4 = ±3 -> x = 7 or x = 1. The positive x-intercept is 7."
      },
      {
        id: "sat-m-3",
        type: "mcq",
        passage: "Exponential Growth",
        prompt: "A bacterial culture triples in population every 4 hours. If the initial population is 250, which equation models the population P after t hours?",
        options: [
          "A. P = 250(3)^(4t)",
          "B. P = 250(3)^(t/4)",
          "C. P = 250(4)^(t/3)",
          "D. P = 750(3)^(t/4)"
        ],
        answer: "B",
        explanation: "Initial amount is 250, growth factor is 3, and one compounding period occurs every 4 hours, giving exponent t/4."
      },
      {
        id: "sat-m-4",
        type: "mcq",
        passage: "Geometry & Trigonometry",
        prompt: "In right triangle ABC, angle C is 90° and sin(A) = 5/13. What is the value of cos(B) + tan(A)?",
        options: [
          "A. 17/156",
          "B. 65/156",
          "C. 125/156",
          "D. 17/12"
        ],
        answer: "C",
        explanation: "Since A and B are complementary, cos(B) = sin(A) = 5/13. With opposite=5, hypotenuse=13, adjacent=12, so tan(A) = 5/12. 5/13 + 5/12 = (60 + 65)/156 = 125/156."
      },
      {
        id: "sat-m-5",
        type: "mcq",
        passage: "Data Analysis & Statistics",
        prompt: "Dataset A consists of {12, 14, 15, 17, 22}. If the value 22 is replaced by 47, which statistic remains unchanged?",
        options: [
          "A. Mean",
          "B. Median",
          "C. Range",
          "D. Standard deviation"
        ],
        answer: "B",
        explanation: "The ordered set has 5 elements; the middle (3rd) element is 15 in both cases, so the median remains 15."
      }
    ]
  },
  {
    id: "sat-math-m2-01",
    exam: "SAT",
    section: "Math",
    part: "Module 2",
    title: "Digital SAT — Math Module 2 (Adaptive Upper)",
    durationMinutes: 35,
    questions: [
      {
        id: "sat-m2-1",
        type: "mcq",
        passage: "Circle Equations",
        prompt: "A circle in the xy-plane has equation x^2 + y^2 - 6x + 8y - 11 = 0. What is the area of this circle?",
        options: [
          "A. 6π",
          "B. 11π",
          "C. 36π",
          "D. 64π"
        ],
        answer: "C",
        explanation: "Completing the square: (x - 3)^2 + (y + 4)^2 = 11 + 9 + 16 = 36. Thus r^2 = 36 and Area = πr^2 = 36π."
      },
      {
        id: "sat-m2-2",
        type: "mcq",
        passage: "Polynomial Remainders",
        prompt: "When polynomial P(x) = x^3 - kx^2 + 4x - 12 is divided by (x - 3), the remainder is 0. What is the value of k?",
        options: [
          "A. 2",
          "B. 3",
          "C. 4",
          "D. 5"
        ],
        answer: "B",
        explanation: "By the Remainder Theorem, P(3) = 27 - 9k + 12 - 12 = 0 -> 27 - 9k = 0 -> k = 3."
      },
      {
        id: "sat-m2-3",
        type: "mcq",
        passage: "Discriminant & Roots",
        prompt: "For what value of c does the quadratic equation 4x^2 - 12x + c = 0 have exactly one real solution?",
        options: [
          "A. 3",
          "B. 6",
          "C. 9",
          "D. 36"
        ],
        answer: "C",
        explanation: "Discriminant b^2 - 4ac = 0 -> (-12)^2 - 4(4)(c) = 0 -> 144 - 16c = 0 -> c = 9."
      }
    ]
  },

  // ================= NEW SAT MATH TESTS (5 more) =================
  {
    id: "sat-math-m1-02",
    exam: "SAT",
    section: "Math",
    part: "Module 1",
    title: "Digital SAT — Math Module 1 (Test 2)",
    durationMinutes: 35,
    questions: [
      {
        id: "sat-m-t2-1",
        type: "mcq",
        passage: "Linear Equations",
        prompt: "A store sells notebooks for $3 each and pens for $2 each. If Maria bought a total of 14 items and spent exactly $34, how many notebooks did she buy?",
        options: [
          "A. 4",
          "B. 6",
          "C. 8",
          "D. 10"
        ],
        answer: "B",
        explanation: "Let n = notebooks, p = pens. n + p = 14 and 3n + 2p = 34. From the first: p = 14 - n. Substituting: 3n + 2(14 - n) = 34 -> 3n + 28 - 2n = 34 -> n = 6."
      },
      {
        id: "sat-m-t2-2",
        type: "mcq",
        passage: "Percentage & Ratios",
        prompt: "A jacket originally priced at $120 is first discounted by 25%, then the sale price is further reduced by 20%. What is the final price?",
        options: [
          "A. $66",
          "B. $72",
          "C. $78",
          "D. $84"
        ],
        answer: "B",
        explanation: "After 25% off: $120 × 0.75 = $90. After additional 20% off: $90 × 0.80 = $72."
      },
      {
        id: "sat-m-t2-3",
        type: "mcq",
        passage: "Quadratic Equations",
        prompt: "What are the solutions to the equation x^2 - 5x - 14 = 0?",
        options: [
          "A. x = -2 and x = 7",
          "B. x = 2 and x = -7",
          "C. x = -2 and x = -7",
          "D. x = 2 and x = 7"
        ],
        answer: "A",
        explanation: "Factor: (x - 7)(x + 2) = 0, so x = 7 or x = -2."
      },
      {
        id: "sat-m-t2-4",
        type: "mcq",
        passage: "Geometry",
        prompt: "A cylinder has a radius of 5 cm and a height of 12 cm. What is its volume in cubic centimeters?",
        options: [
          "A. 60π",
          "B. 120π",
          "C. 300π",
          "D. 600π"
        ],
        answer: "C",
        explanation: "V = πr²h = π(5)²(12) = π(25)(12) = 300π."
      },
      {
        id: "sat-m-t2-5",
        type: "mcq",
        passage: "Data Analysis",
        prompt: "The mean of a dataset of 8 numbers is 15. If two additional numbers, 25 and 35, are added to the dataset, what is the new mean?",
        options: [
          "A. 16",
          "B. 17",
          "C. 18",
          "D. 19"
        ],
        answer: "C",
        explanation: "Original sum = 8 × 15 = 120. New sum = 120 + 25 + 35 = 180. New mean = 180 / 10 = 18."
      },
      {
        id: "sat-m-t2-6",
        type: "mcq",
        passage: "Systems of Inequalities",
        prompt: "If y ≥ 2x - 3 and y ≤ -x + 6, what is the maximum possible value of y at the intersection point?",
        options: [
          "A. 2",
          "B. 3",
          "C. 4",
          "D. 5"
        ],
        answer: "B",
        explanation: "At intersection: 2x - 3 = -x + 6 -> 3x = 9 -> x = 3, y = 2(3) - 3 = 3."
      }
    ]
  },
  {
    id: "sat-math-m1-03",
    exam: "SAT",
    section: "Math",
    part: "Module 1",
    title: "Digital SAT — Math Module 1 (Test 3)",
    durationMinutes: 35,
    questions: [
      {
        id: "sat-m-t3-1",
        type: "mcq",
        passage: "Absolute Value",
        prompt: "What is the solution set for |2x - 6| = 10?",
        options: [
          "A. x = -2 and x = 8",
          "B. x = 2 and x = -8",
          "C. x = -2 and x = -8",
          "D. x = 2 and x = 8"
        ],
        answer: "A",
        explanation: "2x - 6 = 10 -> x = 8, or 2x - 6 = -10 -> x = -2. Solution set: {-2, 8}."
      },
      {
        id: "sat-m-t3-2",
        type: "mcq",
        passage: "Probability",
        prompt: "A bag contains 4 red, 6 blue, and 5 green marbles. If one marble is drawn at random, what is the probability that it is NOT blue?",
        options: [
          "A. 2/5",
          "B. 3/5",
          "C. 2/3",
          "D. 1/3"
        ],
        answer: "B",
        explanation: "Total = 15 marbles. Not blue = 4 + 5 = 9. P(not blue) = 9/15 = 3/5."
      },
      {
        id: "sat-m-t3-3",
        type: "mcq",
        passage: "Functions",
        prompt: "If f(x) = 3x^2 - 2x + 1, what is f(-2)?",
        options: [
          "A. 9",
          "B. 13",
          "C. 15",
          "D. 17"
        ],
        answer: "D",
        explanation: "f(-2) = 3(-2)^2 - 2(-2) + 1 = 3(4) + 4 + 1 = 12 + 4 + 1 = 17."
      },
      {
        id: "sat-m-t3-4",
        type: "mcq",
        passage: "Coordinate Geometry",
        prompt: "What is the distance between points A(1, 3) and B(7, 11)?",
        options: [
          "A. 8",
          "B. 10",
          "C. 12",
          "D. 14"
        ],
        answer: "B",
        explanation: "d = √[(7-1)² + (11-3)²] = √[36 + 64] = √100 = 10."
      },
      {
        id: "sat-m-t3-5",
        type: "mcq",
        passage: "Exponent Rules",
        prompt: "Simplify: (2^3 × 2^5) / 2^4",
        options: [
          "A. 2^4 = 16",
          "B. 2^8 = 256",
          "C. 2^12 = 4096",
          "D. 2^2 = 4"
        ],
        answer: "A",
        explanation: "(2^3 × 2^5) / 2^4 = 2^(3+5-4) = 2^4 = 16."
      }
    ]
  },
  {
    id: "sat-math-m1-04",
    exam: "SAT",
    section: "Math",
    part: "Module 1",
    title: "Digital SAT — Math Module 1 (Test 4)",
    durationMinutes: 35,
    questions: [
      {
        id: "sat-m-t4-1",
        type: "mcq",
        passage: "Ratios & Proportions",
        prompt: "In a class of 45 students, the ratio of boys to girls is 4:5. How many girls are in the class?",
        options: [
          "A. 20",
          "B. 25",
          "C. 27",
          "D. 30"
        ],
        answer: "B",
        explanation: "Total parts = 4 + 5 = 9. Girls = (5/9) × 45 = 25."
      },
      {
        id: "sat-m-t4-2",
        type: "mcq",
        passage: "Radical Expressions",
        prompt: "What is the simplified form of √(50) + √(32)?",
        options: [
          "A. 9√2",
          "B. 7√2",
          "C. 5√2 + 4√2",
          "D. Both A and C"
        ],
        answer: "A",
        explanation: "√50 = 5√2, √32 = 4√2. Sum = 5√2 + 4√2 = 9√2. Both A and C express the same value, but A is the simplified form."
      },
      {
        id: "sat-m-t4-3",
        type: "mcq",
        passage: "Linear Functions",
        prompt: "A line passes through points (2, 5) and (6, 13). What is the equation of the line in slope-intercept form?",
        options: [
          "A. y = 2x + 1",
          "B. y = 2x - 1",
          "C. y = 3x - 1",
          "D. y = 2x + 3"
        ],
        answer: "A",
        explanation: "Slope = (13-5)/(6-2) = 8/4 = 2. Using point (2,5): 5 = 2(2) + b -> b = 1. Equation: y = 2x + 1."
      },
      {
        id: "sat-m-t4-4",
        type: "mcq",
        passage: "Trigonometry",
        prompt: "In a right triangle, one leg is 8 and the hypotenuse is 17. What is the length of the other leg?",
        options: [
          "A. 9",
          "B. 12",
          "C. 15",
          "D. 13"
        ],
        answer: "C",
        explanation: "By Pythagorean theorem: a² + 8² = 17² -> a² = 289 - 64 = 225 -> a = 15."
      },
      {
        id: "sat-m-t4-5",
        type: "mcq",
        passage: "Scatterplot & Line of Best Fit",
        prompt: "A scatterplot of study hours (x) versus exam scores (y) for 10 students has a line of best fit y = 8x + 42. Based on this model, what exam score would be predicted for a student who studies 6 hours?",
        options: [
          "A. 84",
          "B. 86",
          "C. 90",
          "D. 92"
        ],
        answer: "C",
        explanation: "y = 8(6) + 42 = 48 + 42 = 90."
      }
    ]
  },
  {
    id: "sat-math-m2-02",
    exam: "SAT",
    section: "Math",
    part: "Module 2",
    title: "Digital SAT — Math Module 2 (Test 2)",
    durationMinutes: 35,
    questions: [
      {
        id: "sat-m2-t2-1",
        type: "mcq",
        passage: "Complex Quadratics",
        prompt: "If the quadratic equation 2x^2 + bx + 8 = 0 has roots that are equal in magnitude but opposite in sign, what is the value of b?",
        options: [
          "A. -4",
          "B. 0",
          "C. 4",
          "D. 8"
        ],
        answer: "B",
        explanation: "If roots are r and -r, their sum = 0 = -b/2. Therefore b = 0."
      },
      {
        id: "sat-m2-t2-2",
        type: "mcq",
        passage: "Rational Expressions",
        prompt: "Simplify: (x^2 - 9) / (x^2 + 5x + 6)",
        options: [
          "A. (x - 3) / (x + 2)",
          "B. (x + 3) / (x + 2)",
          "C. (x - 3) / (x - 2)",
          "D. (x + 3) / (x - 2)"
        ],
        answer: "A",
        explanation: "Numerator: (x-3)(x+3). Denominator: (x+2)(x+3). Cancel (x+3): (x-3)/(x+2)."
      },
      {
        id: "sat-m2-t2-3",
        type: "mcq",
        passage: "Advanced Geometry",
        prompt: "A cone has a base radius of 6 cm and a slant height of 10 cm. What is the lateral surface area?",
        options: [
          "A. 30π cm²",
          "B. 60π cm²",
          "C. 96π cm²",
          "D. 120π cm²"
        ],
        answer: "B",
        explanation: "Lateral surface area = πrl = π(6)(10) = 60π cm²."
      },
      {
        id: "sat-m2-t2-4",
        type: "mcq",
        passage: "Exponential Equations",
        prompt: "If 3^(2x+1) = 81, what is the value of x?",
        options: [
          "A. 1",
          "B. 1.5",
          "C. 2",
          "D. 3"
        ],
        answer: "B",
        explanation: "81 = 3^4. So 2x + 1 = 4 -> 2x = 3 -> x = 1.5."
      },
      {
        id: "sat-m2-t2-5",
        type: "mcq",
        passage: "Statistics — Standard Deviation",
        prompt: "Dataset X: {5, 5, 5, 5, 5}. Dataset Y: {1, 3, 5, 7, 9}. Both datasets have the same mean. Which statement about their standard deviations is true?",
        options: [
          "A. Dataset X has a greater standard deviation",
          "B. Dataset Y has a greater standard deviation",
          "C. Both have equal standard deviations",
          "D. Standard deviation cannot be compared for these datasets"
        ],
        answer: "B",
        explanation: "Dataset X has zero deviation (all values are 5). Dataset Y has spread values, so its standard deviation is greater."
      }
    ]
  },
  {
    id: "sat-math-m2-03",
    exam: "SAT",
    section: "Math",
    part: "Module 2",
    title: "Digital SAT — Math Module 2 (Test 3)",
    durationMinutes: 35,
    questions: [
      {
        id: "sat-m2-t3-1",
        type: "mcq",
        passage: "Systems of Nonlinear Equations",
        prompt: "How many solutions does the system y = x^2 and y = x + 2 have?",
        options: [
          "A. 0",
          "B. 1",
          "C. 2",
          "D. 3"
        ],
        answer: "C",
        explanation: "Set x^2 = x + 2 -> x^2 - x - 2 = 0 -> (x-2)(x+1) = 0. Two solutions: x = 2 and x = -1."
      },
      {
        id: "sat-m2-t3-2",
        type: "mcq",
        passage: "Logarithms",
        prompt: "If log₂(x) + log₂(x - 6) = 4, what is the value of x?",
        options: [
          "A. 4",
          "B. 6",
          "C. 8",
          "D. 10"
        ],
        answer: "C",
        explanation: "log₂[x(x-6)] = 4 -> x(x-6) = 16 -> x² - 6x - 16 = 0 -> (x-8)(x+2) = 0. Since x > 6, x = 8."
      },
      {
        id: "sat-m2-t3-3",
        type: "mcq",
        passage: "Trigonometric Ratios",
        prompt: "In triangle PQR, angle R = 90°, PQ = 13, and QR = 5. What is tan(P)?",
        options: [
          "A. 5/12",
          "B. 5/13",
          "C. 12/13",
          "D. 12/5"
        ],
        answer: "A",
        explanation: "PR (adjacent to P) = √(13² - 5²) = √(169 - 25) = √144 = 12. tan(P) = opposite/adjacent = QR/PR = 5/12."
      },
      {
        id: "sat-m2-t3-4",
        type: "mcq",
        passage: "Polynomial Functions",
        prompt: "The polynomial p(x) = x^3 - 6x^2 + 11x - 6 has roots at x = 1, x = 2, and x = 3. What is the value of p(4)?",
        options: [
          "A. 2",
          "B. 4",
          "C. 6",
          "D. 8"
        ],
        answer: "C",
        explanation: "p(4) = 64 - 96 + 44 - 6 = 6. Or using factored form: (4-1)(4-2)(4-3) = 3 × 2 × 1 = 6."
      },
      {
        id: "sat-m2-t3-5",
        type: "mcq",
        passage: "Circle Theorems",
        prompt: "A central angle of a circle measures 120°. If the radius of the circle is 9 cm, what is the length of the arc intercepted by this angle?",
        options: [
          "A. 3π cm",
          "B. 6π cm",
          "C. 9π cm",
          "D. 12π cm"
        ],
        answer: "B",
        explanation: "Arc length = (θ/360°) × 2πr = (120/360) × 2π(9) = (1/3)(18π) = 6π cm."
      }
    ]
  }
];

module.exports = { SEED_TESTS };
