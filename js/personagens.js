/* =====================================================================
 Personagens animados da Travessia de Macacu (Atlas Macacu)
 Versão atualizada: Modelos estilizados de alta definição
 Origem nos pés (0,0), altura padrão de ~100 unidades.
 Estados: "corre" | "pulo" | "abaixado" | "parado" | "voo"
 ===================================================================== */

function ciclo(t, estado, vel = 14) {
  if (estado === "pulo") return { a: 0.9, b: -0.5, bob: 0 };
  if (estado === "abaixado") return { a: 0.3, b: -0.3, bob: 18 };
  if (estado === "parado") { 
    const s = Math.sin(t * 2) * 0.05; 
    return { a: s, b: -s, bob: Math.sin(t * 2) * 1.5 }; 
  }
  const p = t * vel;
  return { a: Math.sin(p) * 0.75, b: Math.sin(p + Math.PI) * 0.75, bob: -Math.abs(Math.sin(p)) * 4 };
}

function perna(ctx, hx, hy, ang, comp, larg, cor, pe) {
  const kx = hx + Math.sin(ang) * comp * 0.5, ky = hy + Math.cos(ang) * comp * 0.5;
  const fx = kx + Math.sin(ang * 0.3) * comp * 0.5, fy = Math.min(0, ky + comp * 0.5);
  ctx.strokeStyle = cor; ctx.lineWidth = larg; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(kx, ky); ctx.lineTo(fx, fy); ctx.stroke();
  ctx.fillStyle = pe || cor; ctx.beginPath(); ctx.ellipse(fx + 3, fy - 1, larg * 0.9, larg * 0.55, 0, 0, Math.PI * 2); ctx.fill();
}

