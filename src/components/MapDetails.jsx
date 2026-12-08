import { formatDate } from "../format";

export default function MapDetails({ map }) {
  const widthMeters = (map.width * map.resolution).toFixed(2);
  const heightMeters = (map.height * map.resolution).toFixed(2);

  return (
    <dl className="details">
      <dt>Name</dt>
      <dd>{map.name}</dd>
      <dt>Quelle</dt>
      <dd>{map.source}</dd>
      <dt>Erstellt</dt>
      <dd>{formatDate(map.createdAt)}</dd>
      <dt>Aufgenommen</dt>
      <dd>{formatDate(map.recordedAt)}</dd>
      <dt>Zellgröße</dt>
      <dd>{map.resolution} m</dd>
      <dt>Größe</dt>
      <dd>
        {map.width} × {map.height} Zellen ({widthMeters} × {heightMeters} m)
      </dd>
    </dl>
  );
}
