// ── DATA ─────────────────────────────────────────────────────────────────────
const challenges = [
  {
    id: 1,
    title: "Login no Sistema",
    meta: "Sistema de Autenticação",
    difficulty: "easy",
    desc: "Fluxo de verificação de login com usuário e senha",
    simulation: [
      "Usuário digita login e senha",
      "Sistema verifica as credenciais",
      "Credenciais corretas?",
      "SIM → ACESSO LIBERADO → FIM",
      "NÃO → exibe mensagem de erro",
      "Volta para digitar novamente"
    ],
    nodes: [
      { id: "n1", type: "terminal", label: "INÍCIO", x: 300, y: 30 },
      { id: "n2", type: "io", label: "Digitar login e senha", x: 300, y: 140 },
      { id: "n4", type: "decision", label: "Credenciais corretas?", x: 310, y: 260 },
      { id: "n5", type: "terminal", label: "ACESSO LIBERADO ✓", x: 80, y: 390 },
      { id: "n6", type: "process", label: "Exibir erro de login", x: 520, y: 260 },
    ],
    arrows: [
      { from: "n1", to: "n2" },
      { from: "n2", to: "n4" },
      { from: "n4", to: "n5", label: "Sim" },
      { from: "n4", to: "n6", label: "Não" },
      { from: "n6", to: "n2", label: "Tentar novamente" },
    ],
    questions: [
      {
        q: "Por que o sistema verifica login e senha JUNTOS, numa única decisão?",
        ctx: null,
        opts: [
          "Para economizar tempo de programação",
          "Por segurança: não revelar se o usuário ou a senha estava errado",
          "Porque senhas não precisam ser verificadas",
          "Para deixar o fluxograma mais simples visualmente"
        ],
        ans: 1,
        exp: "Verificar separadamente vaza informação: um atacante saberia que o usuário existe. Verificar junto retorna só 'credenciais inválidas', sem dar pistas."
      },
      {
        q: "Por que o fluxograma precisa de um nó 'FIM' separado do 'ACESSO LIBERADO'?",
        ctx: null,
        opts: [
          "Não precisa — 'ACESSO LIBERADO' já encerra o fluxo sozinho",
          "Porque todo fluxograma correto precisa ter um terminal de FIM explícito após o resultado",
          "Para confundir quem lê o fluxo",
          "Apenas por convenção visual, sem importância lógica"
        ],
        ans: 1,
        exp: "Em fluxogramas, o terminal oval representa início e fim do processo. Após o resultado (acesso liberado), o fluxo precisa de um FIM explícito para indicar que o processo encerrou completamente."
      },
      {
        q: "O que representa a seta de 'Exibir erro' voltando para 'Digitar login e senha'?",
        ctx: null,
        opts: [
          "Um erro no fluxograma",
          "Um laço de repetição — o sistema permite tentar novamente após erro",
          "O fim do programa",
          "Uma sequência linear"
        ],
        ans: 1,
        exp: "A seta de retorno forma um loop: o fluxo repete enquanto o usuário errar as credenciais, permitindo novas tentativas."
      },
      {
        q: "Qual estrutura lógica este fluxograma representa em código?",
        ctx: "ENQUANTO credenciais_erradas:\n    ler login e senha\n    verificar credenciais\n    SE corretas:\n        liberar acesso → FIM\n    SENÃO:\n        exibir erro",
        opts: [
          "Apenas uma sequência de passos",
          "Apenas uma condição SE/SENÃO",
          "Um laço com condição — repete até acertar",
          "Uma função recursiva"
        ],
        ans: 2,
        exp: "É um laço (while) com SE/SENÃO dentro: o sistema repete o processo de entrada até as credenciais estarem corretas."
      }
    ]
  },
  {
    id: 2,
    title: "Rota do GPS",
    meta: "Aplicativo de Navegação",
    difficulty: "medium",
    desc: "Como um GPS escolhe a melhor rota até o destino",
    simulation: [
      "Usuário informa destino",
      "GPS obtém localização atual",
      "Calcula possíveis rotas",
      "Verifica tráfego em tempo real",
      "Compara tempos estimados",
      "Seleciona rota mais rápida",
      "Exibe rota e inicia navegação"
    ],
    nodes: [
      { id: "n1", type: "terminal", label: "INÍCIO", x: 310, y: 30 },
      { id: "n2", type: "io", label: "Informar destino", x: 250, y: 120 },
      { id: "n3", type: "process", label: "Obter localização atual", x: 250, y: 210 },
      { id: "n4", type: "process", label: "Calcular rotas possíveis", x: 250, y: 300 },
      { id: "n5", type: "process", label: "Verificar tráfego", x: 250, y: 390 },
      { id: "n6", type: "decision", label: "Há congestionamento?", x: 255, y: 480 },
      { id: "n7", type: "process", label: "Recalcular rota alternativa", x: 520, y: 480 },
      { id: "n8", type: "process", label: "Selecionar rota mais rápida", x: 250, y: 590 },
      { id: "n9", type: "io", label: "Exibir rota ao usuário", x: 250, y: 680 },
      { id: "n10", type: "terminal", label: "NAVEGAÇÃO INICIADA ✓", x: 285, y: 770 },
    ],
    arrows: [
      { from: "n1", to: "n2" }, { from: "n2", to: "n3" }, { from: "n3", to: "n4" },
      { from: "n4", to: "n5" }, { from: "n5", to: "n6" },
      { from: "n6", to: "n7", label: "Sim" }, { from: "n7", to: "n8" },
      { from: "n6", to: "n8", label: "Não" },
      { from: "n8", to: "n9" }, { from: "n9", to: "n10" },
    ],
    questions: [
      {
        q: "Por que o GPS 'verifica tráfego' ANTES de selecionar a rota?",
        ctx: null,
        opts: ["Para gastar mais bateria", "Para escolher a rota mais rápida considerando o trânsito atual", "Para mostrar mais propagandas", "Porque é obrigatório por lei"],
        ans: 1,
        exp: "O GPS verifica o tráfego para que a rota escolhida seja a mais rápida na prática — não apenas a mais curta no mapa."
      },
      {
        q: "O que a decisão 'Há congestionamento?' representa na lógica de programação?",
        ctx: "SE congestionamento == verdadeiro:\n    recalcular rota alternativa\nSENÃO:\n    usar rota atual",
        opts: ["Um laço for", "Uma estrutura SE/SENÃO (if/else)", "Uma variável", "Uma função"],
        ans: 1,
        exp: "É um if/else clássico: SE há congestionamento, recalcula; SENÃO, usa a rota já calculada."
      },
      {
        q: "Se o GPS não encontrar o destino, onde NO FLUXO isso deveria ser tratado?",
        ctx: null,
        opts: ["Após 'Exibir rota'", "Após 'Informar destino' — adicionar decisão 'Destino encontrado?'", "No final do fluxo", "Não precisa ser tratado"],
        ans: 1,
        exp: "Boas práticas de lógica exigem tratar erros cedo. Após receber o destino, deve-se verificar se ele existe antes de continuar."
      },
      {
        q: "Quantas SAÍDAS (resultados possíveis) esse fluxo pode ter?",
        ctx: null,
        opts: ["Apenas 1 — sempre acha a rota", "2 — rota normal ou rota alternativa, mas ambas chegam ao mesmo fim", "3 saídas diferentes", "Infinitas saídas"],
        ans: 1,
        exp: "Há 2 caminhos (com ou sem congestionamento), mas ambos convergem para 'Selecionar rota' → resultado único: navegação iniciada."
      }
    ]
  },
  {
    id: 3,
    title: "Feed de Rede Social",
    meta: "Algoritmo de Conteúdo",
    difficulty: "hard",
    desc: "Como redes sociais decidem o que mostrar no feed",
    simulation: [
      "Usuário abre o feed",
      "Sistema coleta interações passadas",
      "Analisa postagens disponíveis",
      "Calcula relevância de cada post",
      "Filtra conteúdo inapropriado",
      "Ordena por relevância",
      "Exibe posts personalizados"
    ],
    nodes: [
      { id: "n1", type: "terminal", label: "INÍCIO", x: 330, y: 30 },
      { id: "n2", type: "process", label: "Coletar histórico do usuário", x: 260, y: 120 },
      { id: "n3", type: "process", label: "Buscar postagens recentes", x: 260, y: 210 },
      { id: "n4", type: "process", label: "Calcular pontuação relevância", x: 260, y: 300 },
      { id: "n5", type: "decision", label: "Post é relevante?", x: 270, y: 390 },
      { id: "n6", type: "decision", label: "Conteúdo inapropriado?", x: 100, y: 490 },
      { id: "n12", type: "process", label: "Remover post", x: 520, y: 390 },
      { id: "n7", type: "process", label: "Descartar post", x: 70, y: 590 },
      { id: "n8", type: "process", label: "Adicionar ao feed", x: 290, y: 590 },
      { id: "n9", type: "decision", label: "Mais posts?", x: 300, y: 690 },
      { id: "n10", type: "io", label: "Exibir feed personalizado", x: 270, y: 790 },
      { id: "n11", type: "terminal", label: "FIM", x: 330, y: 880 },
    ],
    arrows: [
      { from: "n1", to: "n2" }, { from: "n2", to: "n3" }, { from: "n3", to: "n4" },
      { from: "n4", to: "n5" },
      { from: "n5", to: "n6", label: "Sim" }, { from: "n5", to: "n3", label: "Não → próximo" },
      { from: "n6", to: "n7", label: "Sim" }, { from: "n6", to: "n8", label: "Não" },
      { from: "n7", to: "n9" }, { from: "n8", to: "n9" },
      { from: "n9", to: "n3", label: "Sim" }, { from: "n9", to: "n10", label: "Não" },
      { from: "n10", to: "n11" },
      { from: "n12", to: "n9" },
    ],
    questions: [
      {
        q: "Por que a rede social coleta o 'histórico do usuário' PRIMEIRO?",
        ctx: null,
        opts: ["Para vender dados para anunciantes", "Para personalizar a pontuação de relevância com base em interesses passados", "Para economizar memória", "É apenas tradição do setor"],
        ans: 1,
        exp: "O histórico alimenta o algoritmo de relevância: posts que combinam com o que você curtiu/comentou antes recebem maior pontuação."
      },
      {
        q: "O loop 'Mais posts?' representa qual estrutura lógica?",
        ctx: "ENQUANTO houver posts:\n    calcular relevância\n    filtrar conteúdo\n    adicionar ao feed\nFIM ENQUANTO\nexibir feed",
        opts: ["Estrutura SE/SENÃO", "Laço de repetição (while/enquanto)", "Função recursiva", "Variável booleana"],
        ans: 1,
        exp: "É um laço while: ENQUANTO há mais posts a processar, o algoritmo continua calculando e filtrando cada um."
      },
      {
        q: "Qual a diferença entre 'Post não relevante' e 'Conteúdo inapropriado'?",
        ctx: null,
        opts: [
          "São a mesma coisa",
          "Irrelevante = não aparece no seu feed; Inapropriado = removido para todos",
          "Inapropriado aparece no feed, irrelevante não",
          "Não há diferença prática"
        ],
        ans: 1,
        exp: "Posts irrelevantes simplesmente não aparecem NO SEU feed. Posts inapropriados são removidos da plataforma inteira."
      },
      {
        q: "Se 1000 posts são analisados e apenas 20 são exibidos, o algoritmo rodou quantas vezes o laço de repetição (aproximadamente)?",
        ctx: "Para cada post: verificar relevância → verificar conteúdo → decidir",
        opts: ["20 vezes — apenas os exibidos", "1000 vezes — todos os posts precisam ser analisados", "500 vezes", "Apenas 1 vez"],
        ans: 1,
        exp: "O laço percorre TODOS os 1000 posts para decidir quais são relevantes — mesmo que apenas 20 apareçam no final."
      }
    ]
  }
];

