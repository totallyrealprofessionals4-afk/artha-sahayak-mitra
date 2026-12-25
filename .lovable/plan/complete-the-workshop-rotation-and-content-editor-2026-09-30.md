# Complete the workshop rotation and content editor

## Experience
- Keep the active workshop card at the top of Home and make its full card open the lesson.
- Pin the current workshop at the top of Learn, then list all other entries under a translated “Past topics” heading.
- Show a small dot on the Learn tab when the active cycle differs from `last_seen_cycle_id`; clear it when Learn is visited.

## Content management
- Add an unlisted `/admin/content` page with forms to add, edit, delete, and reorder cycle entries.
- Support English, Hindi, and Bengali titles, summaries, lesson screens, and an icon picker.
- Save edits immediately in browser storage and provide a reset-to-defaults action.
- Add an explicit code comment that this page requires real authentication before its URL is shared publicly.

## Rotation and resilience
- Treat the bundled lesson array as defaults and merge it with browser-stored content edits.
- Calculate the cycle from India Standard Time and capture the rotation timestamp once per browser session to prevent turnover-day flicker.
- Fall back field-by-field to English when Hindi or Bengali text or screens are missing.
- Keep progress IDs stable and preserve the existing October 1, 2026 anchor and twice-monthly schedule.

## Verification
- Check Home, Learn, the unseen-cycle dot, direct lesson opening, and the editor on phone and desktop.
- Verify IST behavior around the 1st and 15th, missing translations, immediate saves, reorder persistence, and complete page metadata.
- Confirm the preview has no build, runtime, or browser console errors.
