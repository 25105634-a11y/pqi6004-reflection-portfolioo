export const goals = [
  {
    title: 'Holistic Alignment (FPK)',
    formulated: 'Coming from an Applied Physics background, my early view of teaching focused heavily on formulas and exam scores. Studying Falsafah Pendidikan Kebangsaan (FPK) inspired me to align lessons with Malaysia’s Intellectual, Spiritual, Emotional, and Physical (JERI) framework.',
    challenge: 'Move past an exam-oriented mindset and find authentic ways for abstract STEM topics to nurture moral values, empathy, and resilience without feeling forced.',
    achieved: 'Practiced designing Daily Lesson Plans (DLPs) with Backward Design (UbD) and Bloom’s Affective Domain—pairing Physics inquiry with Malaysian contexts such as sustainability, lab ethics, and collaborative reflection.',
  },
  {
    title: 'Student-Centered Delivery',
    formulated: 'Reflecting on traditional lecture-heavy science classes, I aimed to shift from passive content transmission to facilitating active, differentiated learning for mixed-ability students.',
    challenge: 'Tight classroom contact hours make it difficult to finish syllabus content while preserving space for hands-on inquiry and individualized scaffolding.',
    achieved: 'Combined the Flipped Classroom model with Gagné’s Nine Events—moving concept hooks into brief pre-class materials so class time centers on guided problem-solving stations, immediate feedback, and tiered support.',
  },
  {
    title: 'Tech-Enhanced Physics',
    formulated: 'Drawing on experience with Python simulations, data plotting, and Arduino sensors, I set out to translate technical tools into accessible classroom aids that make invisible phenomena visible.',
    challenge: 'Real school constraints include the digital divide, uneven internet access, screen fatigue, and ensuring technology deepens conceptual mastery rather than distracting learners.',
    achieved: 'Applied Universal Design for Learning (UDL) to design modular, low-barrier activities pairing lightweight virtual simulations and microcontroller demonstrations with offline worksheet alternatives.',
  },
]

