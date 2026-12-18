# Design

## The idea

Most of what makes sex better is knowledge nobody was given: what the anatomy
actually is, how arousal behaves over time, why desire shows up when it does,
what attention does to sensation, and the words to ask for a small change.
Reading about these helps a little. *Feeling* them helps a lot.

So Notice & Name teaches with **instruments**: each concept is a drawing that
responds to the hand. You peel, hold, tilt, tap, drag, and the idea happens in
front of you. The words come after, and they are short.

Notice & Name is a private companion built on the Atlas. The aim is to **notice** something true about how pleasure
works, then **name** it, so it can be found again and asked for.
Personal wording stays free. Exploring a drawing never records a preference.

## Principles

1. **The drawing is the lesson.** If a still picture would teach as much, it is
   not finished. One gesture, one insight, within ten seconds.
2. **Hand-drawn in code.** Every picture is inline SVG written for this app:
   it follows dark mode, text size and reduced motion, it can be touched, and
   it can be corrected by editing a line. Nothing is generated or filmed.
3. **True, and sourced.** Anatomy is drawn as anatomy, simplified and never
   explicit. Every number on screen comes from a study named beside it.
4. **Calm and adult.** No scores, streaks or confetti. No shame and no pep
   talk. Every pattern shown is a normal one.
5. **Private by construction.** No account, no network grant, no analytics.
   Save personal text only on request. Keep it local and make sharing a separate, deliberate action.
6. **The platform's manners.** Use the platform's navigation, buttons and
   sheets by default. Draw the three tabs to carry the cover art into the
   main navigation. Keep their labels, tab roles and separate stacks.

## Glyphs and motion

Today uses a sunrise drawn around the gold disc between the two faces.
An open book stands for the Atlas. A heart leads to Yours, where people
keep more than bookmarks. The bookmark with a check means a phrase is kept.

[Concept drawings](../instruments/glyphs.contract) use a 48-point square.
Each chapter has one background from the cover palette. Give each idea
a recognisable silhouette at reading size. For example, the contours of
Building climb to the edge while Plateauing levels off. Keep these still
so people can scan a list without a sequence of animations.

[Action marks](../instruments/marks.contract) respond to a choice. The
sun lifts from the horizon, a bookmark fills before its check appears,
and the selected point on the personal map gains a halo. With reduced
motion, show the same end states immediately. A press can be cancelled
by moving away. Selection feedback belongs to the completed tap.

Run `bun tools/glyphs.mjs <local-web-url>` against `bun exact.mjs web` to
exercise the tabs and phrase actions in a fresh Chrome profile and capture
both themes in `.exact/glyph-sheet-light.png` and `.exact/glyph-sheet-dark.png`.
The custom bottom bar also appears on wide screens, where Exact would
otherwise show a sidebar.

## Display type

Notice Quill combines [Tide’s N and Reed’s ampersand](prototypes/type/quill.html)
with Quill’s lowercase. The curved N repeats in the name, and the shorter
ampersand keeps the space between the words open at phone size.

Use the shared `Display` style for the wordmark and headings. Keep actions
and repeated links in the reading faces so people can scan lists quickly.
Prompts, captions and personal writing also use the reading faces. The
font covers English letters, a space, ampersand, hyphen and full stop.
[The font builder](prototypes/type/display.py) produces `assets/NoticeQuill.ttf`
from the original study fonts.

## The shape of the app

- **Today**: a welcome the first time, then one prompt a day (something small
  to notice, tied to a concept) and five paths through the atlas. Readers can choose one path to remember.
- **Atlas**: six chapters, 26 concepts, each with its own glyph.
- **A concept's page**: the instrument; then *Notice* (a moment you may
  recognise), *Understand* (the mechanism, with its evidence), *Try*, *Say it*
  (five sentences: for myself, to ask, a boundary, getting curious, to
  reassure; keep or share any of them), *Reflect* (a private note), and *How
  does this land?* (resonates, curious, not for me).
- **Yours** opens on the personal map. My language and Journal follow the
  selected topic. Privacy includes the option to erase everything.

On a wide window the instrument stays beside the words; on a phone it leads.

## The catalogue

Each instrument, its gesture, and the one thing it is for.

### The Map — anatomy most of us were never shown

