# Casino Verdelago · Roulette Management Game

Browser game built with **pure HTML5, CSS3 and JavaScript** (no libraries, engines or 3D).
Genre: **management / simulation** with narrative events.

## How to play

- You start with **500 chips**. Reach **1,500 chips** to win.
- Pick a chip value, place bets (colors, parity, halves, dozens or a single number) and spin.
- Every **5 spins** the casino charges **40 chips** rent.
- Every **3 spins** a random event asks you to make a decision that changes your chips (loans, bribes, tips...).
- If you drop below the minimum chip (5), you lose.

| Bet | Payout |
|-----|--------|
| Red / Black / Even / Odd / 1–18 / 19–36 | 1 to 1 |
| Dozens | 2 to 1 |
| Straight number | 35 to 1 |
| Zero | all outside bets lose |

## Run it locally

No build step or server needed: extract the project keeping the `css/` and `js/` folders and double-click `index.html`.
To publish it, use **GitHub Pages** (Settings → Pages → branch `main`).

## Project structure

```
index.html
css/style.css
js/
  main.js             Entry point, creates the Game
  config.js           Constants and the colorOf helper
  Game.js             Game loop, rent, debts, win/lose rules
  Player.js           Chips and active bets
  BetType.js          BetType and BetCatalog (bet rules and payouts)
  RouletteWheel.js    Canvas drawing and spin animation
  DialogueManager.js  Narrative events and end screen
  UIManager.js        All DOM updates and input binding
```

## Code conventions

- Object-oriented: one class per file, no code in the global scope.
- All code, comments and identifiers in English; game texts in Spanish.

## Credits

- No external assets used. All graphics are drawn with the Canvas 2D API and CSS.
- (If you add sounds or images from itch.io, Kenney or OpenGameArt, list them here.)

## Author

Your name here.
