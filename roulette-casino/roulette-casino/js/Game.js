
/** Main controller: owns the game loop and the win/lose rules. */
class Game {
  constructor() {
    this.ui = new UIManager();
    this.wheel = new RouletteWheel(document.getElementById("wheel"));
    this.dialogue = new DialogueManager(
      document.getElementById("overlay"),
      document.getElementById("modal")
    );
    this.ui.buildControls((type, amount) => this.bet(type, amount));
    document.getElementById("spin").addEventListener("click", () => this.spin());
    document.getElementById("clear").addEventListener("click", () => {
      this.player.clearBets();
      this.ui.render(this);
    });
    this.reset();
  }

  /** Starts a fresh run. */
  reset() {
    this.player = new Player(CONFIG.startChips);
    this.spins = 0;
    this.debts = [];
    this.ui.say("Haz tus apuestas y gira la ruleta.");
    this.ui.setBusy(false);
    this.ui.render(this);
  }

  bet(type, amount) {
    if (!this.player.placeBet(type, amount)) {
      this.ui.say("No tienes fichas suficientes para esa apuesta.");
    }
    this.ui.render(this);
  }

  async spin() {
    if (this.player.bets.size === 0) {
      this.ui.say("Coloca al menos una apuesta antes de girar.");
      return;
    }
    this.ui.setBusy(true);
    this.ui.say("No va más…");
    const result = CONFIG.wheelOrder[Math.floor(Math.random() * CONFIG.wheelOrder.length)];
    await this.wheel.spinTo(result);
    this.spins++;

    const { won, wagered } = this.player.resolve(result);
    this.ui.addHistory(result);
    const colorNames = { red: "rojo", black: "negro", green: "verde" };
    const net = won - wagered;
    const outcome = net > 0 ? `¡Ganas ${net} fichas!`
      : net === 0 ? "Recuperas lo apostado."
      : `Pierdes ${-net} fichas.`;
    this.ui.say(`Sale el ${result} (${colorNames[colorOf(result)]}). ${outcome}`);
    this.ui.render(this);
    await this.endOfRound();
  }

  /** Applies debts, rent and events, then checks the end conditions. */
  async endOfRound() {
    const notes = [];
    for (const debt of this.debts.filter((d) => d.due <= this.spins)) {
      this.player.chips -= debt.amount;
      notes.push(`El prestamista cobra ${debt.amount}.`);
    }
    this.debts = this.debts.filter((d) => d.due > this.spins);

    if (this.spins % CONFIG.rentEvery === 0) {
      this.player.chips -= CONFIG.rentAmount;
      notes.push(`Alquiler del casino: −${CONFIG.rentAmount}.`);
    }
    if (notes.length) {
      this.ui.say(document.getElementById("message").textContent + " " + notes.join(" "));
    }
    this.ui.render(this);
    if (this.checkEnd()) return;

    if (this.spins % CONFIG.eventEvery === 0) {
      await this.dialogue.show(this);
      this.ui.render(this);
      if (this.checkEnd()) return;
    }
    this.ui.setBusy(false);
  }

  /** @returns {boolean} true if the game is over (victory or defeat). */
  checkEnd() {
    const chips = this.player.chips;
    const won = chips >= CONFIG.winTarget;
    const lost = chips < CONFIG.minChip;
    if (!won && !lost) return false;
    if (this.player.chips < 0) this.player.chips = 0;
    this.ui.render(this);
    this.dialogue.showEnd(won, this.spins, () => this.reset());
    return true;
  }
}
