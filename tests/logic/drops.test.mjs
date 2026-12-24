// Feeds the frame drop recorder frames with known gaps between them.
import assert from "node:assert/strict";
import { dropWatch, freshLog, report } from "../../src/ui/drops.ts";

const FRAME = 1000 / 60;
/** Plays gaps, each with the work of the frame that came before it. */
function play(log, script, where = () => ({ place: "The hill", doing: "x" })) {
  const watch = dropWatch(log, where);
  let now = 1000;
  watch.begins(now);
  for (const { gap = FRAME, notes = [], times = 1, rest } of script)
    for (let i = 0; i < times; i++) {
      if (rest) watch.rest();
      watch.drew({ triangles: 200000, calls: 90, code: 2, notes: [...notes] });
      watch.begins((now += gap));
    }
  watch.rest();
  return log;
}
const smooth = (seconds) => ({ times: Math.round(seconds * 60) });

// A smooth walk has nothing to report, however uneven the clock is.
let log = play(
  freshLog(),
  Array.from({ length: 1200 }, (_, i) => ({ gap: i % 3 ? 17 : 16 })),
);
assert.equal(log.dropped + log.skips, 0);
assert.equal(Math.round(1000 / log.usual), 59);

// One long frame, and what was done just before it.
log = play(freshLog(), [
  smooth(5),
  { notes: ["shadows redrawn"] },
  smooth(1),
  { notes: ["shadows redrawn"], gap: 150 },
  smooth(2),
]);
assert.equal(log.dropped, 1);
const [drop] = log.drops;
assert.equal(Math.round(drop.lost), 8);
assert.equal(Math.round(drop.longest), 150);
assert.ok(drop.lowest > 40 && drop.lowest < 55, `${drop.lowest} FPS`);
assert.deepEqual(drop.notes, ["shadows redrawn"]);
// Once in two times: a cause can be told from a coincidence.
assert.deepEqual(log.notes["shadows redrawn"], { times: 2, late: 1 });

// Half the frame rate for two seconds is one long drop, not sixty.
log = play(freshLog(), [smooth(5), { gap: 2 * FRAME, times: 60 }, smooth(2)]);
assert.equal(log.dropped, 1);
assert.equal(Math.round(log.drops[0].lowest), 30);
assert.equal(Math.round(log.drops[0].ms / 1000), 2);

// A steady 48, as Petros saw when the camera left for the ship: no frame is
// very late, and it is still a drop, for as long as it lasts.
log = play(freshLog(), [smooth(5), { gap: 1000 / 48, times: 96 }, smooth(3)]);
assert.equal(log.dropped, 1);
assert.equal(Math.round(log.drops[0].lowest), 48);
assert.ok(Math.abs(log.drops[0].ms - 2000) < 500, `${log.drops[0].ms} ms`);
assert.ok(log.places["The hill"].tardy > 90);
// The clock on an iPhone gives whole milliseconds. That alone is not a drop.
log = play(
  freshLog(),
  Array.from({ length: 900 }, (_, i) => ({
    gap: Math.round((i + 1) * FRAME) - Math.round(i * FRAME),
  })),
);
assert.deepEqual([log.dropped, log.skips], [0, 0]);

// One frame late cannot be seen. It is counted, and that is all.
log = play(freshLog(), [smooth(5), { gap: 2 * FRAME }, smooth(2)]);
assert.deepEqual([log.dropped, log.skips], [0, 1]);

// Opening the page, the menu, and another app are not drops.
log = play(freshLog(), [
  { gap: 400, times: 3 },
  smooth(5),
  { gap: 8000 },
  smooth(3),
  { rest: true, gap: 700 },
  smooth(3),
]);
assert.equal(log.dropped + log.skips, 0);

// A phone held at 30 all along is not dropping.
log = play(freshLog(), [{ gap: 2 * FRAME, times: 600 }]);
assert.equal(Math.round(1000 / log.usual), 30);
assert.equal(log.dropped, 0);

// A long visit still gives a report short enough to paste, worst drop first.
log = play(
  freshLog(),
  Array.from({ length: 60 }, (_, i) => [
    smooth(2),
    { gap: 100 + i * 5 },
  ]).flat(),
);
assert.ok(log.dropped > 50);
assert.equal(log.drops.length, 20);
assert.ok(log.drops[0].lost >= log.drops[19].lost);
const words = report(JSON.parse(JSON.stringify(log)), ["A phone"]);
assert.ok(words.length < 6000, `${words.length} letters`);
assert.match(words, /The hill: 2:\d\d, \d\d FPS, \d+ drops\n/);
console.log("frame drops: caught, counted and reported");
