// ============================================================
// INVESTIGAÇÃO CRIMINAL — Script Principal
// ============================================================

// ============================================================
// UTILITÁRIOS
// ============================================================

function rand(min, max) {
  return Math.random() * (max - min) + min;
}

function randInt(min, max) {
  return Math.floor(rand(min, max + 1));
}

// ============================================================
// PARALLAX DO MOUSE — PÁGINA INICIAL
// ============================================================

function initParallax() {
  const items = document.querySelectorAll('.parallax-item');
  const lamp = document.querySelector('.interrogation-light');

  document.addEventListener('mousemove', (e) => {
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    const dx = (e.clientX - cx) / cx;
    const dy = (e.clientY - cy) / cy;

    items.forEach(item => {
      const depth = parseFloat(item.dataset.depth || 1);
      const rx = dx * depth * 18;
      const ry = dy * depth * 18;
      const baseRot = parseFloat(item.dataset.rot || 0);
      item.style.transform = `rotate(${baseRot + dx * depth * 2}deg) translate(${rx}px, ${ry}px)`;
    });

    if (lamp) {
      const lx = dx * 40;
      lamp.style.transform = `translateX(calc(-50% + ${lx}px))`;
    }
  });
}

// ============================================================
// DESENHAR FIOS VERMELHOS — SVG
// ============================================================

function drawStrings(canvasId, connections, offset = { x: 0, y: 0 }) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  canvas.innerHTML = '';

  // Filtro de sombra para os fios
  const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
  defs.innerHTML = `
    <filter id="string-glow">
      <feGaussianBlur stdDeviation="1.5" result="blur"/>
      <feMerge>
        <feMergeNode in="blur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  `;
  canvas.appendChild(defs);

  connections.forEach(conn => {
    const x1 = conn.x1, y1 = conn.y1, x2 = conn.x2, y2 = conn.y2;

    // Curva suave para simular peso do fio
    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2 + rand(15, 40);

    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', `M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`);
    path.setAttribute('stroke', '#c0392b');
    path.setAttribute('stroke-width', conn.width || '1.5');
    path.setAttribute('fill', 'none');
    path.setAttribute('opacity', conn.opacity || '0.7');
    path.setAttribute('filter', 'url(#string-glow)');

    // Linha de sombra
    const shadow = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    shadow.setAttribute('d', `M ${x1+2} ${y1+3} Q ${mx+2} ${my+3} ${x2+2} ${y2+3}`);
    shadow.setAttribute('stroke', 'rgba(0,0,0,0.4)');
    shadow.setAttribute('stroke-width', conn.width || '1.5');
    shadow.setAttribute('fill', 'none');

    canvas.appendChild(shadow);
    canvas.appendChild(path);
  });
}

// ============================================================
// CRIAR TACHINHA
// ============================================================

function createPin(x, y, type = 'red', parent) {
  const pin = document.createElement('div');
  pin.className = `pin pin-${type}`;
  pin.style.left = x + 'px';
  pin.style.top = y + 'px';
  pin.style.position = 'absolute';
  pin.style.zIndex = '30';
  (parent || document.body).appendChild(pin);
  return pin;
}

// ============================================================
// CRIAR ELEMENTO MURAL ARBITRÁRIO
// ============================================================

function muralEl(type, x, y, rot, depth, html, parent, extraClass = '') {
  const el = document.createElement('div');
  el.className = `mural-item parallax-item ${extraClass}`;
  el.style.left = x + 'px';
  el.style.top = y + 'px';
  el.style.transform = `rotate(${rot}deg)`;
  el.dataset.depth = depth;
  el.dataset.rot = rot;
  el.innerHTML = html;
  (parent || document.body).appendChild(el);
  return el;
}

// ============================================================
// MONTAR PÁGINA INICIAL
// ============================================================

