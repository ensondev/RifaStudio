import {
  Stage,
  Layer,
  Image as KonvaImage,
  Text,
  Rect,
  Transformer,
} from "react-konva";
import useImage from "use-image";
import { useEffect, useRef, useState } from "react";

/* =========================
   TYPES
========================= */

type TextElement = {
  id: string;
  text: string;
  fontSize: number;
  bold: boolean;
  x: number;
  y: number;
  color?: string;
};

type DateElement = {
  id: string;
  text: string;
  fontSize: number;
  x: number;
  y: number;
  color?: string;
};

type ShapeElement = {
  id: number;
  x: number;
  y: number;
  width: number;
  height: number;
  color: string;
};

type Props = {
  imageUrl: string | null;
  orientation: "horizontal" | "vertical";

  numberFormat: "00" | "000" | "0000";
  fontSize: number;

  numberPosition: { x: number; y: number };
  setNumberPosition: React.Dispatch<
    React.SetStateAction<{ x: number; y: number }>
  >;

  enableQR: boolean;
  qrImage: string;
  qrSize: number;

  qrPosition: { x: number; y: number };
  setQrPosition: React.Dispatch<React.SetStateAction<{ x: number; y: number }>>;

  texts: TextElement[];
  setTexts: React.Dispatch<React.SetStateAction<TextElement[]>>;

  dates: DateElement[];
  setDates: React.Dispatch<React.SetStateAction<DateElement[]>>;

  shapes: ShapeElement[];
  setShapes: React.Dispatch<React.SetStateAction<ShapeElement[]>>;

  backgroundColor: string;
};

/* =========================
   COMPONENT
========================= */

