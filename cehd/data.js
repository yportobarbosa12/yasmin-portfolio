/* Portfolio content. Edit text here; the page builds itself from this file.
   Categories: campaigns, ooh, audio, video, social, print, strategy */
window.CATS = [
  ["all", "All work"],
  ["campaigns", "Campaigns"],
  ["ooh", "Out of home"],
  ["audio", "Audio"],
  ["video", "Video"],
  ["social", "Social"],
  ["print", "Print and mail"],
  ["strategy", "Strategy and research"]
];

window.PROJECTS = [
/* ------------------------------------------------------------------ 1 */
{
  id: "lost-blue",
  client: "Keep Tahoe Blue",
  title: "Lost Blue",
  line: "A billboard, a poster and a bus stop that measures you.",
  cats: ["ooh"],
  tags: ["Billboard", "Poster", "Interactive bus stop"],
  img: "ktb-signal",
  fit: "12% 50%",
  reelFit: "50% 50%",
  acc: "#0F6CBD",
  blocks: [
    { t: "lead", text: "You used to see deeper." },
    { t: "facts", items: [
      ["The problem", "Keep Tahoe Blue's sticker has traveled the world in several languages, but the organization has no billboard or poster campaigns. Many people know the sticker without knowing the work behind it. Meanwhile, Tahoe has lost about 28 feet of clarity since the late 1960s."],
      ["The audience", "Reno residents who care about the environment. Many already have the sticker on a car, a water bottle or a laptop, but have never volunteered or donated. The campaign also builds general awareness of the lake."],
      ["The big idea", "Lost Blue. Make the lost clarity something people can see and feel. The sticker appears in every piece, so people connect the campaign to the brand they already recognize."]
    ]},
    { t: "h", text: "Billboard", sub: "The first draft left people admiring the lake. The final version adds a line that tells them what to do about it." },
    { t: "fig", img: "ktb-signal", cap: "The billboard at a crosswalk, seen from the street. People wait here, so they have time to read it.", wide: true },
    { t: "grid", cols: 2, imgs: [
      ["ktb-billboard", "The same message on a roadside billboard."],
      ["ktb-shelter", "Adapted for a bus shelter."]
    ]},
    { t: "h", text: "Printed poster", sub: "“Stickers don't pick up trash. But you can.” It turns a symbol people display into an action people take." },
    { t: "fig", img: "ktb-poster-scene", cap: "Bus stop poster with a QR code to volunteer or donate. Riders have time to scan." , wide: true },
    { t: "h", text: "Interactive bus stop poster", sub: "It measures your height and reveals “Tahoe lost almost 5 of you,” which makes 28 feet of lost clarity personal." },
    { t: "stepper", items: [
      { img: "ktb-s1", title: "Stand here. For science.", text: "Keep Tahoe Blue wants to measure you. Step onto the footprints." },
      { img: "ktb-s2", title: "Measuring you...", text: "Hold still for 3 seconds. No photos are taken or saved." },
      { img: "ktb-s3", title: "You're 5'8\".", text: "Tahoe lost almost 5 of you." },
      { img: "ktb-s4", title: "We lost 28 feet of clarity.", text: "Help us bring it back. Scan to volunteer or donate." }
    ], phone: true },
    { t: "height" },
    { t: "p", text: "Bus stop riders are waiting, so the poster has time to ask for more than a glance. Every version ends the same way, with a QR code that leads to volunteering or donating." }
  ]
},

/* ------------------------------------------------------------------ 2 */
{
  id: "dont-come-home",
  client: "Audible, from Amazon",
  title: "Don't Come Home",
  line: "A :30 radio spot that becomes an audiobook, then stops at the twist.",
  cats: ["audio"],
  tags: ["Radio :30", "Creative brief"],
  img: null,
  art: "audible",
  acc: "#F2A900",
  blocks: [
    { t: "lead", text: "The story you can't stop listening to." },
    { t: "audio" },
    { t: "facts", items: [
      ["The goal", "Audible wants new members: people who love a good story but have never made audiobooks part of their day. Many still think of books as something you sit down to read, and feel they have no time. They already listen to audio for hours every week, but a book hasn't become part of that routine."],
      ["The audience", "Adults about 25 to 54 who listen to the radio in the car on the way to and from work. They enjoy thrillers, mysteries, true crime and crime TV, but say they are too busy to read."],
      ["The idea", "For 30 seconds, the ad becomes an audiobook. A thriller starts over rain and wipers, builds tension, and stops at the twist. Then one moment of silence, and a relaxed announcer who wants to know the ending too."]
    ]},
    { t: "h", text: "Why it works" },
    { t: "rationale", items: [
      ["Right place", "People already listen to the radio in the car. The ad reaches them when they are ready to listen."],
      ["A free sample", "Instead of telling people audiobooks are exciting, the ad lets them hear one."],
      ["Curiosity sells", "People can't forget an unfinished story. They keep wondering about Claire, and only Audible has the answer."],
      ["Silence gets attention", "Radio is almost never quiet. When the story stops and nothing plays, listeners notice right away. Some wonder if the station cut out, and that small confusion pulls them in."],
      ["A friendly, simple ask", "The announcer doesn't sound like a salesperson. He reacts the way the listener does, then gives one clear step: audible dot com."]
    ]},
    { t: "h", text: "Brief, in short", sub: "The rules the spot had to follow." },
    { t: "facts", items: [
      ["Must have", "30 seconds, never more than 40. Audible and Amazon named clearly with one call to action. A hard cut with total silence, where music and sound effects stop together. The voice always above the music."],
      ["Never do", "Never reveal how the story ends. No hard sell or long feature list. No price or free-trial offer, since Audible's promotions change."],
      ["Tone", "The story is dark, quiet and cinematic, read close to the mic. The announcer is relaxed and a little amused."]
    ]}
  ],
  script: [
    ["Story", "SFX", "Rain on a windshield. Wipers. Low engine hum. Suspense music."],
    ["Story", "Narrator", "The text came in at 2:14 a.m."],
    ["Story", "Narrator", "Three words. Don't come home."],
    ["Story", "Narrator", "Claire read it twice. It was from her husband."],
    ["Story", "Narrator", "Which would've been fine... if she hadn't buried him on Tuesday."],
    ["Cut", "SFX", "Everything cuts out. Silence."],
    ["Announcer", "Announcer", "Yeah. We'd want to know what happens next, too."],
    ["Announcer", "Announcer", "Find out on Audible. Thousands of thrillers, mysteries, and stories you won't want to pause."],
    ["Announcer", "Announcer", "Audible, from Amazon. Start listening at audible dot com."]
  ]
},

/* ------------------------------------------------------------------ 3 */
{
  id: "whos-it-for",
  client: "Northern Nevada Public Health",
  title: "Who's It For?",
  line: "A :35 PSA storyboard where the flu shot stops being about you.",
  cats: ["video"],
  tags: ["Video PSA :35", "Storyboard", "Social cutdowns"],
  img: "sb-13",
  fit: "50% 50%",
  acc: "#2B3485",
  blocks: [
    { t: "lead", text: "Taking care of your health is your call now. Make it one that protects the people you love." },
    { t: "facts", items: [
      ["The audience", "UNR undergrad students, grad students and faculty, busy with classes, work, teaching or raising kids, so the flu shot keeps getting pushed back."],
      ["Why this idea", "The students and faculty in the video give the same excuses our audience gives, so viewers relate. Thanksgiving is coming and they're going home to their families. The video makes them think: I could bring the flu home to someone I love. The shot stops being about them."],
      ["How", "Instagram Reels, TikTok, campus screens and student health pages. Honest and warm. Captions on every line, the NNPH logo, no scare tactics. Success is visits to NNPH.org and more flu shots on campus in October and November."]
    ]},
    { t: "stats", items: [
      ["48th", "Nevada's rank among U.S. states for flu shots"],
      ["33.1%", "of Nevada adults get one, and people 18 to 44 get it least"],
      ["88.7%", "of Nevada students who did get vaccinated said they did it to protect friends and family"]
    ], src: "Sources: America's Health Rankings, Flu Vaccination in Nevada (2024). Elliott and Yang, “Vaccine Acceptance and Hesitancy among College Students in Nevada,” Vaccines (2022), survey of 3,773 Nevada college students." },
    { t: "h", text: "Storyboard", sub: "Fifteen frames, drawn by hand. Use the arrow keys or the scrubber." },
    { t: "storyboard" },
    { t: "h", text: "Cutdowns for social", sub: "Same studio, same question, shorter answers." },
    { t: "facts", items: [
      ["Episode 1: Mom and Grandma", "A :30 for Reels, TikTok and YouTube Shorts. Student C and Student D, ending on “For my mom. I see her in December.” and “For my grandma. She's 81.”"],
      ["Episode 2: Grandpa and Daughter", "A :30 with Student B and Student E, ending on “My grandpa. I'm driving home for Thanksgiving.” and “My daughter. She's two. She won't let me go five minutes without a hug.”"]
    ]},
    { t: "p", text: "I produced the final film for this idea. You can watch it in the You Can't See It campaign, under Video." }
  ],
  frames: [
    [":00", "Open on a dark studio. One stool, one light. The camera moves in slowly. Captions stay on screen for every line.", "Interviewer, off camera: “So... did you get your flu shot this year?”"],
    [":03", "Student A sits on the stool. She laughs and covers her face.", "“No. I had three midterms this week.”"],
    [":05", "Student B, in a ball cap, shrugs. Soft piano starts.", "“I'm 22. I don't really get sick.”"],
    [":07", "Student C, from Kenya, opens his hands. He looks confused.", "“Do I need insurance? How much does it cost?”"],
    [":10", "Student D holds her phone face down and looks away.", "“I don't know what to believe anymore.”"],
    [":12", "Student E, a grad student and mom, looks tired. Hand on her head.", "“I work, I teach, I have a kid.”"],
    [":14", "The voice changes. A child asks the question. Student A looks up, surprised. Two seconds of silence. The music stops.", "Child, off camera: “But if you did go... who would it be for?”"],
    [":19", "Close on Student C. He looks at his phone. The screen lights his face. The piano comes back, softer.", "“For my mom.”"],
    [":21", "Student D shows her phone to the camera. Her grandma is on the screen.", "“For my grandma. She's 81.”"],
    [":23", "Student B holds up his phone. His grandpa is on the screen. He smiles.", "“My grandpa. I'm driving home for Thanksgiving.”"],
    [":26", "Student E shows her phone. Her two-year-old daughter is on the screen.", "“My daughter. She's two.”"],
    [":28", "Close on Student A. Her phone lights her face. She looks up at the camera. The piano holds one note.", "“...Okay. Where do I go?”"],
    [":30", "All five students side by side. At the same time, they hold up their phones to the camera. The piano gets a little fuller.", "No dialogue."],
    [":31", "Black screen. White text: “Taking care of your health is your call now. Make it one that protects the people you love.” Then: Find a flu shot near you. NNPH.org", "No dialogue."],
    [":34", "The NNPH logo, big, on black. Fade to black at :35. The last piano note fades out.", "No dialogue."]
  ]
},

/* ------------------------------------------------------------------ 4 */
{
  id: "you-cant-see-it",
  client: "Northern Nevada Public Health",
  title: "You Can't See It",
  line: "A flu shot campaign across video, social, bus stops, a mirror and a pin.",
  cats: ["campaigns", "video", "social", "ooh", "print"],
  tags: ["Integrated campaign", "Video", "Social", "Out of home", "Ambient", "Physical artifact"],
  img: "nnph-ooh2",
  fit: "50% 40%",
  acc: "#2B3485",
  blocks: [
    { t: "lead", text: "You can't see who you'd give the flu to." },
    { t: "facts", items: [
      ["The brief", "A flu shot campaign for Northern Nevada Public Health aimed at the UNR campus: undergrads, grad and PhD students, and faculty who share classrooms, labs, offices and the campus shuttle. Most feel healthy and skip the shot."],
      ["The rationale", "Most people think the flu costs them a few bad days. But they can spread it before they feel sick, to people they don't know are at risk: a classmate with lupus, a professor with a heart transplant, an RA who is pregnant."],
      ["The big idea", "Every piece shows someone you can't see. Each one names a real condition and a real place on campus the student shares. The test for every piece was one question: who would you give it to? If a piece couldn't answer it, it didn't make the campaign."]
    ]},
    { t: "h", text: "How the pieces work together", sub: "Each piece leads to the next. The video and posters get attention, social and the QR codes show where to get the shot, and the pins send students back to social." },
    { t: "tabs", tabs: [
      { label: "Video", blocks: [
        { t: "video", src: "../media/nnph-whos-it-for-psa.mp4", poster: "../img/psa-poster.jpg", cap: "Who's It For? The PSA for the campaign. Students and faculty are asked about the flu shot, and then who they would get it for." },
        { t: "p", text: "This is the film I produced for the main campaign. It starts with the excuses students and faculty really give, then a child's voice asks who the shot would be for. The answers are the people they love, and the film ends on where to get a flu shot." }
      ]},
      { label: "Social", blocks: [
        { t: "h", text: "The social film", sub: "The excuses students post online pile up on screen, and then the portraits show who those comments leave out." },
        { t: "video", src: "../media/nnph-you-cant-see-it.mp4", poster: "../img/nnph-poster-frame.jpg", cap: "The social film, horizontal 16:9, for YouTube and campus screens." },
        { t: "h", text: "The portrait posts", sub: "Each post shows one person who is at risk, with a real condition and a place on campus you share with them." },
        { t: "grid", cols: 3, tall: true, imgs: [
          ["nnph-p1", "I have type 1 diabetes. I'm in your 8 a.m. class."],
          ["nnph-p2", "I'm 12 weeks pregnant. I'm your RA."],
          ["nnph-p3", "I have lupus. I sit next to you in Stats."]
        ]},
        { t: "h", text: "The posts with the comments", sub: "The same portraits, surrounded by the excuses students post online." },
        { t: "grid", cols: 3, tall: true, imgs: [
          ["nnph-t1", "I'm on dialysis. I drive your campus shuttle."],
          ["nnph-t2", "I have COPD. I serve your lunch at the dining hall."],
          ["nnph-t3", "I just finished chemo. I'm your lab partner."]
        ]},
        { t: "h", text: "The Instagram profile", sub: "How the grid looks on the NNPH account." },
        { t: "fig", img: "nnph-profile", cap: "The profile grid on Instagram.", wide: true },
        { t: "h", text: "The pinned carousel", sub: "How to get your flu shot in 4 easy steps. It stays at the top of the profile." },
        { t: "stepper", items: [
          { img: "nnph-c1", title: "How to get your flu shot in 4 easy steps", text: "A quick guide for UNR students. Save it, share it, send it to your roommate." },
          { img: "nnph-c2", title: "Tap the link in our bio", text: "It opens NNPH's flu page, with every place near campus where you can get your shot." },
          { img: "nnph-c3", title: "Pick the spot that's easiest for you", text: "On campus at the UNR Student Health Center, or at the NNPH Immunization Clinic." },
          { img: "nnph-c4", title: "Bring with you", text: "Your student ID or a photo ID, your insurance card if you have one, and a short sleeve or loose top. No insurance? No problem." },
          { img: "nnph-c5", title: "Get your shot. That's it.", text: "It only takes a few minutes, and it protects the people around you that you can't see." }
        ]}
      ]},
      { label: "Out of home", blocks: [
        { t: "p", text: "The same portraits at campus bus stops, with a QR code to the nearest flu shot." },
        { t: "grid", cols: 3, feat: true, imgs: [
          ["nnph-ooh1", "I'm on dialysis. I drive your campus shuttle."],
          ["nnph-ooh2", "I have lupus. I sit next to you in Stats."],
          ["nnph-ooh3", "I had a heart transplant. I teach your 8 a.m."]
        ]}
      ]},
      { label: "Ambient", blocks: [
        { t: "p", text: "A decal across the bathroom mirror, where you look at yourself and see someone who looks fine." },
        { t: "grid", cols: 1, imgs: [
          ["nnph-mirror2", "You look fine. So does everyone you'll pass the flu to today."],
          ["nnph-mirror1", "The decal in a campus bathroom, with a QR code and the NNPH logo."]
        ]}
      ]},
      { label: "Pin kit", blocks: [
        { t: "p", text: "One pin to wear, one to give. Students post the handoff and tag NNPH, so the pin travels from person to person and back to social." },
        { t: "grid", cols: 2, imgs: [
          ["nnph-pin1", "I got mine."],
          ["nnph-pin2", "Your turn."]
        ]},
        { t: "grid", cols: 2, imgs: [
          ["nnph-kit-front", "The card: Pass this on. Not the flu."],
          ["nnph-kit-back", "How to pass it on, in three steps."]
        ]},
        { t: "grid", cols: 2, imgs: [
          ["nnph-m1", "The full kit."],
          ["nnph-m2", "The card standing on a desk."],
          ["nnph-m3", "The pins, close up."],
          ["nnph-m4", "The card and pins, up close."]
        ]}
      ]}
    ]}
  ]
},

/* ------------------------------------------------------------------ 5 */
{
  id: "go-deeper",
  client: "University of Nevada, Reno at Lake Tahoe",
  title: "Go Deeper",
  line: "A pop-up card mailed to seniors, with three magnets for the fridge.",
  cats: ["print"],
  tags: ["Direct mail", "Pop-up card", "Fridge magnets"],
  img: "gd-04",
  fit: "50% 50%",
  acc: "#1E8CA0",
  blocks: [
    { t: "lead", text: "Keep a Tahoe campus with you." },
    { t: "facts", items: [
      ["The audience", "High school seniors who will enroll in fall 2027, mostly from outside Nevada and northern California. Many see UNR as “just another state school” and don't know it has a second campus on Lake Tahoe, which sets UNR apart."],
      ["The idea", "An envelope mailed to the student's home with a pop-up card and three fridge magnets inside."],
      ["The goal", "Build awareness of the Tahoe campus before students choose a school. Students enroll in Reno and can plan a Semester at Tahoe, recommended for the second semester of freshman year or sophomore year."]
    ]},
    { t: "facts", items: [
      ["Interaction", "The student opens the card and the campus stands up in layers. They pull a strip to see programs and courses, lift flaps to see scholarships (up to $15,500 a year in tuition savings), and scan a QR code for more."],
      ["Stickiness", "The magnets show only the university logo and a Tahoe photo. They stay on the fridge, where the student and family see them every day until the decision."],
      ["Craftsmanship", "Three cut-out layers stand up, a strip pulls out and three flaps lift. The magnets are 6 by 4 inches, with rounded corners."]
    ]},
    { t: "h", text: "Open it", sub: "Step through the mailer the way a student would." },
    { t: "stepper", numbered: true, items: [
      { img: "gd-01", title: "Envelope: front", text: "Addressed to the student: Keep a Tahoe campus with you." },
      { img: "gd-02", title: "Envelope: back", text: "A seal with the university logo closes the flap." },
      { img: "gd-03", title: "What is inside", text: "The pop-up card and three fridge magnets." },
      { img: "gd-04", title: "The cover: Go deeper", text: "Tier 1 research. World-class backyard." },
      { img: "gd-05", title: "The card opens", text: "Lake, pines and research dock rise in layers." },
      { img: "gd-06", title: "Front view", text: "The base and the pull strip face the reader." },
      { img: "gd-07", title: "Side view", text: "The layers stand at different depths." },
      { img: "gd-08", title: "Opening the card", text: "The campus unfolds as the card opens." },
      { img: "gd-09", title: "Layers up close", text: "Study here, Pack life and Research here." },
      { img: "gd-10", title: "Study here and Fund it", text: "Programs on the left, three flaps for scholarships." },
      { img: "gd-11", title: "Pull strip: every program", text: "The minor, Semester at Tahoe courses and degrees." },
      { img: "gd-12", title: "Flap 1: tuition savings", text: "$11,000 to $15,500 a year with WUE or PEP." },
      { img: "gd-13", title: "Flap 2: stackable awards", text: "Up to $12,000 a year from outside the western states." },
      { img: "gd-14", title: "Flap 3: Pack Promise+", text: "Up to $11,500 for Pell-eligible Nevada residents." },
      { img: "gd-15", title: "Live here and QR", text: "A dorm photo and a QR code to the campus page." },
      { img: "gd-16", title: "Magnets on the fridge", text: "The campus stays at home until decision day." }
    ]}
  ]
},

/* ------------------------------------------------------------------ 6 */
{
  id: "knowing-house",
  client: "Meteor Mortgage",
  title: "The Knowing House",
  line: "A full-size house that appears in a mall and teaches you how to buy one.",
  cats: ["campaigns", "social"],
  tags: ["Campaign concept", "Experiential", "Social", "Ad-like object"],
  img: "kh-mall",
  fit: "50% 55%",
  acc: "#E8582A",
  blocks: [
    { t: "lead", text: "Your first key is knowing." },
    { t: "facts", items: [
      ["The problem: a locked door", "Homeownership has its own language: credit score, pre-approval, escrow, APR, closing costs. If you did not grow up around it, that language works like a locked door. People want to buy. Fear and confusion stop them."],
      ["The audience", "First-time homebuyers who feel lost or embarrassed by these words, and who never had someone to explain them. The research behind it came from graduate students and from two audience profiles, Alex Mounde and Tinisha Brugnone."],
      ["The positioning", "Most lenders compete on rates and speed. Meteor teaches before it lends, and treats not knowing as a normal starting point, not something to be embarrassed about."]
    ]},
    { t: "h", text: "The big idea", sub: "A full-size American house appears, without warning, where people already spend their day. It is an open house where nobody sells anything. Visitors walk through five rooms and learn how to buy a home in about ten minutes, for free." },
    { t: "grid", cols: 3, feat: true, imgs: [
      ["kh-campus", "On campus."],
      ["kh-mall", "At the mall."],
      ["kh-park", "In the park."]
    ]},
    { t: "copy" },
    { t: "h", text: "Walk through it", sub: "Pick a room. Each stop takes 60 to 90 seconds, so the full visit takes less than ten minutes." },
    { t: "fig", img: "kh-rooms", cap: "Inside the Knowing House: five rooms, five steps.", wide: true },
    { t: "accordion", items: [
      ["Entryway: welcome and language choice", "Visitors pick their language and receive headphones. A voice says: “Nobody is born knowing this. Let's walk through it together.”"],
      ["Living room: credit score", "A short audio and on-screen explanation of what a credit score is, why it matters, and how to build one."],
      ["Kitchen: pre-approval", "Framed as the recipe: the ingredients a lender looks at before approving a loan."],
      ["Bedroom: down payment and closing costs", "Real example numbers, shown upfront, so nothing comes as a surprise later."],
      ["Back door: the Jargon Wall", "A wall of real estate terms (escrow, APR, PMI, appraisal), each translated into one plain sentence. Visitors receive their key on the way out."]
    ]},
    { t: "h", text: "The house is built to travel", sub: "A temporary, stage-set build in plywood, cardboard and recycled materials. It goes up in a day and moves from city to city. It looks like a classic American home, so finding it inside a mall or an airport is a surprise." },
    { t: "fig", img: "kh-house", cap: "A cutaway of the build.", wide: true },
    { t: "h", text: "Your first key", sub: "Every visitor leaves with a solid brass key. It is the tagline in their pocket." },
    { t: "grid", cols: 1, imgs: [
      ["kh-keyphoto", "A house you can hold. The QR code is the door to a free course and a no-pressure talk."],
      ["kh-keys", "Front and back. The tagline is engraved on the blade, with the Meteor logo and web address on the back."]
    ]},
    { t: "h", text: "Accessibility is part of the idea", sub: "If the house only works for some people, it repeats the same problem. Everyone should be able to walk in and learn." },
    { t: "facts", items: [
      ["Getting in", "A ramp entrance and wide doorways. A quiet, low-stimulation visiting hour each day."],
      ["Language", "Audio in seven languages, picked at the door: English, Spanish, Chinese, Vietnamese, Tagalog, Arabic and Portuguese."],
      ["Every sense", "Captions on every screen, short ASL videos in each room, Braille labels, audio description and a large-print guide."]
    ]},
    { t: "h", text: "The quiz goes where people wait", sub: "Interactive screens at bus stops, airports and campuses invite people to play “Jargon or Real Word?” Whatever the score, the last screen says: Everyone starts somewhere." },
    { t: "grid", cols: 3, feat: true, imgs: [
      ["kh-busstop", "Bus stop."],
      ["kh-airport", "Airport."],
      ["kh-unr", "UNR campus."]
    ]},
    { t: "quiz" },
    { t: "h", text: "Social rollout" },
    { t: "social3" },
    { t: "h", text: "The ad-like object", sub: "A sponsored post that runs while the house is on tour. It uses the campaign headline, a glowing open door, the tagline and a call to action that says exactly what to do next." },
    { t: "fig", img: "kh-adlike", cap: "“Nobody's born knowing what escrow means.”", narrow: true },
    { t: "h", text: "Where it launches and how it is measured" },
    { t: "facts", items: [
      ["Pilot", "Reno, Nevada (the UNR campus and Meadowood Mall), then Chicago (Union Station and Harold Washington Library) and Detroit."],
      ["Timeline", "Weeks 1 to 4: design, build, content, translations and location partners. Weeks 5 to 6: the social media tease."],
      ["Success", "House visitors and quiz completions. QR scans from the keys. Course sign-ups. Booked guide conversations and pre-approval applications. Social engagement and earned media."]
    ]},
    { t: "h", text: "Why it works" },
    { t: "rationale", items: [
      ["It turns an intimidating process into a short, friendly walk-through.", "Ten minutes, five rooms, no pressure."],
      ["It builds trust before people are ready to borrow.", "Very few lenders position themselves as teachers. That is when a brand relationship begins."],
      ["It is honest.", "Buying a home is hard, and the campaign says so. That matters to a buyer like Tinisha, whose biggest fear is being taken advantage of."],
      ["It is built for people who feel left out.", "Multiple languages and full accessibility show a buyer like Alex that Meteor was built with him in mind."],
      ["It gets people talking.", "A house inside a mall is unexpected, and the key links the curiosity straight to Meteor."]
    ]}
  ]
},

/* ------------------------------------------------------------------ 7 */
{
  id: "first-key",
  client: "Meteor Mortgage",
  title: "First-Time Buyers",
  line: "The research that came first: two future homebuyers, six questions, and the brief behind The Knowing House.",
  cats: ["strategy"],
  tags: ["Primary research", "Qualitative interviews", "Audience profiles", "Creative brief"],
  img: "ftb-door",
  fit: "50% 40%",
  acc: "#2D5BA8",
  blocks: [
    { t: "lead", text: "Buying your first home should feel like an open door, not a locked one." },
    { t: "h", text: "This started as research", sub: "This was the first step toward The Knowing House, also built around Meteor Mortgage. Before I could build the campaign, I needed research questions and real answers. So I ran primary, qualitative research: one-on-one, in-depth interviews with two people who want to buy their first home." },
    { t: "facts", items: [
      ["The research question", "What does owning a home mean to someone buying for the first time, and what holds them back?"],
      ["The method", "Two in-depth interviews. Each person answered the same six open-ended questions, which I called the dangerous questions because they go past budgets and into feelings."],
      ["What came out of it", "Their answers became two audience profiles, each with demographics and a human truth. The profiles and the brief are what The Knowing House was built on."]
    ]},
    { t: "h", text: "Two people, one locked door", sub: "Each profile pulls the interview answers together into who they are, what home means to them and what they fear." },
    { t: "people" },
    { t: "h", text: "Ask them yourself", sub: "These are the interview questions and the answers I got. Pick a person, then a question." },
    { t: "interview" },
    { t: "h", text: "The creative brief" },
    { t: "facts", items: [
      ["Business problem", "Real estate platforms are built for buyers who already know words like credit score, pre-approval and closing costs. Many people do not, whether they are foreign-born or U.S. residents. They find the language confusing and the process scary, so they wait, ask friends for advice, or leave the platform before making an offer."],
      ["Customer needs", "Both are ready to become homeowners, but the system does not feel built for them. Alex needs the process explained in plain language, without pressure. Tinisha needs honesty and clear proof she is not being taken advantage of. Both need a guide that treats them as worth welcoming, not as people who should already know the rules."],
      ["How they see us today", "As a tool built for people who already own a home or understand the process. Efficient but cold, technical language, a system to figure out alone."]
    ]},
    { t: "facts", items: [
      ["What we want them to know", "The company explains every step in plain language, with no hidden fees and no pressure. Every term is defined before use and every cost shown before it is due. Support is built around first-time buyers."],
      ["What we want them to feel", "Welcomed, respected and never rushed. In control. Confident that their future home, and this system, can be part of their reality."],
      ["Tone of voice", "Warm, plain, human, never jargon-heavy. Patient, not pushy. Respectful of where each buyer comes from."]
    ]},
    { t: "h", text: "How we solve it" },
    { t: "rationale", items: [
      ["Guidance", "A step-by-step journey in plain English, built into the app and website. Unfamiliar terms are explained right where the buyer sees them, and a chatbot answers questions anytime."],
      ["Transparency", "Pricing and fees are shown upfront, with no surprise costs. Because the content is plain English, AI can translate it into other languages."],
      ["Support", "Agents are trained to work with first-time and non-traditional buyers."]
    ]},
    { t: "quote", text: "Buying your first home should feel like an open door, not a locked one.", by: "Single-minded thought" },
    { t: "p", text: "This research led straight to The Knowing House, where Alex and Tinisha show up again as the people the house was built for." }
  ],
  people: [
    { name: "Alex Mounde", age: 26, from: "From Kenya, now living in Reno, Nevada", img: "ftb-alex",
      who: ["Grew up in a busy, full family home in Nairobi, where the door was always open and someone was always dropping by.", "Moved far from everything he knows to study. Home in Reno still feels temporary.", "Keeps home close with small things: a family photo, a Kenyan flag and textbooks."],
      home: ["Roots, and proof that he made it somewhere permanent.", "Belonging.", "A space that is finally his own, after sharing rooms growing up."],
      fear: ["The U.S. system feels like a locked door. Credit scores and mortgages are rules he doesn't know yet.", "He worries that buying here might mean letting go of home in Kenya.", "But he also wants to buy a house after the PhD program."],
      drive: "He wants to belong. He values things explained plainly, without pressure, and responds to a real sense of welcome." },
    { name: "Tinisha Brugnone", age: 52, from: "From Detroit, Michigan", img: "ftb-tinisha",
      who: ["Detroit through and through. Sunday dinners, loud family, a full house. She is proud of where she comes from.", "Her space is intentional. She is building something of her own.", "She has watched a lot of people around her rent their whole lives, and she wants to break that cycle."],
      home: ["Generational wealth, something real to pass down to her kids.", "Control: her rules, and no landlord deciding when the heat gets fixed.", "A gathering place, a porch, a backyard, room for family to stay over."],
      fear: ["Getting taken advantage of, or buying somewhere the value drops.", "The down payment feeling impossible some months."],
      drive: "She wants to build something for her family. She values honesty and respect and needs to feel she is not being taken advantage of." }
  ],
  qa: [
    "Tell me about a time you felt completely at home.",
    "If your house could tell someone who you are, what would it say?",
    "What does owning a home represent beyond the property itself?",
    "What fear or insecurity have you felt about buying a home?",
    "Think of a childhood home. What would you recreate, and what would you never repeat?",
    "If money weren't a factor, what would home look like?"
  ],
  answers: [
    [
      "Honestly? Christmas back in Nairobi, my grandmother's compound. The whole family crammed into one small house, too much food, everyone talking over each other. I didn't realize that was “home” until I was 9,000 miles away in a quiet apartment in Reno.",
      "Right now my place would say, “he's just passing through.” Two suitcases basically. But it'd also say I try. There's a Kenyan flag, my mum's photo, and way too many textbooks.",
      "Roots. Proof I made it somewhere permanent. Back home, land is everything; it's your name, your family's future. Owning something here would mean I actually belong, not just visiting.",
      "That I don't even understand the system here. Credit scores, mortgages, all of it feels like a locked door. And a deeper fear: what if I buy here and it means I'm not going back home?",
      "I'd recreate the open door, neighbors, cousins, always someone dropping by. I'd never repeat the crowding, sharing one room with three siblings. I want space that's mine.",
      "A house in both places. One in Reno with a big kitchen and a yard, and one back in Kenya so I never have to choose. And a guest room always ready."
    ],
    [
      "Sunday dinners at my auntie's on the east side. Card table out, music playing, everybody loud and full. That's home to me. Detroit through and through.",
      "“She's building something.” My place is a work in progress, but every corner is intentional. It'd say I'm proud of where I come from and I don't apologize for it.",
      "Generational wealth, plain and simple. Something to leave my kids. Where I'm from, owning your home is a big deal, a lot of people rent their whole lives. I want to break that.",
      "That I'll get taken advantage of or buy in the wrong neighborhood and watch the value tank. I've seen it happen to people I know. And honestly, the down payment feels impossible some months.",
      "I'd recreate my grandma's kitchen, the heart of everything. I'd never repeat the landlord not fixing the heat in winter. When it's mine, I control that.",
      "A big house with a porch, room for family to stay, and a backyard for cookouts. Somewhere my mama could move in if she wanted. Stability I never have to worry about again."
    ]
  ]
}
];

