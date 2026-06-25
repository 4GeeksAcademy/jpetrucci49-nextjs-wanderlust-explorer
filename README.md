This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Design References

Before building the experience explorer, these real-world interfaces informed layout, filtering, and card design. Each emphasizes a clean discovery UI with imagery-led cards, search, and filter controls — the core patterns this app needs.

### 1. [Airbnb Experiences](https://www.airbnb.com/s/experiences)

Large photo cards in a responsive grid, with price and rating surfaced at a glance. Category chips and a compact search bar sit above the results. The save/heart interaction on each card is a direct reference for the favorites toggle.

### 2. [GetYourGuide](https://www.getyourguide.com/)

Destination and activity search with stacked filters (category, location, date) that narrow results without leaving the page. A strong model for the `/experiences` explorer: a top filter bar, pre-filled inputs from URL params, and shareable filtered URLs.

### 3. [Viator](https://www.viator.com/)

Experience listings with clear metadata (rating, price, destination) on every card. The left-sidebar filter panel for category and location is a useful pattern for grouping search, category, and destination filters alongside the card grid.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
