document.addEventListener('DOMContentLoaded', () => {
  const mascots = ['🐯','🦊','🐼','🐸','🐵','🐶','🦁','🐻','🐰','🐨','🐧','🦄'];

  const celebration = {
    layer: document.getElementById('confettiLayer'),
    modal: document.getElementById('celebration'),
    title: document.getElementById('celebrationTitle'),
    text: document.getElementById('celebrationText'),
    close: document.getElementById('celebrationClose')
  };

  function showCelebration(title, text) {
    celebration.title.textContent = title;
    celebration.text.textContent = text;
    celebration.modal.classList.add('is-showing');
    celebration.modal.setAttribute('aria-hidden', 'false');
    celebration.layer.innerHTML = '';

    const colors = ['#ff6fb4', '#6c63ff', '#37b7ff', '#ffcb47', '#39c389', '#ff8747'];
    for (let i = 0; i < 36; i += 1) {
      const piece = document.createElement('span');
      piece.className = 'confetti';
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.background = colors[i % colors.length];
      piece.style.setProperty('--x-shift', `${(Math.random() * 120 - 60).toFixed(1)}vw`);
      piece.style.animationDelay = `${(Math.random() * 280).toFixed(0)}ms`;
      piece.style.animationDuration = `${1500 + Math.random() * 900}ms`;
      celebration.layer.appendChild(piece);
    }
  }

  celebration.close.addEventListener('click', () => {
    celebration.modal.classList.remove('is-showing');
    celebration.modal.setAttribute('aria-hidden', 'true');
  });

  celebration.modal.addEventListener('click', (event) => {
    if (event.target === celebration.modal) {
      celebration.close.click();
    }
  });

  // 单败淘汰赛
  const elimination = {
    input: document.getElementById('eliminationTeams'),
    value: document.getElementById('eliminationTeamsValue'),
    arena: document.getElementById('eliminationArena'),
    matchCount: document.getElementById('eliminationMatchCount'),
    remaining: document.getElementById('eliminationRemaining'),
    formula: document.getElementById('eliminationFormula'),
    explain: document.getElementById('eliminationExplain'),
    stepBtn: document.getElementById('eliminationStep'),
    resetBtn: document.getElementById('eliminationReset'),
    state: { total: 6, alive: 6, played: 0 }
  };

  function renderElimination() {
    elimination.value.textContent = elimination.state.total;
    elimination.matchCount.textContent = elimination.state.played;
    elimination.remaining.textContent = elimination.state.alive;
    elimination.formula.textContent = `总场数 = ${elimination.state.total} - 1 = ${elimination.state.total - 1}`;
    elimination.arena.innerHTML = '';

    for (let i = 0; i < elimination.state.total; i += 1) {
      const token = document.createElement('div');
      token.className = 'team-token';
      if (i >= elimination.state.alive) token.classList.add('is-out');
      if (elimination.state.alive === 1 && i === 0) token.classList.add('is-winner');
      token.innerHTML = `<span class="team-token__emoji">${mascots[i % mascots.length]}</span><strong>队伍 ${i + 1}</strong>`;
      elimination.arena.appendChild(token);
    }

    if (elimination.state.alive === 1) {
      elimination.explain.textContent = `冠军出现啦！原来有 ${elimination.state.total} 支队伍，只要每场淘汰 1 支，最后剩 1 支，总共淘汰 ${elimination.state.total - 1} 次，所以一共比赛 ${elimination.state.total - 1} 场。`;
      elimination.stepBtn.disabled = true;
      elimination.stepBtn.style.opacity = '0.55';
    } else {
      elimination.explain.textContent = `现在有 ${elimination.state.total} 支队伍，已经淘汰了 ${elimination.state.played} 支。每进行 1 场比赛，就会少 1 支队伍，所以总场数一定等于队伍总数减 1。`;
      elimination.stepBtn.disabled = false;
      elimination.stepBtn.style.opacity = '1';
    }
  }

  function resetElimination() {
    const total = Number(elimination.input.value);
    elimination.state = { total, alive: total, played: 0 };
    renderElimination();
  }

  elimination.input.addEventListener('input', resetElimination);
  elimination.stepBtn.addEventListener('click', () => {
    if (elimination.state.alive > 1) {
      elimination.state.alive -= 1;
      elimination.state.played += 1;
      renderElimination();
    }
  });
  elimination.resetBtn.addEventListener('click', resetElimination);
  renderElimination();

  // 单循环赛
  const roundRobin = {
    input: document.getElementById('roundRobinTeams'),
    value: document.getElementById('roundRobinTeamsValue'),
    stage: document.getElementById('roundRobinStage'),
    lines: document.getElementById('roundRobinLines'),
    count: document.getElementById('roundRobinCount'),
    formula: document.getElementById('roundRobinFormula'),
    explain: document.getElementById('roundRobinExplain'),
    stepBtn: document.getElementById('roundRobinStep'),
    resetBtn: document.getElementById('roundRobinReset'),
    state: { total: 5, pairs: [], current: 0, positions: [] }
  };

  function buildPairs(n) {
    const pairs = [];
    for (let i = 0; i < n; i += 1) {
      for (let j = i + 1; j < n; j += 1) {
        pairs.push([i, j]);
      }
    }
    return pairs;
  }

  function setRoundRobinPositions(n) {
    const positions = [];
    const centerX = 180;
    const centerY = 140;
    const radiusX = 122;
    const radiusY = 92;

    for (let i = 0; i < n; i += 1) {
      const angle = (-Math.PI / 2) + (i * Math.PI * 2 / n);
      positions.push({
        x: centerX + Math.cos(angle) * radiusX,
        y: centerY + Math.sin(angle) * radiusY
      });
    }
    roundRobin.state.positions = positions;
  }

  function renderRoundRobin() {
    const n = roundRobin.state.total;
    roundRobin.value.textContent = n;
    roundRobin.count.textContent = roundRobin.state.current;
    roundRobin.formula.textContent = `${n} × ${n - 1} ÷ 2 = ${roundRobin.state.pairs.length}`;

    roundRobin.stage.innerHTML = '';
    setRoundRobinPositions(n);

    roundRobin.state.positions.forEach((pos, index) => {
      const node = document.createElement('div');
      node.className = 'round-robin-node';
      node.style.left = `${pos.x}px`;
      node.style.top = `${pos.y}px`;
      node.textContent = index + 1;
      roundRobin.stage.appendChild(node);
    });

    roundRobin.lines.innerHTML = '';
    roundRobin.state.pairs.slice(0, roundRobin.state.current).forEach(([a, b]) => {
      const p1 = roundRobin.state.positions[a];
      const p2 = roundRobin.state.positions[b];
      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', p1.x);
      line.setAttribute('y1', p1.y);
      line.setAttribute('x2', p2.x);
      line.setAttribute('y2', p2.y);
      roundRobin.lines.appendChild(line);
    });

    if (roundRobin.state.current >= roundRobin.state.pairs.length) {
      roundRobin.explain.textContent = `所有连线都完成啦！一共出现 ${roundRobin.state.pairs.length} 场，因为每一对队伍只连 1 次线，所以总场数是 ${n} × ${n - 1} ÷ 2。`;
      roundRobin.stepBtn.disabled = true;
      roundRobin.stepBtn.style.opacity = '0.55';
    } else {
      roundRobin.explain.textContent = `已经安排了 ${roundRobin.state.current} 场。把每两个队伍配成一对，所有不同的组合都要出现一次，所以最后要除以 2，避免重复计算。`;
      roundRobin.stepBtn.disabled = false;
      roundRobin.stepBtn.style.opacity = '1';
    }
  }

  function resetRoundRobin() {
    const total = Number(roundRobin.input.value);
    roundRobin.state.total = total;
    roundRobin.state.pairs = buildPairs(total);
    roundRobin.state.current = 0;
    renderRoundRobin();
  }

  roundRobin.input.addEventListener('input', resetRoundRobin);
  roundRobin.stepBtn.addEventListener('click', () => {
    if (roundRobin.state.current < roundRobin.state.pairs.length) {
      roundRobin.state.current += 1;
      renderRoundRobin();
    }
  });
  roundRobin.resetBtn.addEventListener('click', resetRoundRobin);
  resetRoundRobin();

  // 点线图推理
  const graph = {
    svg: document.getElementById('graphSvg'),
    explain: document.getElementById('graphExplain'),
    answer: document.getElementById('graphAnswer'),
    nextBtn: document.getElementById('graphNext'),
    resetBtn: document.getElementById('graphReset'),
    step: 0,
    nodes: {
      A: { x: 170, y: 38 },
      B: { x: 60, y: 116 },
      C: { x: 135, y: 196 },
      D: { x: 205, y: 196 },
      E: { x: 280, y: 116 }
    },
    steps: [
      {
        lines: [],
        text: '先看 A。A 赛了 4 场，而一共有另外 4 个人，所以 A 一定和 B、C、D、E 都比过。',
        banner: '第一条线索：A 必须连向其他所有人。'
      },
      {
        lines: [['A', 'B'], ['A', 'C'], ['A', 'D'], ['A', 'E']],
        text: '再看 D。D 只赛了 1 场，而 A 已经和 D 比过了，所以 D 不能再连别的线。',
        banner: '第二条线索：D 的唯一一场比赛就是和 A。'
      },
      {
        lines: [['A', 'B'], ['A', 'C'], ['A', 'D'], ['A', 'E'], ['B', 'C'], ['B', 'E']],
        text: 'B 一共赛了 3 场，除了 A 之外，还需要再连 2 条线。D 不能连，所以 B 只能和 C、E 相连。',
        banner: '第三条线索：B 的另外两场是对 C 和 E。'
      },
      {
        lines: [['A', 'B'], ['A', 'C'], ['A', 'D'], ['A', 'E'], ['B', 'C'], ['B', 'E']],
        text: '现在数一数 E：E 和 A 连了 1 场，和 B 连了 1 场，一共 2 场。所以答案是 2 场。',
        banner: '答案出现：E 一共赛了 2 场！'
      }
    ]
  };

  function drawGraph() {
    graph.svg.innerHTML = '';
    const current = graph.steps[graph.step];
    current.lines.forEach(([from, to]) => {
      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', graph.nodes[from].x);
      line.setAttribute('y1', graph.nodes[from].y);
      line.setAttribute('x2', graph.nodes[to].x);
      line.setAttribute('y2', graph.nodes[to].y);
      line.setAttribute('class', 'graph-edge');
      graph.svg.appendChild(line);
    });

    Object.entries(graph.nodes).forEach(([name, pos]) => {
      const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      group.setAttribute('class', 'graph-node');
      const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      circle.setAttribute('cx', pos.x);
      circle.setAttribute('cy', pos.y);
      circle.setAttribute('r', 24);
      const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      text.setAttribute('x', pos.x);
      text.setAttribute('y', pos.y + 6);
      text.setAttribute('text-anchor', 'middle');
      text.textContent = name;
      group.appendChild(circle);
      group.appendChild(text);
      graph.svg.appendChild(group);
    });

    graph.explain.textContent = current.text;
    graph.answer.textContent = current.banner;

    if (graph.step >= graph.steps.length - 1) {
      graph.nextBtn.disabled = true;
      graph.nextBtn.style.opacity = '0.55';
    } else {
      graph.nextBtn.disabled = false;
      graph.nextBtn.style.opacity = '1';
    }
  }

  graph.nextBtn.addEventListener('click', () => {
    if (graph.step < graph.steps.length - 1) {
      graph.step += 1;
      drawGraph();
    }
  });
  graph.resetBtn.addEventListener('click', () => {
    graph.step = 0;
    drawGraph();
  });
  drawGraph();

  // 积分制标签切换
  const tabs = document.querySelectorAll('.tab');
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((item) => {
        item.classList.toggle('is-active', item === tab);
        item.setAttribute('aria-selected', item === tab ? 'true' : 'false');
      });
      document.querySelectorAll('.tab-panel').forEach((panel) => {
        panel.classList.toggle('is-active', panel.id === tab.dataset.tab);
      });
    });
  });

  const twoOneZeroMatches = document.getElementById('twoOneZeroMatches');
  const twoOneZeroMatchesValue = document.getElementById('twoOneZeroMatchesValue');
  const twoOneZeroTotal = document.getElementById('twoOneZeroTotal');
  function updateTwoOneZero() {
    const matches = Number(twoOneZeroMatches.value);
    const total = matches * 2;
    twoOneZeroMatchesValue.textContent = matches;
    twoOneZeroTotal.textContent = `总积分 = ${matches} × 2 = ${total}`;
  }
  twoOneZeroMatches.addEventListener('input', updateTwoOneZero);
  updateTwoOneZero();

  const threeOneZeroActual = document.getElementById('threeOneZeroActual');
  const threeOneZeroActualValue = document.getElementById('threeOneZeroActualValue');
  const threeOneZeroSummary = document.getElementById('threeOneZeroSummary');
  function updateThreeOneZero() {
    const actual = Number(threeOneZeroActual.value);
    const maxTotal = 45;
    const draws = maxTotal - actual;
    threeOneZeroActualValue.textContent = actual;
    threeOneZeroSummary.textContent = `最高总分 45，实际总分 ${actual}，少了 ${draws} 分，所以平局 ${draws} 场。`;
  }
  threeOneZeroActual.addEventListener('input', updateThreeOneZero);
  updateThreeOneZero();

  // 练习题
  const quizList = document.getElementById('quizList');
  const practiceProgressBar = document.getElementById('practiceProgressBar');
  const practiceProgressText = document.getElementById('practiceProgressText');

  const quizData = [
    {
      question: '1. 8 支队伍进行单循环赛，一共要比赛多少场？',
      options: ['16 场', '28 场', '56 场', '14 场'],
      answer: 1,
      explanation: '单循环赛总场数 = n × (n - 1) ÷ 2，所以是 8 × 7 ÷ 2 = 28。'
    },
    {
      question: '2. 5 人进行单败淘汰赛，一共需要比赛多少场？',
      options: ['4 场', '5 场', '6 场', '10 场'],
      answer: 0,
      explanation: '单败淘汰赛每场淘汰 1 人，5 人要淘汰到剩 1 人，所以共 5 - 1 = 4 场。'
    },
    {
      question: '3. 6 支队伍采用 2-1-0 积分制进行单循环赛，总积分是多少？',
      options: ['15 分', '30 分', '45 分', '60 分'],
      answer: 1,
      explanation: '6 支队伍单循环赛共有 6 × 5 ÷ 2 = 15 场，每场总分固定 2 分，所以总积分是 30 分。'
    },
    {
      question: '4. 6 支球队进行 3-1-0 积分制单循环赛，共 15 场，全部结束后总积分是 41 分，一共有几场平局？',
      options: ['3 场', '4 场', '5 场', '6 场'],
      answer: 1,
      explanation: '如果 15 场都分出胜负，总分应是 15 × 3 = 45。现在只有 41，少了 4 分，所以有 4 场平局。'
    },
    {
      question: '5. A、B、C、D、E 五人循环赛中，A 赛 4 场，B 赛 3 场，C 赛 2 场，D 赛 1 场，那么 E 赛了几场？',
      options: ['1 场', '2 场', '3 场', '4 场'],
      answer: 1,
      explanation: 'A 和所有人都比赛过；D 只和 A 比过；B 还要和 C、E 各比 1 场，所以 E 一共和 A、B 比了 2 场。'
    }
  ];

  const quizState = {
    correctSet: new Set(),
    finishedSet: new Set()
  };

  function updateProgress() {
    const solved = quizState.correctSet.size;
    const total = quizData.length;
    practiceProgressBar.style.width = `${(solved / total) * 100}%`;
    practiceProgressText.textContent = `${solved} / ${total}`;

    if (solved === total) {
      setTimeout(() => {
        showCelebration('全部答对啦！', '你已经获得“比赛小达人”称号，太厉害了！');
      }, 250);
    }
  }

  function buildQuiz() {
    quizList.innerHTML = '';
    quizData.forEach((item, quizIndex) => {
      const card = document.createElement('article');
      card.className = 'quiz-card';

      const title = document.createElement('h3');
      title.textContent = item.question;
      card.appendChild(title);

      const options = document.createElement('div');
      options.className = 'options';

      item.options.forEach((optionText, optionIndex) => {
        const button = document.createElement('button');
        button.className = 'option';
        button.textContent = optionText;

        button.addEventListener('click', () => {
          if (quizState.finishedSet.has(quizIndex)) return;

          quizState.finishedSet.add(quizIndex);
          const allButtons = options.querySelectorAll('.option');
          allButtons.forEach((btn, idx) => {
            if (idx === item.answer) btn.classList.add('is-correct');
            if (idx === optionIndex && idx !== item.answer) btn.classList.add('is-wrong');
            btn.disabled = true;
          });

          const feedback = document.createElement('div');
          feedback.className = 'feedback';
          feedback.textContent = item.explanation;
          card.appendChild(feedback);

          if (optionIndex === item.answer) {
            quizState.correctSet.add(quizIndex);
            showCelebration('答对啦！', '太棒了，你抓住了这个知识点！');
          }

          updateProgress();
        });

        options.appendChild(button);
      });

      card.appendChild(options);
      quizList.appendChild(card);
    });
  }

  buildQuiz();
  updateProgress();
});