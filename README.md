## me, my shelf & i  📖

A reading companion for people who feel too much about books. 

This tracks the emotional weight of reading: how a book left you, what ideas stuck, and what your reading history says about you.

Status: paused, not deployed. 

(This was built as a learning project to go deeper than CRUD — AI-assisted reflection, concept extraction, and personalized "read receipts." Several core flows work end-to-end; a few features are incomplete and are documented below so they can be picked up later.)

<img width="1535" height="718" alt="Screenshot 2026-06-23 155510" src="https://github.com/user-attachments/assets/39dd58aa-d12e-4b51-a316-4342825c89fa" />
<img width="1536" height="727" alt="Screenshot 2026-06-23 155531" src="https://github.com/user-attachments/assets/4197f000-8e8d-4ee2-b043-e8188e061790" />
<img width="1532" height="712" alt="Screenshot 2026-06-23 155544" src="https://github.com/user-attachments/assets/39f4ea7f-418a-41d8-80da-2e2b953c161b" />
<img width="1182" height="612" alt="Screenshot 2026-06-23 160434" src="https://github.com/user-attachments/assets/e98a80e9-3afe-42da-80d1-7c3562ab9ade" />
<img width="1177" height="592" alt="Screenshot 2026-06-23 160648" src="https://github.com/user-attachments/assets/a9ce8153-5377-47ed-a4d8-2a5e124200eb" />




## Tech stack
Framework: Next.js 16 (App Router, Turbopack)

Language: TypeScript

Styling: Tailwind CSS v4 (tokens in app/globals.css @theme block — no tailwind.config)

Database: Supabase Postgres via Prisma 7 (@prisma/adapter-pg)

Auth: NextAuth v5, Google OAuth only

AI: Google Gemini API (gemini-1.5-flash) for reflection questions, concept extraction, and read receipt narratives

Animation: Framer Motion

Misc: react-hot-toast, lucide-react, canvas-confetti

## What works end-to-end
 
- Google OAuth sign-in
- Book search via Open Library API, with covers, author, year, genre
- Add a book to your TBR pile (saved to DB)
- TBR pile rendered as a messy vertical stack of book spines — click a spine to see cover, author, description, and start/remove actions
- Start reading a book from TBR (creates a `ReadingSession`, removes from TBR)
- Dashboard shows real currently-reading state with a dynamic time-of-day greeting
- Update reading progress (current page / total pages) with a visual progress bar
- Mark a book as finished with a 1–5 "hangover rating"
- Post-book reflection flow: AI-generated personal reflection questions (Gemini, with a hardcoded fallback if the API fails), plus a free-write "letter to this book" with a ruled-paper visual
- Custom shelves: create a shelf, name it, give it a mood tag; only **finished** books can be shelved
- Shelf detail page renders books as an actual multi-floor wooden bookshelf (vertical spines, floors split every 6 books, decorative sleeping cat + plant at the base)
- Custom circle cursor (grows on hover, turns amber on click)


## Known issues / incomplete features
 
1. **AI reflection synthesis doesn't actually synthesise.**
   
2. **Reading DNA page is disabled / not relied upon.**

3. **Router cache caused a "phantom no books in progress" bug** (fixed during build, documented here as a lesson).
  
4. **Hangover recovery recommendations were scoped but never built.**
   The idea was a Gemini-powered "because you loved X, try these 3 books" feature shown after finishing a reflection. Never implemented.
   
6. **Not deployed.** Runs locally only (`npm run dev`). 


  ## If picking this back up
 
1. Fix the AI synthesis bug  
2. Decide on reading DNA 
3. Add the hangover recommendation feature
5. Only then consider deployment (Vercel + Supabase production project, separate from dev).
