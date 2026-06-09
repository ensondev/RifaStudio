type TopSettingsProps = {
  quantity: number;
  setQuantity: React.Dispatch<React.SetStateAction<number>>;

  fontSize: number;
  setFontSize: React.Dispatch<React.SetStateAction<number>>;

  enableQR: boolean;
  setEnableQR: React.Dispatch<React.SetStateAction<boolean>>;

  qrUrl: string;
  setQrUrl: React.Dispatch<React.SetStateAction<string>>;

  qrSize: number;
  setQrSize: React.Dispatch<React.SetStateAction<number>>;

  numberPosition: {
    x: number;
    y: number;
  };

  imageUrl: string | null;

  handleImageUpload: (event: React.ChangeEvent<HTMLInputElement>) => void;
};

export default function TopSettings({
  quantity,
  setQuantity,

  fontSize,
  setFontSize,

  enableQR,
  setEnableQR,

  qrUrl,
  setQrUrl,

  qrSize,
  setQrSize,

  numberPosition,

  handleImageUpload,
}: TopSettingsProps) {
  return (
    <section className="top-settings">
      {/* ================================= */}
      {/* PLANTILLA */}
      {/* ================================= */}

      <div className="top-settings-template">
        <input
          id="template-upload"
          type="file"
          accept="image/*"
          onChange={handleImageUpload}
          style={{ display: "none" }}
        />

        <label htmlFor="template-upload" className="upload-btn">
          Seleccionar plantilla
        </label>

        <div className="template-info">
          <p>
            Agrega una plantilla con un diseño personalizado, configura la
            numeración de los boletos y añade un código QR vinculado a cualquier
            información de tu elección.
          </p>
        </div>
      </div>

      {/* ================================= */}
      {/* CONFIGURACIONES */}
      {/* ================================= */}

      <div className="top-settings-controls">
        {/* Cantidad */}

        <div className="control-group">
          <label>Cantidad</label>

          <input
            className="input input-amount"
            type="number"
            min={1}
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
          />
        </div>

        {/* Tamaño numeración */}

        <div className="control-group">
          <label>Tamaño Numeración</label>

          <input
            className="input input-size"
            type="number"
            min={10}
            max={300}
            value={fontSize}
            onChange={(e) => setFontSize(Number(e.target.value))}
          />
        </div>

        {/* QR */}

        <div className="control-group checkbox-group">
          <label className="checkbox">
            <input
              type="checkbox"
              checked={enableQR}
              onChange={(e) => setEnableQR(e.target.checked)}
            />
            Código QR
          </label>
        </div>

        {/* URL */}

        <div className="control-group">
          <label>URL QR</label>

          <input
            className="input"
            type="text"
            placeholder="https://..."
            value={qrUrl}
            onChange={(e) => setQrUrl(e.target.value)}
            disabled={!enableQR}
          />
        </div>

        {/* Tamaño QR */}

        <div className="control-group">
          <label>Tamaño QR</label>

          <input
            className="input"
            type="number"
            min={50}
            max={500}
            value={qrSize}
            onChange={(e) => setQrSize(Number(e.target.value))}
            disabled={!enableQR}
          />
        </div>

        {/* Coordenadas */}

        <div className="control-group small-control">
          <label>X</label>

          <input
            className="input"
            type="number"
            value={Math.round(numberPosition.x)}
            readOnly
          />
        </div>

        <div className="control-group small-control">
          <label>Y</label>

          <input
            className="input"
            type="number"
            value={Math.round(numberPosition.y)}
            readOnly
          />
        </div>
      </div>
    </section>
  );
}
