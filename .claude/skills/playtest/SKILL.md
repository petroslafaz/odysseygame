---
name: playtest
description: Run a blind AI playtest of an Ithaca build on a phone-sized browser, from screenshots and taps. Use only when Petros asks for an AI visit or a design question needs one.
---

# AI playtest (blind visit)

An AI playtest asks one question a script cannot: does someone who has never seen this game understand it? It uses many tokens, so run it for a design question, never as a regression check (CI does that). It is an AI observation. Human findings take precedence.

## Roles

- **Facilitator** (you). You know the hypothesis, the build and the repo. You never play.
- **Player** (a fresh context with no repo access). It gets only the brief below. If you cannot start a fresh context, say so: a visit by a session that has read the repo is not blind, and should be labelled as such in the report.
- **Reviewer** is a different task entirely. Never let the player review.

## Before the visit

1. Pick a versioned build: a preview at `https://petroslafaz.github.io/odysseygame/h/<branch>/`, or the main page. Check it loads.
2. Pick one motivation from [player-attitudes.md](../../../design/player-attitudes.md) (Cautious, Impatient, Curious, Cunning, Emotional). One motivation per player, a new player for each.
3. Withhold the hypothesis, the source, the solution, reviewer notes and other visits.

## The player brief (give it verbatim, with the two blanks filled)

> You are playing a game on a phone for the first time. You have never seen it. Your motivation: **<one sentence from the table>**.
> Play it at <URL>. Use only the harness below. You cannot read any other file or website.
>
> Commands (run in a shell from the repo folder). Each prints the path of a new screenshot, which you must open and look at before the next command:
> `node scripts/playtest/visit.mjs start <name> <URL> --limit 60`, then `look <name>`, `tap <name> x y`, `hold <name> x y [ms]`, `drag <name> x1 y1 x2 y2`, `log <name>`, `stop <name>`.
> The screen is 390 wide and 844 tall; x and y are measured from the top left. Every tap, hold or drag is one turn. You have 60 turns, and `look` is free.
>
> Controls you may need: tap the world to walk there; tap the words over a person or thing, or a button, to act; tap "Continue" to read on; the buttons at the top right are sound, journal and pause.
>
> Before every action, write one line: what you see, what you will do, why. You may stop early, leave a scene, or miss it. That is part of the visit.
> At the end, report: where you went first, what made you pause, what you expected, what actually changed, and what else you considered.

If the player needs a hint, give it and record it ("help given").

## After the visit

1. Run `node scripts/playtest/visit.mjs log <name>` and keep the player's per-turn lines. Do not commit screenshots or raw logs; they stay in the temporary folder.
2. Write a short report: version and URL, motivation, route taken, first action, first hesitation, expectation, visible outcome, help given. Keep the player's interpretation separate from what the screen showed.
3. Label it **AI observation** in the experiment file or the design log. Never write that players "will" do something on this evidence.
4. Ask the player the follow-up questions only after the blind part is over.

## Limits

Portrait 390 x 844 with touch only, no pinch. Screenshots may miss animation timing. It does not measure performance on a physical phone. Real phone visits by people decide.
