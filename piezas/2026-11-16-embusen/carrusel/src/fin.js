import { ctx as c, U, MAPA as P, suelo, embusenGris, seg, huellas, karateka, flecha, texto, pie, rotuloVersion, interrogante, marcaKiai, ROJO, TINTA, PAPEL, rr, W } from './comun.js';
const trazoRojo = (q = P, cab = true) => { for (let i = 1; i <= 17; i++) seg(c, q, i, 1, { cab }); };
// Diapositiva 1: portada
export function portada() { window.DURACION = 1; window.render = () => {
  suelo(c); c.save(); c.strokeStyle = 'rgba(90,65,35,0.25)'; c.lineWidth = 3; c.setLineDash([14, 14]); c.beginPath(); c.moveTo(540, 200); c.lineTo(540, 960); c.moveTo(150, 840); c.lineTo(930, 840); c.stroke(); c.restore();
  trazoRojo(P, false); huellas(c, P, 0); interrogante(c, P);
  karateka(c, P[0].x, P[0].y + 70, 0, 0.9);
  flecha(c, 800, 600, 990, 600, { w: 16, cab: 44 }); texto(c, 'desliza', 900, 660, 52, { color: TINTA, halo: 10 });
  rotuloVersion(c); pie(c, 'Embusen: la línea que la kata dibuja en el suelo. Heian Shodan.', { size: 66 }); }; }
// Diapositiva 8: dibujo completo sin karateka
export function dibujo() { window.DURACION = 1; window.render = () => {
  suelo(c); trazoRojo(); huellas(c, P, 0); marcaKiai(c, P, 9, 1, 120, 0); marcaKiai(c, P, 17, 1, 130, 0); interrogante(c, P);
  rotuloVersion(c); pie(c, 'Visto desde arriba, parecido a una «I». Forma aproximada. 18–21: a confirmar', { size: 60 }); }; }
// Diapositiva 9: cierre con saludo (rei, de perfil, en tinta)
function rei(x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = 'rgba(0,0,0,0.18)'; c.beginPath(); c.ellipse(0, 4, 90, 16, 0, 0, 7); c.fill();
  c.strokeStyle = TINTA; c.fillStyle = TINTA; c.lineCap = 'round'; c.lineJoin = 'round';
  c.lineWidth = 34; c.beginPath(); c.moveTo(0, -20); c.lineTo(0, -230); c.stroke();            // piernas juntas
  c.beginPath(); c.ellipse(26, -4, 46, 14, 0, 0, 7); c.fill();                                   // pies
  c.save(); c.translate(0, -230); c.rotate(30 * Math.PI / 180);                                  // tronco inclinado 30°
  c.lineWidth = 78; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -150); c.stroke();
  c.fillStyle = PAPEL; c.fillRect(-40, -8, 80, 12); c.fillStyle = TINTA;
  c.beginPath(); c.arc(8, -210, 40, 0, 7); c.fill(); c.restore();                                // cabeza
  c.lineWidth = 22; c.beginPath(); c.moveTo(60, -300); c.lineTo(48, -190); c.stroke();           // brazo a los muslos
  c.restore(); }
export function cierre() { window.DURACION = 1; window.render = () => {
  suelo(c); const Q = P.map((p) => ({ ...p, x: 330 + (p.x - 540) * 0.78, y: 880 + (p.y - 840) * 0.78 }));
  trazoRojo(Q); huellas(c, { ...Q, 0: Q[0] }, 0); rei(790, 830, 1.05);
  rotuloVersion(c); pie(c, '¿Qué dibujo te enseñó tu sensei? Cuéntalo en los comentarios.', { size: 72 }); }; }