// ── STATE ─────────────────────────────────────────────────────────────────────
let state = {
  currentChallenge: null,
  currentQuestion: 0,
  correctAnswers: 0,
  totalAnswers: 0,
  points: 0,
  solved: [],
  quizActive: false
};

// ── INIT ──────────────────────────────────────────────────────────────────────
function init() {
  renderChallengeList();
  updateScoreboard();
}

function renderChallengeList() {
  const list = document.getElementById('challenge-list');
  list.innerHTML = '';
  challenges.forEach(ch => {
    const solved = state.solved.includes(ch.id);
    const diffMap = { easy: 'Fácil', medium: 'Médio', hard: 'Difícil' };
    const card = document.createElement('div');
    card.className = `challenge-card${state.currentChallenge?.id === ch.id ? ' active' : ''}${solved ? ' solved' : ''}`;
    card.innerHTML = `
      <div class="ch-title">${ch.title}</div>
      <div class="ch-meta">${ch.meta}</div>
      <span class="ch-badge badge-${solved ? 'done' : ch.difficulty}">${solved ? '✓ Concluído' : diffMap[ch.difficulty]}</span>
    `;
    card.onclick = () => loadChallenge(ch);
    list.appendChild(card);
  });
}

// ── LOAD CHALLENGE ─────────────────────────────────────────────────────────────
function loadChallenge(ch) {
  state.currentChallenge = ch;
  state.currentQuestion = 0;
  document.getElementById('empty-state').style.display = 'none';
  document.getElementById('canvas-title').textContent = ch.title;
  document.getElementById('canvas-sub').textContent = ch.desc;
  document.getElementById('btn-quiz').style.display = 'inline-block';
  document.getElementById('btn-sim').style.display = 'inline-block';
  document.getElementById('btn-reset').style.display = 'inline-block';
  document.getElementById('canvas-hint').style.display = 'block';
  renderFlowchart(ch);
  renderChallengeList();
  showToast(`Desafio carregado: ${ch.title}`, 'info');
}

