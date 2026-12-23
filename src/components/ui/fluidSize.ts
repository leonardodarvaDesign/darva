// Cria um tamanho que cresce de forma suave entre 375px e 1280px de tela.
export function fluidSize(min: number, max: number) {
  const slope = (max - min) / (1280 - 375);
  const base = min - slope * 375;
  return `clamp(${min}px, ${base.toFixed(2)}px + ${(slope * 100).toFixed(3)}vw, ${max}px)`;
}
