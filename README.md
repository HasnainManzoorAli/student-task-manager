# Student Task Manager

A clean, fast task manager built for student coursework — add, edit, complete, search,
and filter tasks, with everything saved automatically to your browser via `localStorage`.

## Features

- **Add tasks** — title, description, subject, priority, and due date
- **Edit tasks** — update any field in place
- **Delete tasks** — remove tasks you no longer need
- **Mark complete** — one click to toggle done/not done
- **Search** — instant filtering by title, subject, or description
- **Filter tabs** — All / Active / Completed
- **Persistent storage** — tasks survive a page refresh via `localStorage`
- **Dark mode** — toggle in the header, preference is remembered
- **Overdue detection** — past-due tasks are flagged automatically

## Tech stack

- React 18
- Vite
- Plain CSS (no framework) using CSS custom properties for theming
- Browser `localStorage` for persistence — no backend required

## Getting started

```bash
# install dependencies
npm install

# run the dev server
npm run dev

# build for production
npm run build

# preview the production build
npm run preview
```

The dev server runs at `http://localhost:5173` by default.

## Project structure

```
student-task-manager/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── App.css
    ├── index.css
    ├── hooks/
    │   └── useLocalStorage.js
    └── components/
        ├── Icons.jsx
        ├── StatsBar.jsx
        ├── SearchFilterBar.jsx
        ├── TaskForm.jsx
        ├── TaskItem.jsx
        └── TaskList.jsx
```

## Notes on design decisions

- **`useLocalStorage` hook** wraps `localStorage` read/write with error handling, so
  the app never crashes if storage is full or disabled (e.g. private browsing).
- **Component split** keeps `App.jsx` focused on state and logic, while presentation
  lives in small, single-purpose components — easier to test and extend.
- **No icon library** — icons are small inline SVGs in `Icons.jsx`, keeping the
  dependency list to just React and Vite.

## Possible extensions

- Task categories/tags beyond a single subject field
- Drag-and-drop reordering
- Due-date reminders via the Notifications API
- Export/import tasks as JSON
- Swap `localStorage` for a backend (Express + a database) for multi-device sync
