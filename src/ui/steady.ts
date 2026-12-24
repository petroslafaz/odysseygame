// Phones round the time of a frame to a whole millisecond. Taken as it comes,
// he takes a longer step and then a shorter one, all the way up the hill.

/** Turns the time each frame says it took into even steps, unless one is truly
 * late. Seconds in, seconds out. */
export function steadyClock() {
  let usual = 1 / 60,
    owed = 0;
  return (dt: number) => {
    if (Math.abs(dt - usual) > 0.003) {
      usual += (dt - usual) * 0.1;
      owed = 0;
      return dt;
    }
    usual += (dt - usual) * 0.02;
    // What the rounding took is given back little by little, so that the game
    // keeps time with the clock.
    owed += dt - usual;
    const back = owed * 0.05;
    owed -= back;
    return usual + back;
  };
}
