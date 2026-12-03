
/** Handles every DOM update and input binding. */
class UIManager {
  constructor() {
    this.selectedChip = CONFIG.chipValues[0];
    this.betButtons = new Map();
  }

  $(id) { return document.getElementById(id); }

  /** Builds chip selector, outside bets and the number grid. */
  buildControls(onBet) {
    const chipBox = this.$("chipSelector");
    CONFIG.chipValues.forEach((value) => {
      const button = document.createElement("button");
      button.textContent = value;
      button.addEventListener("click", () => {
        this.selectedChip = value;
        [...chipBox.children].forEach((x) => x.classList.toggle("active", x === button));
      });
      chipBox.appendChild(button);
      if (value === this.selectedChip) button.classList.add("active");
    });

    BetCatalog.outside().forEach((type) => {
      const button = document.createElement("button");
      button.className = "bet";
      button.dataset.payout = type.payout;
      button.innerHTML = `${type.label}<small>paga ${type.payout}:1</small>`;
      button.addEventListener("click", () => onBet(type, this.selectedChip));
      this.$("outsideBets").appendChild(button);
      this.betButtons.set(type.id, button);
    });

    for (let n = 0; n <= 36; n++) {
      const type = BetCatalog.straight(n);
      const button = document.createElement("button");
      button.textContent = n;
      button.className = colorOf(n);
      button.addEventListener("click", () => onBet(type, this.selectedChip));
      this.$("numberGrid").appendChild(button);
      this.betButtons.set(type.id, button);
    }
  }

  /** Refreshes counters and bet highlights from the game state. */
  render(game) {
    const player = game.player;
    this.$("chips").textContent = player.chips;
    this.$("spins").textContent = game.spins;
    const next = CONFIG.rentEvery - (game.spins % CONFIG.rentEvery);
    this.$("rent").textContent = `${CONFIG.rentAmount} en ${next}`;
    this.$("betInfo").textContent = `Apostado ahora: ${player.totalBet} fichas`;
    this.betButtons.forEach((button, id) => {
      const bet = player.bets.get(id);
      button.classList.toggle("has", !!bet);
      const small = button.querySelector("small");
      if (small) {
        small.textContent = bet ? `apuesta: ${bet.amount}` : `paga ${button.dataset.payout}:1`;
      }
    });
  }

  /** Enables or disables every control in the game area. */
  setBusy(busy) {
    document.querySelectorAll("main button").forEach((b) => (b.disabled = busy));
  }

  say(text) { this.$("message").textContent = text; }

  addHistory(n) {
    const pip = document.createElement("div");
    pip.className = "pip " + colorOf(n);
    pip.textContent = n;
    const history = this.$("history");
    history.prepend(pip);
    while (history.children.length > 12) history.lastChild.remove();
  }
}
