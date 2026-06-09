import { useEffect, useState } from "react";
import QRCode from "qrcode";

import Header from "./Header";
import TopSettings from "./TopSettings";
import Sidebar from "./Sidebar";
import DesignerCanvas from "./DesignerCanvas";

import "./TicketDesigner.css";

export default function TicketDesigner() {
  // =====================================================
  // PLANTILLA
  // =====================================================

  const [imageUrl, setImageUrl] = useState<string | null>(null);

  const [backgroundColor, setBackgroundColor] = useState("#ffffff");

  // =====================================================
  // ORIENTACIÓN
  // =====================================================

  const [orientation, setOrientation] = useState<"horizontal" | "vertical">(
    "horizontal",
  );

  // =====================================================
  // NUMERACIÓN
  // =====================================================

  const [quantity, setQuantity] = useState(100);

  const [numberFormat] = useState<"00" | "000" | "0000">("000");

  const [fontSize, setFontSize] = useState(50);

  const [numberPosition, setNumberPosition] = useState({
    x: 100,
    y: 100,
  });

  // =====================================================
  // QR
  // =====================================================

  const [enableQR, setEnableQR] = useState(false);

  const [qrUrl, setQrUrl] = useState("");

  const [qrImage, setQrImage] = useState("");

  const [qrSize, setQrSize] = useState(120);

  const [qrPosition, setQrPosition] = useState({
    x: 250,
    y: 250,
  });

  // =====================================================
  // TEXTO Y COLOR GLOBAL
  // =====================================================

  const [textValue, setTextValue] = useState("");

  const [textFontSize, setTextFontSize] = useState(50);

  const [textBold, setTextBold] = useState(false);

  const [textColor, setTextColor] = useState("#000000");

  // =====================================================
  // FECHA
  // =====================================================

  const [dateValue, setDateValue] = useState("");

  // =====================================================
  // FIGURAS
  // =====================================================

  const [shapeColor, setShapeColor] = useState("#2563eb");

  const [shapes, setShapes] = useState<any[]>([]);

  // =====================================================
  // ELEMENTOS
  // =====================================================

  const [texts, setTexts] = useState<any[]>([]);

  const [dates, setDates] = useState<any[]>([]);

  // =====================================================
  // AGREGAR TEXTO
  // =====================================================

  const handleAddText = () => {
    if (!textValue.trim()) return;

    const newText = {
      id: Date.now(),
      text: textValue,
      x: 120,
      y: 120,
      fontSize: textFontSize,
      bold: textBold,
      color: textColor,
    };

    setTexts((prev) => [...prev, newText]);

    setTextValue("");
  };

  // =====================================================
  // FORMATEAR FECHA
  // =====================================================

  const formatDate = (value: string) => {
    const date = new Date(value);

    return date
      .toLocaleDateString("es-ES", {
        weekday: "long",
        day: "numeric",
        month: "long",
      })
      .toUpperCase();
  };

  // =====================================================
  // AGREGAR FECHA
  // =====================================================

  const handleAddDate = () => {
    if (!dateValue) return;

    const newDate = {
      id: Date.now(),
      text: formatDate(dateValue),
      x: 120,
      y: 220,
      fontSize: textFontSize,
      color: textColor,
    };

    setDates((prev) => [...prev, newDate]);
  };

  // =====================================================
  // AGREGAR RECTÁNGULO
  // =====================================================

  const handleAddShape = () => {
    const newShape = {
      id: Date.now(),
      x: 150,
      y: 150,
      width: 250,
      height: 120,
      color: shapeColor,
    };

    setShapes((prev) => [...prev, newShape]);
  };

  // =====================================================
  // ELIMINAR
  // =====================================================

  const handleDeleteText = (id: number) => {
    setTexts((prev) => prev.filter((item) => item.id !== id));
  };

  const handleDeleteDate = (id: number) => {
    setDates((prev) => prev.filter((item) => item.id !== id));
  };

  const handleDeleteShape = (id: number) => {
    setShapes((prev) => prev.filter((item) => item.id !== id));
  };

  // =====================================================
  // GENERAR QR
  // =====================================================

  useEffect(() => {
    if (!qrUrl) {
      setQrImage("");
      return;
    }

    QRCode.toDataURL(qrUrl)
      .then((url) => setQrImage(url))
      .catch(console.error);
  }, [qrUrl]);

  // =====================================================
  // SUBIR IMAGEN
  // =====================================================

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const url = URL.createObjectURL(file);

    setImageUrl(url);
  };

  // =====================================================
  // GENERAR
  // =====================================================

  const handleGenerate = () => {
    const config = {
      quantity,
      fontSize,
      orientation,
      backgroundColor,

      numberPosition,

      qr: {
        enabled: enableQR,
        url: qrUrl,
        size: qrSize,
        position: qrPosition,
      },

      texts,
      dates,
      shapes,
    };

    console.log(config);

    alert("Configuración preparada.");
  };

  return (
    <div className="ticket-app">
      <Header />

      <TopSettings
        imageUrl={imageUrl}
        handleImageUpload={handleImageUpload}
        quantity={quantity}
        setQuantity={setQuantity}
        fontSize={fontSize}
        setFontSize={setFontSize}
        enableQR={enableQR}
        setEnableQR={setEnableQR}
        qrUrl={qrUrl}
        setQrUrl={setQrUrl}
        qrSize={qrSize}
        setQrSize={setQrSize}
        numberPosition={numberPosition}
      />

      <div className="main-layout">
        <Sidebar
          orientation={orientation}
          setOrientation={setOrientation}
          backgroundColor={backgroundColor}
          setBackgroundColor={setBackgroundColor}
          textValue={textValue}
          setTextValue={setTextValue}
          textFontSize={textFontSize}
          setTextFontSize={setTextFontSize}
          textBold={textBold}
          setTextBold={setTextBold}
          textColor={textColor}
          setTextColor={setTextColor}
          dateValue={dateValue}
          setDateValue={setDateValue}
          shapeColor={shapeColor}
          setShapeColor={setShapeColor}
          shapes={shapes}
          texts={texts}
          dates={dates}
          handleAddShape={handleAddShape}
          handleDeleteShape={handleDeleteShape}
          handleAddText={handleAddText}
          handleAddDate={handleAddDate}
          handleDeleteText={handleDeleteText}
          handleDeleteDate={handleDeleteDate}
          handleGenerate={handleGenerate}
        />

        <DesignerCanvas
          imageUrl={imageUrl}
          orientation={orientation}
          backgroundColor={backgroundColor}
          numberFormat={numberFormat}
          fontSize={fontSize}
          numberPosition={numberPosition}
          setNumberPosition={setNumberPosition}
          enableQR={enableQR}
          qrImage={qrImage}
          qrSize={qrSize}
          qrPosition={qrPosition}
          setQrPosition={setQrPosition}
          texts={texts}
          setTexts={setTexts}
          dates={dates}
          setDates={setDates}
          shapes={shapes}
          setShapes={setShapes}
        />
      </div>
    </div>
  );
}
