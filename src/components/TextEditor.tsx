type TextEditorProps = {
  textValue: string;
  setTextValue: React.Dispatch<React.SetStateAction<string>>;

  textSize: number;
  setTextSize: React.Dispatch<React.SetStateAction<number>>;

  textBold: boolean;
  setTextBold: React.Dispatch<React.SetStateAction<boolean>>;

  onAddText: () => void;
};

export default function TextEditor({
  textValue,
  setTextValue,
  textSize,
  setTextSize,
  textBold,
  setTextBold,
  onAddText,
}: TextEditorProps) {
  return (
    <div className="card">
      <h3>Agregar Texto</h3>

      <input
        className="input"
        type="text"
        placeholder="Título o mensaje"
        value={textValue}
        onChange={(e) => setTextValue(e.target.value)}
      />

      <label>Tamaño</label>

      <input
        className="input"
        type="number"
        min={10}
        max={150}
        value={textSize}
        onChange={(e) => setTextSize(Number(e.target.value))}
      />

      <label className="checkbox">
        <input
          type="checkbox"
          checked={textBold}
          onChange={(e) => setTextBold(e.target.checked)}
        />
        Negrita
      </label>

      <button type="button" className="secondary-btn" onClick={onAddText}>
        Agregar Texto
      </button>
    </div>
  );
}
