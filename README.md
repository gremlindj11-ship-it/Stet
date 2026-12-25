# Stet

Suggest, then confirm. A prototype that reads a short consultation note and suggests which boxes to tick on the WHO Emergency Medical Team minimum data set (MDS) daily report. Nothing counts until a person confirms it. It also contains a small study rig for measuring how far clinicians agree when they code the same cases, with and without suggestions.

**Prototype. Synthetic cases only. Not a clinical tool. Do not enter real patient information.**

"Stet" is the proofreader's mark for "let it stand".

## Use it

Open the page once with a connection. After that it works with no signal, and on a phone you can add it to the home screen.

- Suggestions come from rules that run on the device. No AI and no network are needed.
- **It asks the deciding question.** Where the form's definitions turn on one fact the note does not give (how an injury was treated, or which of several major injuries drives care), it asks for that fact instead of guessing.
- **It logs what the definitions do not cover.** If no answer fits, tap Neither. The case is saved as a definition gap and listed on the Report tab.
- **It shows its reading.** The words it read are underlined in the note. Tap a word to see which row it fed.
- **A second suggester has to quote the note.** Inside the Claude app there is an optional Ask Claude button. A suggestion from the model is shown only if the words it quotes are in the note and are not negated ("no fever"). Where the model and the rules both speak, the row says whether they agree.
- **Two ways to work.** *Shown first*: Stet suggests and you confirm. *Check after*: you pick with nothing shown, and Stet speaks only where it reads the note differently. Advice shown first is known to pull people toward it; check-after is there so that can be measured and avoided. Set it under Report, Form setup.
- **Relation tiles carry the WHO wording** ("in the event itself", "afterwards, e.g. clean-up", "flare-up or lost medicines"), because relation to the event is one of the least-completed fields in real reports.
- **One setup for the whole team.** Copy the form version, items 19 to 22 and the mode as a short code; paste it on the other phones.
- **It knows about 1,500 diagnoses and abbreviations.** "PE", "DKA", "mi", "PID" and so on go to the box they belong in, in the note and in Find. The list started from the topic names in Mess and lives in `DX_LIST` in `index.html`. It tries to skip a diagnosis that is negated, past, a relative's, a vaccine or a negative test, and it can still be caught out. Which box each one belongs in is a reading of the WHO form, and no clinician has checked it.
- **"Other" is broken down.** Recent responses report most patients under "Other diagnosis". Stet keeps what kind (hypertension, diabetes, joint pain and so on) on the device's own tally, and tells you when one kind is common enough for the coordination cell to name items 19 to 22 after it. The WHO form still counts it as Other.
- **Before you send.** The Report tab lists what is missing (no outcome, no relation, blank team details) before the day goes out.
- **Patient copy.** After a save, tap Patient copy for a receipt-width slip: what happened, what was done, what happens next. It is filled only from confirmed boxes. Anything not confirmed, the medicines given and "come back if" are left as lines for a pen; Stet does not write advice. Protection boxes and the text of the note are never on it. English only, and the plain wording has not been checked by a clinician.
- **Paper and pooling.** Print the day's tally. Save the day as a file and add it on another phone, so a team can collate with no internet and no email.
- Report tab: daily tally and exports, including two files in the column layout of MDS Maker Ver 2019WHO_2.02. These have not been tried against a coordination cell's import.
- **Try-out.** [Open the page with `#tryout`](https://gremlindj11-ship-it.github.io/Stet/#tryout) for ten made-up notes on the ordinary capture screen. At the end the person sees a plain-text result and chooses whether to send it. No name, no score, nothing planted, and the answers stay on the phone. It is for informal feedback on the app. It is not the study, and it is not evidence that Stet helps.
- Study tab: 12 placeholder cases, half with suggestions and half without, agreement by Randolph's free-marginal kappa. Modelled on Jafar, Sergeant and Lecky, Emerg Med J 2020;37:58. The cases here are placeholders, not the published ones.

## What it is not

- Not validated. No real raters have used it.
- Not a medical record. The UK EMT record is paper by design.
- The rules are English only, and they miss things. They were scored on made-up notes by a writer (an AI) who had not seen the rules. The event box, on 100 notes covering many diagnoses, 20 of them traps such as past or negated illness: 88 right, 3 wrong, 5 rightly left blank and 4 left for the person. Sex, age, event, outcome and relation, on 60 earlier notes (300 boxes) with an earlier version: 235 right, 12 wrong, the rest left for the person. Any set used to fix the rules can't be used to score them again. No clinician has checked the expected answers.

## Files

- `index.html`: the whole app, one file.
- `sw.js`: saves the page for use with no signal. Change `VERSION` in it whenever `index.html` changes, or phones keep the old copy.
- `tests/check.js`: checks the note rules, the try-out result and the patient copy. Run `node tests/check.js`.
- `manifest.webmanifest`, `icon*.png`, `icon.svg`: lets a phone install it.

## Where the ideas came from

- The deciding question comes from the "next discriminating question" in [Triage](https://github.com/gremlindj11-ship-it/Triage), and so does the negation check.
- The quote rule comes from [Rind](https://github.com/gremlindj11-ship-it/Rind): no claim without the words it rests on.

## How it was made

The code was written by an AI assistant (Claude) under Sofia Vidal's direction. The form items and injury definitions follow the WHO daily reporting form marked Ver 2019 WHO.

## Licence

Copyright © 2026 Sofia Vidal. Released under the GNU Affero General Public License v3.0 (see [LICENSE](LICENSE)). You can use, change and share it, as long as anything you build from it stays open under the same licence, including when it runs as a web service. The WHO form items and definitions quoted in the app are WHO's wording, not covered by this licence.

## Contact

Sofia Vidal, via GitHub issues on this repository.
