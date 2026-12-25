# Apply for Schemes + better voice

Everything that already works (design, logo, three languages, lessons, schemes, reports, workshops, About, Instagram, admin) stays as it is. This is a large change, so it will ship in three stages, each tested on a phone-sized screen in English, Hindi and Bengali before the next one starts.

## Stage 1: Apply for Schemes
- **Apply** added to the bottom bar, a large "Apply for a Scheme" button on Home, and a "Help me apply" button in Ask.
- A banner on every Apply screen: "Artha Sahayak helps you prepare. Final application is made at the official portal or Duare Sarkar camp. Applying is always free." A warning in all three languages: "Never type your OTP, PIN or bank details here."
- **Scheme list kept in the database** and seeded with the 11 schemes you named. Fields: names, descriptions, rules, age range, gender, area, income, category, documents, where to apply, steps, cost, official link, last-verified date, and an active flag. Any uncertain amount, rule or link is marked [VERIFY]. Every scheme page shows "Last verified: <date>". The current Schemes tab and the assistant will read from this same list.
- **Admin Schemes tab** in your existing /admin page, for administrators only. You can add, edit and archive schemes there.
- **Find my schemes**: one question per screen covering age, gender, district, student, widow, income band and bank account. It returns ranked "may be eligible" results, each with "Why this may fit you" and a Start button.
- **Guided walkthrough** with a progress bar, in six steps:
  1. What you get
  2. A document checklist, saved on the phone
  3. Details that are not sensitive, kept on the phone
  4. Where to apply, with a notice when you leave for the official site
  5. A printable Apply Pack PDF with a QR code and a "never pay an agent" reminder, plus WhatsApp sharing
  6. Tracking
- **My Applications**, for signed-in users only. It shows the reference number, status and reminder date, plus a "Delete all my data" button. Sign-in is by email, which you already have.
- **I need help**: a request form (first name, phone, language, time, scheme, consent). It is rate-limited, and requests appear in admin as New, Contacted or Done.
- **Assistant**: it answers from the scheme list, shows "Check if I'm eligible", "Show documents" and "Start application guide" buttons, and warns instantly if someone types an OTP, PIN, Aadhaar or account number. These are checked on the phone before anything is sent.
- **Privacy notice** in three languages, with consent shown before anything is saved.

## Stage 2: Voice
- A large 72px mic button that pulses while listening and shows live text. It stops after about 2 seconds of silence, with an optional "Did I hear you right?" check. You can always edit before sending. It uses a language switch, a friendly permission screen with steps if access is denied, and kind error messages.
- High-quality speech-to-text on the server, with the browser as a fallback, then a "type instead" option.
- Natural read-aloud voice with clean text: "₹500" is read as "five hundred rupees" in each language, and links and emojis are removed. It plays sentence by sentence, highlights the current sentence, and offers play, pause, stop, 0.75x/1x/1.25x speed and repeat. Audio stops when you speak or leave the page, and repeated answers are cached. Long answers are summarised, with "Read full answer".
- **Talk Mode**: a full-screen loop of listen, think, speak. It shows an animated orb, can be interrupted, and has a big End button.
- Listen buttons and voice answers throughout the Apply flow.
- A **Voice settings** panel saved on the phone. It respects reduce-motion and shows the note "Your voice is not saved."

## Stage 3: Checks
Full Bengali, Hindi and English run-through at phone width, a check that no page asks for Aadhaar, bank details, OTP or PIN, and a final list of every [VERIFY] item.

## What needs your decision or setup
- **Natural Bengali voice**: ElevenLabs is the best fit but is not switched on for your workspace yet. I'll ask you to approve it. Until then, the browser voice is used.
- **Email alert for help requests**: this needs a verified sending domain, for example arthasahayak.com. Until that is set up, requests appear in admin only, and the app will not pretend an email was sent.
- **Phone OTP sign-in**: this needs a paid SMS provider, so email sign-in is used for now.
- **Privacy exception**: My Applications and help requests become saved data, alongside reports and registrations. This is only when the user chooses it, and I'll record it in project memory.

## Technical details
- New tables: schemes (public read where active, admin write), applications (owner-only), help_requests (insert via rate-limited security-definer RPC, admin read/update), each with grants and RLS.
- The scheme list is fetched by a public server function. The assistant prompt includes active schemes server-side. The existing SCHEME_SOURCES are kept as a fallback until the migration is done.
- The PDF is generated in the browser (jspdf + qrcode), so prepared details are never uploaded.
- Speech-to-text and text-to-speech run through server routes on the AI gateway, with a per-IP rate limit and no audio storage.
- Tests cover eligibility ranking, the sensitive-number detector, rupee-to-words, and help-request validation.
