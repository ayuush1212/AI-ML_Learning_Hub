# AI / ML Learning Hub

A multi-page React application for exploring machine learning algorithms and datasets. Users can search and filter topics, read detailed explanations, browse live datasets from the Hugging Face public API, and save favourites.

Built for **Dynamic Web Development with React.js (11630203), Semester III, Final Project** (Topic 12: AI / ML Learning Hub).

## Team

## Team

| Name | Enrollment No. | Role |
|---|---|---|
| Ayush Yadav | 2504150163022 | Solo project: design, components, state, routing, API integration and deployment |

## Live Demo

- **Live link:** [paste your Vercel or Netlify link after deploying]
- **GitHub repository:** https://github.com/ayuush1212/ai-ml-learning-hub

## Features

- **Topic catalogue** of 16 ML algorithms and datasets, loaded from a local JSON file
- **Search and filters** by name, type, category and difficulty, plus sorting and a reset button
- **Details page** for each topic with an overview, example, step by step explanation, strengths, limitations, use cases and related topics
- **Live Datasets page** that fetches real datasets from the Hugging Face public API, with search, sorting by downloads or likes, and a Load more button
- **Favourites** for both topics and live datasets, saved in localStorage, with tabs and a Clear all button
- **Dark mode** toggle that remembers your choice
- **Validated form** (About page) with error messages for each field
- **Loading, empty and error states** on every data page, so a failed API call does not crash the app
- **Responsive design** for mobile and desktop

## Tech Used

- React (functional components and hooks only)
- Vite
- React Router (`react-router-dom`)
- Fetch API with async/await
- CSS with custom properties (for light and dark themes)
- localStorage (through a custom hook)

## API Used

**Hugging Face Hub API (public datasets list):** `https://huggingface.co/api/datasets`

- Used on the Datasets page with the `search` and `limit` options
- No API key is needed for public data
- Free use can be rate limited if you send many requests, so the search waits until the user stops typing before it calls the API. Check the Hugging Face documentation for the current limits.

The topic catalogue on the Home and Details pages comes from the project's own file, `public/data/items.json`.

## Syllabus Coverage

| Unit | Where it is used |
|---|---|
| Unit 1: Modern JavaScript and setup | Vite project, folder structure, arrow functions, destructuring, template literals, import/export |
| Unit 2: Components and JSX | 8 reusable components, props, composition, conditional rendering, lists with unique keys |
| Unit 3: State, events and hooks | `useState`, `useEffect`, event handling, controlled form with validation, custom hook `useLocalStorage` |
| Unit 4: Routing, API and deployment | React Router with 5 pages and a navbar, Fetch with async handling, CSS styling, live deployment |

## Project Structure

```
ai-ml-learning-hub/
  public/
    data/items.json          # local topic data
  src/
    components/              # Navbar, ItemCard, DatasetCard, FilterBar, FavouriteButton,
                             # Loader, ErrorMessage, EmptyState
    pages/                   # Home, Details, Datasets, Favourites, About
    services/api.js          # all fetch calls
    hooks/useLocalStorage.js # custom hook
    App.jsx                  # routes and shared state
    main.jsx                 # app entry, router setup
    index.css                # global styles and themes
  package.json
```

## How to Run Locally

Requirements: Node.js 20.19 or newer.

```bash
git clone [your repository link]
cd ai-ml-learning-hub
npm install
npm run dev
```

Then open the address shown in the terminal (usually `http://localhost:5173`).

To create a production build:

```bash
npm run build
```

## Screenshots

| Page | Screenshot |
|---|---|
| Home | ![Home](screenshots/home.png) |
| Details | ![Details](screenshots/details.png) |
| Datasets | ![Datasets](screenshots/datasets.png) |
| Favourites | ![Favourites](screenshots/favourites.png) |
| About (form) | ![About](screenshots/about.png) |
| Dark mode | ![Dark mode](screenshots/dark.png) |

## Author

Ayush Yadav (2504150163022), Integrated M.Sc IT (AI & ML), Semester III, Gandhinagar Institute of Computer Science and Applications