// ── RENDER FLOWCHART ───────────────────────────────────────────────────────────
function renderFlowchart(ch) {
  const canvas = document.getElementById('flowcanvas');
  // reset pan
  panState.x = 40; panState.y = 40;
  applyPan();

  // clear old nodes from world
  const world = document.getElementById('flowworld');
  world.querySelectorAll('.flow-node').forEach(n => n.remove());
  document.getElementById('flowsvg').innerHTML = '';

  Object.keys(arrowControls).forEach(k => { if (k.startsWith(ch.id + ':')) delete arrowControls[k]; });

  ch.nodes.forEach(n => {
    const el = document.createElement('div');
    el.className = 'flow-node';
    el.id = 'node-' + n.id;
    el.style.left = n.x + 'px';
    el.style.top = n.y + 'px';
    el.innerHTML = `<div class="node-body ${n.type}"><span>${n.label}</span></div>`;
    makeDraggable(el);
    world.appendChild(el);
  });

  requestAnimationFrame(() => {
    initArrowControls(ch);
    redrawArrows();
  });
}

// ── ARROW CONTROL POINTS (per challenge, keyed by "from-to") ──────────────────
const arrowControls = {};
// ctrl = { tailAng, headAng, bend }
// bend = perpendicular offset applied to the midpoint of the curve

function arrowKey(chId, a) { return `${chId}:${a.from}-${a.to}`; }

function nodeRect(el) {
  return { x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight };
}

function borderPoint(el, ang) {
  const r = nodeRect(el);
  const cx = r.x + r.w / 2, cy = r.y + r.h / 2;
  const hw = r.w / 2, hh = r.h / 2;
  const cos = Math.cos(ang), sin = Math.sin(ang);
  const sx = Math.abs(cos) > 1e-9 ? hw / Math.abs(cos) : 1e9;
  const sy = Math.abs(sin) > 1e-9 ? hh / Math.abs(sin) : 1e9;
  const s = Math.min(sx, sy);
  return { x: cx + cos * s, y: cy + sin * s };
}

function naturalAngle(fromEl, toEl) {
  const fr = nodeRect(fromEl), tr = nodeRect(toEl);
  return Math.atan2(
    (tr.y + tr.h / 2) - (fr.y + fr.h / 2),
    (tr.x + tr.w / 2) - (fr.x + fr.w / 2)
  );
}

function angleToPoint(el, px, py) {
  const r = nodeRect(el);
  return Math.atan2(py - (r.y + r.h / 2), px - (r.x + r.w / 2));
}

function getCanvasPos(ev) {
  const canvas = document.getElementById('flowcanvas');
  const cr = canvas.getBoundingClientRect();
  return {
    x: (ev.clientX - cr.left - panState.x) / panState.scale,
    y: (ev.clientY - cr.top - panState.y) / panState.scale
  };
}

function initArrowControls(ch) {
  ch.arrows.forEach(a => {
    const key = arrowKey(ch.id, a);
    if (arrowControls[key]) return;
    const fromEl = document.getElementById('node-' + a.from);
    const toEl = document.getElementById('node-' + a.to);
    if (!fromEl || !toEl) return;
    const ang = naturalAngle(fromEl, toEl);
    arrowControls[key] = { tailAng: ang, headAng: ang + Math.PI, bend: 0 };
  });
}

