export default function Legend() {
  return (
    <div className="legend">
      <span><i className="swatch unknown" /> unbekannt (-1)</span>
      <span><i className="swatch free" /> frei (0)</span>
      <span><i className="swatch occupied" /> belegt (100)</span>
    </div>
  );
}