function buildLanding() {
  const mural = document.querySelector('.mural-container');

  // Documento central
  const central = document.createElement('div');
  central.className = 'central-document parallax-item';
  central.dataset.depth = '0.3';
  central.dataset.rot = '-1';
  central.innerHTML = `
    <div class="stamp-confidencial">CONFIDENCIAL</div>
    <div class="doc-eyebrow">UNIDADE DE INVESTIGAÇÃO FORENSE</div>
    <h1>INVESTIGAÇÃO<br>CRIMINAL</h1>
    <div class="subtitle">Ciência Forense &nbsp;•&nbsp; Psicologia Criminal &nbsp;•&nbsp; Evidências</div>
    <div style="color:#8a6a30;font-family:'Courier Prime',monospace;font-size:10px;letter-spacing:2px;margin-bottom:20px;">FEIRA CIENTÍFICA — 2025</div>
    <button class="btn-iniciar" id="btn-start">
      <span class="btn-icon">🔍</span>
      INICIAR INVESTIGAÇÃO
    </button>
    <div class="case-number">CASO Nº 2025-FC-001</div>
  `;
  mural.appendChild(central);

  // Tachinhas no documento central
  [
    { x: 'calc(50% - 170px)', y: '60px' },
    { x: 'calc(50% + 170px)', y: '55px' }
  ].forEach(pos => {
    const p = document.createElement('div');
    p.className = 'pin pin-red';
    p.style.position = 'absolute';
    p.style.left = pos.x;
    p.style.top = pos.y;
    p.style.zIndex = '25';
    mural.appendChild(p);
  });

  // Fotografias espalhadas ao redor
  const fotos = [
    { x: '5%',  y: '8%',  rot: -12, label: 'DNA #001',    depth: 1.5 },
    { x: '72%', y: '6%',  rot: 11,  label: 'DIGITAL #002', depth: 1.2 },
    { x: '3%',  y: '52%', rot: -8,  label: 'CENA #003',   depth: 1.8 },
    { x: '74%', y: '55%', rot: 14,  label: 'ID #004',     depth: 1.4 },
    { x: '18%', y: '65%', rot: -5,  label: 'LAUDO #005',  depth: 1.6 },
    { x: '60%', y: '70%', rot: 9,   label: 'PERITO #006', depth: 1.3 },
  ];

  fotos.forEach((f, i) => {
    const el = document.createElement('div');
    el.className = 'mural-item parallax-item polaroid';
    el.style.left = f.x;
    el.style.top = f.y;
    el.style.transform = `rotate(${f.rot}deg)`;
    el.style.width = '120px';
    el.dataset.depth = f.depth;
    el.dataset.rot = f.rot;
    el.innerHTML = `
      <div class="photo-mystery">
        <div class="mystery-q">?</div>
      </div>
      <div class="polaroid-label">${f.label}</div>
    `;
    mural.appendChild(el);

    // Tachinha na foto
    const pin = document.createElement('div');
    pin.className = 'pin ' + (i % 2 === 0 ? 'pin-red' : 'pin-silver');
    pin.style.position = 'absolute';
    pin.style.left = f.x;
    pin.style.top = f.y;
    pin.style.transform = `translate(55px, -7px)`;
    pin.style.zIndex = '35';
    mural.appendChild(pin);
  });

  // Documentos e fichas espalhados
  const docs = [
    {
      x: '8%', y: '28%', rot: -6, depth: 1.0, width: '180px',
      html: `<div class="document-card"><div class="doc-header">RELATÓRIO PERICIAL — LAUDO Nº</div><div class="doc-title">Classificação: RESTRITO<br>Departamento Forense<br>Ciências Aplicadas</div></div>`
    },
    {
      x: '70%', y: '22%', rot: 8, depth: 1.1, width: '160px',
      html: `<div class="document-card"><div class="doc-header">ANÁLISE DE DNA</div><div class="doc-text">Amostra #FC-2025-A<br>Resultado Positivo<br>Compatibilidade: 99.7%</div></div>`
    },
    {
      x: '6%', y: '38%', rot: -3, depth: 0.9, width: '170px',
      html: `<div class="document-card"><div class="doc-header">IMPRESSÕES DIGITAIS</div><div class="doc-text">Arquivo: Série B-7<br>Tipo: Látex<br>Visíveis<br>Status: Em Análise</div></div>`
    },
    {
      x: '69%', y: '40%', rot: 12, depth: 1.2, width: '165px',
      html: `<div class="document-card"><div class="doc-header">IDENTIFICAÇÃO FORENSE</div><div class="doc-text">Material: Orgânico<br>Coleta: Cena primária<br>Custódia: Preservada</div></div>`
    },
    {
      x: '9%', y: '70%', rot: -9, depth: 1.4, width: '155px',
      html: `<div class="document-card"><div class="doc-header">ORDEM DE SERVIÇO</div><div class="doc-text">Unidade Forense Anexo<br>Data: 2025<br>Ref: Caso 2025-FC-001</div></div>`
    }
  ];

  docs.forEach(d => {
    const el = document.createElement('div');
    el.className = 'mural-item parallax-item';
    el.style.left = d.x;
    el.style.top = d.y;
    el.style.transform = `rotate(${d.rot}deg)`;
    el.style.width = d.width;
    el.dataset.depth = d.depth;
    el.dataset.rot = d.rot;
    el.innerHTML = d.html;
    mural.appendChild(el);
  });

  // Anotações à mão
  const anotacoes = [
    { x: '22%', y: '15%', rot: -4, color: '#c0392b', text: 'VERIFICAR →', size: '12px' },
    { x: '55%', y: '82%', rot: 3,  color: '#8b6914', text: 'coletar amostras', size: '11px' },
    { x: '14%', y: '58%', rot: -8, color: '#c0392b', text: '? QUEM ?', size: '13px' },
    { x: '61%', y: '12%', rot: 6,  color: '#4a3010', text: 'analisar DNA', size: '10px' },
    { x: '80%', y: '75%', rot: -5, color: '#c0392b', text: '↑ URGENTE', size: '11px' },
    { x: '30%', y: '78%', rot: 2,  color: '#5a3a10', text: 'confirmar laudo', size: '10px' },
  ];

  anotacoes.forEach(a => {
    const el = document.createElement('div');
    el.className = 'handwriting parallax-item';
    el.style.left = a.x;
    el.style.top = a.y;
    el.style.transform = `rotate(${a.rot}deg)`;
    el.style.color = a.color;
    el.style.fontSize = a.size;
    el.style.opacity = '0.85';
    el.dataset.depth = '0.7';
    el.dataset.rot = a.rot;
    el.textContent = a.text;
    mural.appendChild(el);
  });

  // Post-it
  const postit = document.createElement('div');
  postit.className = 'mural-item parallax-item postit';
  postit.style.left = '25%';
  postit.style.top = '20%';
  postit.style.width = '130px';
  postit.style.transform = 'rotate(5deg)';
  postit.dataset.depth = '1.3';
  postit.dataset.rot = '5';
  postit.innerHTML = `<div class="postit-text">rever todos os laudos periciais antes da apresentação</div>`;
  mural.appendChild(postit);

  // Agora, definir os pontos dos nós para os fios DEPOIS de renderizar
  setTimeout(() => {
    const w = window.innerWidth;
    const h = window.innerHeight;

    // Conexões dos fios — do centro para as fotos/docs
    const cx = w / 2, cy = h / 2;

    const connections = [
      // Centro → fotos
      { x1: cx - 170, y1: cy - 20, x2: w * 0.09, y2: h * 0.15, width: 1.2, opacity: 0.6 },
      { x1: cx + 170, y1: cy - 30, x2: w * 0.80, y2: h * 0.12, width: 1.2, opacity: 0.55 },
      { x1: cx - 170, y1: cy + 20, x2: w * 0.07, y2: h * 0.62, width: 1.0, opacity: 0.5 },
      { x1: cx + 170, y1: cy + 20, x2: w * 0.82, y2: h * 0.65, width: 1.0, opacity: 0.5 },
      { x1: cx - 50,  y1: cy + 80, x2: w * 0.22, y2: h * 0.73, width: 0.9, opacity: 0.45 },
      { x1: cx + 50,  y1: cy + 80, x2: w * 0.67, y2: h * 0.76, width: 0.9, opacity: 0.45 },
      // Inter-fotos
      { x1: w * 0.09, y1: h * 0.15, x2: w * 0.07, y2: h * 0.55, width: 0.8, opacity: 0.35 },
      { x1: w * 0.80, y1: h * 0.12, x2: w * 0.82, y2: h * 0.58, width: 0.8, opacity: 0.35 },
      { x1: w * 0.22, y1: h * 0.73, x2: w * 0.67, y2: h * 0.76, width: 0.7, opacity: 0.3 },
      { x1: w * 0.09, y1: h * 0.15, x2: w * 0.80, y2: h * 0.12, width: 0.7, opacity: 0.25 },
      // Documentos
      { x1: cx - 170, y1: cy - 40, x2: w * 0.17, y2: h * 0.35, width: 0.8, opacity: 0.4 },
      { x1: cx + 170, y1: cy - 40, x2: w * 0.77, y2: h * 0.28, width: 0.8, opacity: 0.4 },
    ];

    drawStrings('string-canvas', connections);
  }, 100);

  // Botão de iniciar
  document.getElementById('btn-start').addEventListener('click', () => {
    showMainPage();
  });
}

