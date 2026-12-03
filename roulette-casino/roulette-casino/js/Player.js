/** Holds the player's chips and current bets. */
class Player {
  constructor(chips) {
    this.chips = chips;
    this.bets = new Map();
  }

  get totalBet() {
    let total = 0;
    this.bets.forEach((b) => (total += b.amount));
    return total;
  }

  /** Takes chips from the bankroll and registers the bet. */
  placeBet(type, amount) {
    if (amount > this.chips) return false;
    this.chips -= amount;
    const current = this.bets.get(type.id);
    if (current) current.amount += amount;
    else this.bets.set(type.id, { type, amount });
    return true;
  }

  /** Returns every wagered chip to the bankroll. */
  clearBets() {
    this.bets.forEach((b) => (this.chips += b.amount));
    this.bets.clear();
  }

  /** Resolves all bets against a result and returns winnings and wagered amount. */
  resolve(result) {
    let won = 0;
    this.bets.forEach((b) => {
      if (b.type.wins(result)) won += b.amount * (b.type.payout + 1);
    });
    this.chips += won;
    const wagered = this.totalBet;
    this.bets.clear();
    return { won, wagered };
  }
}