// Build cubic bezier from two border points + bend offset
// bend is a scalar: positive = curve bows to the left of the direction, negative = right
function buildCurve(fp, tp, tailAng, headAng, bend) {
  const dist = Math.hypot(tp.x - fp.x, tp.y - fp.y);
  const pull = Math.max(dist * 0.42, 55);

  // control points follow the exit/entry angles
  const cx1 = fp.x + Math.cos(tailAng) * pull;
  const cy1 = fp.y + Math.sin(tailAng) * pull;
  const cx2 = tp.x + Math.cos(headAng) * pull;
  const cy2 = tp.y + Math.sin(headAng) * pull;

  // natural midpoint of the bezier (t=0.5)
  const bx = 0.125 * (fp.x + tp.x) + 0.375 * (cx1 + cx2);
  const by = 0.125 * (fp.y + tp.y) + 0.375 * (cy1 + cy2);

  // perpendicular direction to the line fp→tp
  const dx = tp.x - fp.x, dy = tp.y - fp.y;
  const len = Math.hypot(dx, dy) || 1;
  const px = -dy / len, py = dx / len;   // left-hand perpendicular

  // shift both handles by bend amount in the perpendicular direction
  const bcx1 = cx1 + px * bend;
  const bcy1 = cy1 + py * bend;
  const bcx2 = cx2 + px * bend;
  const bcy2 = cy2 + py * bend;

  // label position: midpoint of the bent bezier
  const lx = bx + px * bend * 0.5;
  const ly = by + py * bend * 0.5;

  return { cx1: bcx1, cy1: bcy1, cx2: bcx2, cy2: bcy2, lx, ly };
}

// ── clamp label position along the bezier ─────────────────────────────────
// returns t in [0.15, 0.85] whose bezier point is closest to (px,py)
function clampToBezier(fp, cx1, cy1, cx2, cy2, tp, px, py) {
  let bestT = 0.5, bestD = Infinity;
  for (let i = 0; i <= 40; i++) {
    const t = i / 40;
    const mt = 1 - t;
    const bx = mt * mt * mt * fp.x + 3 * mt * mt * t * cx1 + 3 * mt * t * t * cx2 + t * t * t * tp.x;
    const by = mt * mt * mt * fp.y + 3 * mt * mt * t * cy1 + 3 * mt * t * t * cy2 + t * t * t * tp.y;
    const d = (bx - px) ** 2 + (by - py) ** 2;
    if (d < bestD) { bestD = d; bestT = t; }
  }
  return Math.max(0.15, Math.min(0.85, bestT));
}

