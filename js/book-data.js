/* ==========================================================================
   Living English (活体英语) — Full Integrated 0→5 Blueprint Dataset
   Includes: Seed Heart + Article Radar + Pronoun Swapper + Time Console &
   Irregular Families + 3D Space & There Be + Syllable Scale + Heartbeat
   Bridges & Reported Speech + Hydraulic Compressor + Spotlight + Phrasal
   Verb Reactor + Tone Mixer + Present Perfect Beam + Parallel Universe
   ========================================================================== */

window.BOOK_DATA = {
  meta: {
    title: 'Living English (活体英语)',
    subtitle: 'An Organic Interactive Book (有机生长交互英语书 · A1–B2)',
    seedSummary:
      'Skip parallel grammar tables (跳过平行语法表). Play each 2-minute interactive toy, hit a real communication wall (表达瓶颈), and watch English grow its next organ naturally.'
  },

  stages: [
    /* ======================================================================
       STAGE 0: CORE SEED + ARTICLE RADAR + PRONOUN SWAPPER
       ====================================================================== */
    {
      id: 'seed',
      kicker: 'Stage 0 · Core Seed (核心种子)',
      shortTitle: 'Event Core · Articles · Pronouns',
      title: 'Minimal Event Core, Article Radar & Pronoun Pointers (事件核·冠词·代词)',
      levelTag: 'A1 Foundation',
      subtitle:
        'Bind an Actor (主角) to ONE beating Verb Heart (唯一心脏), dress nouns with Article Radar (a/an/the), and swap names cleanly with Pronouns (主宾格).',
      tensionLabel: 'Why Does Everything Grow From Here? (为什么一切从这里长出？)',
      tensionText:
        'Single words are lifeless photos. First, you need ONE beating Verb Heart. Immediately after, two Actor tensions hit: (1) Countable nouns cannot walk out naked ("I see cat" crashes — is it a new cat or THE cat we know?); (2) Repeating names ("Tom helps Mary. Mary helps Tom.") is exhausting, so Pronouns change shape (he → him) to show who acts and who receives.',
      toyType: 'seed_heart',
      toyName: 'Seed Lab: Heartbeat · Article Radar · Pronoun Swap (种子三合一实验室)',
      toyBadge: '3 Mini-Toys · A1 Core',
      modules: [
        'One Verb Heart (唯一动词心脏)',
        'Article Radar (a/an 新登场 vs the 熟面孔)',
        'Pronoun Pointers (主格 I/he ↔ 宾格 me/him)'
      ],
      insightTitle: '1 Heart + 1 Radar Tag + Clear Actor/Receiver Pointers',
      insightBody:
        'Never stack two verb hearts ("I am like"). Give countable nouns a radar tag ("a/an" = new on screen, "the" = both of us know which one; liquids like water take no "a"). Put subject pronouns (I/he/she) left of the heart, and object pronouns (me/him/her) right of the heart!',
      boundaryTitle: 'Closed Loop & Growth Boundary (当下闭环与边界)',
      boundaryBody:
        'You can now name people and things cleanly without naked nouns, name repetition, or double-heart crashes. Still trapped in "right now" — Stage 1 unlocks the Time Axis.',
      levels: [
        {
          mission: 'Build "I drink water." (我喝水) — drop in ONE verb heart to start the pulse.',
          targetSentence: 'I drink water.',
          chips: [
            { text: 'I', role: 'noun', label: 'Actor 主角' },
            { text: 'drink', role: 'verb', label: 'Heart 心脏' },
            { text: 'water', role: 'noun', label: 'Object 对象' },
            { text: 'am', role: 'verb', label: 'be心脏' }
          ],
          validSequences: [['I', 'drink', 'water']],
          ahaText: 'Pulse active! "I drink water." has 1 clean heart (drink). Adding "am" causes a double-heart crash.'
        },
        {
          mission: 'Build "The coffee is hot." (咖啡很烫) — English MUST have a heart even for states!',
          targetSentence: 'The coffee is hot.',
          chips: [
            { text: 'The coffee', role: 'noun', label: 'Actor 主角' },
            { text: 'hot', role: 'adj', label: 'State 状态' },
            { text: 'is', role: 'verb', label: 'be心脏' },
            { text: 'drinks', role: 'verb', label: 'Heart 心脏' }
          ],
          validSequences: [['The coffee', 'is', 'hot']],
          ahaText: 'Aha! Without "is", the ECG stays flat. "be" is the life-support heart for states (状态心脏).'
        },
        {
          mission: 'Classic Trap: Build "She likes music." (她喜欢音乐) — dodge the double-heart trap!',
          targetSentence: 'She likes music.',
          chips: [
            { text: 'She', role: 'noun', label: 'Actor 主角' },
            { text: 'is', role: 'verb', label: 'be心脏' },
            { text: 'likes', role: 'verb', label: 'Action 心脏' },
            { text: 'music', role: 'noun', label: 'Object 对象' }
          ],
          validSequences: [['She', 'likes', 'music']],
          ahaText: 'Spot on! Once "likes" is beating, kick "is" out!'
        },
        {
          mission: 'Sense Verb Heart: Build "He feels tired." (他觉得累了).',
          targetSentence: 'He feels tired.',
          chips: [
            { text: 'He', role: 'noun', label: 'Actor 主角' },
            { text: 'feels', role: 'verb', label: 'Sense 心脏' },
            { text: 'is', role: 'verb', label: 'be心脏' },
            { text: 'tired', role: 'adj', label: 'State 状态' }
          ],
          validSequences: [['He', 'feels', 'tired']],
          ahaText: 'Nice! Sense verbs (feel / look / sound) act as hearts themselves — never say "is feels".'
        }
      ],
      articleLevels: [
        {
          scene: '🌫️ → 🐱',
          context: 'First mention (镜头里第一次出现一只陌生小猫): "Look! I see ___ cat outside."',
          options: ['a', 'the', '∅ (none)'],
          answer: 'a',
          fullSentence: 'Look! I see a cat outside.',
          explain: 'Brand-new face on radar (首次登场的新面孔) → use "a" (or "an" before vowel sounds like "an apple").'
        },
        {
          scene: '🔦🐱✨',
          context: 'Second mention (刚才那只猫，双方都看见了): "___ cat is chasing a butterfly!"',
          options: ['A', 'The', '∅ (none)'],
          answer: 'The',
          fullSentence: 'The cat is chasing a butterfly!',
          explain: 'Radar locked! Both speaker and listener know WHICH cat (双方已锁定的熟面孔) → switch to "The"!'
        },
        {
          scene: '💧🥛',
          context: 'Uncountable liquid (不可数液体): "I need ___ water right now."',
          options: ['a', 'an', '∅ (none)'],
          answer: '∅ (none)',
          fullSentence: 'I need water right now.',
          explain: 'Water flows — you cannot count "1 water, 2 waters" without a cup (a cup of water). Use no "a"!'
        },
        {
          scene: '☀️🌍',
          context: 'Only ONE in the sky (独一无二): "___ sun rises in the east."',
          options: ['A', 'The', '∅ (none)'],
          answer: 'The',
          fullSentence: 'The sun rises in the east.',
          explain: 'When there is only ONE obvious target on earth/in the room (the sun / the door) → always "The"!'
        }
      ],
      pronounPairs: [
        {
          verb: 'helps',
          left: { name: 'Tom', subj: 'He', obj: 'him', emoji: '👨' },
          right: { name: 'Mary', subj: 'She', obj: 'her', emoji: '👩' },
          note: 'Left of verb = Subject (主格 He/She); Right of verb = Object (宾格 him/her)!'
        },
        {
          verb: 'trusts',
          left: { name: 'Me (我)', subj: 'I', obj: 'me', emoji: '🙋' },
          right: { name: 'The Team (他们)', subj: 'They', obj: 'them', emoji: '👥' },
          note: 'Watch "I ↔ me" and "They ↔ them" flip clothes the instant they cross the verb heart!'
        },
        {
          verb: 'called',
          left: { name: 'Us (我们)', subj: 'We', obj: 'us', emoji: '🧑‍🤝‍🧑' },
          right: { name: 'Alex (他)', subj: 'He', obj: 'him', emoji: '🧑‍💻' },
          note: 'Never say "He called we" — crossing to the right side forces "we → us"!'
        }
      ],
      chunks: [
        { en: 'I see a cat. The cat is cute.', zh: '我看到一只猫(a 新登场)。那只猫(the 已锁定)很可爱' },
        { en: 'He helps her. / She helps him.', zh: '动词左边用主格(He/She)，右边用宾格(her/him)' },
        { en: 'I need water.', zh: '不可数液体不加 a（想要一杯才说 a glass of water）' },
        { en: 'The team needs help.', zh: '团队需要协助（单核事件骨架）' }
      ]
    },

    /* ======================================================================
       STAGE 1: TIME AXIS, AUX BODYGUARD & IRREGULAR VERB FAMILIES
       ====================================================================== */
    {
      id: 'stage1',
      kicker: 'Stage 1 · Time & Polarity (时空定标)',
      shortTitle: 'Time Axis · Aux · Irregulars',
      title: 'Time Axis, Auxiliary Shields & Irregular Verb Families (时间轴·替身·不规则家族)',
      levelTag: 'A1 → A2',
      subtitle:
        'Tenses are just Time Axis × Camera Lens; Auxiliaries take the hit; Top 30 irregular verbs are simply 4 sound-shortcut families (语音捷径家族).',
      tensionLabel: 'What Tension Forced This to Grow? (上一阶遇到了什么张力？)',
      tensionText:
        'Stage 0 trapped you in timeless affirmative facts. Trying to say "yesterday", "not", or "did you?" spawns the Time Axis & Auxiliary Bodyguard. Then a second wall hits: the 30 most common daily verbs (go, eat, buy, drink) refuse "-ed" because centuries of fast speech wore them into short sound families!',
      toyType: 'time_console',
      toyName: 'Time Console & Irregular Sound Lab (时空控制台与不规则声音实验室)',
      toyBadge: '2 Mini-Toys · 6 Missions · 4 Sound Families',
      modules: [
        '3D Time Anchor (Past / Present / Future + In Progress)',
        'Auxiliary Bodyguard (do / does / did / will)',
        'Top Irregular Sound Families (高频不规则语音家族)'
      ],
      insightTitle: 'Auxiliaries Take the Hit; Irregulars Travel in Sound Families',
      insightBody:
        'When you negate or ask, "didn\'t / doesn\'t" absorbs the tense and snaps EVERY verb — even irregulars (went → go, bought → buy) — right back to base form! Group irregulars by rhyme (drink-drank, buy-bought) instead of A–Z lists.',
      boundaryTitle: 'Closed Loop & Growth Boundary (当下闭环与边界)',
      boundaryBody:
        'You can now travel across past, present, and future with both regular and high-frequency irregular verbs. Next in Stage 2: give bare scenes 3D space, There-be presence, and comparison scales.',
      missions: [
        {
          text: 'Mission 1: Flip to [Past + Fact + Negative] (过去+否定). Watch "didn\'t" absorb past tense!',
          target: { time: 'past', aspect: 'fact', polarity: 'neg' },
          aha: 'Boom! "didn\'t" carries the past tense, snapping the verb back to base form!'
        },
        {
          text: 'Mission 2: Flip to [Present + In Progress + Question] (现在+进行+提问)!',
          target: { time: 'present', aspect: 'prog', polarity: 'q' },
          aha: 'Continuous lens already has "is", so it hops to the front to ask a question!'
        },
        {
          text: 'Mission 3: Flip to [Future + Fact + Affirmative] (将来+肯定).',
          target: { time: 'future', aspect: 'fact', polarity: 'pos' },
          aha: '"will" launches any future event — always followed by a clean base verb.'
        },
        {
          text: 'Mission 4: Flip to [Present + Fact + Negative] (现在常态+否定). Watch "-s" transfer!',
          target: { time: 'present', aspect: 'fact', polarity: 'neg' },
          aha: '"doesn\'t" steals "-s" away from the verb — never say "doesn\'t spills"!'
        }
      ],
      scenarios: [
        {
          id: 'cat',
          name: '🐱 Daily: Cat & Coffee (日常)',
          matrix: {
            past: {
              fact: {
                pos: { emoji: '☕💥😿', caption: 'Past finished fact (昨天发生过)', parts: [{ t: 'The cat' }, { t: 'spilled', hl: 'verb' }, { t: 'the coffee yesterday.' }], speak: 'The cat spilled the coffee yesterday.' },
                neg: { emoji: '☕😌🐱', caption: 'Past negative — "didn\'t" absorbs past', parts: [{ t: 'The cat' }, { t: "didn't", hl: 'aux' }, { t: 'spill', hl: 'verb' }, { t: 'the coffee yesterday.' }], speak: "The cat didn't spill the coffee yesterday." },
                q: { emoji: '🕵️☕🐱', caption: 'Past question — "Did" leads', parts: [{ t: 'Did', hl: 'aux' }, { t: 'the cat' }, { t: 'spill', hl: 'verb' }, { t: 'the coffee yesterday?' }], speak: 'Did the cat spill the coffee yesterday?' }
              },
              prog: {
                pos: { emoji: '⏪🌊☕', caption: 'Rewind zoom-in at 8 PM', parts: [{ t: 'The cat' }, { t: 'was', hl: 'aux' }, { t: 'spilling', hl: 'verb' }, { t: 'the coffee at 8 PM.' }], speak: 'The cat was spilling the coffee at 8 PM.' },
                neg: { emoji: '⏪😌☕', caption: 'Not in motion at that moment', parts: [{ t: 'The cat' }, { t: "wasn't", hl: 'aux' }, { t: 'spilling', hl: 'verb' }, { t: 'the coffee then.' }], speak: "The cat wasn't spilling the coffee then." },
                q: { emoji: '⏪❓☕', caption: 'Ask about that past moment', parts: [{ t: 'Was', hl: 'aux' }, { t: 'the cat' }, { t: 'spilling', hl: 'verb' }, { t: 'the coffee then?' }], speak: 'Was the cat spilling the coffee then?' }
              }
            },
            present: {
              fact: {
                pos: { emoji: '😼☕🔁', caption: 'Daily habit / routine', parts: [{ t: 'The cat' }, { t: 'spills', hl: 'verb' }, { t: 'coffee every morning.' }], speak: 'The cat spills coffee every morning.' },
                neg: { emoji: '😇☕✨', caption: 'Habit negative — "doesn\'t" steals -s', parts: [{ t: 'The cat' }, { t: "doesn't", hl: 'aux' }, { t: 'spill', hl: 'verb' }, { t: 'coffee.' }], speak: "The cat doesn't spill coffee." },
                q: { emoji: '🤔☕🐱', caption: 'Ask about habit', parts: [{ t: 'Does', hl: 'aux' }, { t: 'the cat' }, { t: 'spill', hl: 'verb' }, { t: 'coffee?' }], speak: 'Does the cat spill coffee?' }
              },
              prog: {
                pos: { emoji: '🚨🌊☕', caption: 'LIVE right now!', parts: [{ t: 'The cat' }, { t: 'is', hl: 'aux' }, { t: 'spilling', hl: 'verb' }, { t: 'the coffee right now!' }], speak: 'The cat is spilling the coffee right now!' },
                neg: { emoji: '😌☕✅', caption: 'Safe right now', parts: [{ t: 'The cat' }, { t: "isn't", hl: 'aux' }, { t: 'spilling', hl: 'verb' }, { t: 'the coffee now.' }], speak: "The cat isn't spilling the coffee now." },
                q: { emoji: '👀🌊☕', caption: 'Live check right now', parts: [{ t: 'Is', hl: 'aux' }, { t: 'the cat' }, { t: 'spilling', hl: 'verb' }, { t: 'the coffee right now?' }], speak: 'Is the cat spilling the coffee right now?' }
              }
            },
            future: {
              fact: {
                pos: { emoji: '🔮🐾☕', caption: 'Future prediction', parts: [{ t: 'The cat' }, { t: 'will', hl: 'aux' }, { t: 'spill', hl: 'verb' }, { t: 'the coffee soon.' }], speak: 'The cat will spill the coffee soon.' },
                neg: { emoji: '🔮🛡️☕', caption: 'Future promise', parts: [{ t: 'The cat' }, { t: "won't", hl: 'aux' }, { t: 'spill', hl: 'verb' }, { t: 'the coffee.' }], speak: "The cat won't spill the coffee." },
                q: { emoji: '🔮❓☕', caption: 'Future worry', parts: [{ t: 'Will', hl: 'aux' }, { t: 'the cat' }, { t: 'spill', hl: 'verb' }, { t: 'the coffee?' }], speak: 'Will the cat spill the coffee?' }
              },
              prog: {
                pos: { emoji: '⏭️🌊☕', caption: 'In motion tomorrow', parts: [{ t: 'The cat' }, { t: 'will be', hl: 'aux' }, { t: 'spilling', hl: 'verb' }, { t: 'coffee tomorrow.' }], speak: 'The cat will be spilling coffee tomorrow.' },
                neg: { emoji: '⏭️😌☕', caption: 'Calm tomorrow', parts: [{ t: 'The cat' }, { t: "won't be", hl: 'aux' }, { t: 'spilling', hl: 'verb' }, { t: 'coffee tomorrow.' }], speak: "The cat won't be spilling coffee tomorrow." },
                q: { emoji: '⏭️❓☕', caption: 'Ask about future motion', parts: [{ t: 'Will', hl: 'aux' }, { t: 'the cat be' }, { t: 'spilling', hl: 'verb' }, { t: 'coffee tomorrow?' }], speak: 'Will the cat be spilling coffee tomorrow?' }
              }
            }
          }
        },
        {
          id: 'work',
          name: '💼 Work: Alex & Report (职场)',
          matrix: {
            past: {
              fact: {
                pos: { emoji: '📧✅', caption: 'Sent yesterday (irregular: send → sent)', parts: [{ t: 'Alex' }, { t: 'sent', hl: 'verb' }, { t: 'the report yesterday.' }], speak: 'Alex sent the report yesterday.' },
                neg: { emoji: '📧❌', caption: '"sent" snaps right back to "send"!', parts: [{ t: 'Alex' }, { t: "didn't", hl: 'aux' }, { t: 'send', hl: 'verb' }, { t: 'the report yesterday.' }], speak: "Alex didn't send the report yesterday." },
                q: { emoji: '📧❓', caption: 'Check with team', parts: [{ t: 'Did', hl: 'aux' }, { t: 'Alex' }, { t: 'send', hl: 'verb' }, { t: 'the report yesterday?' }], speak: 'Did Alex send the report yesterday?' }
              },
              prog: {
                pos: { emoji: '⏪⌨️📧', caption: 'Sending at noon', parts: [{ t: 'Alex' }, { t: 'was', hl: 'aux' }, { t: 'sending', hl: 'verb' }, { t: 'the report at noon.' }], speak: 'Alex was sending the report at noon.' },
                neg: { emoji: '⏪☕', caption: 'Not sending at noon', parts: [{ t: 'Alex' }, { t: "wasn't", hl: 'aux' }, { t: 'sending', hl: 'verb' }, { t: 'the report then.' }], speak: "Alex wasn't sending the report then." },
                q: { emoji: '⏪❓📧', caption: 'Check past progress', parts: [{ t: 'Was', hl: 'aux' }, { t: 'Alex' }, { t: 'sending', hl: 'verb' }, { t: 'the report then?' }], speak: 'Was Alex sending the report then?' }
              }
            },
            present: {
              fact: {
                pos: { emoji: '📅📧', caption: 'Weekly routine', parts: [{ t: 'Alex' }, { t: 'sends', hl: 'verb' }, { t: 'the report every Friday.' }], speak: 'Alex sends the report every Friday.' },
                neg: { emoji: '🚫📅', caption: 'Doesn\'t send on weekends', parts: [{ t: 'Alex' }, { t: "doesn't", hl: 'aux' }, { t: 'send', hl: 'verb' }, { t: 'reports on weekends.' }], speak: "Alex doesn't send reports on weekends." },
                q: { emoji: '🤔📅', caption: 'Ask about workflow', parts: [{ t: 'Does', hl: 'aux' }, { t: 'Alex' }, { t: 'send', hl: 'verb' }, { t: 'the weekly report?' }], speak: 'Does Alex send the weekly report?' }
              },
              prog: {
                pos: { emoji: '⚡⌨️📧', caption: 'Sending right now', parts: [{ t: 'Alex' }, { t: 'is', hl: 'aux' }, { t: 'sending', hl: 'verb' }, { t: 'the report right now.' }], speak: 'Alex is sending the report right now.' },
                neg: { emoji: '⏸️📧', caption: 'Not sending yet', parts: [{ t: 'Alex' }, { t: "isn't", hl: 'aux' }, { t: 'sending', hl: 'verb' }, { t: 'the report yet.' }], speak: "Alex isn't sending the report yet." },
                q: { emoji: '👀📧', caption: 'Live status check', parts: [{ t: 'Is', hl: 'aux' }, { t: 'Alex' }, { t: 'sending', hl: 'verb' }, { t: 'the report right now?' }], speak: 'Is Alex sending the report right now?' }
              }
            },
            future: {
              fact: {
                pos: { emoji: '🚀📧', caption: 'Future plan', parts: [{ t: 'Alex' }, { t: 'will', hl: 'aux' }, { t: 'send', hl: 'verb' }, { t: 'the report tonight.' }], speak: 'Alex will send the report tonight.' },
                neg: { emoji: '🛑📧', caption: 'Won\'t send tonight', parts: [{ t: 'Alex' }, { t: "won't", hl: 'aux' }, { t: 'send', hl: 'verb' }, { t: 'the report tonight.' }], speak: "Alex won't send the report tonight." },
                q: { emoji: '🔮📧', caption: 'Confirm future plan', parts: [{ t: 'Will', hl: 'aux' }, { t: 'Alex' }, { t: 'send', hl: 'verb' }, { t: 'the report tonight?' }], speak: 'Will Alex send the report tonight?' }
              },
              prog: {
                pos: { emoji: '⏭️⌨️📧', caption: 'In motion tomorrow', parts: [{ t: 'Alex' }, { t: 'will be', hl: 'aux' }, { t: 'sending', hl: 'verb' }, { t: 'updates all morning.' }], speak: 'Alex will be sending updates all morning.' },
                neg: { emoji: '⏭️🌴', caption: 'Out of office tomorrow', parts: [{ t: 'Alex' }, { t: "won't be", hl: 'aux' }, { t: 'sending', hl: 'verb' }, { t: 'emails tomorrow.' }], speak: "Alex won't be sending emails tomorrow." },
                q: { emoji: '⏭️❓📧', caption: 'Ask about tomorrow', parts: [{ t: 'Will', hl: 'aux' }, { t: 'Alex be' }, { t: 'sending', hl: 'verb' }, { t: 'updates tomorrow?' }], speak: 'Will Alex be sending updates tomorrow?' }
              }
            }
          }
        }
      ],
      irregularFamilies: [
        {
          id: 'ia',
          name: '🎵 i → a Rhyme (元音滑音族)',
          pattern: 'drink → drank · sing → sang · begin → began',
          verbs: [
            { base: 'drink', past: 'drank', exPast: 'I drank two cups of coffee.', exNeg: "I didn't drink coffee." },
            { base: 'sing', past: 'sang', exPast: 'She sang a jazz song.', exNeg: "She didn't sing." },
            { base: 'swim', past: 'swam', exPast: 'We swam in the lake.', exNeg: "We didn't swim." }
          ]
        },
        {
          id: 'ought',
          name: '🛒 -ought Family (短促奥特族)',
          pattern: 'buy → bought · think → thought · bring → brought',
          verbs: [
            { base: 'buy', past: 'bought', exPast: 'He bought a new laptop.', exNeg: "He didn't buy it." },
            { base: 'think', past: 'thought', exPast: 'I thought you knew.', exNeg: "I didn't think so." },
            { base: 'bring', past: 'brought', exPast: 'They brought snacks.', exNeg: "They didn't bring snacks." }
          ]
        },
        {
          id: 'ept',
          name: '⚡ -eep → -ept Family (短促收尾族)',
          pattern: 'keep → kept · sleep → slept · feel → felt',
          verbs: [
            { base: 'sleep', past: 'slept', exPast: 'I slept like a baby.', exNeg: "I didn't sleep well." },
            { base: 'keep', past: 'kept', exPast: 'She kept the receipt.', exNeg: "She didn't keep it." },
            { base: 'feel', past: 'felt', exPast: 'He felt much better.', exNeg: "He didn't feel tired." }
          ]
        },
        {
          id: 'same',
          name: '🧊 Zero-Change Family (死活不变族)',
          pattern: 'cut → cut · put → put · cost → cost',
          verbs: [
            { base: 'put', past: 'put', exPast: 'I put my keys here yesterday.', exNeg: "I didn't put them there." },
            { base: 'cut', past: 'cut', exPast: 'He cut the cake.', exNeg: "He didn't cut it." },
            { base: 'cost', past: 'cost', exPast: 'It cost ten dollars.', exNeg: "It didn't cost much." }
          ]
        }
      ],
      chunks: [
        { en: "I didn't go yesterday.", zh: '我昨天没去（didn\'t 扛过去，went 变回 go）' },
        { en: 'I bought a new book.', zh: '我买了本新书（-ought 家族）' },
        { en: 'Does it work?', zh: '这个能用吗？（Does 扛三单 -s）' },
        { en: 'Are you working right now?', zh: '你现在正在忙吗？（现在进行提问）' }
      ]
    },

    /* ======================================================================
       STAGE 2: 3D SPACE + THERE BE + SYLLABLE BALANCE SCALE
       ====================================================================== */
    {
      id: 'stage2',
      kicker: 'Stage 2 · Vivid Scene (画面丰满)',
      shortTitle: '3D Space · There Be · Scale',
      title: '3D Prepositions, There-Be Presence & Syllable Balance Scale (空间·存在·比较级)',
      levelTag: 'A2 Survival Unlocked',
      subtitle:
        'Map 3D geometry (介词), declare what exists in a room without a human actor (There is/are), and compare items with a Syllable Balance Scale (-er vs more).',
      tensionLabel: 'What Tension Forced This to Grow? (上一阶遇到了什么张力？)',
      tensionText:
        'Once you place objects in 3D space, two new walls hit: (1) To say "桌上有杯咖啡", you cannot treat a table like a human ("The table has a coffee" fails!) — English spawns the dummy spotlight "There is / There are". (2) Static adjectives ("hot", "expensive") cannot help you choose between two options — forcing "-er/-est" for short words and "more/most" for long words.',
      toyType: 'spatial_box',
      toyName: 'Scene Lab: 3D Box & There-Be · Syllable Scale · Word Order (场景三合一)',
      toyBadge: '3 Mini-Toys · A2 Complete',
      modules: [
        '3D Prepositions & Short-Before-Long Order (空间与短前长后)',
        'There is / There are Presence (无主角存在声明器)',
        'Syllable Balance Scale (-er/-est vs more/most)'
      ],
      insightTitle: 'There Be = Scene Exists; Short Words Grow Tails (-er), Long Words Use Levers (more)',
      insightBody:
        'Never say "The desk has two books" — say "There are two books on the desk". For comparisons, 1-syllable words grow "-er/-est" tails (hotter/hottest), while long words (expensive, comfortable) jam if you add tails, so they call in the "more / most" lever!',
      boundaryTitle: 'Closed Loop & Growth Boundary (当下闭环与边界)',
      boundaryBody:
        'Full Survival English (A2) unlocked! You can describe spaces, declare what is there, and compare choices cleanly. Every sentence still runs on ONE Verb Heart — Stage 3 smashes that ceiling.',
      prepositions: [
        { id: 'on', label: 'on (表面接触)', sentence: 'The apple is on the box.', zh: '苹果紧贴在盒子表面上', x: 140, y: 74, item: '🍎', note: 'Touching a surface (表面接触) → apples grow ON the tree!' },
        { id: 'in', label: 'in (内部包裹)', sentence: 'The bird is in the box.', zh: '小鸟藏在盒子内部空间里', x: 140, y: 126, item: '🐦', note: 'Wrapped inside 3D space (立体包裹) → a bird hides IN the tree!' },
        { id: 'under', label: 'under (正下方)', sentence: 'The cat is under the box.', zh: '小猫钻在盒子正下方', x: 140, y: 184, item: '🐱', note: 'Directly beneath something (正下方).' },
        { id: 'above', label: 'above (悬空上方)', sentence: 'The lamp hangs above the box.', zh: '吊灯悬空在盒子上方', x: 140, y: 34, item: '💡', note: 'Higher than, NOT touching (上方悬空，区别于 on).' },
        { id: 'next_to', label: 'next to (紧挨身旁)', sentence: 'The cup is next to the box.', zh: '杯子紧挨在盒子旁边', x: 224, y: 136, item: '☕', note: 'Right beside, side by side (紧邻).' },
        { id: 'behind', label: 'behind (躲在背后)', sentence: 'The mouse hides behind the box.', zh: '小老鼠躲在盒子后面', x: 194, y: 84, item: '🐭', note: 'Partly blocked at the back (在物体后方).' },
        { id: 'to', label: 'to (朝向终点)', sentence: 'The dog runs to the box.', zh: '小狗正朝盒子跑去', x: 54, y: 136, item: '🐶➡️', note: 'Arrow toward a destination (方向与终点).' },
        { id: 'from', label: 'from (离开起点)', sentence: 'The bee flies from the box.', zh: '小蜜蜂从盒子飞离', x: 54, y: 84, item: '⬅️🐝', note: 'Moving away from a starting point (从起点离开).' }
      ],
      scaleItems: [
        {
          word: 'fast',
          syllables: 1,
          isLong: false,
          emojiA: '🚲',
          emojiB: '🚄',
          comp: 'faster',
          sup: 'the fastest',
          sentComp: 'The train is faster than the bike.',
          sentSup: 'The rocket is the fastest of all.',
          note: '1 syllable (短词) → smooth to grow "-er / -est" tail directly!'
        },
        {
          word: 'hot',
          syllables: 1,
          isLong: false,
          emojiA: '🍵',
          emojiB: '☕🔥',
          comp: 'hotter',
          sup: 'the hottest',
          sentComp: 'This coffee is hotter than the tea.',
          sentSup: 'July is the hottest month here.',
          note: '1 syllable ending in CVC → double the "t" and grow "-er / -est"!'
        },
        {
          word: 'expensive',
          syllables: 3,
          isLong: true,
          emojiA: '🍔 $8',
          emojiB: '🥩 $60',
          comp: 'more expensive',
          sup: 'the most expensive',
          sentComp: 'The steak is more expensive than the burger.',
          sentSup: 'That watch is the most expensive item.',
          note: '3 syllables (长词)! Saying "expensiver" jams your tongue — pop out the "more / most" lever!'
        },
        {
          word: 'comfortable',
          syllables: 4,
          isLong: true,
          emojiA: '🪑',
          emojiB: '🛋️',
          comp: 'more comfortable',
          sup: 'the most comfortable',
          sentComp: 'The sofa is more comfortable than the chair.',
          sentSup: 'This bed is the most comfortable one.',
          note: '4 syllables (超长词) → NEVER add "-er"! Always use "more / most" upfront!'
        }
      ],
      orderChallenges: [
        {
          prompt: 'Challenge 1/3: Build "a heavy red book on the table" (桌上那本厚重的红书)',
          shuffled: ['on the table', 'book', 'red', 'heavy', 'a'],
          target: ['a', 'heavy', 'red', 'book', 'on the table'],
          aha: 'Short adjectives (heavy red) stand upfront; long phrases (on the table) trail behind!'
        },
        {
          prompt: 'Challenge 2/3: Build "a quiet guy in a blue jacket" (穿蓝夹克的安静男生)',
          shuffled: ['in a blue jacket', 'guy', 'quiet', 'a'],
          target: ['a', 'quiet', 'guy', 'in a blue jacket'],
          aha: 'Yes! English drops "in a blue jacket" right after "guy"!'
        },
        {
          prompt: 'Challenge 3/3: Build "She speaks English very clearly." (她英语说得非常清晰)',
          shuffled: ['very clearly', 'English', 'speaks', 'She'],
          target: ['She', 'speaks', 'English', 'very clearly'],
          aha: 'Keep the core (She speaks English) tight, and place manner adverbs at the end!'
        }
      ],
      chunks: [
        { en: 'There is a cafe next to the station.', zh: '车站旁有家咖啡馆（There is 单数存在）' },
        { en: 'There are two emails in my inbox.', zh: '收件箱里有两封邮件（There are 复数存在）' },
        { en: 'This laptop is faster, but more expensive.', zh: '短词加 -er，长词加 more（比较级对比）' },
        { en: 'a heavy red book on the table', zh: '桌上的厚红书（短前长后语序）' }
      ]
    },

    /* ======================================================================
       STAGE 3: CLAUSE NESTING + REPORTED SPEECH WRAPPER
       ====================================================================== */
    {
      id: 'stage3',
      kicker: 'Stage 3 · Clause Nesting (逻辑嵌套)',
      shortTitle: 'Bridges · Clauses · Reporting',
      title: 'Breaking the Single-Clause Ceiling: Bridges, Clauses & Reported Speech (逻辑桥·从句·转述)',
      levelTag: 'B1 Intermediate Gate',
      subtitle:
        'Nest a whole second event inside one sentence without crashing the ECG — including reporting what others said or asked (转述打包盒)!',
      tensionLabel: 'What Tension Forced This to Grow? (上一阶遇到了什么张力？)',
      tensionText:
        'Real thoughts nest events inside events: causes ("because"), contrasts ("although"), defining a person with a story ("the girl who..."), and reporting someone\'s exact words or questions ("She asked if I was ready"). Slamming two verbs together crashes the ECG unless you drop a Bridge or Wrapper!',
      toyType: 'heartbeat_bridge',
      toyName: 'Heartbeat Alarm: Bridges, Super-Adjectives & Quote Wrapper (拆弹救援与转述打包)',
      toyBadge: '2-Min Toy · 7 Rescue Levels',
      modules: [
        'Logic Bridges (because / although / if)',
        'Clause Wrappers (who / which / what)',
        'Reported Speech Wrapper (said that / asked if — 脱引号平语序)'
      ],
      insightTitle: 'Bridges Separate Hearts; Reported Speech Just Flattens Question Order',
      insightBody:
        'Every extra verb needs a safety wall (because / who / what). Reporting a question like "Are you ready?" uses the exact same wrapper: wrap it with "if" and flatten the inverted order back to normal ("She asked if I was ready" — never "asked if was I ready")!',
      boundaryTitle: 'Closed Loop & Growth Boundary (当下闭环与边界)',
      boundaryBody:
        'Welcome to Intermediate (B1)! You can argue causes, identify anything precisely, and report conversations accurately. Next in Stage 4: crush clunky clauses and fire up native Phrasal Verbs.',
      levels: [
        {
          mission: 'ALARM! Two hearts (stayed + rained) collided! Pick a Cause Bridge (因果桥).',
          brokenDisplay: ['I', 'stayed', 'home', '⚡', 'it', 'rained', 'heavily.'],
          chinese: '因为雨下得很大，我待在了家里。',
          tools: [
            { text: 'because', correct: true, note: 'Cause Bridge! "rained" safely steps down into a reason clause.' },
            { text: 'although', correct: false, note: 'Wrong logic! "although" means contrast (虽然).' },
            { text: 'who', correct: false, note: '"who" wraps a person, not a reason.' }
          ],
          fixedSentence: 'I stayed home because it rained heavily.'
        },
        {
          mission: 'ALARM! Pick a Contrast Bridge (转折让步桥 — 记住英文 although 后不加 but!).',
          brokenDisplay: ['She', 'finished', 'the run', '⚡', 'she', 'felt', 'exhausted.'],
          chinese: '尽管筋疲力尽，她还是跑完了。',
          tools: [
            { text: 'although', correct: true, note: 'Contrast Bridge! One bridge is enough — never add "but"!' },
            { text: 'because', correct: false, note: 'Exhaustion is the obstacle, not the cause.' },
            { text: 'which', correct: false, note: '"which" wraps a thing.' }
          ],
          fixedSentence: 'She finished the run although she felt exhausted.'
        },
        {
          mission: 'ALARM! Wrap "lent me an umbrella" to identify "The girl" (修饰人)!',
          brokenDisplay: ['The girl', '⚡', 'lent', 'me an umbrella', 'is', 'my coworker.'],
          chinese: '借给我伞的那个女孩是我的同事。',
          tools: [
            { text: 'who', correct: true, note: 'Brilliant! "who" packs the whole event behind "The girl".' },
            { text: 'which', correct: false, note: 'Use "who" (or "that") for people!' },
            { text: 'because', correct: false, note: 'We are identifying WHICH girl, not giving a reason.' }
          ],
          fixedSentence: 'The girl who lent me an umbrella is my coworker.'
        },
        {
          mission: 'ALARM! Wrap "changed my life" to identify "the book" (修饰物)!',
          brokenDisplay: ['This is', 'the book', '⚡', 'changed', 'my life.'],
          chinese: '这就是改变了我人生的那本书。',
          tools: [
            { text: 'which', correct: true, note: 'Clean! "which" (or "that") packs the event behind "the book".' },
            { text: 'who', correct: false, note: 'A book isn\'t a person — use "which"!' },
            { text: 'when', correct: false, note: '"when" is for time.' }
          ],
          fixedSentence: 'This is the book which changed my life.'
        },
        {
          mission: 'ALARM! Pack "you mean" into one object gift box (打包整块内容当宾语)!',
          brokenDisplay: ['I', 'understand', '⚡', 'you', 'mean.'],
          chinese: '我明白你的意思。',
          tools: [
            { text: 'what', correct: true, note: 'Nailed it! "what" (= the thing that) turns "you mean" into one clean object.' },
            { text: 'who', correct: false, note: 'We mean content, not a person.' },
            { text: 'if', correct: false, note: '"if" means whether.' }
          ],
          fixedSentence: 'I understand what you mean.'
        },
        {
          mission: 'REPORTED SPEECH (转述打包盒): Turn "Are you ready?" into a smooth reported question!',
          brokenDisplay: ['She', 'asked', '⚡', 'I', 'was', 'ready.'],
          chinese: '她问我准备好了没有（脱引号 + 恢复陈述语序）。',
          tools: [
            { text: 'if', correct: true, note: 'Spot on! "if" (or "whether") packs a yes/no question and flattens "was I" → "I was"!' },
            { text: 'what', correct: false, note: 'There is no "what" in "Are you ready?" — use "if / whether"!' },
            { text: 'who', correct: false, note: 'Not asking about a person.' }
          ],
          fixedSentence: 'She asked if I was ready.'
        },
        {
          mission: 'REPORTED SPEECH (转述打包盒): Turn "I will be late" into reported speech!',
          brokenDisplay: ['He', 'said', '⚡', 'he', 'would', 'be late.'],
          chinese: '他说他会迟到（用 that 打包陈述内容，口语常可省略）。',
          tools: [
            { text: 'that', correct: true, note: 'Clean! "that" safely wraps a reported statement inside "He said...".' },
            { text: 'if', correct: false, note: 'He stated a fact, not a question — use "that"!' },
            { text: 'which', correct: false, note: '"which" modifies a noun, not a verb like "said".' }
          ],
          fixedSentence: 'He said that he would be late.'
        }
      ],
      chunks: [
        { en: 'Although it was late, we kept going.', zh: '虽然很晚了，我们还是继续（无 but）' },
        { en: 'the girl who lent me an umbrella', zh: '借给我伞的女孩（who 打包人物事件）' },
        { en: 'She asked if I was ready.', zh: '她问我准备好了没有（转述疑问恢复平语序）' },
        { en: 'I see what you mean.', zh: '我懂你的意思（what 打包内容当宾语）' }
      ]
    },

    /* ======================================================================
       STAGE 4: COMPRESSOR + SPOTLIGHT + PHRASAL VERB REACTOR
       ====================================================================== */
    {
      id: 'stage4',
      kicker: 'Stage 4 · Sleek Density (高密精炼)',
      shortTitle: 'Compressor · Spotlight · Phrasals',
      title: 'Hydraulic Compression, Spotlight Flip & Phrasal Verb Reactor (压缩·聚光灯·短语动词)',
      levelTag: 'B1+ Native Flow',
      subtitle:
        'Crush clunky clauses (to do/doing/done), flip focus with Passive Voice, and collide simple verbs with Stage 2 space particles in the Phrasal Verb Reactor (短语动词反应炉)!',
      tensionLabel: 'What Tension Forced This to Grow? (上一阶遇到了什么张力？)',
      tensionText:
        'Stage 3 clauses feel heavy like cargo trains, and active voice locks the spotlight on the actor. Even worse, your B1 English can still sound like a textbook dictionary ("postpone / reject / cancel") while natives collide simple verbs + space particles ("put off / turn down / call off") to paint physical images!',
      toyType: 'compressor_spotlight',
      toyName: 'Sleek Lab: Compressor · Spotlight · Phrasal Verb Reactor (精炼三合一)',
      toyBadge: '3 Mini-Toys · B1+ Native Flow',
      modules: [
        'Verb Compression (to do / doing / done)',
        'Spotlight Flip (Passive: be + done)',
        'Phrasal Verb Reactor (极简动词 × 空间粒子)'
      ],
      insightTitle: 'Non-Finite = Compressed Clause; Phrasal Verbs = Verb × 3D Space Image',
      insightBody:
        'Crush "who is / which was" for sleek flow. And stop memorizing phrasal verbs blindly — read their physical space image: "put + off" (push off the desk) = postpone; "turn + down" (twist knob down) = lower volume / reject!',
      boundaryTitle: 'Closed Loop & Growth Boundary (当下闭环与边界)',
      boundaryBody:
        'Your English now carries authentic B1+ rhythm, focus control, and native everyday verbs. Final leap in Stage 5: Politeness Dials, Present Perfect Beams, and Parallel Universes.',
      compressLevels: [
        {
          title: 'Level 1/4: Click red clunky links to crush this cargo-train sentence!',
          segments: [
            { text: 'The girl ', crushable: false },
            { text: 'who is', crushable: true, id: 'c1' },
            { text: ' sitting next to me is reading a book ', crushable: false },
            { text: 'which was', crushable: true, id: 'c2' },
            { text: ' written in Tokyo.', crushable: false }
          ],
          finalSentence: 'The girl sitting next to me is reading a book written in Tokyo.',
          zh: '坐在我旁边的女孩正在读一本写于东京的书。（doing 主动 + done 被动）'
        },
        {
          title: 'Level 2/4: Crush a purpose clause into a 2-letter capsule "to"!',
          segments: [
            { text: 'I stopped by the cafe ', crushable: false },
            { text: 'so that I could', crushable: true, id: 'c3', replaceWith: 'to' },
            { text: ' grab a quick coffee.', crushable: false }
          ],
          finalSentence: 'I stopped by the cafe to grab a quick coffee.',
          zh: '我顺路去了趟咖啡馆快速买杯咖啡。（to do 表目的）'
        },
        {
          title: 'Level 3/4: Crush a heavy "Because I was..." opener into a punchy participle!',
          segments: [
            { text: '', crushable: false },
            { text: 'Because I was', crushable: true, id: 'c4', capitalizeNext: true },
            { text: ' exhausted from the trip, I fell asleep on the train.', crushable: false }
          ],
          finalSentence: 'Exhausted from the trip, I fell asleep on the train.',
          zh: '旅途疲惫不堪，我在火车上睡着了。（砍掉冗余主谓，直奔状态）'
        },
        {
          title: 'Level 4/4: Compress a workplace email sentence for executive style!',
          segments: [
            { text: 'Anyone ', crushable: false },
            { text: 'who is', crushable: true, id: 'c6' },
            { text: ' interested in the project can reply ', crushable: false },
            { text: 'in order', crushable: true, id: 'c7' },
            { text: ' to join the kickoff call.', crushable: false }
          ],
          finalSentence: 'Anyone interested in the project can reply to join the kickoff call.',
          zh: '任何对该项目感兴趣的人都可以回复加入启动会。'
        }
      ],
      spotlightPairs: [
        {
          context: 'Work: "Who fixed the bug?" vs "Is the bug fixed yet?"',
          actorLabel: 'Spotlight on [Engineer] (主动)',
          receiverLabel: 'Spotlight on [The Bug] (被动)',
          active: 'The engineer fixed the bug.',
          passive: 'The bug was fixed (by the engineer).',
          activeNote: 'Active Voice: highlights WHO did it — great for giving credit.',
          passiveNote: 'Passive Voice: jumps straight to the result — the bug is gone!'
        },
        {
          context: 'Office EQ: "The boss canceled it" vs "The meeting was canceled"',
          actorLabel: 'Spotlight on [The Boss] (主动)',
          receiverLabel: 'Spotlight on [The Meeting] (被动)',
          active: 'The boss canceled the meeting.',
          passive: 'The meeting was canceled.',
          activeNote: 'Active Voice: points the finger straight at the boss.',
          passiveNote: 'Passive Voice: neutral, diplomatic, and drama-free.'
        },
        {
          context: 'Delivery: "The driver delivered it" vs "Your package was delivered"',
          actorLabel: 'Spotlight on [Driver] (主动)',
          receiverLabel: 'Spotlight on [Package] (被动)',
          active: 'The driver delivered your package.',
          passive: 'Your package was delivered.',
          activeNote: 'Active Voice: focuses on the driver.',
          passiveNote: 'Passive Voice: puts YOUR package right in the spotlight!'
        }
      ],
      phrasalReactor: {
        verbs: ['put', 'turn', 'get', 'call', 'give'],
        particles: ['off', 'down', 'over', 'up', 'out'],
        combos: {
          'put+off': { emoji: '📅➡️', formal: 'postpone (推迟)', image: 'Push a task OFF today\'s desk to later', ex: 'Never put off today\'s work until tomorrow.' },
          'put+up': { emoji: '🏠⬆️', formal: 'host / tolerate (留宿/忍受)', image: 'Hold up a sign or put up with noise', ex: 'I can\'t put up with this loud noise.' },
          'put+out': { emoji: '🧯💨', formal: 'extinguish (扑灭)', image: 'Push fire OUT of existence', ex: 'Firefighters put out the fire quickly.' },
          'turn+down': { emoji: '🎛️⬇️', formal: 'reject / lower (拒绝/调低)', image: 'Twist a volume knob DOWN — or turn down an offer', ex: 'She turned down the job offer politely.' },
          'turn+up': { emoji: '🎉⬆️', formal: 'appear / increase (现身/调高)', image: 'Pop UP into view unexpectedly', ex: 'He finally turned up at 9 PM.' },
          'turn+out': { emoji: '🎭✨', formal: 'prove to be (结果竟然是)', image: 'Flip inside OUT to reveal the final result', ex: 'The trip turned out better than expected!' },
          'get+over': { emoji: '🧗‍♂️🌈', formal: 'recover from (熬过/释怀)', image: 'Climb OVER a wall or breakup and move on', ex: 'It took months to get over the flu.' },
          'get+up': { emoji: '⏰🛏️', formal: 'rise from bed (起床)', image: 'Move your body UP off the bed', ex: 'I usually get up at seven.' },
          'call+off': { emoji: '📢❌', formal: 'cancel (取消)', image: 'Call everyone OFF the field — game canceled', ex: 'They called off the outdoor concert due to rain.' },
          'give+up': { emoji: '🏳️🙌', formal: 'quit / surrender (放弃)', image: 'Raise both hands UP in surrender', ex: 'Don\'t give up — you\'re almost there!' },
          'give+out': { emoji: '📦👐', formal: 'distribute / run out (分发/耗尽)', image: 'Hand items OUT from center to crowd', ex: 'Volunteers gave out free water.' }
        }
      },
      chunks: [
        { en: 'We had to call off the meeting.', zh: '我们不得不取消会议（call off = cancel）' },
        { en: 'She turned down the offer.', zh: '她委婉拒绝了录用通知（turn down = reject）' },
        { en: 'Never put off important tasks.', zh: '别推迟重要任务（put off = postpone）' },
        { en: 'The girl sitting next to me is a designer.', zh: '坐在我旁边的女孩是设计师（doing 压缩）' }
      ]
    },

    /* ======================================================================
       STAGE 5: TONE MIXER + PRESENT PERFECT BEAM + PARALLEL UNIVERSE
       ====================================================================== */
    {
      id: 'stage5',
      kicker: 'Stage 5 · Tone, Depth & What-If (语气·纵深·虚拟)',
      shortTitle: 'Tone · Perfect · Parallel Universe',
      title: 'Modal Dials, Present Perfect Beams & Parallel Universes (情态·完成体·虚拟语气)',
      levelTag: 'B2 Complete System',
      subtitle:
        'Discover the grand unified secret of English: Past Form = Distance (过去形态 = 距离感) — Distance in Time (Past), Distance in Social Politeness (Could/Would), and Distance from Reality (If I were)!',
      tensionLabel: 'What Tension Forced This to Grow? (上一阶遇到了什么张力？)',
      tensionText:
        'Stage 4 makes you sharp and sleek, yet three human layers remain: (1) Without Modal Filters, blunt sentences offend foreign bosses; (2) Simple Past cannot beam a past event into NOW; (3) Real conditions ("If I am you") sound absurd when you want to imagine a Parallel Universe ("If I were you, I would...") or express regret ("I should have left earlier")!',
      toyType: 'tone_perfect',
      toyName: 'Master Console: Tone Mixer · Perfect Beam · Parallel Universe (终极三合一)',
      toyBadge: '3 Mini-Toys · B2 Grand Finale',
      modules: [
        'Modal Attitude Lens (must / should / could / might)',
        'Present Perfect Beam (have + done → NOW)',
        'Parallel Universe Filter (虚拟语气: If I were / would have)'
      ],
      insightTitle: 'The Grand Unified Rule: Past Form = Distance (时间远 · 礼貌远 · 现实远)',
      insightBody:
        'Why do polite requests ("Could you..."), past events ("worked"), and imaginary worlds ("If I were you, I would...") ALL step back into past verb forms? Because stepping back creates DISTANCE — making time older, requests softer, and realities imaginary!',
      boundaryTitle: 'A1 → B2 Full Organic System Complete (入门到中级完整闭环)',
      boundaryBody:
        'From ONE Minimal Event Core seed, you have grown the entire A1–B2 operating system of English — including articles, pronouns, irregulars, There-be, comparatives, clauses, reported speech, phrasal verbs, modals, perfect beams, and parallel universes!',
      toneScenarios: [
        {
          id: 'boss_slide',
          name: '📊 Slide Error (提醒总监PPT有错)',
          prompt: 'You spotted a wrong number on your director\'s slide. Turn the Modal Dial!',
          levels: [
            { modal: 'must', sentence: 'You must change this slide right now.', avatar: '🤯', reactionTitle: 'Politeness Nuke! (语气核打击)', reactionDesc: '100% grammatical, 0% diplomacy — sounds like a military command!', toneColor: '#ef4444' },
            { modal: 'should', sentence: 'You should change this slide.', avatar: '🤨', reactionTitle: 'A Bit Preachy (略显说教)', reactionDesc: 'Fine for close peers, still a bit sharp upward.', toneColor: '#f59e0b' },
            { modal: 'could', sentence: 'Could we tweak this slide a little?', avatar: '😊', reactionTitle: 'Workplace Gold! (职场黄金档)', reactionDesc: '"Could + we" turns criticism into smooth teamwork.', toneColor: '#10b981' },
            { modal: 'might', sentence: 'We might want to double-check this slide.', avatar: '🤝', reactionTitle: 'Diplomat Mode (外交官级超柔和)', reactionDesc: 'Ultra-smooth face-saving phrasing for executives.', toneColor: '#4648d9' }
          ]
        },
        {
          id: 'urgent_favor',
          name: '🙏 Urgent File (催同事发文件)',
          prompt: 'You need a file from a busy teammate before 5 PM. Watch their mood change!',
          levels: [
            { modal: 'imperative', sentence: 'Send me the file before 5 PM.', avatar: '😤', reactionTitle: 'Cold Command (冷冰冰命令)', reactionDesc: 'Bare imperative sounds bossy.', toneColor: '#ef4444' },
            { modal: 'need to', sentence: 'You need to send me the file today.', avatar: '😐', reactionTitle: 'Firm Pressure (明显施压)', reactionDesc: 'Creates friction with a peer.', toneColor: '#f59e0b' },
            { modal: 'could', sentence: 'Could you send over the file by 5 PM?', avatar: '🙂', reactionTitle: 'Friendly & Clear (礼貌干脆)', reactionDesc: 'Everyday workplace standard.', toneColor: '#10b981' },
            { modal: 'would mind', sentence: 'Would you mind sending the file by 5 PM?', avatar: '😄', reactionTitle: 'Extra Thoughtful (体贴周到)', reactionDesc: 'Shows deep respect for their time!', toneColor: '#4648d9' }
          ]
        }
      ],
      perfectPairs: [
        {
          id: 'key',
          title: '🔑 Key Locked Out (过去结果咬住现在)',
          past: {
            sentence: 'I lost my key yesterday.',
            visual: 'Yesterday 🔑❌ ······ NOW 🏠 (disconnected dot)',
            explain: 'Simple Past only reports a finished past fact.'
          },
          perfect: {
            sentence: 'I have lost my key!',
            visual: 'Past 🔑❌ ━━━━━━━▶ NOW 🚪🔒 (locked out RIGHT NOW!)',
            explain: 'Present Perfect beams the past crisis straight into NOW!'
          }
        },
        {
          id: 'tokyo',
          title: '🗼 Living in Tokyo (过去延续到现在)',
          past: {
            sentence: 'I lived in Tokyo for 3 years.',
            visual: '[ 3 yrs in Tokyo ] ······ NOW ✈️ (finished)',
            explain: 'Simple Past closes the chapter: no longer living there.'
          },
          perfect: {
            sentence: 'I have lived in Tokyo for 3 years.',
            visual: '3 yrs ago 🗼 ━━━━━━━▶ NOW 🗼 (still living here today!)',
            explain: 'Present Perfect stretches a live line right into today!'
          }
        },
        {
          id: 'paris',
          title: '🌍 Life Experience (人生经验累积至今)',
          past: {
            sentence: 'I visited Paris in 2022.',
            visual: '2022 🗼 ······ NOW (one specific trip)',
            explain: 'Simple Past zooms into that single 2022 trip.'
          },
          perfect: {
            sentence: 'I have been to Paris twice.',
            visual: 'Birth ━━━━━━━━━━▶ NOW (Total counter: 2x)',
            explain: 'Present Perfect counts life experience up to NOW.'
          }
        }
      ],
      parallelPairs: [
        {
          id: 'advice',
          title: '🪞 Stepping Into Someone\'s Shoes (换位建议)',
          reality: {
            sentence: 'If I have time, I will take the job.',
            note: 'REALITY (真实可能): Maybe I really will have time → Present + will.'
          },
          whatif: {
            sentence: 'If I were you, I would take the job.',
            note: 'PARALLEL UNIVERSE (平行宇宙): I can NEVER be you! Verbs step back 1 notch: am → were, will → would!'
          }
        },
        {
          id: 'regret',
          title: '⏪ Time-Travel Regret (昨晚本该早点睡)',
          reality: {
            sentence: 'I should go to bed earlier tonight.',
            note: 'REALITY (今晚还来得及): Present advice for tonight → should + base verb.'
          },
          whatif: {
            sentence: 'I should have gone to bed earlier last night.',
            note: 'PAST PARALLEL UNIVERSE (时光倒流遗憾): Already happened! "should have + done" = 本该做却没做!'
          }
        },
        {
          id: 'lottery',
          title: '🏝️ Dreaming Big (如果中了彩票)',
          reality: {
            sentence: 'If I save enough money, I will travel to Japan.',
            note: 'REALITY (现实计划): Totally achievable → save + will.'
          },
          whatif: {
            sentence: 'If I won the lottery, I would buy a small island.',
            note: 'PARALLEL UNIVERSE (白日梦): Pure imagination → win steps back to won, will steps back to would!'
          }
        }
      ],
      chunks: [
        { en: 'If I were you, I would take the offer.', zh: '如果我是你，我会接这个 offer（平行宇宙退一格）' },
        { en: 'I should have left earlier.', zh: '我本该早点出发的（过去遗憾 should have done）' },
        { en: 'Could we double-check this?', zh: '我们能再核对一下吗？（社交距离委婉）' },
        { en: 'I have lost my key!', zh: '我把钥匙弄丢了！（过去结果连向此刻）' }
      ]
    }
  ],

  /* ========================================================================
     60-SECOND VIRAL DIAGNOSTIC QUIZ (8 Questions)
     ======================================================================== */
  quiz: {
    title: 'How Many Cylinders Is Your English Brain? (你的英语大脑是几缸发动机？)',
    subtitle: '8 fast gut-reaction questions (直觉防翻车题) — get your shareable PNG Diagnosis Poster (诊断海报)!',
    timePerQuestion: 8,
    questions: [
      {
        q: 'You want to say "我非常喜欢猫" fast. Which button do you hit?',
        options: [
          { text: 'I very like cats.', score: 0, tag: 'dual', roast: '🚨 Alert! "very" cannot jump-start a verb engine — it sounds like "I very-ly like cats"!' },
          { text: 'I like cats very much.', score: 1, tag: 'smooth', roast: '💚 Clean! Keep the core tight (I like cats), and drop "very much" at the end.' },
          { text: 'I am very like cats.', score: 0, tag: 'dual', roast: '💥 Double-Heart Crash (双核过载)! "am" and "like" collided head-on!' }
        ]
      },
      {
        q: 'Your foreign boss has a typo on their slide (PPT有错). How do you speak up?',
        options: [
          { text: 'You must fix this number.', score: 0, tag: 'nuke', roast: '💣 Politeness Nuke (礼貌核弹)! Your boss thinks you just issued a military order.' },
          { text: 'Could we double-check this number?', score: 1, tag: 'smooth', roast: '🤝 Executive EQ! "Could we" turns a critique into teamwork.' },
          { text: 'You should change it quickly.', score: 0, tag: 'nuke', roast: '🤨 Still too sharp — sounds like a strict teacher.' }
        ]
      },
      {
        q: 'You want to say "桌上有两杯咖啡" naturally:',
        options: [
          { text: 'The table has two coffees.', score: 0, tag: 'dual', roast: '🪑 Alive table! Tables are not humans — use "There are" to declare presence!' },
          { text: 'There are two cups of coffee on the table.', score: 1, tag: 'smooth', roast: '💚 Native spatial pro! Dummy spotlight "There are" + uncountable container!' },
          { text: 'There is two coffee on table.', score: 0, tag: 'dual', roast: '🚨 Naked noun + plural mismatch! Needs "There are" and "the table".' }
        ]
      },
      {
        q: 'How do you say "这款手机比那款更贵"?',
        options: [
          { text: 'This phone is more expensive than that one.', score: 1, tag: 'smooth', roast: '⚖️ Balance Scale Master! 3-syllable "expensive" calls in the "more" lever.' },
          { text: 'This phone is expensiver than that one.', score: 0, tag: 'train', roast: '👅 Tongue-twister jam! Long words refuse "-er" tails.' },
          { text: 'This phone is more expensiver than that one.', score: 0, tag: 'dual', roast: '💥 Double comparative overload! Pick "more", never stack both!' }
        ]
      },
      {
        q: 'Translate "虽然下雨了，但我还是去了" without a crash:',
        options: [
          { text: 'Although it rained, but I still went.', score: 0, tag: 'train', roast: '🚨 Classic Chinese double-bridge! In English, "although" and "but" NEVER appear together.' },
          { text: 'Although it rained, I still went.', score: 1, tag: 'smooth', roast: '💚 Spot on! One logic bridge is all you need.' },
          { text: 'It rained, I still went.', score: 0, tag: 'dual', roast: '💥 Two verb hearts colliding with no bridge between them!' }
        ]
      },
      {
        q: 'Your team had to cancel the outdoor event. What sounds most natural in spoken English?',
        options: [
          { text: 'We had to call off the event.', score: 1, tag: 'smooth', roast: '⚛️ Phrasal Verb Pro! "call off" is crisp, natural native English.' },
          { text: 'We had to put down the event.', score: 0, tag: 'train', roast: '😱 Wait — "put down" means criticize or euthanize a pet! You meant "call off"!' },
          { text: 'The event canceled itself.', score: 0, tag: 'dual', roast: '👻 Spooky! Did the event grow legs and cancel itself?' }
        ]
      },
      {
        q: 'You are locked outside your apartment RIGHT NOW (此刻正被锁门外). What do you text?',
        options: [
          { text: 'I have lost my key!', score: 1, tag: 'smooth', roast: '⚡ Perfect Beam! Past loss shooting straight into your current crisis.' },
          { text: 'I lose my key yesterday.', score: 0, tag: 'dual', roast: '⏰ Time-axis glitch! "yesterday" demands past tense.' },
          { text: 'I was losing my key.', score: 0, tag: 'train', roast: '🎥 Sounds like a slow-motion movie of your key falling!' }
        ]
      },
      {
        q: 'Give advice by stepping into your friend\'s shoes ("如果我是你，我会接这个offer"):',
        options: [
          { text: 'If I were you, I would take the offer.', score: 1, tag: 'smooth', roast: '🌌 Parallel Universe Pro! Stepping back to "were + would" signals pure imagination.' },
          { text: 'If I am you, I will take the offer.', score: 0, tag: 'nuke', roast: '🪞 Identity crisis! "If I am you" sounds like you might literally turn into them tomorrow!' },
          { text: 'If I was you, I take the offer.', score: 0, tag: 'dual', roast: 'Almost! Don\'t forget the parallel-universe modal "would"!' }
        ]
      }
    ],
    archetypes: {
      dual: {
        badge: 'DIAGNOSIS · 01',
        title: 'Dual-Core Supercar (双核过载·中式超跑)',
        emoji: '🏎️💨',
        color: '#e0483e',
        roast: 'You pack 3 verb hearts into 1 sentence — so much horsepower that native CPUs overheat (马力太猛老外CPU烧干).',
        patch: 'Your Patch: Play Stage 0 Seed Lab & Stage 3 Heartbeat Alarm for 2 mins!',
        recommendStage: 'seed'
      },
      nuke: {
        badge: 'DIAGNOSIS · 02',
        title: 'Politeness Nuke (礼貌核弹·直球战神)',
        emoji: '💣😎',
        color: '#d97706',
        roast: 'Your grammar works, but without Modal Filters every suggestion sounds like a military ultimatum (开口像发最后通牒).',
        patch: 'Your Patch: Spin Stage 5 Tone Mixer & Parallel Universe Switch for 2 mins!',
        recommendStage: 'stage5'
      },
      train: {
        badge: 'DIAGNOSIS · 03',
        title: 'Cargo-Train Collector (绿皮火车·从句收藏家)',
        emoji: '🚂🚃',
        color: '#4648d9',
        roast: 'Solid foundation, heavy luggage — your sentences drag 5 extra clause cars (一句挂五节车厢). Time to compress!',
        patch: 'Your Patch: Play Stage 4 Hydraulic Compressor & Phrasal Verb Reactor!',
        recommendStage: 'stage4'
      },
      smooth: {
        badge: 'DIAGNOSIS · 04',
        title: 'Native Hybrid Master (母语丝滑·混动大师)',
        emoji: '⚡🌿',
        color: '#0f9d68',
        roast: 'Steady single heart, sharp tone control, sleek flow — native speakers will ask where you studied (老外听了都想问在哪学的)!',
        patch: 'Next Step: Explore Stage 4 Phrasal Reactor & Stage 5 Parallel Universe!',
        recommendStage: 'stage4'
      }
    }
  }
};
