import { useEffect, useState } from "react";

import { fetchMap, fetchMaps } from "./api";
import Legend from "./components/Legend";
import MapCanvas from "./components/MapCanvas";
import MapDetails from "./components/MapDetails";
import MapList from "./components/MapList";
import "./App.css";

export default function App() {
  const [maps, setMaps] = useState([]);
  const [selectedMap, setSelectedMap] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true); // the list is loaded right at the start
  const [reloadCount, setReloadCount] = useState(0); // +1 = load the list again

  // loads the list when the page opens and every time "Aktualisieren" is clicked
  useEffect(() => {
    fetchMaps()
      .then((list) => {
        setError(null);
        setMaps(list);
        if (list.length > 0) {
          return fetchMap(list[0].id);
        }
      })
      .then((firstMap) => {
        if (firstMap) {
          setSelectedMap((current) => current ?? firstMap); // show the first map if none is selected yet
        }
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [reloadCount]);

  function refresh() {
    setLoading(true);
    setReloadCount((count) => count + 1);
  }

  // key R = same as the "Aktualisieren" button
  useEffect(() => {
    function onKeyDown(event) {
      if (event.key === "r" || event.key === "R") {
        setLoading(true);
        setReloadCount((count) => count + 1);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown); // remove it again when the page closes
  }, []);

  async function selectMap(id) {
    setError(null);
    try {
      setSelectedMap(await fetchMap(id));
    } catch (e) {
      setError(e.message);
    }
  }

  return (
    <div className="app">
      <header>
        <h1>TurtleBot3 Karten</h1>
        <button onClick={refresh} disabled={loading}>
          {loading ? "Lädt ..." : "Aktualisieren (R)"}
        </button>
      </header>

      {error && <p className="error">{error}</p>}

      <main>
        <aside>
          <h2>Karten</h2>
          {!error && <MapList maps={maps} selectedId={selectedMap?.id} onSelect={selectMap} />}
        </aside>

        <section>
          {selectedMap ? (
            <>
              <MapDetails map={selectedMap} />
              <MapCanvas map={selectedMap} />
              <Legend />
            </>
          ) : (
            <p>Wähle links eine Karte aus.</p>
          )}
        </section>
      </main>
    </div>
  );
}
