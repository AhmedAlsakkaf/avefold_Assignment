# Ahmed Alsakkaf · portfolio for AveFold

Next.js 16 (App Router), React 19, `motion` for animation, `lenis` for smooth scrolling.

```bash
npm install
cp .env.example .env.local   # add keys (see below)
npm run dev                  # http://localhost:3000
npm run build && npm start   # production check
```

## Structure

- `src/app/page.tsx`: sections in order (hero, statement, work, why, about, ask, contact)
- `src/lib/content.ts`: all page copy and project data in one place
- `content/knowledge.md`: the chatbot's knowledge base (edit this to change what it knows)
- `src/app/api/chat`: streams answers from Gemini, grounded in the knowledge base
- `src/app/api/contact`: validates the form and sends it through Resend
- `public/avatars`, `public/work`: avatar poses and real project screenshots

## Environment

| Variable | Purpose |
|---|---|
| `GEMINI_API_KEY` | Enables the chatbot. Without it, the chat replies that it isn't connected yet. |
| `GEMINI_MODEL` | Optional; defaults to `gemini-flash-latest`. |
| `RESEND_API_KEY` | Enables the contact form. Without it, the form asks visitors to email directly. |
| `CONTACT_TO_EMAIL` | Inbox for messages (defaults to the public email). |
| `CONTACT_FROM_EMAIL` | Sender on a Resend-verified domain. The default `onboarding@resend.dev` only delivers to the Resend account owner's email. |

See `DESIGN_SYSTEM.md` for tokens, type and the avatar map.
