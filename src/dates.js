// Date helpers. Clean baseline — used by the "clean PR" demo.

/**
 * Whole days between two dates (b - a), rounded to the nearest day.
 * @param {string|Date} a
 * @param {string|Date} b
 * @returns {number}
 */
function daysBetween(a, b) {
  const msPerDay = 1000 * 60 * 60 * 24;
  const ms = new Date(b).getTime() - new Date(a).getTime();
  return Math.round(ms / msPerDay);
}

module.exports = { daysBetween };