export const reflections = [
  {
    title: 'FPK & Curriculum Expansion Across Four Eras',
    summary: 'Connecting Malaysia’s curriculum evolution with FPK to balance JERI growth beyond exam grades.',
    paragraphs: [
      'Tracing curriculum through Classical, Scientific, Humanistic, and Contemporary eras showed me that curriculum is never a neutral list of content. Each era reflects changing assumptions about knowledge, society, and the learner. In Malaysia, this evolution finds a unifying purpose in Falsafah Pendidikan Kebangsaan (FPK): developing people in an integrated and balanced way across intellectual, spiritual, emotional, and physical dimensions.',
      'This perspective challenged my Applied Physics instinct to treat achievement as mastery of equations alone. Academic rigor still matters, but it should sit within a wider purpose: learners should reason ethically, collaborate with empathy, care for their wellbeing, and connect knowledge to their communities. A curriculum becomes meaningful when these aims are visible in what students do, not only in a policy statement.',
    ],
    application: 'Frame a thermodynamics unit around energy efficiency in a familiar Malaysian setting. Learners calculate energy transfer (intellectual), debate stewardship and fairness (spiritual and moral), collaborate in teams (emotional), and build or demonstrate a safe model (physical).',
    takeaways: ['Curriculum reflects social values as well as subject knowledge.', 'FPK makes holistic development an intentional planning criterion.', 'Assessment should notice habits, reasoning, and collaboration alongside correct answers.'],
  },
  {
    title: 'Curriculum Planning, SMART Objectives & Bloom’s',
    summary: 'Translating broad syllabus goals into measurable DLP objectives across three learning domains.',
    paragraphs: [
      'Planning is the bridge between an ambitious curriculum and the learner’s next achievable step. I learned to unpack syllabus outcomes into objectives that specify the audience, observable behavior, learning conditions, and degree of success. Bloom’s taxonomy then helps calibrate the cognitive demand, while the affective and psychomotor domains ensure that a lesson is not reduced to written answers.',
      'Writing objectives this way exposes alignment gaps early. If learners are expected to interpret motion graphs, the lesson needs opportunities to gather and represent motion data, and the assessment must ask for interpretation rather than recall alone. The process also encourages realistic pacing: a small number of clear outcomes is more useful than a long list that cannot be taught or evidenced well.',
    ],
    application: 'For a forces lesson: “Given a motion dataset, Form 4 learners will construct and interpret a velocity-time graph, identifying acceleration correctly in four of five intervals.” Pair the cognitive outcome with safe apparatus handling and respectful group roles.',
    takeaways: ['Use observable verbs and explicit success criteria.', 'Align objectives, learning experiences, and evidence.', 'Plan across cognitive, affective, and psychomotor growth.'],
  },
  {
    title: 'Implementation: Gagné’s 9 Events & Flipped Classroom',
    summary: 'Blending structured instruction with active, differentiated support for every learner.',
    paragraphs: [
      'Gagné’s Nine Events give a useful sequence for supporting attention, retrieval, guidance, practice, feedback, and transfer. The sequence is not a script to follow mechanically; it is a design check that asks whether learners have the information and support needed at each point. A short phenomenon hook, for example, can make a wave concept worth investigating before formal definitions appear.',
      'The flipped classroom can protect precious face-to-face time for the work that benefits from teacher presence. Moving a short introduction outside class only helps when access is considered and the in-class tasks genuinely use that preparation. I would offer a low-bandwidth text or offline option, then use class time for collaborative problem solving, responsive mini-lessons, and targeted scaffolds.',
    ],
    application: 'Before class, learners view a five-minute rocket-propulsion demonstration or use an equivalent illustrated handout. In class, rotating teams solve momentum prompts; a hinge question reveals misconceptions, and the teacher forms a brief support group while peers extend their model.',
    takeaways: ['Sequence attention, practice, and feedback deliberately.', 'Flipping is a choice about learning time, not a video assignment.', 'Build offline access and differentiated pathways into implementation.'],
  },
  {
    title: 'UbD, OBE & Digital Learning Environments',
    summary: 'Using backward design and outcomes to create accessible, purposeful digital learning.',
    paragraphs: [
      'Understanding by Design (UbD) begins with the understanding learners should retain, identifies acceptable evidence, and only then plans instruction. This “backward” movement aligns naturally with Outcome-Based Education: outcomes are explicit, evidence is meaningful, and teaching is adjusted around what learners can demonstrate. It helps prevent attractive activities from becoming disconnected from intended learning.',
      'Digital environments can extend representation and feedback, especially when simulations make otherwise invisible systems observable. They also introduce real obligations. I need to account for screen fatigue, privacy, connectivity, accessibility, and equitable device access. UDL encourages choices in engagement, representation, and expression, including a non-digital route that meets the same learning goal.',
    ],
    application: 'For projectile motion, identify the transfer goal first: learners justify how launch conditions change a trajectory. Use a simulation as evidence, pair it with a paper graphing option, and assess reasoning through a short explanation rather than tool fluency alone.',
    takeaways: ['Plan desired understanding before choosing activities.', 'Technology should serve evidence of learning, not novelty.', 'UDL and privacy are part of sound instructional design.'],
  },
]

export const toolkit = [
  ['Bloom’s Taxonomy', 'Design a progression from describing motion to evaluating a model’s assumptions.', 'Planning'],
  ['Gagné’s 9 Events', 'Move from a striking phenomenon to supported practice and transfer.', 'Instruction'],
  ['Flipped Learning', 'Protect face-to-face time for feedback-rich Physics problem solving.', 'Delivery'],
  ['Backward Design (UbD)', 'Start with transferable understanding, then choose evidence and activities.', 'Alignment'],
  ['UDL & Accessibility', 'Offer simulation, diagram, and offline pathways to the same learning goal.', 'Inclusion'],
  ['Python & Data Viz', 'Turn sensor readings into graphs learners can interrogate and explain.', 'Data literacy'],
  ['Arduino Sensors', 'Make measurement, uncertainty, and calibration tangible in class.', 'Making'],
  ['Interactive Simulations', 'Let learners test predictions safely by changing one variable at a time.', 'Exploration'],
]

