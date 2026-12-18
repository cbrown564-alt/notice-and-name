# Content fact-check, for the clinical reviewer

**What this is.** A machine fact-check of every factual and quantitative claim in
`content.ts`, the instruments' captions and `docs/DESIGN.md`, made on 2026-11-13.
It is preparation for the review by a named clinician or researcher, not a
substitute for it. A second pass the same day re-read the primary abstracts and
applied the corrections listed under "Status" below; the table in section 1
still describes the text as it stood before them.

## Independent review brief · 18 December 2026

**Status** · Prepared for Conor Brown. No reviewer has been appointed and
no clinical approval is implied. Please quote for a review of the adult
education app by a clinician familiar with sexual health and a sexual-health
educator. One person may cover both roles if qualified. Please describe
your relevant experience, conflicts, proposed fee, timing and availability
to check corrections before work begins.

Run `bun tools/review.ts > .exact/clinical-review.html` from the project root
after creating `.exact` if needed. Supply the resulting standalone review copy
and the matching app build. Record the build identifier with your findings.
Use fictional examples. Do not collect personal experiences or saved entries.

1. Read Pace and all 26 lessons, including the examples, prompts, sources and
   caption alternatives. Read each caption on its own, then try the drawing
   and compare its movement and spoken description with the text. The copy
   lists fragments separately. Check complete sentences in the app.
2. Prioritise consent and willingness across every Responsive Desire state,
   the distinction between arousal and consent, pain and stopping, anatomical
   variation, and when to seek care. Flag any suggestion that a particular
   sensation, duration or outcome is required. Check the warm-up illustration,
   nerve dots, pelvic drawings and pulsing interval especially closely.
3. For quantitative claims, check the population, question, denominator,
   uncertainty, funding and scope against the original source. Flag missing
   qualifications, inaccurate diagrams, and causal claims from surveys.
4. Return a dated table with reviewer and discipline, lesson and state,
   exact wording or visual, decision (keep, revise or hold), reason, primary
   reference and suggested correction. Distinguish release blockers from
   optional improvements. Recheck corrected states and identify unresolved
   concerns in writing. Keep this record separate from reader testing.

### Editorial changes awaiting review

