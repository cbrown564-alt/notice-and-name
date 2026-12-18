# Notice & Name

> Notice what you like. Name it.

A private companion for adults, built around an atlas of sexual pleasure.
Every idea in the Atlas — anatomy most people were never shown, how arousal moves
through time, where desire comes from, how to ask for what you want — is an
**instrument**: a hand-written, interactive SVG that makes the idea something
you feel in ten seconds instead of something you read.

It is one [Exact](https://github.com/expo/exact) app: the same source runs on
the web and natively on iOS and macOS. There are no generated images, no video
and no canvas. Every picture is code in `instruments/`.

## What is in it

- **Atlas.** 26 concepts in six chapters: The Map (anatomy), The Curve
  (arousal over time), Wanting (desire), Attention, Touch, and Saying It.
- **An instrument for every concept.** Peel the skin back to find the whole
  clitoris. Hold to build arousal and watch the curve you make. Tilt a pelvis
  and see where pressure lands. Lift a brake and watch the needle move.
  [`docs/DESIGN.md`](docs/DESIGN.md) lists them all and what each one teaches.
- **Words to keep.** Each concept ends in sentences you can say (to yourself,
  to ask, to set a boundary, to get curious, to reassure), a private note, and
  a place to say whether it resonates.
- **Today.** Try a change of pace and see how it sounds as a request.
  Browse the Atlas or go to Today to build a request in three steps,
  revisit the daily prompt (14 in rotation) or browse five guided paths.
  Remember one path and its last lesson if you choose.
- **Yours.** Pick a topic on the personal map to find the phrases, notes,
  reactions and examples you kept. Open **My language** to edit or rehearse
  a phrase. Open **Journal** to reflect and read earlier notes on that topic.
  Everything in Yours is free.

No account, analytics or network grant. Notes and personal phrases share
one local JSON file. Exact keeps reactions, bookmarks, welcome state and
the optional path separately. Browsing does not save a visit list. Drafts
live in memory while their page is open. Erasing clears the file and
resets the app's choices, drafts and tabs. It cannot remove browser history,
backups or already shared copies. Anyone with access to the unlocked app
can read Yours. Clearing browser site data can remove local entries.

On iOS, open **Yours → Privacy** to enable app lock. It uses device
authentication on launch and after backgrounding. The switcher cover works
independently. The app requests complete file protection and backup exclusion
for both storage locations. There is no separate password or recovery service.
Use fictional entries until the [device checks](docs/DESIGN.md#before-release)
are complete.

The [original Yours prototypes](docs/prototypes/yours.html) show the three
designs we compared. They share fictional entries in memory and never read
the app's data. The [design notes](docs/DESIGN.md#the-personal-map) explain
how the app combines them.

The figures quoted come from published research; each concept names its
sources, and `content.ts` holds all of it.

## Run it

Exact is used by path, from a checkout beside this repository (or wherever
`EXACT` points). You need [Bun](https://bun.sh) 1.4.2, Rust (rustup), and Chrome.

```sh
git clone https://github.com/expo/exact ../expo/exact
export HERMES_LEAN_SYS_MIRROR=https://github.com/expo/ibex2/releases/download
(cd ../expo/exact && git checkout 4465ccd98c1b && bun scripts/exact.mjs setup)   # once; a few minutes
bun install --frozen-lockfile  # link the local privacy package

bun exact.mjs web            # the dev loop: a URL that rebuilds on save
bun test tests              # storage recovery and content checks
bun exact.mjs test web       # every *.test.contract, in headless Chrome
bun exact.mjs verify         # tests, then light/dark/width/large-text checks
bun exact.mjs linux && bun exact.mjs test linux   # the same tests on a native host, no browser
bun exact.mjs ios --run      # an iOS Simulator (macOS with Xcode)
bun exact.mjs verify ios     # native scenarios and layout checks
bun exact.mjs mac --run      # a Mac app
```

Expo moved the [Hermes v5 release](https://github.com/expo/ibex2/releases/tag/hermes-vanilla-d412d3bd8512-v5)
to `expo/ibex2`. The mirror above keeps Exact's checksum and compiler checks.
For an existing checkout on Apple silicon, install and verify the Mac and
iOS Simulator bundles from the app directory with

```sh
(
  cd ../expo/exact || exit 1
  export HERMES_LEAN_SYS_MIRROR=https://github.com/expo/ibex2/releases/download
  installer=vendor/ibex/crates/hermes-lean-sys-installer/Cargo.toml
  cargo run --locked --manifest-path "$installer" -- --target aarch64-apple-ios-sim &&
  cargo run --locked --manifest-path "$installer" -- --check --target aarch64-apple-ios-sim
)
```

For a physical iPhone, use `aarch64-apple-ios` in place of
`aarch64-apple-ios-sim` in both installer commands. Install that Rust target
with `rustup target add aarch64-apple-ios --toolchain 1.97.0`. With a matching
development profile and a paired, unlocked phone in Developer Mode, run
`bun exact.mjs ios --device --phone "<device name>" --run`.

## Testing the first visit

For browser sessions run `bun run build` followed by `bun run start`.
Use the local address printed by the server. Rebuild after edits. This
serves a fixed test build with a [WebKit storage workaround](tools/webkit-storage.mjs)
for the pinned Exact runtime. In WebKit the development server can report
“Can’t read your saved entries” even on first use. The build wraps native
promises so Exact can handle a missing notes file. It stops if the expected
runtime code changes. When updating Exact, retest the first save, reload
and removal in a fresh WebKit profile before retiring the workaround.

Use a fresh profile and fictional wording. Try **Slow** and **To ask**.
Select **Go to Today** and then **Build a request**.
Choose an opening, a specific change and an invitation. Change the middle
part and check that the other two survive. Tap **Make it mine**. With the
phone keyboard open, edit the phrase, cancel and try again. Choose **Keep in
Yours**. Find the sentence in **Yours → My language** and rehearse it.
Reload and remove it. Reload again to confirm it is gone.
Return to Today and check both destinations. **Build a request**
opens Asking directly. **Guided paths → Find words for a partner** opens the
seven ideas starting with The Orgasm Gap.

For Phase 2, use the [reader session guide](docs/DESIGN.md#what-remains-to-test-with-adults)
and [local worksheet](docs/prototypes/sessions.html). Keep the walkthrough
above for technical checks so readers can try the app without hints.

Before the latest editor and caption changes, all 43 iOS scenarios passed on the iPhone 17 simulator after rerunning
the attention tests interrupted by another app. Three further scenarios
run only on the web. The simulator used a previously installed Exact
development host with the current view plan. With the keyboard open, both
the Asking and Yours editors kept their actions in view. Cancelling, saving, reopening,
rehearsing and removing a fictional request worked.
On narrow screens the editor now hides the following lesson until Save or
Cancel. On the iPhone 17 simulator the keyboard left both actions visible
and covered the bottom tabs. The affected simulator scenarios passed in
the installed host. The [release checklist](docs/DESIGN.md#before-release)
separates these results from fresh builds and physical device checks.

The earlier companion at `17adb3c` passed 42 simulator scenarios on iPhone 17
and launched after an in-place update on a physical iPhone. Its automated
scroll benchmark timed out. A manual scroll and tab change worked. That run
predates the glyphs, Notice Quill and the revised first visit. See the
[device checklist](docs/DESIGN.md#before-release) and
[listing draft](docs/reference/APP_STORE.md) before release.

## Local setup notes

If macOS selects the standalone command-line tools, set
`export DEVELOPER_DIR=/Applications/Xcode.app/Contents/Developer` in your
shell. With Homebrew rustup, include `/opt/homebrew/opt/rustup/bin` in PATH if
Cargo is missing. If Playwright's browser is unavailable, set `CHROME`
to the installed Chrome executable.

Exact is pre-1.0 and changes daily, so the commit above is the one this app is
developed and tested against (CI pins the same one). Move it deliberately:
check out a newer Exact, run `bun exact.mjs update`, then `bun exact.mjs verify`.

## Where things are

| Path | What |
| --- | --- |
| `app.contract` | The shell: tabs, Today, Atlas, Yours, the state that is kept. |
| `yours.contract` | Personal map, My language, rehearsal, journal and entry editor. |
| `collection.contract` | Filters, unsaved edits and rehearsal state for Yours. |
| `writing.contract` | Draft and confirmation controls for notes and personal phrases. |
| `concept.contract` | A concept's page, and which instrument it mounts. |
| `engine.contract` | The arousal engine: the one simulation, shared by three instruments. |
| `instruments/` | One file per instrument, plus shared drawings and `kit.contract`. |
| `app.tamber` | The palette, light and dark. Instruments use only these tokens. |
| `content.ts` | Every concept, chapter, path and daily prompt: the editorial source. |
| `app.ts` | The data module: serves the content, keeps field notes and personal phrases in one file. |
| `privacy/` | Local Exact package for the iOS cover, optional app lock and storage settings. |
| `*.test.contract` | Tests, as scripts of taps and expectations that run on every host. |
| `docs/INSTRUMENTS.md` | How to write an instrument: the house style and the rules. |
| `docs/DESIGN.md` | The design: principles, the catalogue of instruments, what is next. |
| `docs/reference/` | The research digest, the original brief, market and App Store notes. |
| `archive/audio/` | Voice recordings made for the previous app; not bundled. |

## History

This repository previously held a SwiftUI app whose teaching relied on
generated illustrations and video. That client, its media and its asset
pipeline were retired in favour of this one (see the git history before
`Rebuild Notice & Name on Exact`). The reviewed copy for the original 22
concepts was carried over into `content.ts`.

## License

Private / internal project.