// ── REDRAW ─────────────────────────────────────────────────────────────────
function redrawArrows() {
  const ch = state.currentChallenge;
  if (!ch) return;
  const svg = document.getElementById('flowsvg');

  let maxX = 0, maxY = 0;
  ch.nodes.forEach(n => {
    const el = document.getElementById('node-' + n.id);
    if (el) {
      maxX = Math.max(maxX, el.offsetLeft + el.offsetWidth + 180);
      maxY = Math.max(maxY, el.offsetTop + el.offsetHeight + 180);
    }
  });
  svg.setAttribute('width', Math.max(maxX, 700));
  svg.setAttribute('height', Math.max(maxY, 500));
  svg.innerHTML = '';

  const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
  defs.innerHTML = `
    <marker id="arr"   markerWidth="9" markerHeight="9" refX="8" refY="3" orient="auto"><path d="M0,0 L0,6 L9,3 z" fill="#8892b0"/></marker>
    <marker id="arr-h" markerWidth="9" markerHeight="9" refX="8" refY="3" orient="auto"><path d="M0,0 L0,6 L9,3 z" fill="#00e5ff"/></marker>
    <marker id="arr-o" markerWidth="9" markerHeight="9" refX="8" refY="3" orient="auto"><path d="M0,0 L0,6 L9,3 z" fill="#ff6b35"/></marker>
    <marker id="arr-g" markerWidth="9" markerHeight="9" refX="8" refY="3" orient="auto"><path d="M0,0 L0,6 L9,3 z" fill="#a8ff3e"/></marker>
  `;
  svg.appendChild(defs);

  ch.arrows.forEach((a) => {
    const fromEl = document.getElementById('node-' + a.from);
    const toEl = document.getElementById('node-' + a.to);
    if (!fromEl || !toEl) return;

    const key = arrowKey(ch.id, a);
    let ctrl = arrowControls[key];
    if (!ctrl) {
      const ang = naturalAngle(fromEl, toEl);
      ctrl = arrowControls[key] = { tailAng: ang, headAng: ang + Math.PI, bend: 0 };
    }

    const fp = borderPoint(fromEl, ctrl.tailAng);
    const tp = borderPoint(toEl, ctrl.headAng);
    const { cx1, cy1, cx2, cy2, lx, ly } = buildCurve(fp, tp, ctrl.tailAng, ctrl.headAng, ctrl.bend);
    const d = `M${fp.x},${fp.y} C${cx1},${cy1} ${cx2},${cy2} ${tp.x},${tp.y}`;

    // soft glow
    const glow = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    glow.setAttribute('d', d);
    glow.setAttribute('stroke', 'rgba(136,146,176,0.1)');
    glow.setAttribute('stroke-width', '5');
    glow.setAttribute('fill', 'none');
    svg.appendChild(glow);

    // main path
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', d);
    path.setAttribute('stroke', '#8892b0');
    path.setAttribute('stroke-width', '1.8');
    path.setAttribute('fill', 'none');
    path.setAttribute('marker-end', 'url(#arr)');
    svg.appendChild(path);

    // label — position stored per-arrow, clamped to the curve
    if (a.label) {
      if (!ctrl.labelT) ctrl.labelT = 0.5;
      const t = ctrl.labelT, mt = 1 - t;
      const blx = mt * mt * mt * fp.x + 3 * mt * mt * t * cx1 + 3 * mt * t * t * cx2 + t * t * t * tp.x;
      const bly = mt * mt * mt * fp.y + 3 * mt * mt * t * cy1 + 3 * mt * t * t * cy2 + t * t * t * tp.y;
      const tw = a.label.length * 6.4 + 12;
      const bg = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      bg.setAttribute('x', blx - tw / 2 + 2); bg.setAttribute('y', bly - 13);
      bg.setAttribute('width', tw); bg.setAttribute('height', 15);
      bg.setAttribute('fill', '#0d0d16'); bg.setAttribute('rx', '4');
      svg.appendChild(bg);
      const txt = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      txt.setAttribute('x', blx + 2); txt.setAttribute('y', bly);
      txt.setAttribute('fill', '#ffd166'); txt.setAttribute('font-size', '10');
      txt.setAttribute('font-family', 'Space Mono, monospace');
      txt.setAttribute('text-anchor', 'middle');
      txt.textContent = a.label;
      svg.appendChild(txt);

      // label drag — clamped to bezier
      const lblHit = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      lblHit.setAttribute('x', blx - tw / 2 + 2 - 4); lblHit.setAttribute('y', bly - 17);
      lblHit.setAttribute('width', tw + 8); lblHit.setAttribute('height', 23);
      lblHit.setAttribute('fill', 'transparent');
      lblHit.style.pointerEvents = 'all';
      lblHit.style.cursor = 'move';
      lblHit.addEventListener('mousedown', e => {
        e.stopPropagation(); e.preventDefault();
        const move = ev => {
          const pos = getCanvasPos(ev);
          ctrl.labelT = clampToBezier(fp, cx1, cy1, cx2, cy2, tp, pos.x, pos.y);
          redrawArrows();
        };
        const up = () => { document.removeEventListener('mousemove', move); document.removeEventListener('mouseup', up); };
        document.addEventListener('mousemove', move);
        document.addEventListener('mouseup', up);
      });
      svg.appendChild(lblHit);
    }

    // ── BODY HIT (bend) ────────────────────────────────────────────────────
    const hit = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    hit.setAttribute('d', d);
    hit.setAttribute('stroke', 'transparent');
    hit.setAttribute('stroke-width', '22');
    hit.setAttribute('fill', 'none');
    hit.style.pointerEvents = 'stroke';
    hit.style.cursor = 'grab';

    const resetPath = () => {
      path.setAttribute('stroke', '#8892b0');
      path.setAttribute('stroke-width', '1.8');
      path.setAttribute('marker-end', 'url(#arr)');
      glow.setAttribute('stroke', 'rgba(136,146,176,0.1)');
    };

    hit.addEventListener('mouseenter', () => {
      path.setAttribute('stroke', '#00e5ff');
      path.setAttribute('stroke-width', '2.2');
      path.setAttribute('marker-end', 'url(#arr-h)');
      glow.setAttribute('stroke', 'rgba(0,229,255,0.15)');
    });
    hit.addEventListener('mouseleave', resetPath);

    hit.addEventListener('mousedown', e => {
      if (e.button !== 0) return;
      e.stopPropagation(); e.preventDefault();
      hit.style.cursor = 'grabbing';

      // project mouse onto perpendicular axis to measure bend
      const pos0 = getCanvasPos(e);
      const startBend = ctrl.bend;
      const dx = tp.x - fp.x, dy = tp.y - fp.y;
      const len = Math.hypot(dx, dy) || 1;
      const px = -dy / len, py = dx / len;  // left-perpendicular unit vector

      const move = ev => {
        const pos = getCanvasPos(ev);
        // project mouse delta onto perpendicular direction
        const delta = (pos.x - pos0.x) * px + (pos.y - pos0.y) * py;
        ctrl.bend = startBend + delta;
        redrawArrows();
      };
      const up = () => {
        hit.style.cursor = 'grab';
        document.removeEventListener('mousemove', move);
        document.removeEventListener('mouseup', up);
      };
      document.addEventListener('mousemove', move);
      document.addEventListener('mouseup', up);
    });
    svg.appendChild(hit);

    // ── HEAD HANDLE ────────────────────────────────────────────────────────
    const headH = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    headH.setAttribute('cx', tp.x); headH.setAttribute('cy', tp.y);
    headH.setAttribute('r', '13'); headH.setAttribute('fill', 'transparent');
    headH.style.pointerEvents = 'all'; headH.style.cursor = 'crosshair';

    headH.addEventListener('mouseenter', () => {
      path.setAttribute('stroke', '#ff6b35');
      path.setAttribute('stroke-width', '2');
      path.setAttribute('marker-end', 'url(#arr-o)');
    });
    headH.addEventListener('mouseleave', resetPath);
    headH.addEventListener('mousedown', e => {
      if (e.button !== 0) return;
      e.stopPropagation(); e.preventDefault();
      toEl.style.outline = '2px solid #ff6b35';
      toEl.style.outlineOffset = '3px';

      const ghost = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      ghost.setAttribute('stroke', '#ff6b35'); ghost.setAttribute('stroke-width', '1.5');
      ghost.setAttribute('stroke-dasharray', '5,4'); ghost.setAttribute('marker-end', 'url(#arr-o)');
      ghost.setAttribute('x1', fp.x); ghost.setAttribute('y1', fp.y);
      ghost.setAttribute('x2', tp.x); ghost.setAttribute('y2', tp.y);
      svg.appendChild(ghost);

      const move = ev => {
        const pos = getCanvasPos(ev);
        const ang = angleToPoint(toEl, pos.x, pos.y);
        const sp = borderPoint(toEl, ang);
        ghost.setAttribute('x2', sp.x); ghost.setAttribute('y2', sp.y);
      };
      const up = ev => {
        toEl.style.outline = ''; ghost.remove(); resetPath();
        const pos = getCanvasPos(ev);
        ctrl.headAng = angleToPoint(toEl, pos.x, pos.y);
        ctrl.bend = 0;
        redrawArrows();
        document.removeEventListener('mousemove', move);
        document.removeEventListener('mouseup', up);
      };
      document.addEventListener('mousemove', move);
      document.addEventListener('mouseup', up);
    });
    svg.appendChild(headH);

    // ── TAIL HANDLE ────────────────────────────────────────────────────────
    const tailH = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    tailH.setAttribute('cx', fp.x); tailH.setAttribute('cy', fp.y);
    tailH.setAttribute('r', '13'); tailH.setAttribute('fill', 'transparent');
    tailH.style.pointerEvents = 'all'; tailH.style.cursor = 'crosshair';

    tailH.addEventListener('mouseenter', () => {
      path.setAttribute('stroke', '#a8ff3e');
      path.setAttribute('stroke-width', '2');
      path.setAttribute('marker-end', 'url(#arr-g)');
    });
    tailH.addEventListener('mouseleave', resetPath);
    tailH.addEventListener('mousedown', e => {
      if (e.button !== 0) return;
      e.stopPropagation(); e.preventDefault();
      fromEl.style.outline = '2px solid #a8ff3e';
      fromEl.style.outlineOffset = '3px';

      const ghost = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      ghost.setAttribute('stroke', '#a8ff3e'); ghost.setAttribute('stroke-width', '1.5');
      ghost.setAttribute('stroke-dasharray', '5,4');
      ghost.setAttribute('x1', fp.x); ghost.setAttribute('y1', fp.y);
      ghost.setAttribute('x2', tp.x); ghost.setAttribute('y2', tp.y);
      svg.appendChild(ghost);

      const move = ev => {
        const pos = getCanvasPos(ev);
        const ang = angleToPoint(fromEl, pos.x, pos.y);
        const sp = borderPoint(fromEl, ang);
        ghost.setAttribute('x1', sp.x); ghost.setAttribute('y1', sp.y);
      };
      const up = ev => {
        fromEl.style.outline = ''; ghost.remove(); resetPath();
        const pos = getCanvasPos(ev);
        ctrl.tailAng = angleToPoint(fromEl, pos.x, pos.y);
        ctrl.bend = 0;
        redrawArrows();
        document.removeEventListener('mousemove', move);
        document.removeEventListener('mouseup', up);
      };
      document.addEventListener('mousemove', move);
      document.addEventListener('mouseup', up);
    });
    svg.appendChild(tailH);
  });
}