// ============================================================
// TRANSIÇÃO PARA A PÁGINA PRINCIPAL
// ============================================================

function showMainPage() {
  const landing = document.getElementById('landing');
  const main = document.getElementById('main-page');

  landing.style.transition = 'opacity 0.8s ease';
  landing.style.opacity = '0';

  setTimeout(() => {
    landing.style.display = 'none';
    main.classList.add('active');
    buildMainBoard();
    setTimeout(() => {
      drawInnerStrings();
    }, 200);
  }, 800);
}

function showLanding() {
  const landing = document.getElementById('landing');
  const main = document.getElementById('main-page');
  main.classList.remove('active');
  landing.style.display = '';
  landing.style.opacity = '1';
}

// ============================================================
// MONTAR MURAL INTERNO — GRUPOS
// ============================================================

function buildMainBoard() {
  const muralInner = document.getElementById('mural-inner');
  muralInner.innerHTML = '';

  // Calcula altura mínima necessária
  const vw = window.innerWidth;

  // Layout irregular dos grupos no mural
  const positions = [
    { x: vw * 0.04, y: 120,  rot: -6  },
    { x: vw * 0.30, y: 80,   rot: 4   },
    { x: vw * 0.57, y: 140,  rot: -3  },
    { x: vw * 0.80, y: 100,  rot: 7   },
    { x: vw * 0.10, y: 480,  rot: 5   },
    { x: vw * 0.50, y: 510,  rot: -8  },
  ];

  // Fallback mobile
  if (vw < 768) {
    positions.forEach((p, i) => {
      p.x = vw * 0.05;
      p.y = 100 + i * 340;
      p.rot = (i % 2 === 0 ? -4 : 4);
    });
  }

  // Posições dos centros para os fios
  window._nodePositions = [];

  GRUPOS.forEach((grupo, i) => {
    const pos = positions[i] || { x: 100 + i * 200, y: 100 + i * 200, rot: 0 };

    const card = document.createElement('div');
    card.className = 'grupo-card ficha-card';
    card.style.left = pos.x + 'px';
    card.style.top = pos.y + 'px';
    card.style.transform = `rotate(${pos.rot}deg)`;
    card.style.zIndex = 10 + i;

    const corHeader = grupo.cor;

    card.innerHTML = `
      <div class="ficha-header" style="background:${corHeader}22;border-top:3px solid ${corHeader};">
        <span>${grupo.tipo}</span>
        <span class="arquivo-num">${grupo.codigo}</span>
      </div>
      <div class="ficha-photo-area">
        <img
          class="ficha-img"
          src="${grupo.foto}"
          alt="Foto de ${grupo.dupla}"
          onerror="this.style.display='none';this.nextElementSibling.style.display='flex';"
        >
        <div class="ficha-img" style="display:none;background:#1a1a1a;align-items:center;justify-content:center;color:#555;font-size:22px;">👤</div>
        <div class="ficha-info">
          <strong>${grupo.dupla}</strong>
          Nº: ${grupo.codigo}<br>
          Área: Forense<br>
          Status: <span style="color:${corHeader};font-weight:700;">ATIVO</span>
        </div>
      </div>
      <div class="ficha-tema">${grupo.tema}</div>
      <div class="ficha-intro">${grupo.intro}</div>
      <button class="ficha-btn" style="background:${corHeader}22;color:${corHeader};border-top:1px solid ${corHeader}44;">
        ▶ ABRIR ARQUIVO COMPLETO
      </button>
    `;

    // Tachinha no topo
    const pin = document.createElement('div');
    pin.className = `pin ${i % 3 === 0 ? 'pin-red' : i % 3 === 1 ? 'pin-silver' : 'pin-gold'}`;
    pin.style.position = 'absolute';
    pin.style.left = (pos.x + 95) + 'px';
    pin.style.top = (pos.y - 7) + 'px';
    muralInner.appendChild(pin);

    // Guardar posição do centro para os fios
    window._nodePositions.push({
      x: pos.x + 100,
      y: pos.y + 90
    });

    card.addEventListener('click', () => openModal(grupo));
    muralInner.appendChild(card);
  });

  // Elementos decorativos do mural interno
  addInnerDecorations(muralInner, vw);

  // Ajustar altura
  const lastY = positions[positions.length - 1]?.y || 700;
  muralInner.style.minHeight = (lastY + 500) + 'px';
}

