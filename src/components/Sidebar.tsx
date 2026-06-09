type SidebarProps = {
  // ORIENTACIÓN

  orientation: "horizontal" | "vertical";

  setOrientation: React.Dispatch<
    React.SetStateAction<"horizontal" | "vertical">
  >;

  // FONDO

  backgroundColor: string;
  setBackgroundColor: React.Dispatch<React.SetStateAction<string>>;

  // COLOR GENERAL TEXTO + FECHA

  textColor: string;
  setTextColor: React.Dispatch<React.SetStateAction<string>>;

  // TEXTO

  textValue: string;
  setTextValue: React.Dispatch<React.SetStateAction<string>>;

  textFontSize: number;
  setTextFontSize: React.Dispatch<React.SetStateAction<number>>;

  textBold: boolean;
  setTextBold: React.Dispatch<React.SetStateAction<boolean>>;

  // FECHA

  dateValue: string;
  setDateValue: React.Dispatch<React.SetStateAction<string>>;

  // FORMAS

  shapeColor: string;
  setShapeColor: React.Dispatch<React.SetStateAction<string>>;

  shapes: any[];

  handleAddShape: () => void;
  handleDeleteShape: (id: number) => void;

  // LISTAS

  texts: any[];
  dates: any[];

  handleAddText: () => void;
  handleAddDate: () => void;

  handleDeleteText: (id: number) => void;
  handleDeleteDate: (id: number) => void;

  handleGenerate: () => void;
};

export default function Sidebar({
  orientation,
  setOrientation,

  backgroundColor,
  setBackgroundColor,

  textColor,
  setTextColor,

  textValue,
  setTextValue,

  textFontSize,
  setTextFontSize,

  textBold,
  setTextBold,

  dateValue,
  setDateValue,

  shapeColor,
  setShapeColor,

  shapes,

  texts,
  dates,

  handleAddShape,
  handleDeleteShape,

  handleAddText,
  handleAddDate,

  handleDeleteText,
  handleDeleteDate,

  handleGenerate,
}: SidebarProps) {
  return (
    <aside className="sidebar">
      {/* CABECERA */}

      <div className="sidebar-header">
        <h2>Personalizar ticket</h2>

        <p>
          Empieza con un ticket en blanco y construye tu diseño paso a paso con
          las herramientas de edición disponibles.
        </p>
      </div>

      {/* ORIENTACIÓN */}

      <div className="sidebar-section">
        <p>Orientación de ticket:</p>

        <div className="orientation-buttons">
          <button
            type="button"
            className={
              orientation === "horizontal"
                ? "orientation-btn active"
                : "orientation-btn"
            }
            onClick={() => setOrientation("horizontal")}
          >
            Horizontal
          </button>

          <button
            type="button"
            className={
              orientation === "vertical"
                ? "orientation-btn active"
                : "orientation-btn"
            }
            onClick={() => setOrientation("vertical")}
          >
            Vertical
          </button>
        </div>
      </div>

      {/* FORMAS */}

      <div className="sidebar-section">
        <p>Formas básicas:</p>

        <div className="shape-tools">
          <button type="button" className="tool-btn" onClick={handleAddShape}>
            ▭
          </button>

          <button type="button" className="tool-btn" disabled>
            ◯
          </button>

          <button type="button" className="tool-btn" disabled>
            △
          </button>
        </div>

        <input
          type="color"
          value={shapeColor}
          onChange={(e) => setShapeColor(e.target.value)}
        />

        {shapes.length > 0 && (
          <div className="items-list">
            {shapes.map((shape) => (
              <div key={shape.id} className="item-row">
                <span>Rectángulo</span>

                <button
                  type="button"
                  className="delete-btn"
                  onClick={() => handleDeleteShape(shape.id)}
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* COLOR GENERAL */}

      <div className="sidebar-section">
        <p>Color de ticket:</p>

        <input
          type="color"
          value={backgroundColor}
          onChange={(e) => setBackgroundColor(e.target.value)}
        />

        <p>Tamaño de fuente:</p>

        <input
          className="input-size"
          type="number"
          min={10}
          max={150}
          value={textFontSize}
          onChange={(e) => setTextFontSize(Number(e.target.value))}
        />

        <p>Color:</p>

        <input
          type="color"
          value={textColor}
          onChange={(e) => setTextColor(e.target.value)}
        />
      </div>

      {/* TEXTO */}

      <div className="sidebar-section sidebar-text">
        <div className="sidebar-group">
          <p>Texto</p>

          <input
            className="input"
            type="text"
            placeholder="Agregar texto..."
            value={textValue}
            onChange={(e) => setTextValue(e.target.value)}
          />
        </div>

        <label className="checkbox">
          <input
            type="checkbox"
            checked={textBold}
            onChange={(e) => setTextBold(e.target.checked)}
          />
          Negrita
        </label>

        <button
          type="button"
          className="primary-tool-btn"
          onClick={handleAddText}
        >
          +
        </button>

        {texts.length > 0 && (
          <div className="items-list">
            {texts.map((text) => (
              <div key={text.id} className="item-row">
                <span>{text.text}</span>

                <button
                  type="button"
                  className="delete-btn"
                  onClick={() => handleDeleteText(text.id)}
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* FECHA */}

      <div className="sidebar-section sidebar-date">
        <div className="sidebar-group">
          <p>Fecha del sorteo</p>
          <input
            className="input"
            type="date"
            value={dateValue}
            onChange={(e) => setDateValue(e.target.value)}
          />
        </div>

        <button
          type="button"
          className="primary-tool-btn"
          onClick={handleAddDate}
        >
          +
        </button>

        {dates.length > 0 && (
          <div className="items-list">
            {dates.map((date) => (
              <div key={date.id} className="item-row">
                <span>{date.text}</span>

                <button
                  type="button"
                  className="delete-btn"
                  onClick={() => handleDeleteDate(date.id)}
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* GENERAR */}

      <button type="button" className="generate-btn" onClick={handleGenerate}>
        Generar Tickets
      </button>
    </aside>
  );
}
