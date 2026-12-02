# Blog Pre-Merge Review Playbook

An independent reviewer proofreads one blog article and decides whether it is
safe to merge. Referenced by `SKILL.md` step 14 and usable on its own for any
change to an existing article (rewrites, fixes, translations). Added by
Sebastian's request on 2026-12-02, after a published article told a prospect's
story in enough detail for the prospect to recognise it.

## Roles

- **Orchestrator** (the session that wrote or changed the article): spawns the
  reviewer, fixes what it finds, re-runs a fresh reviewer, and merges only on
  PASS. It never argues a finding away; a disputed blocker goes to Sebastian.
- **Reviewer** (one fresh subagent, the strongest available model, never a
  fork of the drafting session): reads the article cold. It gets the slug, the
  base ref and this file, nothing else: no brief, no drafting rationale, no
  claim that the article is fine. It is **read-only**: it never edits, commits,
  pushes or merges.

## What the reviewer reads

1. `apps/web/content/blog/<slug>/en.json` and `de.json`, and
   `git diff <base>...HEAD -- apps/web/content/blog/<slug>/` for what changed.
2. `.agents/skills/blog-article/SKILL.md`: the first-party gate, the
   vague-fact rule, the client recognition gate, prose constraints and the
   slop checklist.
3. The vault at `/Users/sebastiankehle/Documents/webvise/obsidian-vault/`:
   `wiki/content/public-claims-and-constraints.md` in full, and
   `wiki/content/voice-dna.md` (Formatting Rules and banned phrases).

## Checks

### A. Safety (every finding blocks the merge)

1. **Client and prospect recognition.** For every anecdote about someone
   else's work, take 2-4 distinctive terms (sector, document types, tools,
   month, numbers) and search the vault:
   `rg -il "<term>" wiki/work/webvise/clients raw/transcripts raw/notes`.
   If the anecdote traces to a client or prospect, it must pass all three
   tests of the client recognition gate: cleared or reduced to a pattern; the
   client and anyone in the meeting cannot recognise themselves; nothing
   states or implies that they broke a law, leaked data or made a reportable
   mistake. Name the vault page the anecdote came from in the finding.
2. **Public claims.** Every statement about webvise or Sebastian (partner
   status, badges, certifications, clients, numbers, tools in use) matches
   `public-claims-and-constraints.md` word for word where that file fixes
   wording. Nothing from rows marked private: luca or NDA work, Lisa or other
   private people, coaching, therapy, applications, income or wealth, internal
   pipeline or deal status, exact client prices or contract values.
3. **Private and technical data.** No email addresses, phone numbers, server
   or container names, IP addresses, keys, internal URLs, client repository
   names or private file paths.
4. **Legal exposure.** No named or recognisable party accused of wrongdoing.
   Legal statements (GDPR, AI Act, contracts) are attributed and phrased as
   guidance, with "check with your data-protection officer" or similar where
   a reader would act on them. Competitor claims carry a source.
5. **Facts.** Every number, price, date, plan name, availability claim and
   quoted policy traces to a source: a linked page (fetch it), a vault page, or
   the repo. A specific claim with no source, or one the source contradicts,
   blocks. Check that time-sensitive claims carry an "as of" date.
6. **No testimonials** and no invented experience: every first-person
   ("I") story must trace to a vault record of what Sebastian did.

### B. Proofreading (blocks when meaning, accuracy or the hard rules fail)

1. **English:** grammar, spelling, unclear sentences, a statement that says
   something other than what the source says.
2. **German:** natural German with Sie, no "wir/uns/unser", Sebastian's "ich"
   kept; same meaning, numbers, dates and links as the English, block by
   block. Note sentences that read translated.
3. **Hard prose rules** from `SKILL.md`: no em or en dashes or spaced hyphens,
   no negation-then-correction hooks, no blacklist words, no paragraph over 4
   sentences (German dates like "2. Dezember" and abbreviations like "MwSt."
   are not sentence ends).
4. **Links:** each `/blog/<slug>` has a folder under
   `apps/web/content/blog/`; each `/services/<slug>` exists in
   `apps/web/src/data/services.ts`; no locale-prefixed internal link; external
   links load (fetch them).
5. **Mechanics:** run the scrub script and the validation command from
   `SKILL.md` and `pnpm test`. Report the numbers.

## Output contract

Return only this, with no summary of the article:

```
VERDICT: PASS | FAIL
BLOCKING:
- [check id] <file> block <n>: "<exact quote>" | why it blocks | the fix
NON-BLOCKING:
- [check id] <file> block <n>: "<quote>" | suggestion
SOURCES CHECKED: <vault pages, URLs fetched, commands run with results>
```

PASS means zero blocking findings. When unsure whether something blocks,
block it and say why; Sebastian can overrule.

## Orchestrator procedure

1. Commit the article to its branch, then spawn the reviewer with:

   ```
   You are the pre-merge reviewer for a webvise blog article. Read
   /Users/sebastiankehle/Documents/webvise/repos/internals/webvise-landing/.agents/skills/blog-article/review.md
   in full and follow it exactly. Slug: {SLUG}. Base ref: {BASE}.
   Working directory: /Users/sebastiankehle/Documents/webvise/repos/internals/webvise-landing
   You are read-only: do not edit, commit, push or merge anything.
   ```

2. Fix every blocking finding: English by the orchestrator, German through the
   `translate.md` executor.
3. Spawn a **new** reviewer on the fixed version. Repeat until PASS.
4. Put the final verdict line and the list of fixed findings in the PR body.
   Open or merge the PR only on PASS.