- [Frederick et al.](https://pubmed.ncbi.nlm.nih.gov/28213723/) report
  frequency by sexual orientation. The Orgasm Gap now describes these
  groups without inferring partner gender or a cause.
- [Hensel et al.](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0249242)
  describe reported use of techniques. Pairing now compares locations and
  leaves the reader to judge the combination. Check the animated highlight
  for any remaining implication of greater intensity.
- [Chivers et al.](https://pubmed.ncbi.nlm.nih.gov/20049519/) report
  correlations. The group captions in Non-concordance now distinguish
  correlation from how often two measures agree and address consent.
- First-person *Say it* examples in *The Warm-up Window*, *Reaching Inside*
  and *Responsive Desire* were revised to remove prescriptive durations
  ("Twenty unhurried minutes"), anatomical overclaims ("is really internal
  clitoris"), and biological determinism ("how I'm wired"). *The Whole Clitoris*
  and the scope note in *Yours* now explicitly acknowledge natural, hormonal
  and surgical anatomical variation.

## Companion update · 17 December 2026

The November notes below are historical. The following findings supersede
the corresponding open items. Clinical review is still pending.

- [Richters et al. (2006)](https://doi.org/10.1080/00224490609552320),
  [Table 6 in the full text](https://www.scribd.com/document/803937794/richters2006),
  reports 49.6%, 70.9% and 85.6% for the three groups shown in Golden Trio.
  The middle group received manual stimulation, while 72.8% belongs to the
  oral-only addition. Keep 50, 71 and 86. These are weighted percentages
  within combinations received at the last heterosexual encounter, not
  individual predictions. Table 6 gives proportions, not raw cell counts.
- Removed the single whole-organ length from the anatomy lesson. Clarified
  the five-sample [Uloko estimate](https://pubmed.ncbi.nlm.nih.gov/36763957/)
  and marked the dots in Nerve Density as illustrative.
- Checked the four technique percentages against [Hensel et al.](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0249242).
  Identified the US survey population in those cards and in
  [Asking](https://pubmed.ncbi.nlm.nih.gov/31502071/) and
  [The Orgasm Gap](https://pubmed.ncbi.nlm.nih.gov/28213723/).
- Changed the opening Responsive Desire caption to make willingness and
  stopping explicit. Removed language that could be read as inferring
  consent from a physical response. Check these changes with an educator.

## Status after the second pass

**Re-verified.** The abstracts of 27 cited or proposed papers were read from
PubMed itself (not through search results), and Hensel 2021 in full text at PLOS
ONE. Every [A] verdict in section 1 held. Three [S] or [M] points are now
confirmed from the primary source:

- Uloko 2023: seven samples from transmasculine patients having phalloplasty,
  five analysed; 5,140 fibres per nerve, doubled to 10,281 (row 3).
- Hensel 2021: the items ask whether women had **ever** used or found
  pleasurable each technique; 76.4% and 83.8% are in the results text; the
  survey was run by Ipsos, funded by For Goodness Sake LLC, and the lead author
  consults for it (row 14).
- Frederick 2018: the abstract's wording is "deep kissing, manual genital
  stimulation, and/or oral sex in addition to vaginal intercourse" (row 4).

One new source: Hilliges 1995 found free nerve endings in the epithelium only
near the entrance, which supports the shallowing instrument's fine-touch claim
better than the density counts do (row 5).

**Applied** to `content.ts`, the captions, the tests and `DESIGN.md`:

| Rows | What changed |
|---|---|
| 1, 21 | Warm-up: the Chivers cite and "twenty to forty-five minutes" are gone; Kukkonen 2007 is cited for the one timed figure. The instrument's axis no longer shows minutes (Start to Later; chips At rest, Arriving, Filling, Full). Two captions reworded. Lubricant, menopause, breastfeeding and medication are mentioned in Try. |
| 2 | Non-concordance: one meta-analysis, r = .26 and .66, "10-30% overlap" deleted; a line that response during unwanted contact is a reflex and never consent; the Reflect prompt softened. |
| 3 | Nerve density: Uloko 2023 cited for the count, "nerve fibres", "a small study". |
| 4 | Golden Trio: Richters 2006 added and cited for 50 and 86; Frederick's own trio named. The instrument's middle step still says 71 (see Open). |
| 5 | Shallowing: captions and Understand name the studies on both sides. |
| 6 | Reaching Inside: Foldès & Buisson described as what it was; Komisaruk 2011 added; "Deeper is a different place, not a nearer one"; "a few centimetres in" is now "not far in". |
| 7 | The Gap: "a large US online survey"; "Same bodies, different script" replaced in the text, the caption and DESIGN.md. |
| 8 | The Whole Clitoris: O'Connell 1998 and 2005 cited for the structure only; nine centimetres is called "the figure usually quoted" (see Open). |
| 9 | Pulsing: Masters & Johnson 1966 and Bohlen 1982 replace Meston & Buss; the lengthening gaps are stated. |
| 10 | Brakes: Bancroft 2009 and Graham 2006 cited; "outweigh" softened to "for many people" and marked as a clinician's observation. The instrument's arithmetic is unchanged. |
| 11 | Language of Touch: cut back to what the abstract supports (specific, varied preferences). The direct-versus-beside claim is removed, not replaced, because the tables were not seen. |
| 12 | Asking: "something about sex"; "women", not "people"; the last sentence marked as advice. |
| 13, 14 | Pairing, Angling, Rocking, Shallowing: labels say "have made / have found", the funder is named in each `source`, Herbenick 2018 added to Pairing. |
| 15 | Body Appreciation: one study of 247 women, as found. |
| 16 | The Front Wall: "may be what G-spot has been naming"; no separate structure found. |
| 17 | Responsive Desire: "one common pattern", Sand & Fisher 2007, willingness and stop-any-time wording. |
| 18, 19, 20, 22 | Edging, Spreading, Sexual Self-Esteem, Spectatoring, Embodied Presence: unsourced research claims replaced by a named study or by a plain statement that it is experience. |
| Section 4 | "If anything hurts, stop" in the five Try texts that involve penetration; a scope note in Yours (education, not medical advice; when to see a clinician). |

**Open, for the reviewer.**

- **Golden Trio, middle figure**: the instrument and its test still show 71.
  Frederick 2018 cites Richters as 73; no full text was reachable. Section 3,
  item 1.
- **"About nine centimetres"** stays in the stat, one caption and DESIGN.md,
  worded as the figure usually quoted. Section 3, item 2.
- **Row 23** (a pause is not a reset) is unchanged.
- **Say-it phrases were not edited**: they are first-person and match the
  recordings in `archive/audio`. Three carry claims a reviewer may flag:
  "Twenty unhurried minutes" (warm-up), "is really internal clitoris for me"
  and "angle usually beats force" (Reaching Inside), "that's how I'm wired"
  (Responsive Desire).
- **Section 4 items not addressed**: whose bodies the anatomy assumes, the
  WEIRD samples behind "of women", and the penetration-centred Touch chapter.
- These edits were made without building the app (see the commit message), so
  the longer captions have not been checked at the largest text size.

**How far to trust it.** Full texts could not be opened (the session's network
blocked the journal hosts), so each check rests on one of:

- **[A]** the primary paper's abstract, read through search results
- **[S]** a secondary source (press release, a later paper citing it, press coverage)
- **[M]** the checker's memory of the literature, not re-confirmed

No verdict here was re-verified independently. Section 3 lists what a reviewer
with journal access should open first.

Line numbers refer to the tree at commit `1fe4e94`.

## 1. Findings, most serious first

| # | Concept | Where | Claim as written | Cited | Verdict | What the literature says | Suggested wording |
|---|---|---|---|---|---|---|---|
| 1 | warmup-window | content.ts:463 (also 461, 488); warmup-window.contract:9, 42, 69-71; DESIGN.md:65 | "blood flow, lubrication, and wanting can take twenty to forty-five minutes to catch up (Chivers et al., 2010)"; "often twenty minutes or more"; the instrument scrubs 0-30 min with "Fully engorged" at about 23 min | Chivers et al., 2010 | **WRONG** (misattributed; figure unsupported) | Chivers 2010 is the concordance meta-analysis and has no timing data [A]. The digest's "20+ minutes" traces to a Psychology Today blog; "45 minutes" has no source found. Lab data show a faster response: Kukkonen, Binik, Amsel & Carrier 2007, J Sex Med 4:93-105, time to peak genital temperature 743 s in women vs 665 s in men, no sex difference [A] <https://pubmed.ncbi.nlm.nih.gov/17233778/>. Maravilla/Deliganis 2002, Radiology: clitoral volume roughly doubled during the erotic segment, imaged every 3 min [A/S] <https://pubs.rsna.org/doi/abs/10.1148/radiol.2253011160> | "Bodies begin responding within minutes, but feeling ready often takes longer, and it varies a lot. Unhurried time is not a delay; for many people it is what makes touch feel good." Drop the Chivers cite and the 20-45 figure; relabel the minute axis as illustrative or remove the numbers. |
| 2 | non-concordance | content.ts:971 | "Meta-analyses find only modest correlation… often cited around 10-30% overlap (Chivers et al., 2010; Nagoski, 2015)" | Chivers 2010; Nagoski 2015 | **WRONG / IMPRECISE** | One meta-analysis: 132 lab studies, 2,505 women and 1,918 men, r = .26 women and .66 men [A] <https://dare.uva.nl/id/c74e2df8-585d-47eb-91b0-4e956179169e>. "Overlap" is shared variance: r² ≈ 7% for women, ≈ 44% for men. "10%" is Nagoski's popular rounding [M]; "30%" looks like r misread as a percentage. | "One meta-analysis of 132 lab studies found genital response and felt arousal only weakly linked in women (r = .26) and more strongly in men (r = .66) (Chivers et al., 2010)." Delete "10-30% overlap". |
| 3 | nerve-density | content.ts:293, 296 (the stat at 298-300 is fine) | "Anatomical studies count thousands of nerve endings in the clitoral glans (O'Connell et al.)"; source "O'Connell et al." | O'Connell et al. | **WRONG attribution; IMPRECISE** | O'Connell's work is gross anatomy and did not count nerves [M]. The only human count is Uloko, Isabey & Peters 2023, J Sex Med 20(3):247-252: mean 5,140 myelinated fibres per dorsal nerve, doubled to 10,281; 7 samples collected, 5 analysed; the authors call it an underestimate [A] <https://pubmed.ncbi.nlm.nih.gov/36763957/>. These are axons in the dorsal nerve, not "nerve endings in the glans". The older "8,000" traces to a livestock study in a 1976 book [S]. Tissue came from transmasculine patients on testosterone [M]. | "The first human count found about 10,000 nerve fibres in the nerves that supply the glans (Uloko et al., 2023; a small study)." Change `source` to Uloko et al., 2023; say "nerve fibres" throughout. |
| 4 | golden-trio | content.ts:1529, 1536, 1539, 1541-1543; golden-trio.contract:12-13; DESIGN.md:102 | "The Golden Trio… 86% of women orgasmed when intercourse came with manual and oral touch (50% with intercourse alone)"; "50, then 71, then 86 in a hundred"; `source` names only Frederick 2018 | Frederick 2018 (text); Richters 2006 (stat) | **IMPRECISE** (three problems) | (a) In Frederick's study the "golden trio" is deep kissing + genital stimulation + oral sex, not intercourse + manual + oral [S]. (b) The numbers are from Richters, de Visser, Rissel & Smith 2006, J Sex Res 43:217-226, Australia 2001-02, last heterosexual encounter [A] <https://pubmed.ncbi.nlm.nih.gov/17599244/>. (c) The middle figure is disputed: Frederick 2018 cites Richters as 50 / **73** / 86 [S]; **71** appears only in Psychology Today blogs [S]. 50 and 86 are consistent across sources. | Add Richters 2006 to `source`. "In an Australian national survey, 50 in 100 women reached orgasm at their last encounter when it was intercourse alone, and 86 in 100 when hands and mouth were part of it too (Richters et al., 2006)." Hold the middle figure until the table is checked. Rename the concept, or say that in Frederick's study the trio is kissing, hands and mouth. |
| 5 | shallowing | shallowing.contract:22 (comments 1-3, 15-16); DESIGN.md:100; content.ts:1423 | "The entrance and the first third are the most densely nerved part of the vagina"; "Further in, the touch-sensitive nerve endings thin out"; "Deep inside there are few of them" | none on screen (the concept cites Hensel 2021, which has no anatomy) | **CONTESTED; UNSOURCED** | Hilliges 1995: more fibres distally than proximally [S]. Li 2014, PLoS ONE: distal third of the anterior wall richer than the proximal third [A] <https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4224374/>. Pauls 2006, J Sex Med: 21 women, 110 biopsies, "no vaginal location with increased nerve density" [A] <https://pubmed.ncbi.nlm.nih.gov/17100930>. "First third" is not a finding of any of these. | "Some anatomical studies find more nerve fibres near the entrance than deeper in; one found no difference. Many women say the entrance is where fine touch registers most." Name the studies beside it. |
| 6 | internal-stimulation | content.ts:406, 426, 450; internal-stimulation.contract:19; angling.contract:29; DESIGN.md:59 | "Imaging and clinical work suggest many 'vaginal' orgasms involve internal clitoral stimulation (Foldes & Buisson, 2009)"; "Deeper is not closer"; "reaches the internal clitoris; deeper does not"; "really internal clitoris" | Foldès & Buisson 2009 | **OVERSTATED; CONTESTED** | Foldès & Buisson 2009, J Sex Med 6:1223-31: ultrasound of **5** volunteers, perineal contraction and finger penetration **without sexual stimulation**; no orgasm studied; they "proposed" the G-spot could be explained by the clitoris [A]. Against "it is all clitoris": Komisaruk 2011, J Sex Med 8:2822-30, clitoral, vaginal and cervical self-stimulation activate differentiable sensory cortex regions [A] <https://pubmed.ncbi.nlm.nih.gov/21797981>. | "Ultrasound in a few volunteers shows the root of the clitoris lying close against the front wall, which may be why pressure there can feel fuller (Foldès & Buisson, 2009). The vagina and cervix have their own nerve supply too, and some people like depth." Soften "Deeper is not closer" to "Deeper is a different place, not a nearer one." |
| 7 | the-gap | content.ts:1591, 1593, 1613; the-gap.contract:17 (comments 2-3); DESIGN.md:108 | "The difference tracks what happens during sex, not what women's bodies can do"; "Same bodies, different script" | Frederick 2018 | **OVERSTATED** (a causal claim from cross-sectional data) | The percentages are right (section 2). But lesbian and heterosexual women are different people, not the "same bodies" under a different script. The data are a self-selected survey posted on NBCNews.com, not a probability sample [S]. Biology is not excluded: Dunn, Cherkas & Spector 2005, Biol Lett, twin study of 4,037 women, heritability about 34% (intercourse) and 45% (masturbation) [A design, S figures] <https://pmc.ncbi.nlm.nih.gov/articles/PMC1617159>. | "The gap is much smaller for women with women, which points to what happens during sex more than to what bodies can do." Describe the sample as "a large US online survey". |
| 8 | clitoral-structure | content.ts:236, 241-243; clitoral-structure.contract:7; DESIGN.md:56 | "MRI and dissection mapped that internal structure at about 9 cm in total (O'Connell et al., 2005)"; "≈ 9 cm long in all" | O'Connell et al., 2005 | **IMPRECISE; could not trace** | O'Connell, Sanjeevan & Hutson 2005, J Urol 174:1189-95 is a review; its abstract gives no total length [A]. The digest's "9 cm" cites Wikipedia. O'Connell 1998 reports parts, not a total: body 2-4 cm, crura 5-9 cm, bulbs 3-7 cm [M]. A 2023 pooled review gives means of body 25 mm, crura 52 mm, bulbs 52 mm, glans 6.4 × 5.1 mm [S]. So "about 9 cm" is roughly glans + body + one crus, or the upper bound of a crus. Samples: 10 cadavers (1998), 10 nulliparous premenopausal women (MRI 2005) [A]. | "Dissection and MRI show the glans is the tip of a much larger organ: a body a few centimetres long, and two legs and two bulbs of roughly five centimetres each (O'Connell et al., 1998, 2005). Sizes vary." If "about 9 cm" stays, say what is measured and cite a source that states it. |
| 9 | pulsing | content.ts:689, 692 vs 694-696; pulsing.contract:13; DESIGN.md:69 | "often about once per second (Meston & Buss, 2009)"; stat "0.8 s… Masters & Johnson, 1966"; "High arousal has a beat, about one every 0.8 seconds at orgasm" | Meston & Buss 2009; M&J 1966 | **IMPRECISE; internally inconsistent** | Meston & Buss 2009 is a trade book [M]. 0.8 s is Masters & Johnson's figure for the first contractions, 3 to 15 in all [S]. Bohlen et al. 1982, Arch Sex Behav, 11 women: intervals lengthen by about 0.1 s per contraction [A] <https://pubmed.ncbi.nlm.nih.gov/7181645/>. No source for a 0.8 s "beat" in high arousal before orgasm; DESIGN.md conflates the two. | "At orgasm the pelvic muscles contract in a rhythm, starting about 0.8 seconds apart and slowing (Masters & Johnson, 1966; Bohlen et al., 1982)." Replace Meston & Buss in `source`. Keep "some people feel a rhythm earlier" as experience, not physiology. |
| 10 | brakes-accelerators | content.ts:914, 917; brakes-accelerators.contract:11; DESIGN.md:81 | "The dual control model (Bancroft & Janssen, 2000)"; "Often the most effective change is not more stimulation but less braking (Nagoski, 2015)"; "Brakes outweigh accelerators: lifting one does more than adding stimulation" | Bancroft & Janssen 2000; Nagoski 2015 | **IMPRECISE citation; OVERSTATED** | The 2000 paper is the dual control model of **male** sexual response (erectile dysfunction), Neurosci Biobehav Rev 24:571-9. The women's work is Graham, Sanders & Milhausen 2006, Arch Sex Behav 35:397-409 (SESII-W) and Bancroft, Graham, Janssen & Sanders 2009, J Sex Res 46:121-42 [A] <https://pubmed.ncbi.nlm.nih.gov/19308839/>. The model does not say brakes "outweigh" accelerators; that is Nagoski's clinical framing in a trade book, and the instrument hard-codes it. | Cite Bancroft et al., 2009 and Graham et al., 2006. "For many people, easing a brake does more than adding stimulation." DESIGN.md: "Brakes count as much as accelerators, and are easier to overlook." |
| 11 | touch-language | content.ts:1254 | "many preferred touch beside or around the clitoris rather than directly on it (Herbenick et al., 2018)" | Herbenick 2018 | **IMPRECISE** | Same paper: about two-thirds (66.6%) preferred **direct** clitoral stimulation; indirect touch through the hood was also liked by many; about 5% preferred the clitoris be avoided; most preferred light to medium pressure [S, consistent across press reports] <https://www.eurekalert.org/news-releases/840893>. | "…about two in three liked touch directly on the clitoris, many also liked it through the hood or beside it, and a few preferred it avoided altogether." |
| 12 | asking | content.ts:1650, 1656; asking.contract:12 | "55% of women said they had wanted to tell a partner how they liked to be touched and decided not to"; "Specific, positively framed requests are the easiest to hear"; "The commonest reason people stay quiet…" | Herbenick 2019; Mallory 2022 | **IMPRECISE; one sentence UNSOURCED** | Abstract: 55.4% "had wanted to communicate with a partner regarding sex but decided not to"; reasons 42.4% partner's feelings, 40.2% not comfortable going into detail, 37.7% embarrassment; 1,008 US women [A]. "How they liked to be touched" is narrower than the abstract. The sample is women, not "people". No source for "easiest to hear". | "55% of women had wanted to tell a partner something about sex and decided not to, most often to spare the partner's feelings (Herbenick et al., 2019)." Mark the last sentence as advice, or cite it. Caption: "The commonest reason women gave…" |
| 13 | pairing | pairing.contract:7; content.ts:1481, 1484 | "For about 18 in 100 women, this alone is enough for orgasm"; label "of women add clitoral touch during penetration" | none on the pairing page | **UNSOURCED on screen (figure accurate); label IMPRECISE** | 18.4% is Herbenick 2018 [S], but that study is not in the pairing concept's `source`. Hensel's 69.7% is women who "orgasm more often or make vaginal penetration more pleasurable using Pairing" [A], not women who currently add touch. | Add "Herbenick et al., 2018" to `source`. Label: "of women say adding clitoral touch during penetration makes it better or orgasm likelier". |
| 14 | angling, rocking, shallowing | content.ts:1317, 1373, 1429 | "of women tilt their pelvis…"; "keep the clitoris in steady contact by rocking"; "enjoy touch just inside the entrance" | Hensel 2021 | **IMPRECISE** (figures correct) | The study's wording is "make vaginal penetration more pleasurable using…"; habitual present tense overstates. The data are from the "OMGYES Pleasure Report"; the lead author consults for the company behind OMGYES [S]. | "of women have found penetration more pleasurable by tilting the pelvis", and likewise for the others. Add a short note that the survey was run by a pleasure-education company. |
| 15 | body-appreciation | content.ts:1140 | "links appreciating body function during sex with greater satisfaction and less appearance distraction (Satinsky et al., 2012). Weight alone does not predict sexual function" | Satinsky 2012 | **IMPRECISE; second sentence generalises one sample** | Satinsky et al. 2012, Body Image 9:137-44: 247 women online, cross-sectional; trait body appreciation predicted arousal, orgasm and satisfaction; BMI was not related to sexual function [A]. It did not measure appreciation "during sex" or appearance distraction. The wider obesity literature is mixed [M]. | "In one study, women who appreciated their bodies more reported more arousal, orgasm and satisfaction; their weight did not predict any of it (Satinsky et al., 2012)." |
| 16 | clitourethrovaginal | clitourethrovaginal.contract:10; DESIGN.md:58; content.ts:348, 350 | "Clitoris, urethra and front wall respond together, and that is what G-spot names"; "pressure on one moves the other" | Jannini 2014 | **CONTESTED** | Jannini, Buisson & Rubio-Casillas 2014, Nat Rev Urol 11:531-8 is a review proposing the complex; its abstract says "no single structure consistent with a distinct G-spot has been identified" and calls the complex "variable" [A] <https://www.nature.com/articles/nrurol.2014.193>. It is a hypothesis; other authors dispute both the G-spot and this account. | "…and that may be what 'G-spot' has been naming (Jannini et al., 2014)." |
| 17 | responsive-desire | content.ts:857-858, 877 | "a common, healthy pattern (Basson, 2000; Nagoski, 2015)"; "You do not need to feel 'in the mood' before you begin"; "that's how I'm wired" | Basson 2000; Nagoski 2015 | **CONTESTED; clinical scope** | Sand & Fisher 2007, J Sex Med 4:708-19: women endorsed the Masters & Johnson, Kaplan and Basson models in roughly equal proportions [A, truncated]; women endorsing Basson's model had lower sexual function scores [M]. It describes many women, not most. | "Desire research describes responsive desire as one common pattern (Basson, 2000)." Try: "If you are willing and curious, you do not have to wait for a spark; and if wanting does not arrive, stopping is always fine." |
| 18 | edging | content.ts:632, 635 | "Research on orgasm delay suggests that prolonged arousal before release is often subjectively more intense for some people" | "Research on orgasm delay and intensity" | **UNSOURCED** | No study in women was found testing whether delaying orgasm intensifies it. | "Some people find that release feels different after easing back and climbing again. This has been little studied; your own experience is the evidence." |
| 19 | spreading | content.ts:745, 748 | "Research on embodied sexuality links attention to whole-body sensation with more satisfying experiences" | "Embodied sexuality research; sensate focus studies" | **UNSOURCED** | No named study. | Name a study, or: "Sensate-focus practice is built on this idea: widening attention from one spot to the whole body." |
| 20 | sexual-self-esteem | content.ts:1197, 1200 | "Research links sexual self-esteem with satisfaction, communication, and sexual function… tends to travel with better outcomes over time" | "Sexuality research; self-esteem and outcomes studies" | **UNSOURCED; "over time" OVERSTATED** | The digest relies on Finnish national surveys (Kontula & Miettinen 2016), which are cross-sectional [M]. | "In large surveys, women who feel good about themselves sexually also report more orgasms and satisfaction (Kontula & Miettinen, 2016). Which comes first is not settled." |
| 21 | warmup-window (captions) | warmup-window.contract:9 | "At rest… the glans is at its most exposed"; "Swollen tissue cushions the nerves, and firmer, more direct touch starts to feel good" | none | **UNSOURCED; first part doubtful** | Masters & Johnson describe the glans swelling in excitement and retracting under the hood late in arousal [M]. The app's own clitoral-structure caption says the glans at rest is "a small bead under a hood". "Cushions the nerves" could not be sourced. | "At rest the tissue is soft, and direct touch can feel sharp or like nothing much." "As the tissue fills, firmer and more direct touch often starts to feel good." |
| 22 | spectatoring; embodied-presence | content.ts:1027, 1084 | "later work links self-focused attention with lower arousal and satisfaction (Barlow, 1986)"; "Present-focused attention… tracks with higher arousal and satisfaction in clinical work (Brotto, 2018)"; "The adult move is simple" | Barlow 1986; Brotto 2018 | **IMPRECISE** (minor) | Barlow 1986 is a model built mainly on men's lab data [M]. "Brotto, 2018" is a trade book; a primary trial is Brotto & Basson 2014, Behav Res Ther, 117 women [S]. Those trials are in women with desire or arousal difficulties. | Cite Brotto & Basson 2014 beside the book: "In trials with women who had low desire, mindfulness practice improved desire and arousal." Replace "The adult move is simple" with "The move is simple". |
| 23 | building | arousal.contract:14; DESIGN.md:66 | "Arousal fades slowly: a pause is not a reset" | none | **UNSOURCED** (partly supported) | Maravilla-group MRI: in 4 women, clitoral volume had not returned to baseline 10 min after the erotic stimulus ended [S]. | Keep, with "Engorgement eases over minutes, not seconds." |
| 24 | process | content.ts:3-4; DESIGN.md:25; README.md:31 | "the figures quoted are from the studies named in each concept's `source`"; "Every number on screen comes from a study named beside it" | n/a | **Not currently true** | Stat sources missing from the concept's `source`: nerve-density (Uloko), pulsing (Masters & Johnson), golden-trio (Richters), pairing instrument (Herbenick). Numbers with no study: the warm-up minutes, "a few centimetres in" (internal-stimulation.contract:19). Four `source` fields name no study (edging, spreading, sexual-self-esteem, part of nerve-density). | Fix the `source` fields per the rows above. |

## 2. Checked and found accurate

- **the-gap** (content.ts:1593; the-gap.contract:16-17): 52,588 adults; usually-or-always orgasm 95% heterosexual men, 89% gay men, 88% bisexual men, 86% lesbian women, 66% bisexual women, 65% heterosexual women. Frederick, St. John, Garcia & Lloyd, Arch Sex Behav 2018;47:273-288 [A]. The caption arithmetic is correct.
- **the-gap / pairing**: "about 18% of women say intercourse alone is enough": 18.4%, Herbenick et al., J Sex Marital Ther 2018, 1,055 US women aged 18-94, probability sample [S].
- **angling** 87.5%, **pairing** 69.7%: Hensel et al., PLOS ONE 2021, 3,017 US women aged 18-93 [A]. **rocking** 76.4% and **shallowing** 83.8%: the abstract says "approximately 76%" and "about 84%"; the decimals appear in press coverage [A + S].
- **non-concordance** stat and instrument: r = .26 women, .66 men (Chivers et al., Arch Sex Behav 2010;39:5-56) [A]. The "ask, don't infer" framing matches the data.
- **nerve-density** stat and nerve-density.contract:18: "more than 10,000 nerve fibres" (Uloko et al., 2023: 10,281) [A].
- **pulsing** stat: 0.8 s between contractions, Masters & Johnson 1966 [S], with the lengthening caveat in row 9.
- **asking**: the 55% figure and "most often to avoid hurting the partner's feelings" [A]; "across 93 studies" (Mallory, J Fam Psychol 2022;36:358-371; 38,499 people; r = .43 with sexual satisfaction) [A].
- **golden-trio**: 50 in 100 with intercourse alone and 86 in 100 with intercourse + manual + oral, Richters 2006 [S, two independent secondary sources].
- **clitourethrovaginal** (content.ts:350): "Imaging shows the clitoris, urethra and anterior wall are physically linked (Jannini et al., 2014)" matches the review's abstract [A].
- **clitoral-structure**: glans as the visible tip; body, two crura and two bulbs as one organ; glans "a few millimetres across" [S].
- **brakes-accelerators**: the description of the model is right; only the citation and "outweigh" are at issue.
- **spontaneous-desire** (content.ts:802): Basson's model does distinguish spontaneous from responsive desire [M].
- **building / plateauing**: "plateau phase" is Masters & Johnson's term [M]; the app uses it loosely for a hover.
- **spectatoring**: Masters & Johnson did name the "spectator role" (Human Sexual Inadequacy, 1970) [M].
- **body-appreciation**: Satinsky 2012 did find BMI unrelated to sexual function in its sample [A].

## 3. Not verified: what the reviewer should open

1. **Richters 2006, results table**: is intercourse + manual 71% or 73%? Are 50 and 86 exact? What were the denominators?
2. **O'Connell 2005 (J Urol) and O'Connell 1998, full text**: does either state a total length of "about 9 cm", and measured how?
3. **Hensel 2021, Table 2** (open access): exact 76.4% and 83.8%; the denominator; "ever" versus current use.
4. **Herbenick 2018, tables**: exact shares for pressure, direct versus indirect touch, and motions.
5. **Herbenick 2019, item wording**: whether the 55.4% item asked about touch or about sex generally.
6. **Frederick 2018, methods**: question wording and time frame, recruitment through NBCNews.com, the authors' limitations, and the paper's own definition of the "golden trio".
7. **Sand & Fisher 2007**: direction and size of the FSFI difference for women endorsing Basson's model.
8. **Masters & Johnson 1966 / 1970**: original pages for 0.8 s, the number of contractions, glans retraction and the spectator role.
9. **Uloko 2023**: donor characteristics and whether fibres to structures other than the glans are included.
10. **Hilliges 1995, Pauls 2006, Li 2014**: sample sizes and biopsy sites; none measured "the first third" as such.
11. **Vague sources** (edging, spreading, sexual-self-esteem): no study is named, so nothing can be checked.
12. **The digest PDF itself** has errors not to inherit: "8,000 nerve endings" (livestock origin); it credits the clitourethrovaginal complex to O'Connell (it is Jannini's term); "20+ minutes" and 50/71/86 are sourced to Psychology Today; "r = .26 for women versus r = .16 for men" for orgasm is from Mallory, Stanton & Handy 2019, not Mallory 2022; "the gap is not biological" is stated as proven.

## 4. Safety and clinical scope

- **No pain guidance anywhere.** No mention of pain, a doctor or lubricant in any content or instrument. The Touch chapter and "Reaching Inside" give penetration instructions (content.ts:407, 1312, 1368, 1424, 1479) with only "nothing to force" at 407. A clinician will want: pain with touch or penetration is a reason to stop, and persistent pain, bleeding or a sudden change deserves a clinician. DESIGN.md's "Every pattern shown is a normal one" and its deferral of pain to a later chapter make this gap deliberate.
- **No "not medical advice" or scope statement** in the app.
- **Responsive desire** (content.ts:858): "You do not need to feel 'in the mood' before you begin" can be read as encouragement to have sex without wanting to. It needs explicit willingness and stop-any-time framing.
- **Non-concordance** (content.ts:973): "what did trusting the wrong one cost you?" is a hard prompt for someone whose body responded during unwanted sex. Soften it, and say plainly that a genital response during unwanted contact is not consent or desire.
- **Warm-up, lubrication and timing** assume a pre-menopausal, unmedicated body. Menopause, breastfeeding, SSRIs, hormonal contraception and some conditions reduce lubrication and engorgement however much time is given. "Nothing was wrong earlier. It simply was not time yet" could delay help-seeking. Lubricant is never mentioned.
- **The orgasm gap** (content.ts:1591-1592): "not what women's bodies can do" and "a pattern in the encounter, not a flaw in you" leave no room for medical contributors (medication, neurological or pelvic conditions, surgery, genital cutting).
- **Body appreciation** (content.ts:1140): "Weight alone does not predict sexual function" reads as a medical claim from one online sample of 247.
- **Whose bodies.** All anatomy assumes cis women with unaltered genitals; nothing for women after genital cutting, vulvar or pelvic surgery, intersex variations, or trans women. The nerve count comes from five transmasculine donors on testosterone [M] yet is presented as "the clitoris".
- **Samples are WEIRD.** US (Hensel, Herbenick, Frederick), Australia 2001-02 (Richters), North American or European lab volunteers (Chivers). Figures are written as "of women" without "US" or "in one survey".
- **Heteronormative default in Touch.** Penetration frames five of six concepts. "Women with women, 86; women with men, 65" equates lesbian identity with partner gender, and bisexual women (66%) undercut the simple story.
- **Absolute phrases a reviewer may flag**: "that's how I'm wired, not something to fix" (877); "really internal clitoris" (426); "angle usually beats force" (450); "Deeper is not closer"; "Brakes outweigh accelerators"; "Same bodies, different script".
- **Prescriptive numbers**: "Twenty unhurried minutes changes everything for me" (content.ts:488) and the 5/15/25-minute chips set a norm with no evidence behind it (row 1).
- **Edging and pulsing** present experience as physiology (rows 9, 18).
