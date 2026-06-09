type TemplateSettingsProps = {
  imageUrl: string | null;

  orientation: "horizontal" | "vertical";

  setOrientation: React.Dispatch<
    React.SetStateAction<"horizontal" | "vertical">
  >;

  handleImageUpload: (event: React.ChangeEvent<HTMLInputElement>) => void;
};

export default function TemplateSettings({
  imageUrl,
  orientation,
  setOrientation,
  handleImageUpload,
}: TemplateSettingsProps) {
  return (
    <div className="card">
      <h3>Plantilla</h3>

      {/* ============================= */}
      {/* SUBIR IMAGEN */}
      {/* ============================= */}

      <input type="file" accept="image/*" onChange={handleImageUpload} />

      {imageUrl && (
        <small className="success-text">
          ✓ Plantilla personalizada cargada
        </small>
      )}

      {/* ============================= */}
      {/* ORIENTACIÓN */}
      {/* ============================= */}

      <label className="section-label">Orientación</label>

      <div className="radio-group">
        <label>
          <input
            type="radio"
            checked={orientation === "horizontal"}
            onChange={() => setOrientation("horizontal")}
          />
          Horizontal
        </label>

        <label>
          <input
            type="radio"
            checked={orientation === "vertical"}
            onChange={() => setOrientation("vertical")}
          />
          Vertical
        </label>
      </div>

      {/* ============================= */}
      {/* INFO */}
      {/* ============================= */}

      {!imageUrl && (
        <small className="info-text">
          Se utilizará la plantilla vacía por defecto.
        </small>
      )}
    </div>
  );
}
