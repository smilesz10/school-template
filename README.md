# School Website Template - Blessed Comboni Secondary School

A well-designed website template for secondary schools.

It can be configured for any school. This version is set up for Blessed Comboni Secondary School (BCSS).

## Features

- Home, Admissions, and Gallery pages
- Config-driven design, edit one file to reskin for a new school
- Admissions inquiry form with WhatsApp follow-up
- Gallery category filters and lightbox view
- Mobile-first responsive layout
- Catholic life, academics, and core values sections
- Floating WhatsApp contact button
- SEO metadata and social sharing tags built in

## Tech Stack

- Next.js 15
- TypeScript
- Tailwind CSS v4
- lucide-react

## Getting Started

Install dependencies and run the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Customize For A New School

Edit one file only: `src/config/school.config.ts`

- School name, motto, and colors
- Phone, WhatsApp, email, and address
- Academics, values, and admissions information
- Gallery photos

Add photos to `public/images/` and update their paths in the config file.

> Note: This is a prototype for BCSS. Some content and photos are placeholders, and the admissions form is frontend-only.

## Project Structure

- `src/app/` - Home, Admissions, and Gallery pages
- `src/components/` - Reusable page sections
- `src/config/` - School data and settings
- `public/images/` - Logo and school photos

## Status

Prototype in development. Real contact details, fees, requirements, and more photos to be added after school approval.

## License

Private project. All rights reserved.