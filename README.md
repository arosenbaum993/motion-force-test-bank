# Grade 8 Science: Motion and Force Item Bank (Unit 6, S8P3)

72 Georgia Milestones-style items for Unit 6 Motion and Force, built on the six-week outline. It has the same teacher page, student page, lockdown helpers, and Monday reteach report as the Matter bank.

- **Teacher page:** `teacher.html`
- **Students:** open the link the teacher page makes (never give students `index.html` by itself)
- **Answer key:** `answer-key.md`, or print it from the teacher page

## The ready-made sets

| Set | When | Standards | Items |
| --- | --- | --- | --- |
| Quiz 1 | End of Week 2 | S8P3.a (describing motion, motion graphs) | 13 |
| Quiz 2 | End of Week 4 | S8P3.b (balanced, unbalanced, and net force) | 13 |
| Quiz 3 | End of Week 5 | S8P3.b and S8P3.c (Newton's laws, mass, inertia) | 10 |
| Unit 6 test | Week 6 | S8P3.a to c | 25 |

The sets share no items, so the unit test is all new questions. Each set is close to the Milestones DOK mix (about 10% DOK 1, 60% DOK 2, 30% DOK 3, by points). You can swap items in or out before making a link.

One item, MF1-12, asks students to calculate acceleration. It is tagged "beyond GaDOE notes," and it is not in any ready-made set.

## Setup (one time, about 10 minutes)

Until step 3 is done, everything runs in **practice mode**: the tool works, but results stay on one computer. Do not give students links until step 3 is done.

1. **Check it loads.** Open `https://arosenbaum993.github.io/motion-force-test-bank/teacher.html`. You should see 72 items.
2. **Make a Google Sheet** named "Grade 8 Science Motion and Force Results". Use a new Sheet, not the Matter one.
3. **Connect it.**
   1. In the Sheet: Extensions > Apps Script. Delete what is there. Paste all of `Code.gs`. Save.
   2. Project Settings (gear icon) > Script Properties > Add property. Name: `TEACHER_PASSCODE`. Value: a passcode only you know. Save.
   3. Deploy > New deployment > gear icon > **Web app**. Execute as: **Me**. Who has access: **Anyone**. Deploy, approve, and copy the **Web app URL** (ends in `/exec`).
   4. In GitHub, open `config.js`, click the pencil, and paste the URL between the quotes after `SCRIPT_URL:`. Commit.
   5. Reload `teacher.html`. The badge at the top right must say **Results save to your Google Sheet**.

## Every two weeks

1. Open `teacher.html` and click the quiz set (for example, **Quiz 1 (end of Week 2)**).
2. Swap items if you want. Check the DOK bar.
3. Choose what students see after they submit, then click **Create student link**.
4. Click **Try it as a student** once, then **Copy link**. Post it in Google Classroom as a **Material**.
5. After the quiz: **2. Student results** > passcode > **Load my assessments** > pick the quiz. Start with the orange **Monday reteach** box.

## Good to know

- Each student is counted once (their latest attempt).
- Scoring is a practice rule: 1-point items need every part right. 2-point items give 2 for all correct and 1 for at least half correct. It is not official Milestones scoring.
- While a student tests, copy, paste, and right-click are blocked, and every time they leave the page is logged (they get one warning). These are speed bumps, not a lock. For a real lock, ask the tech department to run the quiz in kiosk mode.
- The answer key travels with the page code, so a determined student could find it. Treat this as classroom practice, not secure testing.
- `NS` in `config.js` keeps this tool's saved data separate from the Matter bank and the other tools on the same site. Leave it as is.
