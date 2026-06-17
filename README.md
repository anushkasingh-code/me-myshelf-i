## me, my shelf & i     𓍢ִ໋✧ ༘📖
"Reading without reflection is just collecting."

Most book tracking apps treat books like retail commodities—built entirely around consumption, star ratings, and consumerism. 
me, my shelf & i is a deeply personalized, full-stack digital sanctuary designed for retention, reflection, and synthesis.

It challenges the "collecting" mindset by forcing you to reflect on what you read, visualizes your library like a bookstore, and uses an AI pipeline to map your cognitive reading DNA.

## user flow
#### Discover & Pile: 
Search books via the Open Library API and toss them into your TBR Pile—a messy, vertically stacked pile of books representing unread, un-retained knowledge.

#### Progress: 
Move a book to your dashboard as "In Progress" and update your live page tracking.

The Reflection Flow: When marked as finished,
You enter a reflection ritual: A 5-question cognitive prompt.
A "Book Hangover" rating (1 - 5). 
An optional, personal "letter to the book" note box.

#### The "Read Receipt": 
A Gemini AI pipeline synthesizes your data into a structured, Read Receipt 

#### The Shelf: 
Once reflected upon, the book earns its place on your custom-named shelves (e.g., "books that made me yearn"), displayed as an interactive canvas of vertical book spines. Clicking a spine reveals your saved reflection note.

#### Reading DNA: 
Your reading themes, emotional hangovers, and cognitive patterns are aggregated into a visual profile.

## Tech Stack
Framework: Next.js (App Router) + TypeScript

ORM: Prisma 

Backend & Database: Supabase + PostgreSQL 

Authentication: Google OAuth via Supabase (Securing isolated user sessions)

AI Engine: Gemini API 

Styling & Motion: Tailwind CSS + Framer Motion 

Data Sources: Open Library API

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

