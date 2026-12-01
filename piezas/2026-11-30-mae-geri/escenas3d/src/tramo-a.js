// Ayudas del tramo A (planos 2-6). Importa comun.js sin tocarlo.
import * as C from './comun.js';
const { U } = C;
// Error «rodilla baja»: neutra -> rodilla-baja -> chudan apagado (máx. 0,35). u 0..1
export const fnError = (P) => { const M = C.mz(P); return (u) => u < 0.5 ? M('neutra', 'mae-geri-rodilla-baja', U.easeInOut(U.prog(u, 0, 0.5))) : M('mae-geri-rodilla-baja', 'mae-geri-chudan', 0.35 * U.easeInOut(U.prog(u, 0.5, 1))); };
// Correcto: neutra -> prep
export const fnPrep = (P) => { const M = C.mz(P); return (u) => M('neutra', 'mae-geri-prep', U.easeOut(u)); };
export const texto = (ctx, lineas, o) => C.overlay.texto(ctx, { lineas, size: 48, peso: 700, color: C.TINTA, ...o });
