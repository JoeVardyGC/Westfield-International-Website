# Westfield International School website

A website for a school in Klagon, near Tema, with everything a parent looks for on one page: the levels, the teachers' approach, school life, and how to apply.

Made by **Musah Abubakar Sadik (Joe Vardy)**, [Techloom Ghana](https://techloomghana.netlify.app).

## What's on the site

| Part | What parents find there |
|---|---|
| **Opening slides** | Five pictures with the school's promise, and a way in to admissions |
| **The school's figures** | Years, teachers, learners and graduates, counting up as they come into view |
| **Academic levels** | Crèche and Toddlers, Nursery, Kindergarten, Primary and Junior High, each opening to show ages, subjects and what children learn |
| **Why Westfield** | The reasons to choose the school |
| **News and events** | Six stories that open in full, from graduation to the Kakum excursion |
| **Gallery** | Photos by kind, with a full-screen view |
| **Testimonials** | What parents and past students say |
| **Admissions** | A four-step form: one short part at a time instead of one long page |
| **Contact** | A message form, a map, and the school's details |

This is a front-end build. The admissions and contact forms show a thank-you message but **don't send anything yet**, so they need an email service or a database before real use.

## How it's built

React, TypeScript, Vite, Tailwind CSS and Motion. Type is set in Inter and Playfair Display. All the text, levels, news and pictures are in **`src/data.ts`**, so the school can change them in one place.

## Run it

Needs Node.js.

```bash
npm install
npm run dev        # http://localhost:3000
```

| Command | What it does |
|---|---|
| `npm run dev` | Runs the site on your computer |
| `npm run build` | Makes the finished site, in `dist/` |
| `npm run preview` | Shows the finished site before it goes online |
| `npm run lint` | Checks the TypeScript |

No keys are needed. `GEMINI_API_KEY` in `.env.example` is left over from Google AI Studio, where the project was started, and the site doesn't use it. Only `scripts/analyze_logo.ts`, a one-time tool, does.

## Project layout

| File | What it is |
|---|---|
| `src/App.tsx` | The page |
| `src/data.ts` | All the content |
| `src/components/Hero.tsx` | The opening slides |
| `src/components/AcademicLevels.tsx` | The levels and their details |
| `src/components/AdmissionsCTA.tsx` | The four-step form |
| `src/components/NewsSection.tsx`, `GallerySection.tsx` | News and photos |
| `src/components/ContactSection.tsx` | The message form and map |

## Still to do

- Send the admissions and contact forms to the school
- Check the figures and testimonials with the school before launch
