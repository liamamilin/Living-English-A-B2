/* ==========================================================================
   Living English (活体英语) — Closed-Loop Self-Study Extension
   1) Micro-Stories + 18 Active Typed Output Tasks (Stages 0–5)
   2) Expanded Top 24 Irregular Verb Families (Stage 1)
   3) Expanded 19 Phrasal Verb Reactor Combos (Stage 4)
   ========================================================================== */

(function () {
  const stages = window.BOOK_DATA && window.BOOK_DATA.stages;
  if (!stages) return;

  const byId = Object.fromEntries(stages.map((s) => [s.id, s]));

  /* ------------------------------------------------------------------------
     1. Expand Stage 1 Irregular Verbs to Top 24 (6 Families × 4 Verbs)
     ------------------------------------------------------------------------ */
  if (byId.stage1) {
    byId.stage1.toyBadge = '2 Mini-Toys · 24 Irregulars · Output';
    byId.stage1.irregularFamilies = [
      {
        id: 'vip',
        name: '⭐ Super-VIP Daily (最高频日常)',
        pattern: 'go → went · see → saw · eat → ate · have → had',
        verbs: [
          { base: 'go', past: 'went', exPast: 'I went home early.', exNeg: "I didn't go home early." },
          { base: 'see', past: 'saw', exPast: 'We saw a great movie.', exNeg: "We didn't see the movie." },
          { base: 'eat', past: 'ate', exPast: 'He ate noodles for lunch.', exNeg: "He didn't eat lunch." },
          { base: 'have', past: 'had', exPast: 'They had a quick meeting.', exNeg: "They didn't have a meeting." }
        ]
      },
      {
        id: 'work',
        name: '💼 Action VIP (职场高频动作)',
        pattern: 'make → made · take → took · give → gave · get → got',
        verbs: [
          { base: 'make', past: 'made', exPast: 'She made a clear plan.', exNeg: "She didn't make a plan." },
          { base: 'take', past: 'took', exPast: 'I took the subway.', exNeg: "I didn't take the subway." },
          { base: 'give', past: 'gave', exPast: 'He gave me great advice.', exNeg: "He didn't give advice." },
          { base: 'get', past: 'got', exPast: 'We got your email.', exNeg: "We didn't get your email." }
        ]
      },
      {
        id: 'talk',
        name: '💬 Speak & Find (沟通与发现)',
        pattern: 'say → said · tell → told · come → came · find → found',
        verbs: [
          { base: 'say', past: 'said', exPast: 'She said yes right away.', exNeg: "She didn't say yes." },
          { base: 'tell', past: 'told', exPast: 'He told me the truth.', exNeg: "He didn't tell me." },
          { base: 'come', past: 'came', exPast: 'They came to the party.', exNeg: "They didn't come." },
          { base: 'find', past: 'found', exPast: 'I found my keys!', exNeg: "I didn't find my keys." }
        ]
      },
      {
        id: 'ia',
        name: '🎵 i → a Rhyme (元音滑音族)',
        pattern: 'drink → drank · sing → sang · swim → swam · begin → began',
        verbs: [
          { base: 'drink', past: 'drank', exPast: 'I drank two cups of coffee.', exNeg: "I didn't drink coffee." },
          { base: 'sing', past: 'sang', exPast: 'She sang a jazz song.', exNeg: "She didn't sing." },
          { base: 'swim', past: 'swam', exPast: 'We swam in the lake.', exNeg: "We didn't swim." },
          { base: 'begin', past: 'began', exPast: 'The class began at nine.', exNeg: "The class didn't begin on time." }
        ]
      },
      {
        id: 'ought',
        name: '🛒 -ought Family (短促奥特族)',
        pattern: 'buy → bought · think → thought · bring → brought · catch → caught',
        verbs: [
          { base: 'buy', past: 'bought', exPast: 'He bought a new laptop.', exNeg: "He didn't buy it." },
          { base: 'think', past: 'thought', exPast: 'I thought you knew.', exNeg: "I didn't think so." },
          { base: 'bring', past: 'brought', exPast: 'They brought snacks.', exNeg: "They didn't bring snacks." },
          { base: 'catch', past: 'caught', exPast: 'She caught the early train.', exNeg: "She didn't catch the train." }
        ]
      },
      {
        id: 'ept_same',
        name: '⚡ Short & Zero-Change (短促/不变族)',
        pattern: 'sleep → slept · feel → felt · put → put · cost → cost',
        verbs: [
          { base: 'sleep', past: 'slept', exPast: 'I slept like a baby.', exNeg: "I didn't sleep well." },
          { base: 'feel', past: 'felt', exPast: 'He felt much better.', exNeg: "He didn't feel tired." },
          { base: 'put', past: 'put', exPast: 'I put my keys here.', exNeg: "I didn't put them there." },
          { base: 'cost', past: 'cost', exPast: 'It cost ten dollars.', exNeg: "It didn't cost much." }
        ]
      }
    ];
  }

  /* ------------------------------------------------------------------------
     2. Expand Stage 4 Phrasal Verb Reactor to 19 Valid Combos
     ------------------------------------------------------------------------ */
  if (byId.stage4 && byId.stage4.phrasalReactor) {
    Object.assign(byId.stage4.phrasalReactor.combos, {
      'put+down': { emoji: '📝⬇️', formal: 'write down / set down (记下/放下)', image: 'Place an item or note DOWN onto a surface', ex: 'Put down your phone and look at this.' },
      'turn+off': { emoji: '🔌❌', formal: 'switch off (关掉电源)', image: 'Twist a switch OFF to stop the power', ex: 'Please turn off the lights before you leave.' },
      'turn+over': { emoji: '🔄📄', formal: 'flip / hand over (翻转/移交)', image: 'Flip an object OVER to the other side', ex: 'Turn over the page to see the answer.' },
      'get+out': { emoji: '🚪🏃', formal: 'exit / escape (出去/离开)', image: 'Move your body OUT of an enclosed space', ex: 'Let\'s get out of the office for lunch.' },
      'get+off': { emoji: '🚌👣', formal: 'step off transit (下车/下班)', image: 'Step OFF a bus, train, or work shift', ex: 'We get off the subway at the next stop.' },
      'get+down': { emoji: '🌧️⬇️', formal: 'feel low / climb down (情绪低落/下来)', image: 'Pull mood DOWN — often "get someone down"', ex: 'Don\'t let the rainy weather get you down.' },
      'call+up': { emoji: '📞⬆️', formal: 'telephone (打电话给)', image: 'Ring someone UP on the line', ex: 'I\'ll call up the hotel to confirm our booking.' },
      'call+out': { emoji: '📣👉', formal: 'shout / point out (喊出/公开指出)', image: 'Call something OUT into the open', ex: 'She called out the mistake during the review.' }
    });
  }

  /* ------------------------------------------------------------------------
     3. Micro-Stories & 18 Active Typed Output Tasks Across Stages 0–5
     ------------------------------------------------------------------------ */
  const closedLoops = {
    seed: {
      story: {
        title: '☕ Morning Cafe (零阶微短文：只有单核、冠词与代词)',
        lines: [
          'Tom enters a small cafe. The cafe is warm and quiet.',
          'He orders coffee. The coffee is hot and fresh.',
          'Mary works there. She knows him well, and she smiles at him.',
          'He likes her coffee. It wakes him up every morning.'
        ]
      },
      outputTasks: [
        {
          prompt: '1) Fix the naked noun & double-heart bug (修复冠词与双核): "I am like coffee." → Type the right sentence (我喜欢咖啡):',
          placeholder: 'Type here… (e.g. I like coffee.)',
          answers: ['i like coffee', 'i like coffee.'],
          hint: 'Kick out "am"! Water/coffee is uncountable, so no "a".'
        },
        {
          prompt: '2) Fill the Article Radar (填冠词 a 或 the): "I see a dog. ___ dog is cute."',
          placeholder: 'Type a or the…',
          answers: ['the'],
          hint: 'Second mention — both of us already see that dog!'
        },
        {
          prompt: '3) Swap Pronoun clothes (填正确宾格): "Mary likes Tom." → "She likes ___."',
          placeholder: 'Type him or he…',
          answers: ['him'],
          hint: 'Right side of the verb heart takes Object Pronoun (him).'
        }
      ]
    },

    stage1: {
      story: {
        title: '📧 Monday Morning (第一阶微短文：时间轴 + 助动词 + 不规则动词)',
        lines: [
          'Yesterday, Alex went to the office early and bought two coffees.',
          'He sent the weekly report, but he didn\'t check his phone.',
          'Right now, his manager is calling him: "Did you see my message?"',
          'Alex laughs: "Sorry! I will reply in five minutes."'
        ]
      },
      outputTasks: [
        {
          prompt: '1) Make it Past Negative (改写为过去否定): "I went to work." → "I ___ to work."',
          placeholder: "Type didn't go…",
          answers: ["didn't go", 'did not go'],
          hint: 'Use bodyguard "didn\'t" + base form "go" (never "didn\'t went")!'
        },
        {
          prompt: '2) Ask a Past Question (过去提问): "___ you buy the tickets yesterday?"',
          placeholder: 'Type Did or Do…',
          answers: ['did'],
          hint: 'Yesterday = past! Put the past bodyguard at the front.'
        },
        {
          prompt: '3) Type the Past Irregular (填 buy 的过去式): "She ___ a new laptop last week."',
          placeholder: 'Type past form of buy…',
          answers: ['bought'],
          hint: '-ought sound family: buy → b_ _ _ _ _.'
        }
      ]
    },

    stage2: {
      story: {
        title: '🛋️ Apartment Tour (第二阶微短文：3D介词 + There be + 比较级)',
        lines: [
          'Welcome to my new room! There is a wide desk next to the window.',
          'There are two green plants on the desk, and a soft rug under my chair.',
          'This apartment is smaller than my old one, but it is much quieter.',
          'Best of all, it is closer to the subway and more comfortable.'
        ]
      },
      outputTasks: [
        {
          prompt: '1) Use There be (不要说 The table has!): "___ two cups on the table."',
          placeholder: 'Type There is or There are…',
          answers: ['there are'],
          hint: 'Two cups = plural (复数) → There ___.'
        },
        {
          prompt: '2) Compare with a long word (长词比较级): "This phone is ___ than that one." (expensive)',
          placeholder: 'Type comparative form…',
          answers: ['more expensive'],
          hint: '3 syllables! Never write "expensiver" — use the "more" lever.'
        },
        {
          prompt: '3) Choose 3D Preposition (表面接触 vs 内部包裹): "There is a red apple ___ the tree."',
          placeholder: 'Type on or in…',
          answers: ['on'],
          hint: 'An apple grows attached to the tree surface → on!'
        }
      ]
    },

    stage3: {
      story: {
        title: '☔ Rainy Commute (第三阶微短文：逻辑桥 + 定语从句 + 转述)',
        lines: [
          'Although it rained heavily, I still went to the cafe.',
          'I met the designer who built our website last year.',
          'She asked if I liked the new layout, and I told her what I thought.',
          'We stayed for an hour because we had so much to share.'
        ]
      },
      outputTasks: [
        {
          prompt: '1) Connect Person Clause (填修饰人的包装词): "The girl ___ lent me an umbrella is my friend."',
          placeholder: 'Type who or which…',
          answers: ['who', 'that'],
          hint: 'For a person, use "who" (or "that").'
        },
        {
          prompt: '2) Flatten Reported Question (转述疑问恢复平语序): "Are you ready?" → "She asked if ___."',
          placeholder: 'Type I was ready…',
          answers: ['i was ready', 'i was ready.', 'i am ready', 'i am ready.'],
          hint: 'Flatten "was I" into normal order: "I was ready".'
        },
        {
          prompt: '3) Fix the Chinglish double-bridge (修复中式双连词): "Although it rained, but I went." → Remove the illegal word (写出删掉哪个词):',
          placeholder: 'Type the word to delete…',
          answers: ['but', 'although'],
          hint: 'In English, "although" and "but" NEVER appear in the same sentence!'
        }
      ]
    },

    stage4: {
      story: {
        title: '🚀 Product Launch (第四阶微短文：非谓语压缩 + 被动 + 短语动词)',
        lines: [
          'Tired from a long week, the team nearly called off the demo.',
          'A critical bug found on Friday was fixed overnight to save the launch.',
          'The designer sitting next to me turned down an early dinner to polish the slides.',
          'In the end, the presentation turned out better than anyone expected.'
        ]
      },
      outputTasks: [
        {
          prompt: '1) Compress the clause (砍掉 who is): "The man who is standing there" → "The man ___ there"',
          placeholder: 'Type 1 compressed word…',
          answers: ['standing'],
          hint: 'Active & in motion → keep the "-ing" form!'
        },
        {
          prompt: '2) Flip Spotlight to Passive (被动语态): "The meeting ___ canceled." (past)',
          placeholder: 'Type was or is…',
          answers: ['was'],
          hint: 'Past passive = was + done (was canceled).'
        },
        {
          prompt: '3) Use a Phrasal Verb (用短语动词替代 postpone): "Never ___ today\'s work until tomorrow."',
          placeholder: 'Type 2 words (verb + particle)…',
          answers: ['put off'],
          hint: 'Push a task OFF today\'s desk = put ___.'
        }
      ]
    },

    stage5: {
      story: {
        title: '✈️ Missed Flight & Diplomacy (第五阶微短文：情态旋钮 + 完成体 + 平行宇宙)',
        lines: [
          'I have lost my boarding pass, so I am stuck at the gate right now.',
          'I should have arrived at the airport an hour earlier!',
          'I walk up to the desk politely: "Could you help me print a new pass?"',
          'The agent smiles: "Of course. If I were you, I would also save a copy on your phone."'
        ]
      },
      outputTasks: [
        {
          prompt: '1) Soften a rude order (高情商改写): "You must check this." → "___ we double-check this?"',
          placeholder: 'Type a polite modal…',
          answers: ['could', 'can', 'might', 'shall'],
          hint: 'Step back 1 notch from "can" to "Could"!'
        },
        {
          prompt: '2) Present Perfect Beam (过去丢钥匙导致此刻进不去门): "I ___ lost my key!"',
          placeholder: 'Type have or had…',
          answers: ['have'],
          hint: 'Present Perfect = have + done (beaming straight into NOW).'
        },
        {
          prompt: '3) Parallel Universe Advice (平行宇宙退一格): "If I ___ you, I would take the job."',
          placeholder: 'Type were or am…',
          answers: ['were'],
          hint: 'I can never be you — step back into parallel universe "were"!'
        }
      ]
    }
  };

  Object.keys(closedLoops).forEach((id) => {
    if (byId[id]) {
      byId[id].story = closedLoops[id].story;
      byId[id].outputTasks = closedLoops[id].outputTasks;
    }
  });
})();
