// KARATE EMAKI · obi (cinturón) con nudo al frente y extremos animables (pieza 2026-12-01-obi-suelto).
// crearObi(k, { color:'blanco' }) → { raiz, poner(p, { t }), ocultar(), mostrar() }; esc.escena.add(obi.raiz)
// poner(p): 0 nudo impecable · 0.33 lazo flojo con un extremo resbalando · 0.66 extremos colgando y balanceándose · 1 obi en el suelo.
// Tras k.aplicarPose(...) de ese fotograma llamar a obi.poner(p). Oculta el cinturón normal del personaje (nudo, lazo, caídas y banda).
// Determinista: el balanceo depende de p (o de `t` en segundos si se pasa). Para el bucle: poner(0) = obi atado y centrado.
import * as THREE from './lib/three.module.min.js';
import { CINTURONES } from './karateka3d.js';
export { THREE };
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const suave = (x) => { x = cl(x); return x * x * (3 - 2 * x); };
const lerp = (a, b, t) => a + (b - a) * t;
const BELT = 0.05, RX = 0.172, RZ = 0.1485;               // marco de la cadera del Karateka3D
const ANCHO = 0.05, GROSOR = 0.012;

export function crearObi(k, o = {}) {
  o = Object.assign({ color: 'blanco', n: 48 }, o);
  const raiz = new THREE.Group(), marco = new THREE.Group(); raiz.add(marco);
  const mat = new THREE.MeshStandardMaterial({ color: CINTURONES[o.color] || o.color, roughness: 0.78, side: THREE.DoubleSide, envMapIntensity: 0.5 });
  // tira con ancho en dirección `anchos[i]` (se reconstruye cada fotograma)
  const tira = (N) => {
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array((N + 1) * 4 * 3), 3));
    const idx = []; for (let i = 0; i < N; i++) for (let c = 0; c < 4; c++) { const a = i * 4 + c, b = i * 4 + (c + 1) % 4; idx.push(a, b, b + 4, a, b + 4, a + 4); }
    geo.setIndex(idx);
    const m = new THREE.Mesh(geo, mat); m.castShadow = true; m.frustumCulled = false; marco.add(m);
    const T = V3(0, 0, 0), W = V3(0, 0, 0), Nn = V3(0, 0, 0);
    m.userData.set = (P, Wd, ancho = ANCHO) => {       // P: N+1 puntos; Wd: función i → Vector3 dirección del ancho
      const pos = geo.attributes.position;
      for (let i = 0; i <= N; i++) {
        T.subVectors(P[Math.min(N, i + 1)], P[Math.max(0, i - 1)]).normalize();
        W.copy(Wd(i)); W.addScaledVector(T, -W.dot(T)); if (W.lengthSq() < 1e-6) W.set(0, 1, 0); W.normalize();
        Nn.crossVectors(T, W).normalize();
        const hw = ancho / 2, ht = GROSOR / 2, R = [[hw, ht], [-hw, ht], [-hw, -ht], [hw, -ht]];
        for (let c = 0; c < 4; c++) pos.setXYZ(i * 4 + c, P[i].x + W.x * R[c][0] + Nn.x * R[c][1], P[i].y + W.y * R[c][0] + Nn.y * R[c][1], P[i].z + W.z * R[c][0] + Nn.z * R[c][1]);
      }
      pos.needsUpdate = true; geo.computeVertexNormals();
    };
    return m;
  };
  const N = o.n, NC = 22, NL = 18;
  const banda = tira(N), colaA = tira(NC), colaB = tira(NC), lazo = tira(NL);
  const nudo = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), mat); nudo.castShadow = true; marco.add(nudo);
  const ARRIBA = V3(0, 1, 0), tmp = V3(0, 0, 0), q = new THREE.Quaternion(), qy = new THREE.Quaternion(), pw = V3(0, 0, 0);
  const anillo = (a, e, hueco, caida, y0) => {            // punto del anillo de la cintura; a = ángulo (0 = delante)
    const r = lerp(1, 1.18, e) + caida * 0.35;
    return V3(Math.sin(a) * RX * r, y0 + Math.sin(a * 3 + 1) * 0.008 * e, Math.cos(a) * RZ * r);
  };

  const obi = {
    raiz, mat, nudo, banda,
    ocultar() { raiz.visible = false; for (const n of ['cinturon', 'nudo', 'lazo', 'colaI', 'colaD']) k.partes[n].visible = true; return obi; },
    mostrar() { raiz.visible = true; for (const n of ['cinturon', 'nudo', 'lazo', 'colaI', 'colaD']) k.partes[n].visible = false; return obi; },
    color(c) { mat.color.set(CINTURONES[c] || c); return obi; },
    poner(p, { t = null } = {}) {
      p = cl(p); obi.mostrar();
      const L1 = suave(p / 0.33), L2 = suave((p - 0.33) / 0.33), F = suave((p - 0.66) / 0.34), e = F * F;   // e: caída con aceleración
      const ph = (t === null ? p * 7.5 : t * 3.2) * Math.PI * 2 / 2.2;
      const amp = L2 * (1 - F) * 0.45 + L1 * 0.1;
      // marco: cadera (con su giro) → solo rumbo y apoyado en el suelo al caer
      k.raiz.updateMatrixWorld(true);
      const hm = k.j.cadera.matrixWorld; hm.decompose(pw, q, tmp);
      qy.setFromAxisAngle(ARRIBA, (k.base.rumbo || 0) * Math.PI / 180);
      marco.position.set(lerp(pw.x, pw.x, 1), lerp(pw.y, 0.012, e), pw.z); marco.quaternion.copy(q).slerp(qy, e); marco.scale.set(1, 1, 1);
      // la cadera se mueve en el mundo: el marco sigue hasta que empieza a caer
      const y0 = lerp(BELT, 0, e), caida = e;
      // 1 · banda: de un extremo de la abertura frontal, por detrás, al otro
      const hueco = 0.05 + L2 * 0.17 + e * 0.5;
      const sagF = L2 * 0.018;
      const PB = [], WB = [];
      for (let i = 0; i <= N; i++) {
        const a = hueco + (2 * Math.PI - 2 * hueco) * (i / N);
        const pt = anillo(a, e, hueco, caida, y0 + 0 * 0); const fr = Math.max(0, 1 - Math.abs(Math.sin(a / 2)) * 3);   // cerca del frente
        pt.y -= sagF * fr; PB.push(pt);
        tmp.set(Math.sin(a), 0, Math.cos(a)); WB.push(V3(0, 1, 0).lerp(tmp, e * e).normalize());
      }
      banda.userData.set(PB, (i) => WB[i]);
      // 2 · nudo y lazo (se deshacen entre 0,15 y 0,55)
      const nudoV = 1 - suave((p - 0.12) / 0.4);
      nudo.visible = nudoV > 0.03 && F < 0.5; nudo.position.set(0.004 + L1 * 0.01, BELT + 0.002 - L1 * 0.012, 0.166 + L1 * 0.01); nudo.scale.set(0.042 * nudoV, 0.03 * nudoV, 0.02 * nudoV);
      // lazo: abierto y flojo, crece en L1 y se cae en L2
      const lz = [], lv = (1 - suave((p - 0.45) / 0.2)) * (1 - F);
      lazo.visible = lv > 0.02;
      for (let i = 0; i <= NL; i++) {
        const s = i / NL, w = 0.05 + 0.05 * L1, h = (0.012 + 0.03 * L1) * lv;
        lz.push(V3(lerp(-0.05, 0.065, s) * (1 + L1 * 0.5) - L1 * 0.01, BELT + 0.005 + Math.sin(Math.PI * s) * h - L1 * 0.045 * s * s, 0.16 + Math.sin(Math.PI * s) * 0.012 * (1 + 1.5 * L1)));
      }
      lazo.userData.set(lz, () => V3(0, 1, 0.15));
      // 3 · extremos: salen del nudo (o de cada extremo de la banda) y cuelgan; el A resbala primero
      const arranque = (lado) => {
        const a = lerp(0.05, hueco, 1) * lado;
        const base = anillo(a, e, hueco, caida, y0);
        return base.add(V3(0, 0, 0.012));
      };
      const tramo = (lado, desliza, retraso) => {
        const S = arranque(lado), P = [];
        const largo0 = lerp(0.2, 0.2 + desliza * 0.2, 1), largo = lerp(largo0, 0.36, L2);
        const pend = (1 - e);
        const fase = ph + (lado > 0 ? 0 : 1.7) + retraso;
        for (let i = 0; i <= NC; i++) {
          const s = i / NC, sw = Math.sin(fase - s * 1.6) * amp * s * 0.5 * (lado > 0 ? 1 : -0.8);
          const col = V3(S.x + lado * 0.02 * s + sw * 0.6, S.y - largo * s * pend - 0.002, S.z + 0.014 * s + Math.cos(fase * 0.8 - s) * amp * 0.12 * s);
          // en el suelo: el extremo reposa en una curva sobre el tatami
          const sue = V3(S.x + lado * (0.05 + 0.5 * s) + Math.sin(s * 3 + lado) * 0.08 * s, 0.006, S.z + 0.06 + 0.35 * s * (0.6 + 0.4 * Math.sin(s * 4 + lado * 2)));
          P.push(col.lerp(sue, e));
        }
        return P;
      };
      const pA = tramo(1, L1, 0), pB = tramo(-1, 0.1, 0);
      // A: ya en L1 resbala hacia abajo y fuera del lazo; B se mantiene corto hasta L2
      const wA = suave(p / 0.1) * (1 - L2 * 0.0);
      colaA.userData.set(pA, () => V3(0, 1, 0).lerp(V3(0, 0, 1), 0.2 + e * 0.8));
      colaB.userData.set(pB, () => V3(0, 1, 0).lerp(V3(0, 0, 1), 0.2 + e * 0.8));
      // las colas arrancan del nudo en el estado 0: se acercan al centro
      return obi;
    }
  };
  obi.ocultar = function () { raiz.visible = false; for (const n of ['cinturon', 'nudo', 'lazo', 'colaI', 'colaD']) k.partes[n].visible = true; return obi; };
  return obi;
}
