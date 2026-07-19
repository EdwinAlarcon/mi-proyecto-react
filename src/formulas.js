/**
 * Calcula el coeficiente de empuje activo (Ka) usando el método de Rankine
 * Fórmula: Ka = tan²(45° - φ/2)
 * @param {number} phi - Ángulo de fricción en grados
 * @returns {number} Coeficiente de empuje activo Ka
 */
const calculateKaRankine = (phi) => {
  // Convertir ángulo de grados a radianes
  const phiRad = (phi * Math.PI) / 180;
  
  // Fórmula de Rankine: Ka = tan²(45° - φ/2)
  const angle = (Math.PI / 4) - (phiRad / 2); // 45° - φ/2 en radianes
  const tanValue = Math.tan(angle);
  const ka = tanValue * tanValue;
  
  return ka;
};

export default calculateKaRankine;