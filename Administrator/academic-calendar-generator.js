// ============================================
// MANUAL ACADEMIC + EVENT CALENDAR
// Forever tool | Per-date dropdown | All grades
// Landscape A4 DOC with guidelines per month
// ============================================

// ============================================================
// MASTER ACTIVITY LIBRARY (Grade group wise)
// ============================================================
const ACTIVITY_LIBRARY = {

    // ============================================================
    // GRADES 1–3
    // ============================================================
    '1-3': [
        { id: 'a13_phonics', type: 'academic', title: 'Phonics Drill', duration: '20 min', resources: 'Letter cards, sandpaper letters',
          steps: ['Review 2-3 letter sounds.', 'Show letter card; children make the sound.', 'Trace sandpaper letters with fingers.', 'Blend simple CVC words (cat, bat, sun).', 'Sing a phonics song.'] },
        { id: 'a13_sightwords', type: 'academic', title: 'Sight Word Bingo', duration: '25 min', resources: 'Bingo cards, counters',
          steps: ['Show 6 sight words on the board.', 'Give each child a bingo card.', 'Call out a word; children cover it.', 'First to complete a line shouts "Bingo!".', 'Review all words together.'] },
        { id: 'a13_reading', type: 'academic', title: 'Guided Reading Circle', duration: '30 min', resources: 'Leveled readers, pointer',
          steps: ['Group 4-5 children by level.', 'Introduce the book cover and pictures.', 'Children take turns reading a line.', 'Ask 2 comprehension questions.', 'Praise effort.'] },
        { id: 'a13_imla', type: 'academic', title: 'Urdu Imla (Dictation)', duration: '20 min', resources: 'Notebooks, word list',
          steps: ['Review 5 words from last week.', 'Say each word slowly, twice.', 'Children write in notebooks.', 'Check together on the board.', 'Reward correct spellings with a star.'] },
        { id: 'a13_haroof', type: 'academic', title: 'Haroof-e-Tahajji Joining', duration: '25 min', resources: 'Haroof chart, whiteboard',
          steps: ['Show 4 letters and their joined forms.', 'Demonstrate on the board.', 'Children copy in notebooks.', 'Call a letter; children show the joined form.', 'Play a matching game.'] },
        { id: 'a13_showtell', type: 'academic', title: 'Show and Tell', duration: '30 min', resources: 'Children bring a small object',
          steps: ['Each child brings one object from home.', 'One by one, they show it and say 2 sentences.', 'Class asks 1 question.', 'Teacher praises confidence.', 'Clap for each child.'] },
        { id: 'a13_nazm', type: 'academic', title: 'Nazm Recitation', duration: '20 min', resources: 'Printed nazm, audio',
          steps: ['Recite the nazm once with actions.', 'Children echo line by line.', 'Practise in pairs.', 'Volunteers recite individually.', 'Whole class recites together.'] },
        { id: 'a13_counting', type: 'academic', title: 'Hands-on Counting', duration: '25 min', resources: 'Blocks, beads, flashcards',
          steps: ['Show number cards 1-10.', 'Give each child 10 blocks.', 'Call a number; children count out blocks.', 'Practise simple addition (2+3).', 'Play "Show Me" game.'] },
        { id: 'a13_tables', type: 'academic', title: 'Times Tables Chant (2–5)', duration: '15 min', resources: 'Table chart',
          steps: ['Chant 2× table together with claps.', 'Repeat with 3×, 4×, 5×.', 'Children chant in pairs.', 'Quick quiz: "What is 3×2?".', 'Celebrate correct answers.'] },
        { id: 'a13_shapes', type: 'academic', title: 'Shape Hunt', duration: '30 min', resources: 'Shape cutouts, paper',
          steps: ['Show circle, square, triangle.', 'Walk around the classroom finding objects.', 'Children draw each shape they find.', 'Share: "I found a circle — a clock!".', 'Count shapes found.'] },
        { id: 'a13_measure', type: 'academic', title: 'Measurement with Ruler', duration: '25 min', resources: 'Rulers, pencils, erasers',
          steps: ['Show how to use a ruler.', 'Measure a pencil together.', 'Children measure 3 objects.', 'Record in notebook.', 'Compare longest and shortest.'] },
        { id: 'a13_clock', type: 'academic', title: 'Telling Time on Toy Clock', duration: '20 min', resources: 'Toy clocks, flashcards',
          steps: ['Show a toy clock; explain hour hand.', 'Set 3 o\'clock, 6 o\'clock.', 'Children set their clocks.', 'Play "Show Me 4 o\'clock".', 'Practise half-past.'] },
        { id: 'a13_nature', type: 'academic', title: 'Nature Walk', duration: '40 min', resources: 'Bags, magnifying glass',
          steps: ['Explain safety rules.', 'Walk slowly; look at plants and insects.', 'Collect 3 leaves.', 'Back in class, sort by colour.', 'Draw one leaf.'] },
        { id: 'a13_sinkfloat', type: 'academic', title: 'Sink or Float Experiment', duration: '30 min', resources: 'Bowl of water, objects',
          steps: ['Show 5 objects (coin, leaf, cork, stone, paper).', 'Predict: sink or float?', 'Test each one.', 'Record on the board.', 'Discuss why.'] },
        { id: 'a13_seeds', type: 'academic', title: 'Planting Seeds in Cotton', duration: '25 min', resources: 'Cotton, seeds, cups, water',
          steps: ['Show a seed.', 'Wet cotton; place in a cup.', 'Put seeds on cotton.', 'Label the cup with child\'s name.', 'Place near sunlight; water daily.'] },
        { id: 'a13_hygiene', type: 'academic', title: 'Hygiene Role-Play', duration: '25 min', resources: 'Soap, towel, pictures',
          steps: ['Discuss why we wash hands.', 'Demonstrate proper washing.', 'Children practise in pairs.', 'Sing a 20-second handwashing song.', 'Make a "Clean Hands" poster.'] },
        { id: 'a13_road', type: 'academic', title: 'Road Safety Role-Play', duration: '30 min', resources: 'Coloured paper (red/green), toy cars',
          steps: ['Explain red = stop, green = go.', 'Make a mini road on the floor.', 'Children act as pedestrians and cars.', 'Practise "Look left, look right, then cross".', 'Discuss crossing safely.'] },
        { id: 'a13_surah', type: 'academic', title: 'Surah Memorization', duration: '20 min', resources: 'Quran chart',
          steps: ['Recite the short Surah once.', 'Children repeat after teacher.', 'Repeat 3 times.', 'Individual recitation (2-3 children).', 'Praise all efforts.'] },
        { id: 'a13_dua', type: 'academic', title: 'Basic Duas Practice', duration: '15 min', resources: 'Dua chart',
          steps: ['Show the dua for eating.', 'Recite line by line.', 'Children repeat.', 'Practise in pairs.', 'Remind to use before snack.'] },
        { id: 'a13_moral', type: 'academic', title: 'Moral Story: Honesty', duration: '20 min', resources: 'Story book',
          steps: ['Show the story cover.', 'Read slowly with expressions.', 'Pause and ask: "Was he honest?".', 'Discuss why honesty matters.', 'Children share one example.'] },
        { id: 'a13_colouring', type: 'academic', title: 'Colouring Activity', duration: '30 min', resources: 'Colouring sheets, crayons',
          steps: ['Distribute a themed colouring sheet.', 'Demonstrate colouring inside lines.', 'Children colour freely.', 'Walk around and praise.', 'Display on the "Art Wall".'] },
        { id: 'a13_origami', type: 'academic', title: 'Paper Folding (Origami)', duration: '30 min', resources: 'Square papers',
          steps: ['Show a finished example (boat/plane).', 'Demonstrate step by step.', 'Children follow along.', 'Help those who need it.', 'Fly/float the finished piece.'] },
        { id: 'a13_clay', type: 'academic', title: 'Clay Modelling', duration: '30 min', resources: 'Clay/dough, mat',
          steps: ['Give each child a piece of clay.', 'Show a simple shape (ball, snake).', 'Children make their own.', 'Place finished items to dry.', 'Display later.'] },
        { id: 'a13_card', type: 'academic', title: 'Greeting Card Making', duration: '30 min', resources: 'Card paper, markers, glue',
          steps: ['Show a sample card.', 'Fold paper in half.', 'Children draw and write "Thank You".', 'Decorate with stickers/glitter.', 'Give to someone special.'] },
        { id: 'a13_handwriting', type: 'academic', title: 'Handwriting Practice', duration: '20 min', resources: 'Handwriting sheets, pencils',
          steps: ['Show correct pencil grip.', 'Trace 3 letters in the air.', 'Children trace worksheet.', 'Then write free-hand.', 'Praise best effort.'] },
        { id: 'a13_khushkhati', type: 'academic', title: 'Urdu Khushkhati', duration: '20 min', resources: 'Urdu handwriting sheets',
          steps: ['Show correct letter forms.', 'Trace one letter on the board.', 'Children trace worksheet.', 'Practise 2 letters.', 'Display best work.'] },
        { id: 'e13_independence', type: 'event', title: 'Independence Day', duration: '1.5 hours', resources: 'Flag, green/white paper, sweets',
          steps: ['Decorate classroom with green and white.', 'Flag hoisting assembly.', 'National anthem.', 'Children wave paper flags.', 'Paint a small flag.', 'Distribute sweets.'] },
        { id: 'e13_pakistan_day', type: 'event', title: 'Pakistan Day', duration: '1.5 hours', resources: 'Flag, audio, decorations',
          steps: ['Flag hoisting.', 'National anthem.', 'Story of Pakistan Day (2-3 sentences).', 'Milli Naghmay performance.', 'Distribute flags.'] },
        { id: 'e13_defence', type: 'event', title: 'Defence Day', duration: '1 hour', resources: 'Audio, flags, chart paper',
          steps: ['Assembly.', 'National anthem.', 'Story of Defence Day.', 'Children draw a soldier/flag.', 'Display drawings.'] },
        { id: 'e13_iqbal', type: 'event', title: 'Iqbal Day', duration: '1 hour', resources: 'Poetry chart, audio',
          steps: ['Assembly.', 'Read "Lab pe aati hai dua".', 'Children recite together.', 'Tell 2-3 facts about Iqbal.', 'Colour Iqbal picture.'] },
        { id: 'e13_kashmir', type: 'event', title: 'Kashmir Solidarity Day', duration: '45 min', resources: 'Chart paper, colours',
          steps: ['Assembly.', 'Explain Kashmir simply.', 'Colour a Kashmir flag.', 'Sing a national song.', 'Display.'] },
        { id: 'e13_quaid', type: 'event', title: 'Quaid-e-Azam Day', duration: '1 hour', resources: 'Quaid photo, chart, cake',
          steps: ['Assembly.', 'Simple stories about Quaid.', 'National anthem.', 'Symbolic cake cutting.', 'Display drawings.'] },
        { id: 'e13_naat', type: 'event', title: 'Naat Competition', duration: '1 hour', resources: 'Audio, prizes',
          steps: ['Announce competition.', 'Each child recites a short naat.', 'Judges score on voice/clarity.', 'Distribute prizes.', 'Group photo.'] },
        { id: 'e13_culture', type: 'event', title: 'Culture Day', duration: '2 hours', resources: 'Traditional dresses, food',
          steps: ['Children come in traditional dress.', 'Dress parade.', 'Folk music/dance.', 'Share traditional food.', 'Photo session.'] },
        { id: 'e13_sports', type: 'event', title: 'Annual Sports Day', duration: '3 hours', resources: 'Cones, medals, water',
          steps: ['Opening ceremony.', 'Sack race, spoon-lemon, musical chairs.', 'Tug-of-war (class vs class).', 'Prize distribution.', 'Group photo.'] },
        { id: 'e13_red_day', type: 'event', title: 'Red Colour Day', duration: '40 min', resources: 'Red objects, colouring sheet',
          steps: ['Children wear red.', 'Show red objects.', 'Find red items in class.', 'Colour an apple red.', 'Display on "Red Wall".'] },
        { id: 'e13_yellow_day', type: 'event', title: 'Yellow Colour Day', duration: '40 min', resources: 'Yellow objects, colouring sheet',
          steps: ['Children wear yellow.', 'Show yellow fruits.', 'Find yellow items.', 'Colour a sun yellow.', 'Display.'] },
        { id: 'e13_green_day', type: 'event', title: 'Green Colour Day', duration: '40 min', resources: 'Green objects, paint',
          steps: ['Children wear green.', 'Show green vegetables.', 'Leaf printing with green paint.', 'Display artwork.'] },
        { id: 'e13_health', type: 'event', title: 'Health & Hygiene Week', duration: '1 week (1 hr/day)', resources: 'Soap, toothbrush, posters',
          steps: ['Day 1: Handwashing demo.', 'Day 2: Dental hygiene.', 'Day 3: Healthy lunchbox.', 'Day 4: Clean classroom drive.', 'Day 5: Poster competition.'] },
        { id: 'e13_book', type: 'event', title: 'Book Week', duration: '1 week (1 hr/day)', resources: 'Books, costumes',
          steps: ['Day 1: Read-aloud by teacher.', 'Day 2: Character dress-up.', 'Day 3: Puppet show.', 'Day 4: Story retelling.', 'Day 5: Bookmark making.'] },
        { id: 'e13_funfair', type: 'event', title: 'Annual Funfair', duration: '3 hours', resources: 'Stalls, face paint',
          steps: ['Set up game stalls.', 'Face painting corner.', 'Art exhibition.', 'Snack stall.', 'Parent volunteers help.'] },
        { id: 'e13_spring', type: 'event', title: 'Spring / Flower Day', duration: '1 hour', resources: 'Saplings, flowers',
          steps: ['Plant a sapling in the school garden.', 'Flower-themed fancy dress.', 'Sing a spring song.', 'Photo with flowers.', 'Water plants daily.'] },
        { id: 'e13_ramadan', type: 'event', title: 'Ramadan Charity Drive', duration: '1 week', resources: 'Collection box, food items',
          steps: ['Explain Ramadan.', 'Collect food/gifts.', 'Pack Ramadan bags.', 'Distribute to helpers/needy.', 'Thank-you circle.'] },
        { id: 'e13_eid', type: 'event', title: 'Eid Card Making', duration: '40 min', resources: 'Cards, glitter, markers',
          steps: ['Show a sample card.', 'Fold paper.', 'Draw Eid Mubarak.', 'Add glitter.', 'Give to family.'] },
        { id: 'e13_milad', type: 'event', title: 'Eid Milad-un-Nabi', duration: '1.5 hours', resources: 'Audio, naat books',
          steps: ['Assembly.', 'Durood recitation.', 'Naat competition.', 'Story of the Prophet ﷺ.', 'Distribute sweets.'] },
        { id: 'as13_worksheet', type: 'academic', title: 'Weekly Worksheet', duration: '30 min', resources: 'Worksheet, pencils',
          steps: ['Distribute worksheet.', 'Explain each part.', 'Children work independently.', 'Collect and review.', 'Give stars for effort.'] },
        { id: 'as13_oral', type: 'academic', title: 'Oral Reading Assessment', duration: '10 min per child', resources: 'Reading passage',
          steps: ['Call one child at a time.', 'Child reads a short passage.', 'Note fluency and errors.', 'Give encouraging feedback.', 'Record on a simple sheet.'] },
        { id: 'as13_ptm', type: 'academic', title: 'Parent-Teacher Meeting', duration: '3 hours', resources: 'Portfolios, reports',
          steps: ['Send invites 3 days before.', 'Prepare each child\'s portfolio.', 'Discuss progress with parents.', 'Note any concerns.', 'Agree on next steps.'] }
    ],

    // ============================================================
    // GRADES 4–6
    // ============================================================
    '4-6': [
        { id: 'a46_storywriting', type: 'academic', title: 'Creative Story Writing', duration: '45 min', resources: 'Notebooks, prompt cards',
          steps: ['Show a picture prompt.', 'Brainstorm characters and setting.', 'Outline: beginning, middle, end.', 'Children write first draft.', 'Peer review with checklist.'] },
        { id: 'a46_paragraph', type: 'academic', title: 'Paragraph Composition', duration: '40 min', resources: 'Notebooks',
          steps: ['Show a model paragraph.', 'Explain topic sentence and supporting details.', 'Children write on a given topic.', 'Share with a partner.', 'Teacher gives feedback.'] },
        { id: 'a46_grammar', type: 'academic', title: 'Grammar Drill', duration: '30 min', resources: 'Worksheets, chart',
          steps: ['Review parts of speech.', 'Examples on board.', 'Worksheet: identify.', 'Peer-check answers.', 'Quick quiz.'] },
        { id: 'a46_bookreview', type: 'academic', title: 'Book Review', duration: '45 min', resources: 'Library books, notebook',
          steps: ['Show a sample review.', 'Children choose a book.', 'Write: title, author, summary, rating.', 'Share one review.', 'Display on the "Review Wall".'] },
        { id: 'a46_readingcomp', type: 'academic', title: 'Reading Comprehension', duration: '40 min', resources: 'Passage, questions',
          steps: ['Distribute passage.', 'Silent reading (10 min).', 'Answer comprehension questions.', 'Discuss answers in pairs.', 'Review vocabulary.'] },
        { id: 'a46_mentalmath', type: 'academic', title: 'Mental Math Challenge', duration: '20 min', resources: 'Flashcards',
          steps: ['Show flashcards rapidly.', 'Children shout answers.', 'Mix addition, subtraction, multiplication.', 'Award points.', 'Celebrate top scorers.'] },
        { id: 'a46_geometry', type: 'academic', title: 'Geometry Workshop', duration: '45 min', resources: 'Protractor, ruler, compass',
          steps: ['Show how to use protractor.', 'Measure given angles.', 'Draw 3 angles.', 'Identify shapes by sides.', 'Worksheet.'] },
        { id: 'a46_fraction', type: 'academic', title: 'Fraction Games', duration: '35 min', resources: 'Fraction circles, cards',
          steps: ['Show 1/2, 1/4, 1/3.', 'Compare using circles.', 'Match game: fraction to picture.', 'Quick quiz.', 'Real-life examples (pizza).'] },
        { id: 'a46_wordproblems', type: 'academic', title: 'Word Problem Solving', duration: '40 min', resources: 'Worksheet',
          steps: ['Read a problem aloud.', 'Identify key numbers.', 'Draw a diagram.', 'Solve step-by-step.', 'Children try 3 problems.'] },
        { id: 'a46_lab', type: 'academic', title: 'Simple Science Lab', duration: '45 min', resources: 'Magnets, water, cups',
          steps: ['Explain the concept (magnetism/matter).', 'Demonstrate the experiment.', 'Small groups perform.', 'Record observations.', 'Discuss results.'] },
        { id: 'a46_herbarium', type: 'academic', title: 'Leaf Herbarium Project', duration: '1 week', resources: 'Leaves, tape, notebook',
          steps: ['Collect 5 leaves.', 'Press between pages for 3 days.', 'Stick in notebook.', 'Label each leaf.', 'Present to class.'] },
        { id: 'a46_model', type: 'academic', title: 'Model Making (Solar System)', duration: '1 week', resources: 'Balloons, paint, sticks',
          steps: ['Group assignment.', 'Assign one planet per group.', 'Build model.', 'Label planets.', 'Present on display day.'] },
        { id: 'a46_mapreading', type: 'academic', title: 'Map Reading of Pakistan', duration: '40 min', resources: 'Pakistan map, worksheet',
          steps: ['Show Pakistan map.', 'Point out provinces.', 'Trace rivers.', 'Identify neighbours.', 'Worksheet: label map.'] },
        { id: 'a46_timeline', type: 'academic', title: 'Timeline of Historical Events', duration: '45 min', resources: 'Chart paper, markers',
          steps: ['List 5 key events.', 'Order chronologically.', 'Make a timeline chart.', 'Add pictures.', 'Present.'] },
        { id: 'a46_nazra', type: 'academic', title: 'Nazra Quran with Translation', duration: '30 min', resources: 'Quran, translation',
          steps: ['Recite selected verses.', 'Read translation.', 'Explain the meaning.', 'Q&A.', 'Memorize one verse.'] },
        { id: 'a46_typing', type: 'academic', title: 'Typing Speed Drill', duration: '30 min', resources: 'Computers, typing software',
          steps: ['Show home-row keys.', 'Practise 5 minutes.', 'Speed test (1 minute).', 'Record results.', 'Repeat for improvement.'] },
        { id: 'a46_paint', type: 'academic', title: 'MS Paint Activity', duration: '40 min', resources: 'Computers',
          steps: ['Show basic tools.', 'Draw a simple picture.', 'Save the file.', 'Print if possible.', 'Display printed work.'] },
        { id: 'a46_safeinternet', type: 'academic', title: 'Safe Internet Awareness', duration: '30 min', resources: 'Posters, projector',
          steps: ['Discuss do\'s and don\'ts.', 'Show a short video.', 'Role-play scenarios.', 'Make a poster.', 'Display.'] },
        { id: 'e46_spelling', type: 'event', title: 'Spelling Bee', duration: '1.5 hours', resources: 'Word list, bell',
          steps: ['Divide into houses/teams.', 'Round 1: simple words.', 'Round 2: harder words.', 'Round 3: tie-breaker.', 'Award winner.'] },
        { id: 'e46_quiz', type: 'event', title: 'Quiz Competition', duration: '1.5 hours', resources: 'Buzzer, questions',
          steps: ['Form teams of 3.', 'Round 1: General Knowledge.', 'Round 2: Pakistan Studies.', 'Round 3: Rapid fire.', 'Award trophy.'] },
        { id: 'e46_sciencefair', type: 'event', title: 'Science & Art Exhibition', duration: '2-3 hours', resources: 'Projects, tables',
          steps: ['Students build models at home.', 'Set up display tables.', 'Invite parents.', 'Each student presents.', 'Award best project.'] },
        { id: 'e46_independence', type: 'event', title: 'Independence Day', duration: '1.5 hours', resources: 'Flag, audio, decorations',
          steps: ['Flag hoisting.', 'National anthem.', 'Speeches (Taqreeri Muqabla).', 'Patriotic tableaus.', 'Distribute sweets.'] },
        { id: 'e46_defence', type: 'event', title: 'Defence Day', duration: '1 hour', resources: 'Audio, chart paper',
          steps: ['Assembly.', 'Speeches.', 'Tableau.', 'Poster-making contest.', 'Display.'] },
        { id: 'e46_iqbal', type: 'event', title: 'Iqbal Day', duration: '1 hour', resources: 'Poetry book',
          steps: ['Assembly.', 'Poetry recitation.', 'Speech on Iqbal\'s message.', 'Poster competition.', 'Display.'] },
        { id: 'e46_pakistan_day', type: 'event', title: 'Pakistan Day', duration: '1.5 hours', resources: 'Flag, audio',
          steps: ['Flag hoisting.', 'National anthem.', 'Speeches.', 'Tableau on Pakistan Movement.', 'Prize distribution.'] },
        { id: 'e46_sports', type: 'event', title: 'Sports & Athletics', duration: '3 hours', resources: 'Track, cones, medals',
          steps: ['Opening ceremony.', '100m sprint, relay.', 'Cricket/football basics.', 'Prize distribution.', 'Group photo.'] },
        { id: 'e46_scouts', type: 'event', title: 'Junior Scouts Camp', duration: '1 day', resources: 'Scout uniforms, tents',
          steps: ['Morning assembly.', 'Knot-tying practice.', 'First-aid basics.', 'Campfire songs.', 'Closing ceremony.'] },
        { id: 'e46_fieldtrip', type: 'event', title: 'Educational Field Trip', duration: '1 day', resources: 'Bus, permission slips',
          steps: ['Get parent permission.', 'Brief students on behaviour.', 'Visit museum/zoo/garden.', 'Worksheet during visit.', 'Discuss back in class.'] },
        { id: 'e46_urdu_week', type: 'event', title: 'Urdu Week', duration: '1 week', resources: 'Urdu charts, books',
          steps: ['Day 1: Urdu speech.', 'Day 2: Urdu calligraphy.', 'Day 3: Story telling.', 'Day 4: Role play.', 'Day 5: Quiz.'] },
        { id: 'e46_english_week', type: 'event', title: 'English Week', duration: '1 week', resources: 'English charts',
          steps: ['Day 1: Speech.', 'Day 2: Creative writing.', 'Day 3: Role play.', 'Day 4: Quiz.', 'Day 5: Spelling Bee.'] },
        { id: 'e46_science_week', type: 'event', title: 'Science Week', duration: '1 week', resources: 'Lab materials',
          steps: ['Day 1: Lab demo.', 'Day 2: Poster on scientists.', 'Day 3: Quiz.', 'Day 4: Science fair.', 'Day 5: Film/documentary.'] },
        { id: 'e46_naat', type: 'event', title: 'Naat & Qirat Competition', duration: '1.5 hours', resources: 'Audio, prizes',
          steps: ['Announce rules.', 'Qirat round.', 'Naat round.', 'Judges score.', 'Prize distribution.'] },
        { id: 'as46_term', type: 'academic', title: 'Term Exam', duration: '2 hours', resources: 'Question papers',
          steps: ['Seat students.', 'Distribute papers.', 'Read instructions.', 'Invigilate.', 'Collect and mark.'] },
        { id: 'as46_project', type: 'academic', title: 'Project Submission', duration: '1 week', resources: 'Project material',
          steps: ['Assign project topic.', 'Give rubric.', 'Check progress after 3 days.', 'Final submission.', 'Grade with rubric.'] },
        { id: 'as46_oral', type: 'academic', title: 'Oral Quiz', duration: '10 min per group', resources: 'Question cards',
          steps: ['Divide into groups.', 'Ask 5 questions.', 'Score participation.', 'Feedback.', 'Record.'] }
    ],

    // ============================================================
    // GRADES 7–8
    // ============================================================
    '7-8': [
        { id: 'a78_essay', type: 'academic', title: 'Essay Writing', duration: '45 min', resources: 'Notebooks',
          steps: ['Brainstorm ideas.', 'Outline structure.', 'Write draft.', 'Peer review.', 'Final submission.'] },
        { id: 'a78_letter', type: 'academic', title: 'Letter Writing (Formal/Informal)', duration: '40 min', resources: 'Notebooks',
          steps: ['Show a model letter.', 'Explain format.', 'Children write.', 'Peer check.', 'Teacher feedback.'] },
        { id: 'a78_tashreeh', type: 'academic', title: 'Urdu Tashreeh', duration: '40 min', resources: 'Poetry book',
          steps: ['Read the verse.', 'Explain difficult words.', 'Discuss meaning.', 'Write tashreeh.', 'Share.'] },
        { id: 'a78_discussion', type: 'academic', title: 'Group Discussion', duration: '35 min', resources: 'Topic cards',
          steps: ['Form groups of 4.', 'Give a topic.', '10 min discussion.', 'Each group presents.', 'Class votes.'] },
        { id: 'a78_algebra', type: 'academic', title: 'Algebraic Problem Solving', duration: '45 min', resources: 'Whiteboard, worksheet',
          steps: ['Review variables.', 'Solve a sample equation.', 'Children solve 5 problems.', 'Check answers.', 'Q&A.'] },
        { id: 'a78_data', type: 'academic', title: 'Data Handling (Graphs)', duration: '40 min', resources: 'Graph paper, data sets',
          steps: ['Show bar graph.', 'Children collect data.', 'Draw graphs.', 'Interpret.', 'Present.'] },
        { id: 'a78_geometry', type: 'academic', title: 'Geometry Proof Introduction', duration: '45 min', resources: 'Compass, protractor',
          steps: ['Explain proof structure.', 'Show a simple proof.', 'Children complete a proof.', 'Peer check.', 'Discuss.'] },
        { id: 'a78_physics_lab', type: 'academic', title: 'Physics Lab: Density', duration: '45 min', resources: 'Beaker, water, objects',
          steps: ['Explain density.', 'Measure mass and volume.', 'Calculate density.', 'Record results.', 'Discuss.'] },
        { id: 'a78_chem_lab', type: 'academic', title: 'Chemistry Lab: Indicators', duration: '45 min', resources: 'Litmus, samples',
          steps: ['Explain acids and bases.', 'Test samples with litmus.', 'Record colour change.', 'Classify.', 'Discuss.'] },
        { id: 'a78_bio_lab', type: 'academic', title: 'Biology Lab: Microscope', duration: '45 min', resources: 'Microscope, slides',
          steps: ['Show parts of microscope.', 'Prepare a slide.', 'Observe cells.', 'Draw what you see.', 'Label.'] },
        { id: 'a78_sciencefair', type: 'academic', title: 'Science Fair Research Poster', duration: '1 week', resources: 'Poster, printer',
          steps: ['Choose a question.', 'Research.', 'Design poster.', 'Present at fair.', 'Peer feedback.'] },
        { id: 'a78_scratch', type: 'academic', title: 'Intro Coding (Scratch)', duration: '45 min', resources: 'Computers, Scratch',
          steps: ['Show Scratch interface.', 'Create a sprite.', 'Make it move.', 'Add sound.', 'Save and share.'] },
        { id: 'a78_html', type: 'academic', title: 'Basic HTML', duration: '45 min', resources: 'Computers',
          steps: ['Show basic tags.', 'Children write first HTML page.', 'Preview in browser.', 'Add headings and images.', 'Save file.'] },
        { id: 'a78_powerpoint', type: 'academic', title: 'PowerPoint Presentation', duration: '45 min', resources: 'Computers, PowerPoint',
          steps: ['Show a sample.', 'Children choose topic.', 'Create 4 slides.', 'Add images.', 'Present.'] },
        { id: 'a78_pakmovement', type: 'academic', title: 'Pakistan Movement Research', duration: '1 week', resources: 'Library, internet',
          steps: ['Assign topic.', 'Research.', 'Write report.', 'Present.', 'Teacher feedback.'] },
        { id: 'a78_civic', type: 'academic', title: 'Civic Responsibility Project', duration: '2 weeks', resources: 'Project plan',
          steps: ['Identify a community issue.', 'Plan a solution.', 'Implement (small scale).', 'Document.', 'Present.'] },
        { id: 'a78_tajweed', type: 'academic', title: 'Tajweed Practice', duration: '30 min', resources: 'Quran',
          steps: ['Explain a tajweed rule.', 'Demonstrate.', 'Children practise.', 'Individual recitation.', 'Feedback.'] },
        { id: 'a78_hadith', type: 'academic', title: 'Hadith Memorization', duration: '20 min', resources: 'Hadith chart',
          steps: ['Read a short hadith.', 'Explain meaning.', 'Children memorize.', 'Recite individually.', 'Discuss application.'] },
        { id: 'e78_debate', type: 'event', title: 'Bilingual Debate', duration: '2 hours', resources: 'Topic list, buzzer',
          steps: ['Announce topics.', 'Form teams.', 'Round 1: English.', 'Round 2: Urdu.', 'Judges decide.'] },
        { id: 'e78_declamation', type: 'event', title: 'Declamation Contest', duration: '1.5 hours', resources: 'Topics, timer',
          steps: ['Give a topic.', '10 min preparation.', 'Each speaker 3 min.', 'Judges score.', 'Prize distribution.'] },
        { id: 'e78_stem', type: 'event', title: 'STEM / Robotics Competition', duration: '1 day', resources: 'Kits, motors',
          steps: ['Build a motorized model.', 'Test run.', 'Present design.', 'Judging.', 'Awards.'] },
        { id: 'e78_bridge', type: 'event', title: 'Bridge Building Challenge', duration: '2 hours', resources: 'Sticks, glue, weights',
          steps: ['Explain rules.', 'Build a bridge.', 'Test with weights.', 'Record load.', 'Award strongest.'] },
        { id: 'e78_math_olympiad', type: 'event', title: 'Math Olympiad', duration: '1.5 hours', resources: 'Question paper',
          steps: ['Distribute paper.', 'Solve 10 problems.', 'Score.', 'Award top 3.', 'Certificate.'] },
        { id: 'e78_tree', type: 'event', title: 'Tree Plantation Drive', duration: '2 hours', resources: 'Saplings, tools',
          steps: ['Explain importance.', 'Dig pits.', 'Plant saplings.', 'Water.', 'Adopt-a-plant.'] },
        { id: 'e78_clean', type: 'event', title: 'Campus Cleanliness Drive', duration: '2 hours', resources: 'Brooms, bags',
          steps: ['Divide areas.', 'Collect waste.', 'Sort recyclables.', 'Dispose properly.', 'Reflect.'] },
        { id: 'e78_charity', type: 'event', title: 'Ramadan Charity Drive', duration: '1 week', resources: 'Collection box',
          steps: ['Explain Ramadan.', 'Collect donations.', 'Pack bags.', 'Distribute.', 'Thank-you.'] },
        { id: 'e78_sports', type: 'event', title: 'Annual Sports Gala', duration: '1 day', resources: 'Sports equipment',
          steps: ['Inter-house cricket.', 'Football/badminton.', 'Athletics.', 'Prize distribution.', 'Group photo.'] },
        { id: 'e78_cultural', type: 'event', title: 'Cultural & Literary Week', duration: '1 week', resources: 'Stage, costumes',
          steps: ['Day 1: Bait Bazi.', 'Day 2: Drama.', 'Day 3: Regional culture.', 'Day 4: Mushaira.', 'Day 5: Awards.'] },
        { id: 'e78_mun', type: 'event', title: 'Model UN (MUN)', duration: '1 day', resources: 'Placards, gavels',
          steps: ['Assign countries.', 'Research.', 'Debate in committee.', 'Resolutions.', 'Awards.'] },
        { id: 'e78_naat', type: 'event', title: 'Naat & Qirat Competition', duration: '1.5 hours', resources: 'Audio, prizes',
          steps: ['Announce rules.', 'Qirat round.', 'Naat round.', 'Judges score.', 'Prizes.'] },
        { id: 'e78_independence', type: 'event', title: 'Independence Day', duration: '1.5 hours', resources: 'Flag, audio',
          steps: ['Flag hoisting.', 'Anthem.', 'Speeches.', 'Tableau.', 'Sweets.'] },
        { id: 'e78_pakistan_day', type: 'event', title: 'Pakistan Day', duration: '1.5 hours', resources: 'Flag, audio',
          steps: ['Flag hoisting.', 'Anthem.', 'Speeches.', 'Tableau.', 'Prizes.'] },
        { id: 'as78_midterm', type: 'academic', title: 'Mid-Term Exams', duration: '1 week', resources: 'Papers',
          steps: ['Prepare timetable.', 'Distribute papers.', 'Invigilate.', 'Mark.', 'Announce results.'] },
        { id: 'as78_lab', type: 'academic', title: 'Lab File Submission', duration: '1 week', resources: 'Lab notebooks',
          steps: ['Explain file format.', 'Submit experiments.', 'Check completeness.', 'Grade.', 'Feedback.'] },
        { id: 'as78_research', type: 'academic', title: 'Research Assignment', duration: '2 weeks', resources: 'Library, internet',
          steps: ['Assign topic.', 'Give rubric.', 'Check progress.', 'Submit.', 'Present.'] }
    ],

    // ============================================================
    // GRADES 9–10
    // ============================================================
    '9-10': [
        { id: 'a910_practical', type: 'academic', title: 'Board Practical Lab', duration: '1 hour', resources: 'Lab equipment, journal',
          steps: ['Read the experiment.', 'Follow procedure.', 'Record observations.', 'Write conclusion.', 'Get journal signed.'] },
        { id: 'a910_pastpapers', type: 'academic', title: 'Past Paper Solving Workshop', duration: '1 hour', resources: 'Past papers',
          steps: ['Distribute past papers.', 'Solve in timed conditions.', 'Self-check.', 'Discuss tricky questions.', 'Record weak areas.'] },
        { id: 'a910_mock', type: 'academic', title: 'Timed Mock Board Exam', duration: '3 hours', resources: 'Mock papers',
          steps: ['Set up exam hall.', 'Distribute papers.', 'Time strictly.', 'Collect.', 'Mark with rubric.'] },
        { id: 'a910_peer', type: 'academic', title: 'Peer-Tutoring Study Group', duration: '1 hour', resources: 'Notes, whiteboard',
          steps: ['Form groups of 4.', 'Each student teaches one topic.', 'Q&A.', 'Summarize key points.', 'Share notes.'] },
        { id: 'a910_essay', type: 'academic', title: 'Analytical Essay', duration: '1 hour', resources: 'Notebooks',
          steps: ['Give a thesis statement.', 'Outline arguments.', 'Write draft.', 'Peer review.', 'Final submission.'] },
        { id: 'a910_precis', type: 'academic', title: 'Precis Writing', duration: '45 min', resources: 'Passage, notebook',
          steps: ['Read passage.', 'Identify main idea.', 'Write precis (1/3 length).', 'Peer check.', 'Teacher feedback.'] },
        { id: 'a910_translation', type: 'academic', title: 'Translation Exercise', duration: '40 min', resources: 'Passage',
          steps: ['Read passage.', 'Translate sentence by sentence.', 'Check grammar.', 'Peer review.', 'Discuss.'] },
        { id: 'a910_pak_studies', type: 'academic', title: 'Pakistan Studies Source Analysis', duration: '50 min', resources: 'Sources, worksheet',
          steps: ['Distribute sources.', 'Analyze origin, purpose, value.', 'Answer questions.', 'Group discussion.', 'Write analysis.'] },
        { id: 'a910_cpp', type: 'academic', title: 'C++ Programming', duration: '1 hour', resources: 'Computers, compiler',
          steps: ['Explain syntax.', 'Write a simple program.', 'Compile and run.', 'Debug errors.', 'Extend program.'] },
        { id: 'a910_python', type: 'academic', title: 'Python Basics', duration: '1 hour', resources: 'Computers, Python',
          steps: ['Show print() and variables.', 'Write a calculator program.', 'Test.', 'Extend with functions.', 'Save.'] },
        { id: 'a910_html', type: 'academic', title: 'HTML/CSS Project', duration: '1 hour', resources: 'Computers',
          steps: ['Show a sample page.', 'Write HTML structure.', 'Add CSS styling.', 'Preview.', 'Submit.'] },
        { id: 'a910_research', type: 'academic', title: 'Digital Research Project', duration: '1 week', resources: 'Internet, library',
          steps: ['Choose topic.', 'Research sources.', 'Write report.', 'Create presentation.', 'Present.'] },
        { id: 'e910_council', type: 'event', title: 'Student Council Installation', duration: '2 hours', resources: 'Badges, oath',
          steps: ['Elect council members.', 'Prepare oath.', 'Installation ceremony.', 'Badges distribution.', 'Photo.'] },
        { id: 'e910_mun', type: 'event', title: 'Model UN (MUN)', duration: '1 day', resources: 'Placards, gavels',
          steps: ['Assign countries.', 'Research.', 'Committee debate.', 'Resolutions.', 'Awards.'] },
        { id: 'e910_youth', type: 'event', title: 'Youth Parliament', duration: '1 day', resources: 'Mock parliament setup',
          steps: ['Assign roles.', 'Debate bills.', 'Vote.', 'Reflect.', 'Awards.'] },
        { id: 'e910_career', type: 'event', title: 'Career Counseling Seminar', duration: '2 hours', resources: 'Guest speaker, projector',
          steps: ['Invite a professional.', 'Talk on career paths.', 'Q&A.', 'Aptitude test.', 'One-on-one counseling.'] },
        { id: 'e910_university', type: 'event', title: 'University Fair', duration: '3 hours', resources: 'Stalls, brochures',
          steps: ['Invite universities.', 'Set up stalls.', 'Students visit.', 'Collect brochures.', 'Reflect.'] },
        { id: 'e910_interschool', type: 'event', title: 'Inter-School Competitions', duration: '1 day', resources: 'Team kits',
          steps: ['Register teams.', 'Compete in sports/quizzes.', 'Represent school.', 'Prize distribution.', 'Photo.'] },
        { id: 'e910_qirat', type: 'event', title: 'Qirat & Naat Contest', duration: '1.5 hours', resources: 'Audio, prizes',
          steps: ['Announce rules.', 'Qirat round.', 'Naat round.', 'Judges score.', 'Prizes.'] },
        { id: 'e910_science', type: 'event', title: 'Science Olympiad', duration: '2 hours', resources: 'Question papers',
          steps: ['Register participants.', 'Written test.', 'Practical round.', 'Score.', 'Award.'] },
        { id: 'e910_sports', type: 'event', title: 'Inter-School Sports', duration: '1 day', resources: 'Sports kit',
          steps: ['Register.', 'Compete.', 'Cheer squad.', 'Prize.', 'Photo.'] },
        { id: 'e910_farewell', type: 'event', title: 'Farewell Ceremony (Grade 10)', duration: '3 hours', resources: 'Decorations, gifts',
          steps: ['Grade 9 organizes.', 'Welcome speeches.', 'Titles and gifts.', 'Dinner.', 'Group photo.'] },
        { id: 'e910_graduation', type: 'event', title: 'Graduation & Prize Distribution', duration: '3 hours', resources: 'Certificates, gowns',
          steps: ['Welcome address.', 'Chief guest speech.', 'Certificates.', 'Prizes.', 'Group photo.'] },
        { id: 'as910_sendup', type: 'academic', title: 'Send-Up Exams', duration: '2 weeks', resources: 'Papers, timetable',
          steps: ['Prepare timetable.', 'Set up exam hall.', 'Invigilate.', 'Mark.', 'Announce results.'] },
        { id: 'as910_practical', type: 'academic', title: 'Practical Notebook Submission', duration: '1 week', resources: 'Notebooks',
          steps: ['Explain format.', 'Submit experiments.', 'Check completeness.', 'Grade.', 'Feedback.'] },
        { id: 'as910_mock', type: 'academic', title: 'Board Mock Exam', duration: '3 hours', resources: 'Mock papers',
          steps: ['Set up hall.', 'Strict timing.', 'Collect.', 'Mark with rubric.', 'Feedback.'] }
    ]
};