| Concept | Gesture | What you find out |
| --- | --- | --- |
| The Whole Clitoris | Drag down through the skin | The visible glans is one part of a larger organ. Body, bulbs and legs appear in turn. |
| Nerve Density | Slide a lens across the skin; change the pressure | A handful of endings fire on the thigh, a blaze on the glans; there, "firm" is simply too much signal. |
| The Front Wall | Tap each tissue | Clitoris, urethra and front vaginal wall meet in one neighbourhood: what "G-spot" may have been naming. |
| Reaching Inside | Drag a pressure point inside the canal | Toward the front wall reaches the internal clitoris; deeper is a different place, not a nearer one. |

### The Curve — how arousal moves through time

| Concept | Gesture | What you find out |
| --- | --- | --- |
| The Warm-up Window | Scrub through unhurried time | Arousal is a physical change: tissue fills, and touch that was too sharp becomes good. |
| Building | Press and hold | It starts as almost nothing, then carries itself; let go and it fades slowly, so a pause is not a reset. |
| Plateauing | Set how much touch there is | Some amount of touch simply holds the level: a hover is a place, not a stall. |
| Edging | Hold to climb, let go before the edge | Approach, ease back, approach again; the wanting stays, and many people find release lands differently afterwards. |
| Pulsing | Tap along | Orgasm has a beat, about one contraction every 0.8 seconds at first; touch can meet it. |
| Spreading | Touch a spot, widen attention | Sensation can leave the place being touched and travel through the body. |

Building, Plateauing and Edging are one simulation (`engine.contract`) played
three ways, so the same model of arousal is felt from three sides.

### Wanting — where desire comes from

| Concept | Gesture | What you find out |
| --- | --- | --- |
| Spontaneous Desire | Tap anywhere in an ordinary day | Wanting can arrive first, out of nowhere. One door, not the standard. |
| Responsive Desire | Add context to a coal | Wanting may come later. Only continue if you want to. You can stop at any time. |
| Brakes & Accelerators | Tap what is true tonight | Brakes count as much as accelerators and are easier to overlook: for many people, lifting one does more than adding stimulation. |
| Non-concordance | Compare two meters; switch the scatter | Body response and felt arousal are separate signals, and in women barely correlated. Ask; do not infer. |

### Attention — where your mind is changes what your body feels

| Concept | Gesture | What you find out |
| --- | --- | --- |
| Spectatoring | Drag attention between the body and its observer | Watching yourself from outside flattens the signal; coming back restores it. |
| Embodied Presence | Tap a drifting thought to let it pass | Presence is not an empty mind: it is the return, again and again. |
| Body Appreciation | Wipe between "seen" and "felt" | The same body is a list of parts from outside, and warmth and pressure from inside. |
| Sexual Self-Esteem | Tap an old story to rewrite it | Not confidence: permission. |

### Touch — named moves you can notice, repeat and ask for

| Concept | Gesture | What you find out |
| --- | --- | --- |
| The Language of Touch | Set pressure, pace, pattern, place | Any touch is four words, and the four words make a sentence you can say. |
| Angling | Drag to tilt the pelvis | A few degrees moves where the same pressure lands. |
| Rocking | Pull two forms apart; switch thrusting and rocking | Thrusting breaks external contact every stroke; rocking never does. |
| Shallowing | Drag along the canal | Fine touch registers most near the entrance: a destination, not a warm-up. |
| Pairing | Switch inside and outside on | Compare inside and outside touch without predicting what will feel best. |
| The Golden Trio | Add kinds of touch | 50 in a hundred with intercourse alone, 86 with hands and mouth too: variety is ordinary. |

### Saying It — turning what you know into words between you

| Concept | Gesture | What you find out |
| --- | --- | --- |
| The Orgasm Gap | Tap a bar to compare | Compare reported frequency by orientation. The survey alone cannot explain the difference. |
| Asking | Build a sentence from three parts | Warm, specific, and an invitation: a request someone can actually act on. |

## Visual language

Warm paper, plum ink, and one hot colour. `ember` is always the live thing: a
touch, heat, arousal. `rose` is the body at rest, `sage` is calm and safety,
`dusk` is the watching mind, `honey` is desire and insight. Titles and the
instrument's Caption are set in the system serif; everything else is the
platform's own text. The full rules are in [`INSTRUMENTS.md`](INSTRUMENTS.md).

## Future options

