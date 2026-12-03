/* ==========================================================================
   Living English · Vol. I (A1–B2) — Cognitive-First Calibration Layer
   1. Adaptive Cognitive Bottleneck Finder (按认知卡点直达)
   2. Derivable Mechanism vs. Convention Tagging (可推导机制 vs 纯约定直记)
   3. Counterexamples & Validity Scope (反例与成立边界，防隐喻替代机制)
   4. Upstream Cognitive Repair for all 18 Typed Output Tasks (错因溯源回退)
   ========================================================================== */

window.COGNITIVE_LAYER = {
  bottlenecks: [
    {
      symptom: 'Keep dropping "a/the" or writing two verbs ("I am like coffee") (总漏冠词或写出双动词)',
      stageId: 'seed',
      targetLabel: 'Stage 0 · Core Seed'
    },
    {
      symptom: 'Write "I didn\'t went" or mix up irregular past forms (否定句忘了还原原形或总记混不规则过去式)',
      stageId: 'stage1',
      targetLabel: 'Stage 1 · Time & Aux'
    },
    {
      symptom: 'Translate "桌上有..." as "The table has..." or misuse in/on/at (总说 The table has 或介词分不清)',
      stageId: 'stage2',
      targetLabel: 'Stage 2 · 3D Space & There Be'
    },
    {
      symptom: 'Write "Although..., but..." or "She asked if was I ready" (双连词冲突或转述问句语序翻车)',
      stageId: 'stage3',
      targetLabel: 'Stage 3 · Clauses & Reporting'
    },
    {
      symptom: 'Sentences feel clunky like cargo trains & phrasal verbs feel random (从句冗长且短语动词全靠死背)',
      stageId: 'stage4',
      targetLabel: 'Stage 4 · Compression & Phrasals'
    },
    {
      symptom: 'Sound unintentionally blunt, or confuse Simple Past vs Present Perfect (语气太冲、过去式和完成时分不清)',
      stageId: 'stage5',
      targetLabel: 'Stage 5 · Tone, Perfect & What-If'
    }
  ],
  stages: {
    seed: {
      nature: 'hybrid',
      natureLabel: '🔀 Mechanism × Convention (机制×约定)',
      natureNote: 'One-Verb-Heart and Subject/Object pronoun position are derivable syntax mechanics; whether a noun is countable vs uncountable ("advice / information / equipment") is a language convention to note directly.',
      wrongExample: 'I need an advice. / The dogs are loyal animals (meaning dogs in general).',
      rightExample: 'I need some advice (or a piece of advice). / Dogs are loyal animals.',
      whyFails: 'The "no naked nouns" rule applies to SINGULAR countable nouns (a cat / the cat). Abstract uncountables (advice, information, luggage) and plural generics (Dogs, Cats) have no single countable boundary, so they take ZERO article.',
      scopeRule: 'Use a/the only when pointing to a bounded singular instance or a specific known group — never force "a" onto uncountable substances/concepts or "the" onto general categories.',
      outputRepairs: [
        '🧠 Upstream Repair: Return to the 1-Verb-Heart rule — "am" and "like" are TWO beating verbs colliding. Since "like" is already an action/state verb, remove "am".',
        '🧠 Upstream Repair: Check the shared-knowledge radar — the dog was already introduced in sentence 1 ("a dog"), so both speakers now know WHICH dog → switch to "the".',
        '🧠 Upstream Repair: Check which side of the Verb Heart the pronoun sits on — right of "likes" is the Receiver slot (Object), so "he" must change clothes to "him".'
      ]
    },
    stage1: {
      nature: 'hybrid',
      natureLabel: '🔀 Mechanism × Convention (机制×约定)',
      natureNote: 'The Auxiliary Bodyguard ("didn\'t / Did ... + base verb") is a 100% derivable rule; irregular past forms ("went / bought / drank") are historical sound-wear conventions — learn them directly by rhyme family without forcing logic.',
      wrongExample: 'I didn\'t went to work. / Did you bought the tickets?',
      rightExample: 'I didn\'t go to work. / Did you buy the tickets?',
      whyFails: 'English marks tense ONLY ONCE per clause. Once "did / didn\'t" absorbs the past tense, marking "went / bought" a second time creates a double-past crash.',
      scopeRule: 'Whenever "do / does / did" enters as an auxiliary shield, the main verb MUST snap back to its raw base form — no exceptions, even for irregular verbs.',
      outputRepairs: [
        '🧠 Upstream Repair: Do not negate "went" directly — summon the past bodyguard "didn\'t" to take the past tense, and snap "went" back to base form "go".',
        '🧠 Upstream Repair: For a past yes/no question with an action verb ("buy"), pull the past auxiliary "Did" to the very front so "buy" stays in base form.',
        '🧠 Upstream Repair: "buy → bought" is an irregular sound-family convention (like bring → brought, think → thought), not a regular "-ed" rule.'
      ]
    },
    stage2: {
      nature: 'mechanism',
      natureLabel: '⚙️ Derivable Mechanism (可推导机制)',
      natureNote: 'There-be existence vs human possession ("have"), 3D spatial geometry (in/on/at), and syllable-length comparison (-er vs more) all follow transparent physical and phonological principles.',
      wrongExample: 'The desk has two books. / This chair is more big than that one.',
      rightExample: 'There are two books on the desk. / This chair is bigger than that one.',
      whyFails: '"Have" implies ownership by an agent; inanimate locations declare presence with "There is/are". Meanwhile, short 1-syllable words ("big / hot") take "-er", not "more".',
      scopeRule: 'Boundary check: 2-syllable words ending in "-y" ("happy → happier", "easy → easier") still take "-er", while 3+ syllable words ("expensive") always use "more / most".',
      outputRepairs: [
        '🧠 Upstream Repair: A table is a location, not a human owner — use "There is/are", and match the verb to the plural noun "two cups" → "There are".',
        '🧠 Upstream Repair: Count the syllables in "expensive" (ex-pen-sive = 3). Long words jam with "-er", so call in the "more" lever.',
        '🧠 Upstream Repair: Check physical geometry — an apple grows attached to the outer branch surface (contact = "on the tree"), whereas a bird sitting inside the leaves is "in the tree".'
      ]
    },
    stage3: {
      nature: 'mechanism',
      natureLabel: '⚙️ Derivable Mechanism (可推导机制)',
      natureNote: 'Clause subordination (1 bridge per 2 clauses, never two bridges) and indirect-question flattening (wrapping a question cancels inversion) are strict, derivable structural laws.',
      wrongExample: 'Although it rained, but I went. / She asked if was I ready.',
      rightExample: 'Although it rained, I went. / She asked if I was ready.',
      whyFails: 'In English, ONE bridge ("Although" OR "but") already links two clauses — using both breaks the hierarchy. And once a question sits inside "She asked if...", it is no longer an independent question, so inversion ("was I") must flatten to "I was".',
      scopeRule: 'Every extra finite verb needs exactly ONE connector/wrapper — zero connectors causes a verb collision, and two connectors ("Because... so...", "Although... but...") is equally illegal.',
      outputRepairs: [
        '🧠 Upstream Repair: You are wrapping a story to define a PERSON ("The girl"), so choose the human relative wrapper "who" (or "that").',
        '🧠 Upstream Repair: Once "Are you ready?" enters "She asked if...", it is no longer an open question — flatten the inverted order back to Subject + Verb ("I was ready").',
        '🧠 Upstream Repair: English allows only ONE bridge between two clauses — "Although" already carries the contrast, so "but" is the illegal duplicate.'
      ]
    },
    stage4: {
      nature: 'hybrid',
      natureLabel: '🔀 Mechanism × Convention (机制×约定)',
      natureNote: 'Participle compression ("who is standing → standing") and active/passive spotlighting are derivable syntax mechanics. Spatial phrasal verbs ("put off / turn down") are semi-transparent, but opaque idioms ("make up / give in") are pure conventions — memorise them directly.',
      wrongExample: 'Trying to guess "make up a story" or "give in" purely from 3D space ("up = higher", "in = inside").',
      rightExample: 'Use spatial intuition for transparent pairs ("put off / turn down / take off"), and store drifted idioms ("make up = invent", "give in = surrender") directly as chunks.',
      whyFails: 'Centuries of metaphorical drift broke the literal space picture for many phrasal verbs. Forcing a fake physical explanation on drifted idioms creates confusion instead of clarity.',
      scopeRule: 'Compress "who/which + be" ONLY when the participle clearly points to the noun right next to it; and treat opaque phrasal verbs as direct conventions.',
      outputRepairs: [
        '🧠 Upstream Repair: To compress an active progressive clause ("who is standing"), drop both the wrapper ("who") and "is", keeping the "-ing" action badge ("standing").',
        '🧠 Upstream Repair: Passive spotlight = "be + past participle". Since the meeting is singular and in the past, supply the past "be" verb ("was").',
        '🧠 Upstream Repair: Picture pushing today\'s work OFF your desk onto tomorrow\'s pile — "put + off" = postpone.'
      ]
    },
    stage5: {
      nature: 'mechanism',
      natureLabel: '⚙️ Derivable Mechanism (可推导机制)',
      natureNote: 'The unified "Past Form = Distance" model explains time distance ("worked"), politeness distance ("Could you..."), and reality distance ("If I were you") — while Present Perfect ("have + done") operates on a separate "past-linked-to-now" axis.',
      wrongExample: 'I have lost my key yesterday. / If I am you, I would take it.',
      rightExample: 'I lost my key yesterday (finished past point). / I have lost my key (so I can\'t get in NOW). / If I were you, I would take it.',
      whyFails: 'Present Perfect ("have done") beams into NOW, so it collides with finished-past timestamps like "yesterday". Conversely, an impossible hypothesis ("me being you") requires stepping back into past form ("were / would") to mark reality distance.',
      scopeRule: 'Boundary check: "Past = Distance" does NOT mean every modal has a past twin ("must" has no polite past form; use "had to" for past obligation), and "have + done" measures present relevance, not distance.',
      outputRepairs: [
        '🧠 Upstream Repair: Step the modal back one notch to create politeness distance — "Can / Must" softens into "Could" ("Could we double-check this?").',
        '🧠 Upstream Repair: The key was lost earlier, yet the consequence hits NOW (you are locked out). That past-to-now beam requires "have" + past participle ("have lost").',
        '🧠 Upstream Repair: Reality distance! Since you are NOT actually the other person, step the verb back into the Parallel Universe form ("If I were you...").'
      ]
    }
  },
  diagnoseOutput: function (stageId, idx, rawInput) {
    const v = String(rawInput || '').trim().toLowerCase().replace(/[’‘]/g, "'");
    if (!v) return '🧠 Empty input — try typing your best guess first, then let the feedback calibrate your model!';

    if (stageId === 'seed') {
      if (idx === 0 && /\bam\b/.test(v)) return '🎯 Detected Double-Heart Crash ("am" + "like"): you kept "am"! Delete "am" so only ONE Verb Heart ("like") beats.';
      if (idx === 0 && /\ba coffee\b/.test(v)) return '🎯 Detected Article Over-Tagging: for general liquid/habit ("coffee"), no "a" is needed — write "I like coffee".';
      if (idx === 1 && /^a\b/.test(v)) return '🎯 Detected New-vs-Known Confusion: you typed "a", which introduces a brand-new dog. Sentence 1 already put the dog on screen → switch to "the".';
      if (idx === 2 && /\bhe\b/.test(v)) return '🎯 Detected Subject-in-Object Slot: you typed "he" (Actor form) on the RIGHT side of "likes" → swap to Receiver clothes ("him").';
    }
    if (stageId === 'stage1') {
      if (idx === 0 && /went/.test(v)) return '🎯 Detected Double-Past Crash ("didn\'t went"): once "didn\'t" absorbs the past tense, "went" MUST snap back to base form "go"!';
      if (idx === 0 && /\b(don\'t|do not|not)\b/.test(v) && !/didn\'t|did not/.test(v)) return '🎯 Detected Missing Past Shield: for past negation, summon the past bodyguard "didn\'t" (not "don\'t" or bare "not") + base verb "go".';
      if (idx === 1 && /\b(do|are|were)\b/.test(v)) return '🎯 Detected Wrong Question Shield: "buy" is a past action verb ("yesterday"), so pull "Did" to the front (never "Do / Were").';
      if (idx === 2 && /buyed/.test(v)) return '🎯 Detected Over-Regularisation ("buyed"): "buy" belongs to the irregular "-ought" sound family (buy → bought, bring → brought).';
    }
    if (stageId === 'stage2') {
      if (idx === 0 && /\bhas\b|\bhave\b/.test(v)) return '🎯 Detected Chinese-Transfer "have": a table cannot own cups like a human — declare presence with "There are".';
      if (idx === 0 && /there is/.test(v)) return '🎯 Detected Singular/Plural Mismatch: "two cups" is plural → switch "There is" to "There are".';
      if (idx === 1 && /expensiver/.test(v)) return '🎯 Detected Long-Word Tail Jam ("expensiver"): 3-syllable adjectives cannot grow "-er" → use the lever "more expensive".';
      if (idx === 2 && /\bin\b/.test(v)) return '🎯 Detected 3D Geometry Mix-Up: "in the tree" means hidden inside the branches (like a bird). An apple growing attached to the tree surface uses "on".';
    }
    if (stageId === 'stage3') {
      if (idx === 0 && /\bwhich\b/.test(v)) return '🎯 Detected Thing-vs-Person Wrapper: "which" is for objects; "The girl" is a person → use "who" (or "that").';
      if (idx === 1 && /\b(was i|are you|were you)\b/.test(v)) return '🎯 Detected Unflattened Question Order ("was I"): once inside "She asked if...", drop question inversion and use calm Subject + Verb ("I was ready").';
      if (idx === 2 && /\balthough\b/.test(v) && /\bbut\b/.test(v)) return '🎯 Detected Double-Bridge Collision: both "Although" and "but" are still in your sentence — remove ONE of them (delete "but").';
    }
    if (stageId === 'stage4') {
      if (idx === 0 && /\bwho\b|\bis\b/.test(v)) return '🎯 Detected Uncompressed Clause: crush BOTH "who" and "is" so only the sleek participle "standing" remains.';
      if (idx === 1 && /\bis\b/.test(v)) return '🎯 Detected Tense Mismatch: the prompt asks for PAST passive ("was canceled"), not present "is".';
      if (idx === 2 && /postpone|delay/.test(v)) return '🎯 Good formal synonym, yet this prompt trains the native Phrasal Verb: picture pushing work OFF your desk → "put off".';
    }
    if (stageId === 'stage5') {
      if (idx === 0 && /\b(can|must|should)\b/.test(v)) return '🎯 Detected Blunt/Direct Modal: step back one notch into past-form politeness distance → "Could" ("Could we double-check this?").';
      if (idx === 1 && /\b(am|was|did|had)\b/.test(v)) return '🎯 Detected Broken Present-Relevance Beam: the consequence hits RIGHT NOW (locked out), so use present "have" + "lost" (not "had / did / am").';
      if (idx === 2 && /\b(am|was)\b/.test(v)) return '🎯 Detected Reality-Distance Miss: in an impossible "If I ___ you" parallel universe, step into the classic subjunctive form "were".';
    }

    const stageObj = this.stages && this.stages[stageId];
    return (stageObj && stageObj.outputRepairs && stageObj.outputRepairs[idx]) || '🧠 Return to the stage mechanism above or tap Hint.';
  }
};