// ============================================================
// STATE
// ============================================================
let currentState = {
    grade: '1-3',
    month: 8,
    year: 2026,
    schoolType: 'Government',
    selections: {}
};

// ============================================================
// DOM
// ============================================================
const els = {
    gradeSelect: document.getElementById('gradeSelect'),
    monthSelect: document.getElementById('monthSelect'),
    yearInput: document.getElementById('yearInput'),
    schoolTypeSelect: document.getElementById('schoolTypeSelect'),
    generateBtn: document.getElementById('generateBtn'),
    calendarContainer: document.getElementById('calendarContainer'),
    guidelineEmpty: document.getElementById('guidelineEmpty'),
    guidelineContent: document.getElementById('guidelineContent'),
    printBtn: document.getElementById('printBtn'),
    pdfBtn: document.getElementById('pdfBtn'),
    docBtn: document.getElementById('docBtn')
};

// ============================================================
// HELPERS
// ============================================================
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const DAYS = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

function iso(y, m, d) { return `${y}-${String(m).padStart(2,'0')}-${String(d).padStart(2,'0')}`; }

function getActivityById(id) {
    const lib = ACTIVITY_LIBRARY[currentState.grade] || [];
    return lib.find(a => a.id === id);
}

// ============================================================
// RENDER MONTH
// ============================================================
function renderMonth() {
    const { grade, month, year, schoolType, selections } = currentState;
    const firstDay = new Date(year, month - 1, 1);
    const lastDay = new Date(year, month, 0);
    const daysInMonth = lastDay.getDate();
    const startWeekday = firstDay.getDay();
    const library = ACTIVITY_LIBRARY[grade] || [];

    const academicOpts = library.filter(a => a.type === 'academic')
        .map(a => `<option value="${a.id}">${a.title}</option>`).join('');
    const eventOpts = library.filter(a => a.type === 'event')
        .map(a => `<option value="${a.id}">${a.title}</option>`).join('');
    const optionsHtml = `<option value="">— None —</option>
        <optgroup label="Academic">${academicOpts}</optgroup>
        <optgroup label="Events">${eventOpts}</optgroup>`;

    let html = `<div class="month-page">`;
    html += `<div class="month-header">
        <h2>${MONTHS[month-1]} ${year}</h2>
        <div class="school-info">Grades ${grade} · ${schoolType}</div>
    </div>`;
    html += `<div class="cal-grid">`;
    DAYS.forEach(d => { html += `<div class="cal-day-name">${d}</div>`; });
    for (let i = 0; i < startWeekday; i++) { html += `<div class="cal-cell empty"></div>`; }

    for (let d = 1; d <= daysInMonth; d++) {
        const dateStr = iso(year, month, d);
        const dayOfWeek = new Date(year, month-1, d).getDay();
        const selectedId = selections[dateStr] || '';
        const selectedAct = selectedId ? getActivityById(selectedId) : null;
        const isSunday = dayOfWeek === 0;

        let cls = 'cal-cell';
        if (isSunday) cls += ' sunday';

        html += `<div class="${cls}">`;
        html += `<span class="date-num">${d}</span>`;
        const ddCls = selectedAct ? ` ${selectedAct.type}` : '';
        html += `<select class="date-select${ddCls}" data-date="${dateStr}" onchange="onSelectActivity('${dateStr}', this.value)">${optionsHtml}</select>`;
        if (selectedAct) {
            html += `<div class="chip-list">
                <span class="event-chip ${selectedAct.type}" onclick="showGuideline('${selectedId}')" title="${selectedAct.title}">${selectedAct.title}</span>
            </div>`;
        }
        html += `</div>`;
    }
    html += `</div></div>`;
    els.calendarContainer.innerHTML = html;

    document.querySelectorAll('.date-select').forEach(sel => {
        const dateKey = sel.dataset.date;
        if (selections[dateKey]) sel.value = selections[dateKey];
    });
}