// ── DRAGGABLE NODES ───────────────────────────────────────────────────────────
function makeDraggable(el) {
  el.addEventListener('mousedown', e => {
    if (e.button !== 0) return;
    e.stopPropagation();
    const startPos = getCanvasPos(e);
    const ox = startPos.x - el.offsetLeft;
    const oy = startPos.y - el.offsetTop;
    el.classList.add('dragging');
    const move = ev => {
      const pos = getCanvasPos(ev);
      el.style.left = Math.max(0, pos.x - ox) + 'px';
      el.style.top = Math.max(0, pos.y - oy) + 'px';
      if (state.currentChallenge) {
        const n = state.currentChallenge.nodes.find(n => 'node-' + n.id === el.id);
        if (n) { n.x = el.offsetLeft; n.y = el.offsetTop; }
        redrawArrows();
      }
    };
    const up = () => {
      el.classList.remove('dragging');
      document.removeEventListener('mousemove', move);
      document.removeEventListener('mouseup', up);
    };
    document.addEventListener('mousemove', move);
    document.addEventListener('mouseup', up);
  });
}

// ── QUIZ ──────────────────────────────────────────────────────────────────────
function openQuiz() {
  if (!state.currentChallenge) return;
  state.currentQuestion = 0;
  state.quizActive = true;
  showQuestion();
  document.getElementById('quiz-panel').classList.add('visible');
}
function closeQuiz() {
  document.getElementById('quiz-panel').classList.remove('visible');
  state.quizActive = false;
}

function showQuestion() {
  const ch = state.currentChallenge;
  const qIndex = state.currentQuestion;
  const q = ch.questions[qIndex];

  document.getElementById('quiz-progress').textContent = `Pergunta ${qIndex + 1} de ${ch.questions.length}  •  ${ch.title}`;
  document.getElementById('quiz-q').textContent = q.q;

  const ctx = document.getElementById('quiz-ctx');
  if (q.ctx) { ctx.style.display = 'block'; ctx.textContent = q.ctx; }
  else { ctx.style.display = 'none'; }

  const opts = document.getElementById('quiz-opts');
  opts.innerHTML = '';
  const keys = ['A', 'B', 'C', 'D'];
  q.opts.forEach((o, i) => {
    const btn = document.createElement('button');
    btn.className = 'quiz-opt';
    btn.innerHTML = `<span class="opt-key">${keys[i]}</span>${o}`;
    btn.onclick = () => answer(i);
    opts.appendChild(btn);
  });

  document.getElementById('quiz-feedback').className = 'quiz-feedback';
  document.getElementById('quiz-feedback').style.display = 'none';
  document.getElementById('btn-next').style.display = 'none';
  document.getElementById('btn-close-quiz').style.display = 'inline-block';
}

