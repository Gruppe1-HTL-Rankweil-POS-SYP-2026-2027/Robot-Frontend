import { formatDate } from "../format";

export default function MapList({ maps, selectedId, onSelect }) {
  if (maps.length === 0) {
    return <p>Keine Karten gespeichert.</p>;
  }

  return (
    <ul className="map-list">
      {maps.map((map) => (
        <li key={map.id}>
          <button className={map.id === selectedId ? "selected" : ""} onClick={() => onSelect(map.id)}>
            <strong>{map.name}</strong>
            <span>
              {map.source} · {formatDate(map.createdAt)}
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}