export default function DesignerCanvas({
  imageUrl,
  orientation,
  numberFormat,
  fontSize,
  numberPosition,
  setNumberPosition,
  enableQR,
  qrImage,
  qrSize,
  qrPosition,
  setQrPosition,
  texts,
  setTexts,
  dates,
  setDates,
  shapes,
  setShapes,
  backgroundColor,
}: Props) {
  const [image] = useImage(imageUrl || "");
  const [qrImg] = useImage(qrImage);

  const stageRef = useRef<any>(null);
  const trRef = useRef<any>(null);

  const [selectedId, setSelectedId] = useState<number | null>(null);

  /* =========================
   DIMENSIONES
========================= */

  const defaultWidth = orientation === "horizontal" ? 1200 : 800;

  const defaultHeight = orientation === "horizontal" ? 700 : 1100;

  /*
 Si existe imagen:
 usar dimensiones reales.
 Si no existe:
 usar hoja en blanco.
*/
  const canvasWidth = image ? image.width : defaultWidth;

  const canvasHeight = image ? image.height : defaultHeight;

  /*
 Área visible del editor
*/
  const MAX_WIDTH = window.innerWidth * 0.55;
  const MAX_HEIGHT = window.innerHeight * 0.7;

  const scale = Math.min(MAX_WIDTH / canvasWidth, MAX_HEIGHT / canvasHeight);

  const stageWidth = canvasWidth * scale;
  const stageHeight = canvasHeight * scale;

  /* =========================
     TRANSFORMER FIX
  ========================= */

  useEffect(() => {
    if (!trRef.current) return;

    const stage = stageRef.current;
    const node = stage?.findOne(`#shape-${selectedId}`);

    if (node) {
      trRef.current.nodes([node]);
      trRef.current.getLayer()?.batchDraw();
    } else {
      trRef.current.nodes([]);
    }
  }, [selectedId, shapes]);

  /* =========================
   LIMITES DE ARRASTRE
========================= */

  const keepInside = (x: number, y: number, width: number, height: number) => ({
    x: Math.max(0, Math.min(x, canvasWidth * scale - width)),
    y: Math.max(0, Math.min(y, canvasHeight * scale - height)),
  });

  return (
    <main className="designer-area">
      <div className="canvas-wrapper">
        <Stage
          ref={stageRef}
          width={stageWidth}
          height={stageHeight}
          onMouseDown={(e) => {
            if (e.target === e.target.getStage()) {
              setSelectedId(null);
            }
          }}
        >
          <Layer>
            {/* =========================
               HOJA (FONDO REAL)
            ========================= */}
            {!image && (
              <Rect
                x={0}
                y={0}
                width={canvasWidth * scale}
                height={canvasHeight * scale}
                fill={backgroundColor}
                stroke="#d1d5db"
                strokeWidth={2}
                cornerRadius={8}
              />
            )}

            {/* =========================
               IMAGEN BASE
            ========================= */}
            {image && (
              <KonvaImage
                image={image}
                x={0}
                y={0}
                width={canvasWidth * scale}
                height={canvasHeight * scale}
              />
            )}

            {/* =========================
               SHAPES
            ========================= */}
            {shapes.map((shape) => (
              <Rect
                key={shape.id}
                id={`shape-${shape.id}`}
                x={shape.x}
                y={shape.y}
                width={shape.width}
                height={shape.height}
                fill={shape.color}
                draggable
                dragBoundFunc={(pos) =>
                  keepInside(pos.x, pos.y, shape.width, shape.height)
                }
                onClick={() => setSelectedId(shape.id)}
                onTap={() => setSelectedId(shape.id)}
                onDragMove={(e) => {
                  setShapes((prev) =>
                    prev.map((s) =>
                      s.id === shape.id
                        ? { ...s, x: e.target.x(), y: e.target.y() }
                        : s,
                    ),
                  );
                }}
                onTransformEnd={(e) => {
                  const node = e.target;
                  const scaleX = node.scaleX();
                  const scaleY = node.scaleY();

                  node.scaleX(1);
                  node.scaleY(1);

                  setShapes((prev) =>
                    prev.map((s) =>
                      s.id === shape.id
                        ? {
                            ...s,
                            x: node.x(),
                            y: node.y(),
                            width: Math.max(20, node.width() * scaleX),
                            height: Math.max(20, node.height() * scaleY),
                          }
                        : s,
                    ),
                  );
                }}
              />
            ))}

            {/* TRANSFORMER */}
            <Transformer ref={trRef} />

            {/* =========================
               NÚMERO
            ========================= */}
            <Text
              text={numberFormat}
              x={numberPosition.x}
              y={numberPosition.y}
              fontSize={fontSize}
              fontStyle="bold"
              fill="black"
              draggable
              dragBoundFunc={(pos) =>
                keepInside(
                  pos.x,
                  pos.y,
                  numberFormat.length * fontSize * 0.6,
                  fontSize,
                )
              }
              onDragMove={(e) =>
                setNumberPosition({
                  x: e.target.x(),
                  y: e.target.y(),
                })
              }
            />

            {/* =========================
               QR
            ========================= */}
            {enableQR && qrImg && (
              <KonvaImage
                image={qrImg}
                x={qrPosition.x}
                y={qrPosition.y}
                width={qrSize}
                height={qrSize}
                draggable
                dragBoundFunc={(pos) =>
                  keepInside(pos.x, pos.y, qrSize, qrSize)
                }
                onDragMove={(e) =>
                  setQrPosition({
                    x: e.target.x(),
                    y: e.target.y(),
                  })
                }
              />
            )}

            {/* =========================
               TEXTOS
            ========================= */}
            {texts.map((item) => (
              <Text
                key={item.id}
                text={item.text}
                x={item.x}
                y={item.y}
                fontSize={item.fontSize}
                fill={item.color || "black"}
                fontStyle={item.bold ? "bold" : "normal"}
                draggable
                dragBoundFunc={(pos) =>
                  keepInside(
                    pos.x,
                    pos.y,
                    item.text.length * item.fontSize * 0.6,
                    item.fontSize,
                  )
                }
                onDragMove={(e) => {
                  setTexts((prev) =>
                    prev.map((t) =>
                      t.id === item.id
                        ? { ...t, x: e.target.x(), y: e.target.y() }
                        : t,
                    ),
                  );
                }}
              />
            ))}

            {/* =========================
               FECHAS
            ========================= */}
            {dates.map((item) => (
              <Text
                key={item.id}
                text={item.text}
                x={item.x}
                y={item.y}
                fontSize={item.fontSize}
                fill={item.color || "#111827"}
                fontStyle="bold"
                draggable
                dragBoundFunc={(pos) =>
                  keepInside(
                    pos.x,
                    pos.y,
                    item.text.length * item.fontSize * 0.6,
                    item.fontSize,
                  )
                }
                onDragMove={(e) => {
                  setDates((prev) =>
                    prev.map((d) =>
                      d.id === item.id
                        ? { ...d, x: e.target.x(), y: e.target.y() }
                        : d,
                    ),
                  );
                }}
              />
            ))}
          </Layer>
        </Stage>
      </div>
    </main>
  );
}
