# Ahmed Alsakkaf · for AveFold

A one-page portfolio I built for my application to the [Software Engineer role at AveFold](https://www.avefold.com/careers/software-engineer).

**Live:** [avefold.ahmedalsakkaf.com](https://avefold.ahmedalsakkaf.com) · **Main portfolio:** [ahmedalsakkaf.com](https://www.ahmedalsakkaf.com)

## About this project

This was a task to build a focused portfolio for one company, working with AI coding agents. The first version was generated with OpenAI Codex. I then redesigned and rebuilt it with Claude Code, directing the design, writing the content and reviewing every change.

What's on the page:

- **Selected work:** five live projects with real screenshots (Neptune, Quvo, Jumanah, Peak Construction, El Molino Drywall)
- **Why AveFold:** how my experience maps to each duty in the job description
- **About:** experience, education, toolkit and the story of Quvo, the test-prep platform I co-founded
- **Ask me anything:** a chatbot on Google Gemini that answers questions about me from a knowledge base
- **Contact form:** sends messages through Resend

Plus dark and light mode with no flash on reload, smooth scrolling, a mobile layout with swipe sliders, and my avatar in a different pose for each section.

## Built with

Next.js 16 · React 19 · TypeScript · Motion · Lenis · Gemini API · Resend · Satoshi font · Hugeicons (via Iconify) · Vercel

## Run it locally

```bash
npm install
cp .env.example .env.local   # add your keys
npm run dev                  # http://localhost:3000
```

| Variable | What it does |
|---|---|
| `GEMINI_API_KEY` | Turns on the chatbot. |
| `GEMINI_MODEL` | Optional. Defaults to `gemini-flash-latest`. |
| `RESEND_API_KEY` | Turns on email delivery for the contact form. |
| `CONTACT_TO_EMAIL` | Optional. The inbox that receives messages. |
| `CONTACT_FROM_EMAIL` | Optional. A sender on a domain verified in Resend. |

## Where things are

- `src/lib/content.ts`: all page copy and project data
- `content/knowledge.md`: what the chatbot knows about me
- `src/app/api/chat` and `src/app/api/contact`: the chatbot and contact form endpoints
- `DESIGN_SYSTEM.md`: colours, type, avatars and motion rules