function answer(idx) {
  const q = state.currentChallenge.questions[state.currentQuestion];
  const opts = document.querySelectorAll('.quiz-opt');
  opts.forEach(o => o.onclick = null);
  state.totalAnswers++;

  const feedback = document.getElementById('quiz-feedback');
  if (idx === q.ans) {
    opts[idx].classList.add('correct');
    state.correctAnswers++;
    const pts = state.currentChallenge.difficulty === 'easy' ? 10 : state.currentChallenge.difficulty === 'medium' ? 20 : 30;
    state.points += pts;
    feedback.className = 'quiz-feedback show ok';
    feedback.textContent = '✓ Correto! ' + q.exp;
    showToast(`+${pts} pontos!`, 'success');
  } else {
    opts[idx].classList.add('wrong');
    opts[q.ans].classList.add('correct');
    feedback.className = 'quiz-feedback show bad';
    feedback.textContent = '✗ Incorreto. ' + q.exp;
    showToast('Resposta errada — tente a próxima!', 'error');
  }
  feedback.style.display = 'block';
  updateScoreboard();

  const isLast = state.currentQuestion === state.currentChallenge.questions.length - 1;
  if (isLast) {
    document.getElementById('btn-next').textContent = 'Concluir ✓';
    document.getElementById('btn-next').onclick = finishQuiz;
  } else {
    document.getElementById('btn-next').textContent = 'Próxima →';
    document.getElementById('btn-next').onclick = nextQuestion;
  }
  document.getElementById('btn-next').style.display = 'inline-block';
}

function nextQuestion() {
  state.currentQuestion++;
  showQuestion();
}

function finishQuiz() {
  closeQuiz();
  state.solved.push(state.currentChallenge.id);
  state.points += 50; // bonus
  updateScoreboard();
  renderChallengeList();
  showToast(`Desafio concluído! +50 bônus 🎉`, 'success');

  // check all solved
  if (state.solved.length === challenges.length) {
    setTimeout(showCompletion, 800);
  }
}

// ── SIMULATION ────────────────────────────────────────────────────────────────
function runSimulation() {
  if (!state.currentChallenge) return;
  if (state.currentChallenge.id === 1) {
    // login visual sim
    document.getElementById('sim-user').value = '';
    document.getElementById('sim-pass').value = '';
    document.getElementById('sim-overlay').classList.add('visible');
    setTimeout(() => document.getElementById('sim-user').focus(), 200);
  }
}

function closeSimOverlay() {
  document.getElementById('sim-overlay').classList.remove('visible');
  clearSimHighlights();
}

// ── helpers ──────────────────────────────────────────────────────────────────
function clearSimHighlights() {
  document.querySelectorAll('.flow-node').forEach(n => {
    n.classList.remove('sim-active', 'sim-done', 'sim-error', 'sim-success');
  });
  hideBubble();
  const log = document.getElementById('sim-log');
  log.classList.remove('visible');
  log.innerHTML = '';
}

function nodeEl(id) { return document.getElementById('node-' + id); }

function highlightNode(id, state) {
  clearSimHighlights(); // clear all first
  // re-mark previous steps as done
  const el = nodeEl(id);
  if (!el) return;
  el.classList.add('sim-' + state);
  // pan canvas to center on node
  centerOnNode(el);
}

function centerOnNode(el) {
  const canvas = document.getElementById('flowcanvas');
  const cw = canvas.offsetWidth, ch = canvas.offsetHeight;
  const nx = el.offsetLeft + el.offsetWidth / 2;
  const ny = el.offsetTop + el.offsetHeight / 2;
  panState.x = cw / 2 - nx * panState.scale;
  panState.y = ch / 2 - ny * panState.scale;
  applyPan();
}

function showBubble(nodeId, msg, type = '') {
  const el = nodeEl(nodeId);
  if (!el) return;
  const bubble = document.getElementById('sim-bubble');
  const canvas = document.getElementById('flowcanvas');
  const world = document.getElementById('flowworld');

  // position bubble above the node in canvas space
  const nx = (el.offsetLeft + el.offsetWidth / 2) * panState.scale + panState.x;
  const ny = (el.offsetTop - 14) * panState.scale + panState.y;

  bubble.style.left = (nx - 80) + 'px';
  bubble.style.top = (ny - 36) + 'px';
  bubble.textContent = msg;
  bubble.className = 'sim-bubble visible' + (type ? ' ' + type : '');
  canvas.appendChild(bubble); // make sure it's in canvas
}

function hideBubble() {
  const b = document.getElementById('sim-bubble');
  b.classList.remove('visible', 'error', 'success');
}

function logStep(label, state) {
  const log = document.getElementById('sim-log');
  log.classList.add('visible');
  const s = document.createElement('span');
  s.className = 'sim-log-step';
  s.textContent = label;
  s.id = 'log-' + label.replace(/\s/g, '_');
  log.appendChild(s);
  setTimeout(() => s.classList.add(state), 50);
}

// ── LOGIN SIMULATION ──────────────────────────────────────────────────────────
const VALID_USER = 'Renato';
const VALID_PASS = '123';

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