The aim is the place a person, and then a couple, goes to understand how
pleasure works, find out how it works for them, and say it to someone.

- **Free.** The Atlas, all its instruments and everything in Yours.
- **Possible partner mode.** Each person answers alone and decides which
  overlaps and curiosities to reveal.

Before public release, complete the review and device checks below.

## Not carried over, and next

- **Purchases.** The previous client had a StoreKit unlock. The Atlas,
  personal phrases and field notes stay free.
- **Voice.** The recorded phrases in `archive/audio` match the original 22
  concepts' sentences and could be played from *Say it*.
- **Native polish.** Check the iPhone experience with a keyboard open,
  larger text and VoiceOver. The iOS privacy controls need separate device checks.
- **Text size.** Body text follows the reader's text size without limit and
  display type follows it to a cap. Labels inside a drawing scale with the
  drawing and use capped text styles. Repeat essential information outside the drawing.
- **Wider still.** Candidates with a clear instrument: the pelvic floor,
  aftercare and comedown, pain as information, desire across a long
  relationship, and a couple's mode where two people compare maps.

## Private companion · 17 December 2026

The first visit opens Pace. Readers can try a different speed, see how
to ask for it, browse the Atlas or go to Today. On Today, **Build a request**
opens Asking directly. Under **Guided paths**, **Find words for a partner**
opens the full list of seven ideas. The labels distinguish doing from browsing.

Asking shows one group of choices at a time so the drawing and the current
choices fit together at phone width. Tap an earlier part to replace it.
During editing the drawing and path introduction give way to the draft,
keeping the save and cancel actions near the keyboard.
Build a request in Asking, choose **Make it mine**, then edit or cancel. **Keep
in Yours** saves the exact wording, separate from the example bookmarks in
Say it. The Language of Touch offers the same choice after an adjustment.
Still leaves movement out of the sentence. Readers can revisit the source,
edit a phrase or remove it. A saved sentence never changes when the drawing
changes. No account, payment or sharing is involved.

Find Words For A Partner connects Asking to The Language of Touch even
though Asking comes last in Atlas order. The path list remains available
throughout. Today offers one optional bookmark for a path and the last
lesson visited on it. Atlas visits never advance that bookmark. Forgetting
a path leaves phrases and notes alone.

### Privacy on iPhone and iPad

