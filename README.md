# Eco-Mart

Eco-Mart is a small storefront UI built with React and Vite. It is not a full shopping app with login, cart logic, or backend APIs. It is mostly a front-end project made to show how an e-commerce homepage can be put together with reusable pieces.

The page is split into separate sections like the header, hero banner, flash sales, category list, featured products, and footer. Most of the content comes from simple data files, so it is easy to update prices, titles, images, or category names without digging through the component code.

## What you get

- top bar and navigation header
- rotating hero banner
- flash sales section with a countdown timer
- browse by category cards
- best selling products section
- music promo banner
- explore products grid
- new arrival section
- footer with links and app download area

## Tech used

- React 19
- Vite
- Bootstrap 5
- Bootstrap Icons
- plain CSS files for styling

## Project structure

The important files live inside `src/`:

```text
src/
  components/   reusable UI parts and homepage sections
  data/         product, category, and banner content
  hooks/        custom hooks like the countdown timer
  pages/        page-level components
  styles/       global styles and CSS variables
  utils/        small helper functions
```

`src/App.jsx` is where the homepage is assembled. It pulls the sections together in this order:

1. Header
2. Hero banner with sidebar
3. Flash sales
4. Browse by category
5. Best selling products
6. Music banner
7. Explore products
8. New arrival section
9. Footer

## Running the project

Install the packages first:

```bash
npm install
```

Start the dev server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

Preview the build locally:

```bash
npm run preview
```

## A few notes

- `src/main.jsx` imports Bootstrap CSS and Bootstrap Icons, so keep those imports in place.
- The images used by the sections live in `src/assets/images`.
- If something on the page looks wrong, the first place to check is usually the matching file in `src/data` or the CSS beside the section component.
- The layout is responsive, so the design changes a bit between desktop and mobile screens.

## If you want to change something

For content changes, these files are the ones you will probably edit first:

- `src/data/flashSalesData.js`
- `src/data/categoryData.js`
- `src/data/newArrivalData.js`
- `src/data/productsData.js`
- `src/components/sections/*`

For styling changes, start here:

- `src/styles/variables.css`
- `src/styles/globals.css`
- the CSS file next to the component you want to adjust

## Final check

If the app does not show in the browser, make sure you are running `npm run dev` from the `eco-mart` folder and not from the parent folder. Also check that the image paths still match the files inside `src/assets/images`.