export const physicsSlides = [
  { title: 'Holistic Physics via FPK', text: 'Teach energy, thermodynamics, and electromagnetism through environmental stewardship, sustainability, and ethical responsibility in Malaysia—developing balanced citizens, not just formula memorizers.', tag: '01 / VALUES IN PRACTICE', icon: '◉' },
  { title: 'Backward Design Physics Labs', text: 'Replace “cookbook” worksheets with essential inquiry questions. Scaffold from conceptual analysis to apparatus calibration and responsible lab practice.', tag: '02 / DESIGN FOR UNDERSTANDING', icon: '⌁' },
  { title: 'Flipped Physics + Gagné', text: 'Use a five-minute pre-class phenomenon hook—rocket propulsion or ultrasonic waves—then devote class to collaborative problem-solving and rapid misconception feedback.', tag: '03 / ACTIVE LEARNING', icon: '↗' },
  { title: 'Tech-Enhanced Visualization', text: 'Integrate Python plotting, Arduino ultrasonic sensors, and interactive models so students can visualize invisible phenomena such as wave interference and fields.', tag: '04 / MAKE THE INVISIBLE VISIBLE', icon: '⌘' },
]

export const journey = [
  { label: 'EDUCATION', date: '2021–2025', title: 'B.Sc. (Hons) Applied Physics', place: 'Universiti Sains Islam Malaysia', detail: 'Built analytical, computational simulation, and laboratory foundations. CGPA 3.52.' },
  { label: 'TRAINING & LEADERSHIP', date: '2024–2026', title: 'NCS-TTT Certified Trainer', place: 'SAPPHIRE student leadership', detail: 'Facilitation, welfare, and student leadership through bureau director roles.' },
  { label: 'CURRENT', date: '2026–2027', title: 'Postgraduate Diploma in Education', place: 'Universiti Malaya · Physics Education', detail: 'Synthesizing curriculum theory with student-centered Physics pedagogy.' },
  { label: 'FUTURE CLASSROOM', date: 'NEXT CHAPTER', title: 'Reflective Physics Educator', place: 'Inquiry · sensors · data literacy', detail: 'Integrating practical prototyping and FPK-aligned inquiry in accessible lessons.' },
]

export const resume = {
  objective: 'Applied Physics graduate pursuing a Postgraduate Diploma in Education (Physics Education) at Universiti Malaya. I aim to make Physics engaging and approachable while progressing toward an M.Sc. in Physics and a PhD in Physics Education.',
  education: [
    'Postgraduate Diploma in Education (Physics Education), Universiti Malaya · Oct 2026–Oct 2027 · Ongoing',
    'B.Sc. (Hons) Applied Physics, USIM · CGPA 3.52 · Dean’s Award Semesters 1, 5, 6, 7 & 8',
    'Foundation in Medicine, Dentistry, and Science, USIM · CGPA 3.29 · MUET Band 4.0',
  ],
  experience: [
    'Undergraduate Researcher, USIM — DFT molecular simulations and IR spectra analysis with Gaussian/GaussView.',
    'Production Planner Intern, CG Solutions Enterprise — scheduling optimization and structured Excel tracking.',
    'Protege, Ministry of Agriculture and Food Security — research support, data reporting, and team initiatives.',
  ],
  skills: 'Python (Pandas, Matplotlib), C++ & Arduino (HC-SR04 ultrasonic sensor and TinkerCAD enclosure), Excel dashboards, Power BI.',
  languages: 'Malay (Native), English (Advanced), Arabic (Intermediate).',
  certifications: 'NCS-TTT (Train the Trainer), Microsoft Power BI, Halal Competency; Director of Welfare & Spirituality Bureau and Director of Sports & Recreation Bureau (SAPPHIRE).',
}

