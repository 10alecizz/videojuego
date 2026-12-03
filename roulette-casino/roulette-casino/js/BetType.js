
/** A bet type: how it is identified, tested and paid. */
class BetType {
  constructor(id, label, payout, test) {
    this.id = id;
    this.label = label;
    this.payout = payout;
    this.test = test;
  }

  /** @returns {boolean} true if the bet wins for the given number. */
  wins(n) { return this.test(n); }
}

/** Factory with all available bet types. */
class BetCatalog {
  /** Outside bets (colors, parity, halves, dozens). Zero always loses. */
  static outside() {
    const nonZero = (f) => (n) => n !== 0 && f(n);
    return [
      new BetType("red", "Rojo", 1, nonZero((n) => colorOf(n) === "red")),
      new BetType("black", "Negro", 1, nonZero((n) => colorOf(n) === "black")),
      new BetType("even", "Par", 1, nonZero((n) => n % 2 === 0)),
      new BetType("odd", "Impar", 1, nonZero((n) => n % 2 === 1)),
      new BetType("low", "1–18", 1, nonZero((n) => n <= 18)),
      new BetType("high", "19–36", 1, nonZero((n) => n >= 19)),
      new BetType("d1", "1ª docena", 2, nonZero((n) => n <= 12)),
      new BetType("d2", "2ª docena", 2, nonZero((n) => n > 12 && n <= 24)),
      new BetType("d3", "3ª docena", 2, nonZero((n) => n > 24))
    ];
  }

  /** Straight-up bet on a single number (pays 35 to 1). */
  static straight(n) {
    return new BetType("n" + n, String(n), 35, (x) => x === n);
  }
}
