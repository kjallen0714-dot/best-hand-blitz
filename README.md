# Best hand blitz

A Texas Hold'em hand-reading challenge in a TV game show style. Each deal shows a five-card board and two two-card hands. Pick the winner. No split pots or kicker decisions are dealt: the two hands always differ by more than a kicker. Get 11 right in a row to win. Before you play, pick a 15, 30 or 60 second clock for the whole run, or no timer. One miss or running out of time starts you over. The explanation for a miss shows on the game-over screen.

Open `index.html` in a browser to play. Keys: `1`/left arrow, `2`/right arrow, `S`/down arrow for split.

## Hand evaluator

`eval.js` scores all 21 five-card combinations of a player's seven cards and keeps the best, so kickers, the wheel (A-2-3-4-5), counterfeited pairs and board-plays splits are handled. The same code is inlined in `index.html`.

Tests:

```
node test/test.js          # hand-picked tricky cases
node test/cross.js 300000  # random deals cross-checked against an independent 7-card evaluator
```