export const artifacts = [
  { title: 'Key Takeaway: Reimagining the Physics Classroom', kind: 'Video reflection', detail: 'A short reflection on making Physics visible, collaborative, and connected to student lives.' },
  { title: 'FPK Holistic Physics Mind Map', kind: 'Interactive map', detail: 'Four dimensions—Intellectual, Spiritual, Emotional, and Physical—connected to authentic classroom practice.' },
  { title: 'Flipped + Gagné Learning Flow', kind: 'Lesson flow', detail: 'A two-phase pathway from pre-class attention and retrieval into active in-class application.' },
  { title: 'SMART Objectives & Bloom’s Matrix', kind: 'Planning tool', detail: 'A sample Kinematics and Forces plan mapping objectives across learning domains.' },
]

export const folders = [
  { title: 'Interactive Curriculum Concept Quiz', color: 'lavender', type: 'quiz', description: 'Check understanding of FPK, Gagné, and UbD.' },
  { title: 'Live Pedagogy Poll', color: 'rose', type: 'poll', description: 'Vote for the EdTech tools that best support Physics learning.' },
  { title: 'UDL & Visitor Feedback Hub', color: 'mint', type: 'feedback', description: 'Accessibility strategies and an optional feedback form.' },
  { title: 'Arduino & Python Labs', color: 'amber', type: 'labs', description: 'Practical sensors, plotting, and classroom investigation ideas.' },
  { title: 'Differentiated Physics', color: 'sky', type: 'differentiation', description: 'Tiered scaffolds for mixed-ability and advanced learners.' },
  { title: 'Personal Growth & Takeaways', color: 'lilac', type: 'growth', description: 'From Applied Physics graduate to reflective educator.' },
]

export const quizQuestions = [
  { question: 'Which set names the holistic dimensions emphasized by FPK?', choices: ['Intellectual, Spiritual, Emotional, Physical', 'Academic, Digital, Social, Vocational', 'Cognitive, Linguistic, Financial, Cultural'], answer: 0, explanation: 'FPK emphasizes balanced development across the intellectual, spiritual, emotional, and physical dimensions.' },
  { question: 'In Gagné’s sequence, which events are commonly emphasized before instruction?', choices: ['Practice, feedback, and assessment', 'Gain attention, inform learners of objectives, stimulate recall', 'Enhance retention and transfer only'], answer: 1, explanation: 'Events 1–3 establish attention, expectations, and links to prior learning.' },
  { question: 'What is the first planning move in Understanding by Design?', choices: ['Choose a technology platform', 'Plan a fun opening activity', 'Identify desired results and enduring understanding'], answer: 2, explanation: 'UbD starts with desired results, then determines evidence before planning learning experiences.' },
]

export const simulatorPresets = {
  simulations: { label: 'Interactive Simulations', topic: 'Projectile motion & energy transfer', alignment: ['UbD', 'Inquiry', 'UDL'], tradeoff: 'Guard against trial-and-error without a prediction or reflection prompt.', steps: ['Hook: predict how angle changes range.', 'Explore: vary one control and sketch the path.', 'Check: explain the result using a model.'] },
  arduino: { label: 'Arduino & Sensors', topic: 'Waves, motion & measurement uncertainty', alignment: ['Psychomotor', 'OBE', 'Collaboration'], tradeoff: 'Prepare a low-cost backup and plan calibration time.', steps: ['Hook: estimate an echo distance.', 'Build: collect repeated sensor readings.', 'Check: graph variation and justify reliability.'] },
  python: { label: 'Python & Data Viz', topic: 'Kinematics and experimental data', alignment: ['Bloom’s', 'Data literacy', 'OBE'], tradeoff: 'Keep coding demands separate from the Physics concept being assessed.', steps: ['Hook: inspect a surprising data pattern.', 'Analyze: plot position and velocity.', 'Check: infer acceleration with evidence.'] },
  flipped: { label: 'Flipped Micro-Videos', topic: 'Electromagnetism & conceptual change', alignment: ['Gagné', 'Flipped learning', 'Differentiation'], tradeoff: 'Always offer an offline equivalent and use class time actively.', steps: ['Hook: watch or read a short phenomenon prompt.', 'Discuss: solve a misconception-rich challenge.', 'Check: use an exit explanation or diagram.'] },
}

export const pollOptions = [
  'Interactive simulations',
  'Arduino sensors',
  'Python data visualisation',
  'Flipped video lessons',
]