/* ---------- 1. LONTRILHA (Mascote Original) ---------- */
function lontrilha(ctx, t, estado) {
  const c = ciclo(t, estado, 15);
  ctx.save(); ctx.translate(0, c.bob);
  const marrom = "#5b2f1c", escuro = "#3d1d10", creme = "#e9cfa6";
  
  // Cauda
  const cw = Math.sin(t * 6) * 6;
  ctx.strokeStyle = marrom; ctx.lineCap = "round"; ctx.lineWidth = 10;
  ctx.beginPath(); ctx.moveTo(-12, -30); ctx.quadraticCurveTo(-34, -18 + cw, -52, -6 + cw * 1.4); ctx.stroke();
  
  // Perna traseira
  perna(ctx, -4, -30, c.b, 32, 9, escuro, escuro);
  
  // Mochila
  ctx.fillStyle = "#1f1f1f"; ctx.beginPath(); ctx.roundRect(-30, -78, 20, 32, 7); ctx.fill();
  
  // Corpo
  const g = ctx.createLinearGradient(-18, -90, 20, -20);
  g.addColorStop(0, "#7a4127"); g.addColorStop(1, marrom);
  ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(2, -52, 17, 30, 0.18, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = creme; ctx.beginPath(); ctx.ellipse(9, -50, 9, 21, 0.18, 0, Math.PI * 2); ctx.fill();
  
  // Perna dianteira
  perna(ctx, 6, -28, c.a, 32, 9.5, marrom, escuro);
  
  // Braço com cajado
  const ba = estado === "pulo" ? -1.2 : c.b * 0.6;
  const hx = 14 + Math.sin(ba) * 16, hy = -64 + Math.cos(ba) * 16;
  ctx.strokeStyle = marrom; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(8, -68); ctx.lineTo(hx, hy); ctx.stroke();
  ctx.strokeStyle = "#c9a46a"; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.moveTo(hx + 2, hy - 18); ctx.lineTo(hx - 2, hy + 44); ctx.stroke();
  
  // Cabeça e Boina
  const hb = Math.sin(t * 15) * (estado === "corre" ? 1.2 : 0);
  ctx.save(); ctx.translate(12, -88 + hb);
  ctx.fillStyle = marrom; ctx.beginPath(); ctx.arc(0, 0, 13, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(12, 3, 11, 7.5, 0.1, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = creme; ctx.beginPath(); ctx.ellipse(13, 6, 8, 4.5, 0.1, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#111"; ctx.beginPath(); ctx.ellipse(22, 1, 4, 3, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#151515"; ctx.beginPath(); ctx.ellipse(-1, -11, 16, 6, -0.15, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(-1, -13, 9, Math.PI, 0); ctx.fill();
  ctx.restore();
  ctx.restore();
}

/* ---------- 2. LITOSFERA (Terra / Golem de Montanha) ---------- */
function litosfera(ctx, t, estado) {
  const c = ciclo(t, estado, 13);
  ctx.save(); ctx.translate(0, c.bob);
  
  // Calça azul escura com runas brancas
  perna(ctx, -10, -42, c.b, 42, 11, "#18223c", "#101626");
  perna(ctx, 10, -42, c.a, 42, 12, "#1e2c4d", "#121b2d");
  
  // Detalhe de runas
  ctx.strokeStyle = "rgba(255,255,255,0.7)"; ctx.lineWidth = 1.4;
  ctx.strokeText("△", 4, -20); ctx.strokeText("Z", 7, -30);
  
  // Tronco musculoso de argila/rocha
  const gCorpo = ctx.createRadialGradient(0, -68, 6, 0, -68, 32);
  gCorpo.addColorStop(0, "#a06f47"); gCorpo.addColorStop(0.7, "#73492c"); gCorpo.addColorStop(1, "#4d2e18");
  ctx.fillStyle = gCorpo;
  ctx.beginPath(); ctx.roundRect(-24, -84, 48, 44, [14, 14, 4, 4]); ctx.fill();
  
  // Peitorais definidos
  ctx.strokeStyle = "rgba(40,20,10,0.5)"; ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(-10, -68, 8, 0.2, Math.PI - 0.2);
  ctx.arc(10, -68, 8, 0.2, Math.PI - 0.2);
  ctx.stroke();
  
  // Cabeça e cobertura nevada no topo
  ctx.fillStyle = gCorpo;
  ctx.beginPath(); ctx.arc(0, -96, 17, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#f5f6f8"; // Neve
  ctx.beginPath(); ctx.ellipse(0, -111, 13, 6, 0, 0, Math.PI * 2); ctx.fill();
  
  // Barba densa de musgo verde
  const gMusgo = ctx.createLinearGradient(0, -96, 0, -78);
  gMusgo.addColorStop(0, "#48a02c"); gMusgo.addColorStop(1, "#276014");
  ctx.fillStyle = gMusgo;
  ctx.beginPath();
  ctx.arc(0, -84, 14, 0, Math.PI);
  ctx.arc(-8, -86, 7, 0, Math.PI * 2);
  ctx.arc(8, -86, 7, 0, Math.PI * 2);
  ctx.fill();

  // Olhos esculpidos
  ctx.fillStyle = "#2a1508";
  ctx.beginPath(); ctx.ellipse(-6, -98, 3, 4, 0, 0, Math.PI * 2); ctx.ellipse(6, -98, 3, 4, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#fff";
  ctx.beginPath(); ctx.arc(-5, -99, 1.2, 0, Math.PI * 2); ctx.arc(7, -99, 1.2, 0, Math.PI * 2); ctx.fill();
  
  // Braço apontando para cima (fiel à arte)
  ctx.strokeStyle = "#73492c"; ctx.lineWidth = 8; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(20, -78); ctx.lineTo(32, -88); ctx.lineTo(34, -112); ctx.stroke();
  // Dedo indicador
  ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(34, -112); ctx.lineTo(35, -122); ctx.stroke();
  
  // Folhas no cotovelo
  ctx.fillStyle = "#3e8e24";
  ctx.beginPath(); ctx.ellipse(32, -88, 5, 3, 0.5, 0, Math.PI * 2); ctx.fill();
  
  ctx.restore();
}

/* ---------- 3. PIROSFERA (Fogo / Magma Incandescente) ---------- */
function pirosfera(ctx, t, estado) {
  const c = ciclo(t, estado, 16);
  ctx.save(); ctx.translate(0, c.bob * 1.3);
  
  // Pernas de basalto com lava
  perna(ctx, -9, -38, c.b, 38, 9, "#2b1810", "#ff5500");
  perna(ctx, 9, -38, c.a, 38, 9, "#3d2216", "#ff7700");
  
  // Tronco de pedra vulcânica escura
  ctx.fillStyle = "#26150e";
  ctx.beginPath(); ctx.roundRect(-18, -72, 36, 36, 10); ctx.fill();
  
  // Fendas incandescentes de lava no peito
  ctx.strokeStyle = `rgba(255, ${150 + Math.sin(t * 12) * 60}, 20, 0.9)`;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-10, -66); ctx.lineTo(-2, -54); ctx.lineTo(8, -64);
  ctx.moveTo(-4, -54); ctx.lineTo(2, -42);
  ctx.stroke();
  
  // Labareda da cabeça (Fogo vibrante com pontas estilizadas)
  for (let i = 0; i < 9; i++) {
    const ang = (i / 9) * Math.PI - Math.PI / 2;
    const tam = 28 + Math.sin(t * 18 + i * 2) * 8;
    const gFogo = ctx.createLinearGradient(0, -84, 0, -84 - tam);
    gFogo.addColorStop(0, "#ffdd33"); gFogo.addColorStop(0.6, "#ff6600"); gFogo.addColorStop(1, "rgba(220,20,0,0.8)");
    ctx.fillStyle = gFogo;
    ctx.beginPath();
    ctx.moveTo(Math.cos(ang - 0.2) * 16, -84 + Math.sin(ang - 0.2) * 12);
    ctx.quadraticCurveTo(Math.cos(ang) * tam * 1.2, -84 - tam, Math.cos(ang + 0.2) * 16, -84 + Math.sin(ang + 0.2) * 12);
    ctx.fill();
  }
  
  // Olhos de anime determinados e brilhantes
  ctx.fillStyle = "#fff5aa";
  ctx.beginPath();
  ctx.ellipse(-7, -84, 4, 6, -0.2, 0, Math.PI * 2);
  ctx.ellipse(7, -84, 4, 6, 0.2, 0, Math.PI * 2);
  ctx.fill();
  
  ctx.restore();
}

/* ---------- 4. HIDROSFERA (Água / Cascata com Laço) ---------- */
function hidrosfera(ctx, t, estado) {
  const c = ciclo(t, estado, 15);
  ctx.save(); ctx.translate(0, c.bob);
  
  // Pernas finas estilizadas
  perna(ctx, -8, -40, c.b, 40, 5, "#102238", "#0b1624");
  perna(ctx, 8, -40, c.a, 40, 5, "#102238", "#0b1624");
  
  // Manto posterior de cascata translúcida descendo até a espuma
  const gQueda = ctx.createLinearGradient(0, -90, 0, 0);
  gQueda.addColorStop(0, "rgba(60, 160, 240, 0.85)");
  gQueda.addColorStop(1, "rgba(20, 90, 180, 0.95)");
  ctx.fillStyle = gQueda;
  ctx.beginPath();
  ctx.moveTo(-16, -80);
  ctx.quadraticCurveTo(-24, -30, -22, -4);
  ctx.lineTo(22, -4);
  ctx.quadraticCurveTo(24, -30, 16, -80);
  ctx.fill();
  
  // Espuma da cascata na base
  ctx.fillStyle = "rgba(235, 250, 255, 0.9)";
  for (let k = -20; k <= 20; k += 8) {
    ctx.beginPath(); ctx.arc(k, -4 + Math.sin(t * 8 + k) * 2, 5, 0, Math.PI * 2); ctx.fill();
  }
  
  // Cabeça esférica de gota d'água com refração e brilho
  const gGota = ctx.createRadialGradient(-5, -86, 3, 0, -82, 22);
  gGota.addColorStop(0, "#d8f2ff"); gGota.addColorStop(0.5, "#4aa8e6"); gGota.addColorStop(1, "#1866ad");
  ctx.fillStyle = gGota;
  ctx.beginPath(); ctx.arc(0, -82, 20, 0, Math.PI * 2); ctx.fill();
  
  // Reflexo de luz na gota
  ctx.fillStyle = "rgba(255, 255, 255, 0.8)";
  ctx.beginPath(); ctx.ellipse(-9, -92, 4, 7, -0.4, 0, Math.PI * 2); ctx.fill();
  
  // Laço rosa no canto direito da cabeça
  ctx.fillStyle = "#ff6ba8";
  ctx.beginPath(); ctx.ellipse(14, -96, 6, 4, 0.4, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(22, -96, 6, 4, -0.4, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#d8387a";
  ctx.beginPath(); ctx.arc(18, -96, 3, 0, Math.PI * 2); ctx.fill();
  
  ctx.restore();
}

/* ---------- 5. ATMOSFERA (Ar / Nuvem Espectral Fofa) ---------- */
function atmosfera(ctx, t, estado) {
  const flut = Math.sin(t * 3) * 6 - (estado === "pulo" ? 10 : 0);
  ctx.save(); ctx.translate(0, flut);
  
  // Cauda ondulante em espiral (fantasma eólico)
  const gNuvem = ctx.createRadialGradient(-4, -68, 6, 0, -56, 38);
  gNuvem.addColorStop(0, "#ffffff"); gNuvem.addColorStop(0.6, "#ece6f6"); gNuvem.addColorStop(1, "#c5b6df");
  ctx.fillStyle = gNuvem;
  
  const cTail = Math.sin(t * 5) * 8;
  ctx.beginPath();
  ctx.moveTo(12, -40);
  ctx.quadraticCurveTo(24, -20, 16 + cTail, -2);
  ctx.quadraticCurveTo(-10 + cTail, 6, -18, -14);
  ctx.quadraticCurveTo(-14, -30, -12, -40);
  ctx.fill();
  
  // Corpo de nuvem em gomos volumosos
  const gomos = [[0, -52, 22], [-18, -50, 15], [18, -50, 15], [-12, -72, 16], [12, -72, 16], [0, -78, 18]];
  for (const [x, y, r] of gomos) {
    ctx.beginPath(); ctx.arc(x, y, r + Math.sin(t * 6 + x) * 0.6, 0, Math.PI * 2); ctx.fill();
  }
  
  // Topete em espiral no topo da cabeça
  ctx.strokeStyle = "#b5a3d4"; ctx.lineWidth = 3.5; ctx.lineCap = "round";
  ctx.beginPath(); ctx.arc(0, -96, 7, 0.4, Math.PI * 1.8); ctx.stroke();
  
  // Olhos expressivos com brilho lilás
  ctx.fillStyle = "#341a4a";
  ctx.beginPath();
  ctx.ellipse(-7, -68, 4.5, 6.5, 0, 0, Math.PI * 2);
  ctx.ellipse(7, -68, 4.5, 6.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#fff";
  ctx.beginPath();
  ctx.arc(-5.5, -70, 2, 0, Math.PI * 2);
  ctx.arc(8.5, -70, 2, 0, Math.PI * 2);
  ctx.fill();
  
  // Bochechas rosadas
  ctx.fillStyle = "rgba(220, 150, 210, 0.45)";
  ctx.beginPath(); ctx.arc(-14, -60, 5, 0, Math.PI * 2); ctx.arc(14, -60, 5, 0, Math.PI * 2); ctx.fill();
  
  ctx.restore();
}

/* ---------- Exportação compatível com o jogo.js ---------- */
const DESENHOS = { lontrilha, litosfera, hidrosfera, pirosfera, atmosfera };

export function desenharPersonagem(ctx, id, t, estado = "corre") {
  (DESENHOS[id] || lontrilha)(ctx, t, estado);
}

export const RASTRO = {
  lontrilha: { cor: ["#c9b18a"], vy: [-80, -20], g: 0 },
  litosfera: { cor: ["#8a6a4a", "#48a02c", "#a88660"], vy: [-160, -60], g: 900 },
  hidrosfera: { cor: ["#7cc7f2", "#bfe9ff", "#ffffff"], vy: [-180, -60], g: 900 },
  pirosfera: { cor: ["#ffd23f", "#ff9f1c", "#ff441c"], vy: [-120, -40], g: -60 },
  atmosfera: { cor: ["rgba(255,255,255,.9)", "#d6cce8"], vy: [-30, 10], g: 0 }
};