Cover every screen when the scene becomes inactive, including open editors
and sheets. With app lock on, require [device authentication](https://developer.apple.com/documentation/localauthentication/lapolicy/deviceownerauthentication)
at launch, after leaving the app even briefly for the switcher and to turn the lock off. Keep the
cover up after cancellation. Offer another attempt without deleting entries.
Someone who knows the device passcode can unlock the app. Start from a
neutral screen and wait for a fresh privacy check. Mark the privacy and
notes resources `transient` so Exact cannot show a previous lock status
or retain a second copy of personal wording in its launch cache.

The lock controls access to the interface. Separately, request
[complete file protection](https://developer.apple.com/documentation/foundation/fileprotectiontype/complete)
for the app data directory and existing files. Entries and choices share
`notes.json`. On upgrade, read the old preferences only when the file has
no choices. Clear those preferences after a successful atomic write. If
the write fails, warn the reader and offer a retry. An explicit empty
selection after erasure prevents stale preferences from being imported.
Request [backup exclusion](https://developer.apple.com/documentation/foundation/urlresourcevalues/isexcludedfrombackup)
on the data directory so replacing an entry does not replace that setting.
Show a warning if the app cannot confirm either setting. Losing the device
may mean losing the entries. Erasing clears the app's saved content and
drafts, leaves app lock in place and cannot recall old backups or copies.
Browser storage has no app lock. Use fictional data during testing.

### The personal map

We chose the map from the [three sketches](prototypes/yours.html) as the
way into Yours. A reader can remember the subject of a discovery even when
they forget the exact words or the day. Each Atlas chapter has a place on
the map, so every drawing has a home. A topic lights up only for a saved
phrase, note, response or bookmarked example. Browsing and adjusting
instruments leave no mark.

Choose a topic to see its latest phrase and note together, then open
**My language** or **Journal** for the rest. **All** clears the topic.
Readers can also choose topics directly in either list. The selection and
unfinished edits stay in memory. Reopening starts with the whole map.

In My language, readers can label phrases **Ask**, **Boundary** or
**Reassure**. Leave existing phrases unlabelled until the reader chooses.
**Rehearse** lets them hide the words, try saying them and look again.
Nothing is recorded or sent.

The journal shows notes newest first. A new reflection offers an Atlas
question for its topic. With no topic selected, new notes start in Attention
and new phrases in Words. Readers can change either choice before saving or
later. Moving an entry preserves its date, order and original drawing.
An entry written directly in Yours links to a suggested drawing in its topic.

### What remains to test with adults

Phase 2 needs six to eight consenting adults. No reader observations are
recorded here. Open the [facilitator worksheet](prototypes/sessions.html)
locally on a separate screen. Agree on withdrawal and a deletion date before
starting. Use fictional examples in a fresh test profile. Record outcomes
only. Keep contact details separate and delete superseded exports.

Watch the first visit before showing the [two Asking sketches](prototypes/asking.html).
Check what readers think Pace saves and what a drawing means. Can they find
Asking, change a request with the phone keyboard open, cancel, save, find
it again and rehearse? Ask what was saved and who can see it before explaining.
Try Still, remove one phrase and check erasure with an open draft.

Alternate the starting sketch. Build uses the app’s bridge. Revise offers
an example that may help someone start or steer their choice. Reload the
sketches between readers. Everyone has already seen the app, so interpret
the comparison as a prompt for discussion. If readers repeatedly stall on
Build, try Revise as an optional shortcut in the next round.

Offer access to the same test build for a week. Follow up only with readers
who opt in. Ask whether they returned and why before opening the app. Report
lack of access separately. Summarise independent attempts, help, obstacles
and skips with counts for each task. Review any misunderstanding about
consent, sharing or erasure before expanding the editors. These observations
describe this group only.

### Before release

**18 December 2026 · Release pending.** The [independent review brief](reference/CONTENT_AUDIT.md#independent-review-brief--18-december-2026)
and [listing and disclosure drafts](reference/APP_STORE.md) are ready.
Reader testing is separate. Keep the physical device results below open
until observed on the build being submitted.

The iPhone 17 simulator ran the revised Asking editor with the keyboard
visible. Save and Cancel stayed above it. The tabs were covered. The
companion, privacy, sagittal and wanting scenarios passed in the installed
development host with updated view plans. Chromium and WebKit exercised
Asking and erasure in dark mode with reduced motion and the network
disabled after loading. With 53 px root text at 390 and 1280 px widths, the
editor controls fit and their accessible names were present in both browsers.
Storage tests cover old files, interrupted writes,
retry, corrupt data and erasure. These checks do not exercise a device backup.

For each run record build, hardware, OS version, clean install or upgrade,
expected and actual result and any remaining issue. Use a dedicated test
installation and fictional data. Leave personal installations intact.

| Pending check | Procedure and expected result |
| --- | --- |
| Current build | Run `bun exact.mjs verify` and `bun exact.mjs verify ios` on the same revision. Check release signing, purpose strings and privacy manifest. |
| Upgrade | Save a legacy note, a phrase and choices. Install over that version. Check text, dates, order, grouping and lock status before and after a save and relaunch. |
| App lock | Enable lock and cold start. Cancel, refuse biometrics, try passcode fallback and lockout. Return after interruption during unlock and while disabling lock. No content appears until success. A failed change preserves the old setting. |
| Background | Check the switcher with lock on and off, a draft, a confirmation sheet and an authentication prompt. Private content stays covered and inaccessible to VoiceOver. Return from background and check that stale authentication cannot open it. |
| File protection | Inspect notes, choices and lock marker after upgrade and atomic replacement. Confirm complete protection and backup exclusion on the containing directory. Restore a test backup to a spare device and check that entries and choices are absent. |
| Recovery and erasure | On a test installation, simulate a failed save and erase. Check the error and retry without losing earlier data. Cancel erasure with two drafts, then confirm. Reopen offline and check drafts, notes, phrases, reactions and path history are gone and lock remains enabled. |
| Access | On iPhone and iPad, use VoiceOver from Pace through Asking, Yours, rehearsal and deletion. Check focus after Cancel, alerts, chart alternatives and keyboard access. Repeat with Reduce Motion, largest text, both themes and offline cold start. |

Partner comparison needs its own review of consent, disclosure and withdrawal.
