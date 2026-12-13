# Best hand blitz

A 15-second Texas Hold'em speed game. Each deal shows a five-card board and two two-card hands. Tap the hand that wins, or "Split pot" if they tie. Each correct pick scores a point, and a short explanation follows every pick.

Open `index.html` in a browser to play. Keys: `1`/left arrow, `2`/right arrow, `S`/down arrow for split.

## Hand evaluator

`eval.js` scores all 21 five-card combinations of a player's seven cards and keeps the best, so kickers, the wheel (A-2-3-4-5), counterfeited pairs and board-plays splits are handled. The same code is inlined in `index.html`.

Tests:

```
node test/test.js          # hand-picked tricky cases
node test/cross.js 300000  # random deals cross-checked against an independent 7-card evaluator
```