// ============================================================
// ON SELECT
// ============================================================
window.onSelectActivity = function(dateStr, activityId) {
    if (!activityId) {
        delete currentState.selections[dateStr];
    } else {
        currentState.selections[dateStr] = activityId;
    }
    renderMonth();
    if (activityId) showGuideline(activityId);
};

// ============================================================
// SHOW GUIDELINE (screen sidebar)
// ============================================================
window.showGuideline = function(activityId) {
    const act = getActivityById(activityId);
    if (!act) return;
    const isEvent = act.type === 'event';
    const badgeLabel = isEvent ? 'Event / Celebration' : 'Academic Activity';
    els.guidelineEmpty.style.display = 'none';
    els.guidelineContent.style.display = 'block';
    els.guidelineContent.innerHTML = `
        <div class="guidelines-card">
            <h4>${act.title}</h4>
            <div class="subtitle">${badgeLabel}</div>
            <div class="guideline-meta">
                <span class="meta-badge type">${badgeLabel}</span>
                <span class="meta-badge duration"><i class="fas fa-clock"></i> ${act.duration}</span>
                <span class="meta-badge resources"><i class="fas fa-box"></i> ${act.resources}</span>
            </div>
            <h4 style="font-size:0.8rem;margin:10px 0 6px;">Implementation Steps</h4>
            <ol class="guideline-steps">
                ${act.steps.map(s => `<li class="${isEvent ? 'event-step' : ''}">${s}</li>`).join('')}
            </ol>
        </div>
    `;
};