window.WAVE = [0.014, 0.013, 0.019, 0.02, 0.019, 0.021, 0.046, 0.031, 0.024, 0.026, 0.019, 0.041, 0.028, 0.023, 0.021, 0.02, 0.587, 0.61, 0.64, 0.464, 0.434, 0.409, 0.372, 0.71, 0.413, 0.406, 0.409, 0.327, 0.173, 0.051, 0.032, 0.036, 0.813, 1.0, 0.347, 0.136, 0.034, 0.045, 0.488, 0.505, 0.076, 0.032, 0.07, 0.365, 0.174, 0.094, 0.448, 0.264, 0.133, 0.026, 0.022, 0.229, 0.756, 0.867, 0.313, 0.798, 0.286, 0.028, 0.805, 0.622, 0.583, 0.746, 0.278, 0.181, 0.037, 0.031, 0.479, 0.778, 0.593, 0.609, 0.586, 0.296, 0.384, 0.428, 0.503, 0.672, 0.57, 0.366, 0.438, 0.69, 0.752, 0.939, 0.854, 0.186, 0.096, 0.696, 0.761, 0.398, 0.399, 0.893, 0.825, 0.85, 0.677, 0.3, 0.504, 0.468, 0.472, 0.152, 0.003, 0.862, 0.586, 0.977, 0.448, 0.617, 0.4, 0.252, 0.009, 0.764, 0.767, 0.542, 0.536, 0.606, 0.42, 0.305, 0.506, 0.35, 0.301, 0.459, 0.5, 0.174, 0.35, 0.507, 0.265, 0.277, 0.517, 0.508, 0.238, 0.007, 0.044, 0.758, 0.673, 0.773, 0.463, 0.46, 0.293, 0.273, 0.202, 0.041, 0.665, 0.68, 0.579, 0.373, 0.61, 0.626, 0.654, 0.67, 0.402, 0.235, 0.12, 0.007];
window.WAVE_DUR = 30.21;
window.CUT_AT = 19.7;

window.PROJECTS.forEach(function(p){ p.note = "Concept campaign. Not commissioned by the organization."; });

/* Work order: higher education first */
(function(){
  var order = ["go-deeper", "you-cant-see-it", "whos-it-for", "lost-blue", "knowing-house", "first-key", "dont-come-home"];
  window.PROJECTS.sort(function(a, b){ return order.indexOf(a.id) - order.indexOf(b.id); });
})();
