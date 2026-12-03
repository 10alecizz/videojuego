
/** Shows narrative events with choices that change game variables. */
class DialogueManager {
  constructor(overlay, modal) {
    this.overlay = overlay;
    this.modal = modal;
    this.events = [
      { title: "Un desconocido en la barra",
        text: "Un hombre de traje te ofrece 150 fichas “prestadas”. Dice que ya te las pedirá.",
        choices: [
          { label: "Aceptar el dinero (+150, pero devolverás 200 en 3 tiradas)",
            apply: (g) => { g.player.chips += 150; g.debts.push({ due: g.spins + 3, amount: 200 }); } },
          { label: "Rechazar con educación", apply: () => {} }] },
      { title: "Propina al crupier",
        text: "El crupier te guiña un ojo. Una propina de 30 fichas podría traerte suerte… o no.",
        choices: [
          { label: "Dar 30 fichas (50 % de ganar 80)",
            apply: (g) => { g.player.chips -= 30; if (Math.random() < 0.5) g.player.chips += 80; } },
          { label: "Guardar las fichas", apply: () => {} }] },
      { title: "Inspección sanitaria",
        text: "Un inspector aparece y el casino te pide que cubras una multa de 50 fichas.",
        choices: [
          { label: "Pagar la multa (−50)", apply: (g) => { g.player.chips -= 50; } },
          { label: "Sobornar al inspector (−20, 30 % de que salga mal y pagues 100)",
            apply: (g) => { g.player.chips -= 20; if (Math.random() < 0.3) g.player.chips -= 100; } }] },
      { title: "Noche de jackpot",
        text: "Una luz dorada cae sobre tu mesa. El casino te regala una ficha de cortesía.",
        choices: [
          { label: "Recoger 60 fichas", apply: (g) => { g.player.chips += 60; } },
          { label: "Jugártelas a cara o cruz (50 % de ganar 140)",
            apply: (g) => { if (Math.random() < 0.5) g.player.chips += 140; } }] }
    ];
  }

  /** Opens a random event and resolves when the player picks a choice. */
  show(game) {
    const ev = this.events[Math.floor(Math.random() * this.events.length)];
    return new Promise((resolve) => {
      this.modal.innerHTML = "<h3></h3><p></p><div class='choices'></div>";
      this.modal.querySelector("h3").textContent = ev.title;
      this.modal.querySelector("p").textContent = ev.text;
      const box = this.modal.querySelector(".choices");
      ev.choices.forEach((choice) => {
        const button = document.createElement("button");
        button.textContent = choice.label;
        button.addEventListener("click", () => {
          choice.apply(game);
          this.overlay.classList.remove("open");
          resolve(choice.label);
        });
        box.appendChild(button);
      });
      this.overlay.classList.add("open");
      box.querySelector("button").focus();
    });
  }

  /** Shows the end screen with a restart button. */
  showEnd(won, spins, onRestart) {
    this.modal.innerHTML = "<h3></h3><p></p><div class='choices'><button>Jugar otra vez</button></div>";
    this.modal.querySelector("h3").textContent = won ? "¡Has roto la banca!" : "Te has quedado sin fichas";
    this.modal.querySelector("p").textContent = won
      ? `Alcanzaste ${CONFIG.winTarget} fichas en ${spins} tiradas. El casino te invita a salir por la puerta grande.`
      : `Tras ${spins} tiradas, el casino se queda con todo. Quizá la próxima vez apuestes menos al pleno.`;
    const button = this.modal.querySelector("button");
    button.addEventListener("click", () => {
      this.overlay.classList.remove("open");
      onRestart();
    });
    this.overlay.classList.add("open");
    button.focus();
  }
}