// ============================================================
// GENERATE
// ============================================================
function generate() {
    const newGrade = els.gradeSelect.value;
    if (newGrade !== currentState.grade) currentState.selections = {};
    currentState.grade = newGrade;
    currentState.month = parseInt(els.monthSelect.value);
    currentState.year = parseInt(els.yearInput.value);
    currentState.schoolType = els.schoolTypeSelect.value;
    renderMonth();
    els.guidelineEmpty.style.display = 'block';
    els.guidelineContent.style.display = 'none';
}

// ============================================================
// PRINT
// ============================================================
function printCalendar() { window.print(); }
function savePDF() { window.print(); }

// ============================================================
// DOWNLOAD DOC — Each month on ONE page (Landscape, colorful)
// Calendar grid + that month's guidelines on the same page
// ============================================================
function downloadDOC() {
    const { grade, schoolType } = currentState;

    // Determine which months to include: all months that have at least one selection
    const selectedMonths = new Set();
    Object.keys(currentState.selections).forEach(dateStr => {
        const [y, m] = dateStr.split('-').map(Number);
        selectedMonths.add(`${y}-${String(m).padStart(2,'0')}`);
    });

    // If no selections at all, fall back to current month
    if (selectedMonths.size === 0) {
        selectedMonths.add(`${currentState.year}-${String(currentState.month).padStart(2,'0')}`);
    }

    // Build one page per month
    let pagesHtml = '';

    Array.from(selectedMonths).sort().forEach(monthKey => {
        const [year, month] = monthKey.split('-').map(Number);
        const monthName = MONTHS[month-1];

        // ---- Build calendar grid ----
        const firstDay = new Date(year, month - 1, 1);
        const lastDay = new Date(year, month, 0);
        const daysInMonth = lastDay.getDate();
        const startWeekday = firstDay.getDay();

        let rowsHtml = '';
        let dayCounter = 1;
        const totalCells = startWeekday + daysInMonth;
        const totalRows = Math.ceil(totalCells / 7);

        for (let r = 0; r < totalRows; r++) {
            rowsHtml += '<tr>';
            for (let c = 0; c < 7; c++) {
                const cellIndex = r * 7 + c;
                if (cellIndex < startWeekday || dayCounter > daysInMonth) {
                    rowsHtml += '<td class="empty">&nbsp;</td>';
                } else {
                    const dateStr = iso(year, month, dayCounter);
                    const selId = currentState.selections[dateStr];
                    const act = selId ? getActivityById(selId) : null;
                    let inner = `<div class="date-num">${dayCounter}</div>`;
                    if (act) {
                        inner += `<div class="chip ${act.type}">${act.title}</div>`;
                    }
                    rowsHtml += `<td>${inner}</td>`;
                    dayCounter++;
                }
            }
            rowsHtml += '</tr>';
        }

        // ---- Collect this month's unique activities ----
        const monthUsedIds = [];
        Object.keys(currentState.selections).forEach(dateStr => {
            const [y, m] = dateStr.split('-').map(Number);
            if (y === year && m === month) {
                const id = currentState.selections[dateStr];
                if (id && !monthUsedIds.includes(id)) monthUsedIds.push(id);
            }
        });

        // ---- Build guidelines cards (2 columns for compact fit) ----
        let guidelinesHtml = '';
        if (monthUsedIds.length > 0) {
            let cardsHtml = '';
            monthUsedIds.forEach(id => {
                const act = getActivityById(id);
                if (!act) return;
                const isEvent = act.type === 'event';
                const badgeColor = isEvent ? '#AD1457' : '#0D47A1';
                const badgeBg = isEvent ? '#FCE4EC' : '#E3F2FD';
                const badgeLabel = isEvent ? 'Event' : 'Academic';
                const stepsHtml = act.steps.map((s, i) =>
                    `<div class="step"><span class="step-num">${i+1}</span><span class="step-text">${s}</span></div>`
                ).join('');
                cardsHtml += `
                    <div class="gl-card">
                        <div class="gl-card-head" style="background:${badgeBg};">
                            <div class="gl-card-title" style="color:${badgeColor};">${act.title}</div>
                            <div class="gl-card-badge" style="background:${badgeColor};color:#fff;">${badgeLabel}</div>
                        </div>
                        <div class="gl-card-meta">
                            <span><b>Duration:</b> ${act.duration}</span>
                        </div>
                        <div class="gl-card-meta">
                            <span><b>Resources:</b> ${act.resources}</span>
                        </div>
                        <div class="gl-steps">${stepsHtml}</div>
                    </div>
                `;
            });
            guidelinesHtml = `
                <div class="gl-section-title">📋 Implementation Guidelines for ${monthName} ${year}</div>
                <div class="gl-grid">${cardsHtml}</div>
            `;
        } else {
            guidelinesHtml = `<div class="gl-empty">No activities selected for this month.</div>`;
        }

        // ---- Assemble this month's page ----
        pagesHtml += `
            <div class="page">
                <div class="page-header">
                    <div class="page-header-left">
                        <div class="page-title">${monthName} ${year}</div>
                        <div class="page-subtitle">Grades ${grade} · ${schoolType} · Academic & Event Calendar</div>
                    </div>
                    <div class="page-header-right">
                        <div class="page-icon">📅</div>
                    </div>
                </div>

                <table class="cal-table">
                    <thead>
                        <tr>
                            <th class="sun">Sunday</th>
                            <th>Monday</th>
                            <th>Tuesday</th>
                            <th>Wednesday</th>
                            <th>Thursday</th>
                            <th>Friday</th>
                            <th class="sat">Saturday</th>
                        </tr>
                    </thead>
                    <tbody>${rowsHtml}</tbody>
                </table>

                ${guidelinesHtml}
            </div>
        `;
    });

    // ---- Assemble full document ----
    const docHtml = `
        <html xmlns:o="urn:schemas-microsoft-com:office:office"
              xmlns:w="urn:schemas-microsoft-com:office:word"
              xmlns="http://www.w3.org/TR/REC-html40">
        <head>
            <meta charset="UTF-8">
            <title>Academic Calendar - Grades ${grade}</title>
            <!--[if gte mso 9]>
            <xml>
                <w:WordDocument>
                    <w:View>Print</w:View>
                    <w:Zoom>100</w:Zoom>
                </w:WordDocument>
            </xml>
            <![endif]-->
            <style>
                @page { size: A4 landscape; margin: 0.7cm; }
                body { font-family: 'Segoe UI', Arial, sans-serif; margin: 0; color: #222; background: #fff; }
                .page { page-break-after: always; padding: 0; }
                .page:last-child { page-break-after: auto; }

                /* Header */
                .page-header {
                    display: flex; justify-content: space-between; align-items: center;
                    background: linear-gradient(135deg, #1976D2 0%, #0D47A1 100%);
                    color: #fff; padding: 10px 18px; border-radius: 8px;
                    margin-bottom: 10px;
                    -webkit-print-color-adjust: exact; print-color-adjust: exact;
                }
                .page-title { font-size: 18pt; font-weight: 700; margin: 0; }
                .page-subtitle { font-size: 9pt; opacity: 0.9; margin-top: 2px; }
                .page-icon { font-size: 26pt; }

                /* Calendar table */
                .cal-table {
                    width: 100%; border-collapse: collapse; table-layout: fixed;
                    margin-bottom: 12px;
                }
                .cal-table th {
                    background: #1976D2; color: #fff; padding: 6px 4px;
                    font-size: 9pt; text-align: center;
                    border: 1px solid #0D47A1;
                    -webkit-print-color-adjust: exact; print-color-adjust: exact;
                }
                .cal-table th.sun { background: #C62828; border-color: #8E0000; }
                .cal-table th.sat { background: #455A64; border-color: #263238; }
                .cal-table td {
                    border: 1px solid #B0BEC5; padding: 4px;
                    vertical-align: top; height: 52px; font-size: 9pt;
                }
                .cal-table td.empty { background: #ECEFF1; }
                .cal-table .date-num {
                    font-weight: 700; font-size: 10pt; color: #263238;
                }
                .cal-table .chip {
                    display: inline-block; padding: 1px 5px; border-radius: 3px;
                    margin-top: 2px; font-size: 7.5pt; font-weight: 600;
                    white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
                    max-width: 100%;
                }
                .cal-table .chip.academic {
                    background: #E3F2FD; color: #0D47A1;
                    border-left: 3px solid #1976D2;
                }
                .cal-table .chip.event {
                    background: #FCE4EC; color: #AD1457;
                    border-left: 3px solid #E91E63;
                }

                /* Guidelines */
                .gl-section-title {
                    font-size: 11pt; font-weight: 700; color: #0D47A1;
                    margin: 6px 0 8px; padding: 4px 8px;
                    background: #E3F2FD; border-left: 4px solid #1976D2;
                }
                .gl-grid {
                    display: grid; grid-template-columns: 1fr 1fr;
                    gap: 6px;
                }
                .gl-card {
                    border: 1px solid #B0BEC5; border-radius: 5px;
                    overflow: hidden; page-break-inside: avoid;
                    background: #fff;
                }
                .gl-card-head {
                    display: flex; justify-content: space-between; align-items: center;
                    padding: 5px 8px; border-bottom: 1px solid #E0E0E0;
                    -webkit-print-color-adjust: exact; print-color-adjust: exact;
                }
                .gl-card-title {
                    font-size: 9pt; font-weight: 700; flex: 1;
                }
                .gl-card-badge {
                    font-size: 6.5pt; font-weight: 700; padding: 1px 6px;
                    border-radius: 8px; text-transform: uppercase; letter-spacing: 0.5px;
                    -webkit-print-color-adjust: exact; print-color-adjust: exact;
                }
                .gl-card-meta {
                    padding: 2px 8px; font-size: 7.5pt; color: #555;
                    border-bottom: 1px dotted #E0E0E0;
                }
                .gl-card-meta b { color: #263238; }
                .gl-steps { padding: 4px 8px 6px; }
                .gl-steps .step {
                    display: flex; gap: 4px; font-size: 7.5pt;
                    color: #333; margin-bottom: 2px; line-height: 1.3;
                }
                .gl-steps .step-num {
                    flex-shrink: 0; width: 14px; height: 14px;
                    background: #1976D2; color: #fff; border-radius: 50%;
                    font-size: 6.5pt; font-weight: 700;
                    display: inline-flex; align-items: center; justify-content: center;
                    -webkit-print-color-adjust: exact; print-color-adjust: exact;
                }
                .gl-steps .step-text { flex: 1; }

                .gl-empty {
                    text-align: center; color: #777; font-size: 9pt;
                    padding: 10px; background: #FAFAFA; border-radius: 5px;
                }
            </style>
        </head>
        <body>
            ${pagesHtml}
        </body>
        </html>
    `;

    const blob = new Blob(['\ufeff', docHtml], { type: 'application/msword' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `Academic_Calendar_Grades_${grade}.doc`;
    link.click();
    URL.revokeObjectURL(link.href);
}

// ============================================================
// INIT
// ============================================================
function init() {
    els.generateBtn.addEventListener('click', generate);
    els.printBtn.addEventListener('click', printCalendar);
    els.pdfBtn.addEventListener('click', savePDF);
    els.docBtn.addEventListener('click', downloadDOC);
    els.gradeSelect.addEventListener('change', () => {
        currentState.selections = {};
        generate();
    });
    generate();
}

init();
