# Add the twice-monthly workshop rotation

## Experience
- Add a persistent three-language notice at the top of Learn: new workshop focus on the 1st and 15th, with the next date calculated automatically.
- Feature the current cycle prominently on Learn, while keeping all workshop modules available below with their existing progress.
- Add a compact “This cycle’s focus” section on Home that opens the featured lesson.

## Content and rotation
- Organize five workshop cycles in structured local content: Saving & Budgeting, UPI & Digital Payments, Spotting Scams, Protecting Your Money, and Understanding Schemes.
- Give every cycle English, Hindi, and Bengali titles, summaries, and short lesson screens that fit the existing Learn experience.
- Anchor the sequence to October 1, 2026. Rotate on each 1st and 15th, loop after cycle five, and handle every month length with a pure date calculation.
- Keep all content and progress on the phone; no database, scheduled task, or manual publishing is needed.

## Technical details
- Add reusable helpers for the active cycle and next turnover date, using local calendar dates to avoid timezone surprises.
- Allow Home to link directly into the active lesson using validated URL search state.
- Preserve existing completed lesson IDs where possible and use stable IDs for the five cycles.

## Verification
- Test dates before, on, and after the 1st/15th, including February and year rollover.
- Check English, Hindi, and Bengali copy, lesson completion, direct Home-to-Learn opening, and phone/desktop layouts.
- Confirm every content page retains complete sharing metadata and the app has no build or runtime errors.