async function startLoginSim() {
  const user = document.getElementById('sim-user').value.trim();
  const pass = document.getElementById('sim-pass').value;

  if (!user || !pass) {
    showToast('Preencha usuário e senha!', 'error');
    return;
  }

  document.getElementById('sim-overlay').classList.remove('visible');
  clearSimHighlights();

  const STEP = 900; // ms per step

  // ── step 1: INÍCIO ──────────────────────────────────────────────────────
  highlightNode('n1', 'active');
  showBubble('n1', '▶ Iniciando fluxo...');
  logStep('INÍCIO', 'active');
  await sleep(STEP);

  // ── step 2: Digitar login e senha (E/S) ──────────────────────────────────
  nodeEl('n1').classList.replace('sim-active', 'sim-done');
  highlightNode('n2', 'active');
  showBubble('n2', `✎ usuário: "${user}" / senha: ${'*'.repeat(pass.length)}`);
  logStep('Digitar credenciais', 'active');
  await sleep(STEP * 1.2);

  // ── step 3: Decisão ───────────────────────────────────────────────────────
  nodeEl('n2').classList.replace('sim-active', 'sim-done');
  highlightNode('n4', 'active');
  showBubble('n4', '? Verificando credenciais...');
  logStep('Credenciais corretas?', 'active');
  await sleep(STEP * 1.4);

  const credOk = (user === VALID_USER && pass === VALID_PASS);

  if (credOk) {
    // ── SUCCESS path ────────────────────────────────────────────────────────
    nodeEl('n4').classList.replace('sim-active', 'sim-done');
    highlightNode('n5', 'success');
    showBubble('n5', '✓ Acesso liberado!', 'success');
    logStep('ACESSO LIBERADO ✓', 'done');
    await sleep(STEP);
    showToast('✓ Login bem-sucedido!', 'success');

  } else {
    // ── ERROR path ───────────────────────────────────────────────────────────
    nodeEl('n4').classList.replace('sim-active', 'sim-done');
    highlightNode('n6', 'error');
    const hint = user !== VALID_USER
      ? `✗ Usuário "${user}" não encontrado`
      : '✗ Senha incorreta';
    showBubble('n6', hint, 'error');
    logStep('Exibir erro', 'errored');
    await sleep(STEP * 1.3);
    showToast(hint, 'error');
    await sleep(STEP * 0.8);

    // ── loop back ────────────────────────────────────────────────────────────
    nodeEl('n6').classList.replace('sim-error', 'sim-done');
    highlightNode('n2', 'active');
    showBubble('n2', '↺ Tentar novamente...');
    logStep('↺ Tentar novamente', 'active');
    await sleep(STEP);

    // re-open overlay for another try
    document.getElementById('sim-user').value = '';
    document.getElementById('sim-pass').value = '';
    document.getElementById('sim-overlay').classList.add('visible');
    setTimeout(() => document.getElementById('sim-user').focus(), 200);
    clearSimHighlights();
  }
}

// ── RESET ─────────────────────────────────────────────────────────────────────
function resetChallenge() {
  if (!state.currentChallenge) return;
  renderFlowchart(state.currentChallenge);
  clearSimHighlights();
  showToast('Fluxograma restaurado', 'info');
}

// ── SCOREBOARD ────────────────────────────────────────────────────────────────
function updateScoreboard() {
  document.getElementById('pts').textContent = state.points;
  document.getElementById('lvl').textContent = Math.floor(state.points / 100) + 1;
  document.getElementById('hits').textContent = `${state.correctAnswers}/${state.totalAnswers}`;
}

// ── TOAST ─────────────────────────────────────────────────────────────────────
function showToast(msg, type = 'info') {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.className = `show ${type}`;
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.className = '', 2500);
}

// ── COMPLETION ────────────────────────────────────────────────────────────────
function showCompletion() {
  const pct = state.totalAnswers > 0 ? Math.round(state.correctAnswers / state.totalAnswers * 100) : 0;
  const stars = pct >= 80 ? '⭐⭐⭐' : pct >= 50 ? '⭐⭐' : '⭐';
  document.getElementById('comp-stars').textContent = stars;
  document.getElementById('comp-score').textContent = `${state.points} pontos  •  ${state.correctAnswers}/${state.totalAnswers} respostas certas  •  ${pct}% de acerto`;
  document.getElementById('completion').classList.add('show');
}

function restartGame() {
  state = { currentChallenge: null, currentQuestion: 0, correctAnswers: 0, totalAnswers: 0, points: 0, solved: [], quizActive: false };
  document.getElementById('completion').classList.remove('show');
  document.getElementById('empty-state').style.display = 'flex';
  document.getElementById('canvas-title').textContent = 'Selecione um desafio →';
  document.getElementById('canvas-sub').textContent = 'Escolha um desafio na barra lateral para começar';
  document.getElementById('btn-quiz').style.display = 'none';
  document.getElementById('btn-sim').style.display = 'none';
  document.getElementById('btn-reset').style.display = 'none';
  clearSimHighlights();
  document.getElementById('flowcanvas').querySelectorAll('.flow-node').forEach(n => n.remove());
  document.getElementById('flowsvg').innerHTML = '';
  updateScoreboard();
  renderChallengeList();
}


// ── PAN & ZOOM ────────────────────────────────────────────────────────────────
const panState = { x: 40, y: 40, scale: 1 };

function applyPan() {
  const world = document.getElementById('flowworld');
  if (world) world.style.transform = `translate(${panState.x}px, ${panState.y}px) scale(${panState.scale})`;
}

function initPan() {
  const canvas = document.getElementById('flowcanvas');

  // middle-click or space+drag or just background mousedown
  canvas.addEventListener('mousedown', e => {
    // only pan when clicking the canvas background (not a node or SVG interactive element)
    const target = e.target;
    const isBackground = target === canvas || target.id === 'flowworld' || target.id === 'flowsvg';
    if (!isBackground && e.button !== 1) return;
    if (e.button === 0 && !isBackground) return;

    e.preventDefault();
    canvas.classList.add('panning');
    const startX = e.clientX - panState.x;
    const startY = e.clientY - panState.y;

    const move = ev => {
      panState.x = ev.clientX - startX;
      panState.y = ev.clientY - startY;
      applyPan();
    };
    const up = () => {
      canvas.classList.remove('panning');
      document.removeEventListener('mousemove', move);
      document.removeEventListener('mouseup', up);
    };
    document.addEventListener('mousemove', move);
    document.addEventListener('mouseup', up);
  });

  // zoom with scroll wheel
  canvas.addEventListener('wheel', e => {
    e.preventDefault();
    const cr = canvas.getBoundingClientRect();
    const mouseX = e.clientX - cr.left;
    const mouseY = e.clientY - cr.top;
    const delta = e.deltaY > 0 ? 0.9 : 1.1;
    const newScale = Math.min(2, Math.max(0.3, panState.scale * delta));
    // zoom toward mouse pointer
    panState.x = mouseX - (mouseX - panState.x) * (newScale / panState.scale);
    panState.y = mouseY - (mouseY - panState.y) * (newScale / panState.scale);
    panState.scale = newScale;
    applyPan();
  }, { passive: false });
}

initPan();
init();