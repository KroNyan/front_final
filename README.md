# Recipe Finder

A single-page React application for people who do not know what to cook. You can search recipes,
filter them by category, read ingredients and preparation steps, and save favourites.

Final project for SFT6311 Front-end Development.

**Live demo:** not deployed yet, run it locally with `npm install` and `npm start`.

## Screenshots

![Recipe list with search, category filter and sorting](docs/screenshots/recipes.png)

![Recipe details with tabs](docs/screenshots/details.png)

![Feedback form](docs/screenshots/feedback.png)

![Favourites in the dark theme](docs/screenshots/favourites.png)

## Setup and run

You need Node.js 22 or newer.

```bash
npm install
npm start
```

Then open http://localhost:5173.

| Command | What it does |
|---|---|
| `npm test` | runs all tests |
| `npm run lint` | checks the code with ESLint |
| `npm run build` | creates the production build in `dist/` |

## Routes

| Path | Page |
|---|---|
| `/` | Home |
| `/recipes` | Recipe list with search, category filter and sorting |
| `/recipes/:id` | Recipe details |
| `/favourites` | Saved recipes |
| `/feedback` | Feedback form with validation |
| `*` | Page not found |

## Libraries and API

- React, React Router, Vite
- Vitest, React Testing Library, user-event, jest-dom, jsdom
- ESLint
- Styling: CSS Modules
- Kitchen timer: the `useTimer` hook from
  [react-timer-hook](https://github.com/amrlabib/react-timer-hook) (ISC license)
- Home page photo: [@mvdheuvel on Unsplash](https://unsplash.com/photos/person-slicing-green-vegetable-in-front-of-round-ceramic-plates-with-assorted-sliced-vegetables-during-daytime-EzH46XCDQRY),
  loaded from images.unsplash.com
- Data: [TheMealDB](https://www.themealdb.com/api.php) public API with the free test key `1`

AI coding assistants (Claude Code and Antigravity) were used while writing this project.

## Who did what

| Requirement | Kristian | Kaisar |
|---|---|---|
| F1 Components | layout, recipe list, controls | favourite button, tabs |
| F2 useState: search, filter, sorting, favourites | search, filter, sorting | favourites |
| F3 useEffect | data loading, debounce timer | saving to localStorage |
| F4 Context | theme | favourites |
| F5 Routing | routes and menu | recipe details, 404 |
| F6 Form | | feedback form and validation |
| F7 REST API | API layer, recipe list states | recipe details states |
| F8 Custom hooks | `useFetch`, `useDebounce` | `useLocalStorage` |
| F9 Performance | lazy pages, debounce, memoised list | `useCallback` and `useMemo` in favourites |
| F10 Advanced pattern | | compound component `Tabs` |
| F11, F12 Responsive and accessible UI | own pages, dark theme | own pages |

## Accessibility check

- Lighthouse accessibility score: 100 on `/`, `/recipes`, `/recipes/:id`, `/favourites`,
  `/feedback` and the 404 page (light theme).
- No horizontal scroll at 360, 768 and 1280 px.
- Keyboard: the "Skip to content" link moves to the page content, and focus is visible.

## Known limitations

- The free API returns only a part of all recipes for an empty or wide search.
- Favourites are stored in one browser only.
- The feedback form does not send data to a server.
