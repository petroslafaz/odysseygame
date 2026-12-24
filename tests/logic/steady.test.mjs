// Even steps from a clock that rounds to whole milliseconds.
import assert from "node:assert/strict";
import { steadyClock } from "../../src/ui/steady.ts";

for (const rate of [30, 48, 60, 120]) {
  const steady = steadyClock();
  let clock = 0,
    game = 0,
    before = 0,
    uneven = 0;
  for (let i = 1; i <= 1800; i++) {
    const now = Math.round((i * 1000) / rate),
      dt = (now - clock) / 1000,
      step = steady(dt);
    clock = now;
    game += step;
    if (i > 200) uneven = Math.max(uneven, Math.abs(step - before));
    before = step;
  }
  assert.ok(uneven < 0.0001, `${rate}: steps differ by ${uneven} s`);
  assert.ok(Math.abs(game - clock / 1000) < 0.02, `${rate}: it lost time`);
}
{
  const steady = steadyClock();
  for (let i = 0; i < 100; i++) steady(1 / 60);
  assert.equal(steady(0.05), 0.05, "a late frame counts in full");
  assert.ok(Math.abs(steady(1 / 60) - 1 / 60) < 0.004, "and then it is over");
}
console.log("steady clock: ok");
