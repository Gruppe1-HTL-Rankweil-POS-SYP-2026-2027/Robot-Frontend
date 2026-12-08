# Robot-Frontend

Viewer for our TurtleBot3 project (Teil D). It shows the maps that are saved in the Robot-Backend.
Runs without ROS.

## Why React

A web page runs on every computer with a browser. React updates the page by itself when new data
comes from the backend, and Vite starts the project quickly.

## How to start

You need Node.js and the Robot-Backend running on `http://127.0.0.1:8000`.

```powershell
npm install
npm run dev
```

Open http://localhost:5173.

If the backend runs on another address: copy `.env.example` to `.env` and change `VITE_BACKEND_URL`.

## What it does

- Shows the list of all maps from the backend
- Click a map: it is drawn as a picture (grey = unknown, white = free, black = occupied)
- Shows name, creation time, cell size and size of the map
- "Aktualisieren" button or key `R` loads the list again
- Shows an error message if the backend is not reachable
