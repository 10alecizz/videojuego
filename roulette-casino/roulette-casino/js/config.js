/** Shared game configuration and small helpers. */
const CONFIG = {
  startChips: 500,
  winTarget: 1500,
  rentAmount: 40,
  rentEvery: 5,
  eventEvery: 3,
  minChip: 5,
  chipValues: [5, 10, 25, 50],
  spinDuration: 4500,
  // European wheel order, clockwise.
  wheelOrder: [0,32,15,19,4,21,2,25,17,34,6,27,13,36,11,30,8,23,10,5,24,16,33,1,20,14,31,9,22,18,29,7,28,12,35,3,26],
  redNumbers: new Set([1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36])
};

/** Returns "red", "black" or "green" for a roulette number. */
function colorOf(n) {
  if (n === 0) return "green";
  return CONFIG.redNumbers.has(n) ? "red" : "black";
}
