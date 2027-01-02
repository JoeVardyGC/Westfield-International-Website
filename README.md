# Westfield International School website

A website for a school in Klagon, near Tema, with everything a parent looks for on one page.

Made by **Musah Abubakar Sadik (Joe Vardy)**, [Techloom Ghana](https://techloomghana.netlify.app).

## What it does

- Opening slides, a short introduction and the school's figures
- Academic levels and the reasons to choose the school
- News, a photo gallery and testimonials
- An admissions form in steps, and a contact section

This is a front-end build. The admissions and contact forms show a thank-you message but don't send anything yet, so they need an email service or a database before real use.

## Built with

React, TypeScript, Vite, Tailwind CSS and Motion. Type is set in Inter and Playfair Display.

## Run it

Needs Node.js.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # the finished site, in dist/
npm run lint       # checks the TypeScript
```

No keys are needed. `GEMINI_API_KEY` in `.env.example` is left over from Google AI Studio, where the project was started, and the site doesn't use it. Only `scripts/analyze_logo.ts`, a one-time tool, does.
