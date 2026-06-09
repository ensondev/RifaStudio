type DateEditorProps = {
  selectedDate: string;

  setSelectedDate: React.Dispatch<React.SetStateAction<string>>;

  onAddDate: () => void;
};

export default function DateEditor({
  selectedDate,
  setSelectedDate,
  onAddDate,
}: DateEditorProps) {
  return (
    <div className="card">
      <h3>Agregar Fecha</h3>

      <input
        className="input"
        type="date"
        value={selectedDate}
        onChange={(e) => setSelectedDate(e.target.value)}
      />

      <button type="button" className="secondary-btn" onClick={onAddDate}>
        Agregar Fecha
      </button>
    </div>
  );
}
