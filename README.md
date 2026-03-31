# PEDDI - Cinematic Experience Landing Page

A premium, highly interactive cinematic landing page built for the film **PEDDI**. Designed to emulate the visceral, immersive feeling of theatre trailers directly inside a web browser.

Inspired by cutting-edge film promotional material, this project features heavy GSAP ScrollTrigger animations, pure CSS 3D cylinder loops, layered audio state management, and an intense dark-mode aesthetic.

## Features
- **Cinematic Preloader & Custom Cursors**: Immediate immersion through styled interaction.
- **Scroll-Linked Parallax Cast Stack**: High-frequency sticky dom manipulation for a butter-smooth layout.
- **Pure CSS 3D Image Convex Array**: Hardware-accelerated infinite looping 3D cylindrical presentation of images.
- **Auto-Played Teaser with Global Audio Sub-systems**: Features an integrated YouTube API tracking embedded trailer alongside separate BGM components that actively listen to `globalAudioPlay` custom Window events to orchestrate pausing perfectly without clashing soundtracks.
- **Fully Responsive Navigation & Architecture**: Engineered using Next.js App Router and Tailwind CSS.

## Tech Stack
- **Next.js 14+** (App Router Architecture)
- **Tailwind CSS v4** 
- **GSAP** (ScrollTrigger, MatchMedia)
- **TypeScript**

## Getting Started Locally

```bash
# Install dependencies
npm install

# Run the development server
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view this project in your browser.

## Vercel Deployment

This project has been thoroughly scrubbed of hidden TypeScript and ESLint typing bugs standard to complex React applications. It is strictly configured entirely as a static generation Next.js application, making it 100% natively compatible with Vercel zero-config deployments.

Just connect your Repository to Vercel and hit deploy!