// ============================================================
// DECORAÇÕES DO MURAL INTERNO
// ============================================================

function addInnerDecorations(parent, vw) {
  // Documentos decorativos soltos
  const decoDocs = [
    {
      x: vw * 0.44, y: 300, rot: -5, w: '140px',
      html: `<div class="document-card"><div class="doc-header">RELATÓRIO INTEGRADO</div><div class="doc-text">Caso 2025-FC-001<br>Equipe Pericial Ativa<br>Fase: Análise Final</div></div>`
    },
    {
      x: vw * 0.72, y: 450, rot: 8, w: '150px',
      html: `<div class="postit"><div class="postit-text">cruzar dados de DNA com impressões digitais!</div></div>`
    },
    {
      x: vw * 0.02, y: 700, rot: 6, w: '160px',
      html: `<div class="document-card"><div class="doc-header">LAUDO PSICOLÓGICO</div><div class="doc-text">Perfil: Em construção<br>Análise comportamental<br>Método: Entrevista</div></div>`
    },
    {
      x: vw * 0.85, y: 680, rot: -7, w: '140px',
      html: `<div class="evidence-tag">ITEM #FC-2025-07<br>Tipo: Biológico<br>Coleta: Cena<br>Lab: Forense Central</div>`
    }
  ];

  if (vw < 768) return;

  decoDocs.forEach(d => {
    const el = document.createElement('div');
    el.className = 'mural-item';
    el.style.left = d.x + 'px';
    el.style.top = d.y + 'px';
    el.style.transform = `rotate(${d.rot}deg)`;
    el.style.width = d.w;
    el.style.zIndex = '8';
    el.innerHTML = d.html;
    parent.appendChild(el);
  });

  // Anotações
  const notes = [
    { x: vw * 0.23, y: 400, rot: -3, color: '#c0392b', text: '↓ ANALISAR', size: '12px' },
    { x: vw * 0.65, y: 300, rot: 5,  color: '#8b6914', text: 'ver laudo 003', size: '11px' },
    { x: vw * 0.40, y: 700, rot: -6, color: '#c0392b', text: 'URGENTE →', size: '12px' },
  ];

  notes.forEach(n => {
    const el = document.createElement('div');
    el.className = 'handwriting';
    el.style.left = n.x + 'px';
    el.style.top = n.y + 'px';
    el.style.transform = `rotate(${n.rot}deg)`;
    el.style.color = n.color;
    el.style.fontSize = n.size;
    el.style.zIndex = '7';
    el.textContent = n.text;
    parent.appendChild(el);
  });
}

// ============================================================
// FIOS VERMELHOS DO MURAL INTERNO
// ============================================================

function drawInnerStrings() {
  const nodes = window._nodePositions;
  if (!nodes || nodes.length < 2) return;

  const connections = [];

  // Conectar todos os nós formando rede
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      if (Math.random() > 0.25) {
        connections.push({
          x1: nodes[i].x,
          y1: nodes[i].y,
          x2: nodes[j].x,
          y2: nodes[j].y,
          width: rand(0.8, 1.6),
          opacity: rand(0.35, 0.65)
        });
      }
    }
  }

  drawStrings('inner-string-canvas', connections);
}

// ============================================================
// MODAL — ARQUIVO CONFIDENCIAL
// ============================================================

function openModal(grupo) {
  const overlay = document.getElementById('modal-overlay');
  const body = document.getElementById('modal-body-content');
  const nome = document.getElementById('modal-nome');
  const tema = document.getElementById('modal-tema');
  const tipo = document.getElementById('modal-tipo');
  const cod = document.getElementById('modal-codigo');
  const foto = document.getElementById('modal-foto');
  const rodape = document.getElementById('modal-rodape');

  nome.textContent = grupo.dupla;
  tema.textContent = grupo.tema;
  tipo.textContent = grupo.tipo;
  cod.textContent = grupo.codigo;
  body.innerHTML = grupo.conteudo;

  if (foto) {
    foto.src = grupo.foto;
    foto.alt = `Foto de ${grupo.dupla}`;
    foto.onerror = function() {
      this.style.display = 'none';
      document.getElementById('modal-foto-placeholder').style.display = 'flex';
    };
    foto.style.display = '';
    const placeholder = document.getElementById('modal-foto-placeholder');
    if (placeholder) placeholder.style.display = 'none';
  }

  if (rodape) {
    rodape.innerHTML = `
      <span>CASO 2025-FC-001</span>
      <span>${grupo.codigo} — ${grupo.tipo}</span>
      <span>CLASSIFICADO</span>
    `;
  }

  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const overlay = document.getElementById('modal-overlay');
  overlay.classList.remove('active');
  document.body.style.overflow = '';
}

// ============================================================
// INICIALIZAÇÃO
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
  buildLanding();
  initParallax();

  // Botão voltar
  document.getElementById('btn-voltar')?.addEventListener('click', showLanding);

  // Fechar modal
  document.getElementById('btn-fechar-modal')?.addEventListener('click', closeModal);
  document.getElementById('modal-overlay')?.addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeModal();
  });

  // Tecla ESC fecha modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  // Redesenhar fios ao redimensionar
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (document.getElementById('main-page').classList.contains('active')) {
        buildMainBoard();
        setTimeout(drawInnerStrings, 200);
      } else {
        const w = window.innerWidth;
        const h = window.innerHeight;
        const cx = w / 2, cy = h / 2;
        const connections = [
          { x1: cx - 170, y1: cy - 20, x2: w * 0.09, y2: h * 0.15, width: 1.2, opacity: 0.6 },
          { x1: cx + 170, y1: cy - 30, x2: w * 0.80, y2: h * 0.12, width: 1.2, opacity: 0.55 },
          { x1: cx - 170, y1: cy + 20, x2: w * 0.07, y2: h * 0.62, width: 1.0, opacity: 0.5 },
          { x1: cx + 170, y1: cy + 20, x2: w * 0.82, y2: h * 0.65, width: 1.0, opacity: 0.5 },
        ];
        drawStrings('string-canvas', connections);
      }
    }, 300);
  });
});
