import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import "./PhotoCropper.css";

const OUTPUT_SIZE = 512;

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

const PhotoCropper = ({ imageUrl, onCancel, onSave }) => {
  const imageRef = useRef(null);
  const viewportRef = useRef(null);
  const dragRef = useRef(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [error, setError] = useState("");

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onCancel?.();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onCancel]);

  const getPanLimits = (nextZoom) => {
    const image = imageRef.current;
    const viewport = viewportRef.current;
    if (!image?.naturalWidth || !viewport) return { x: 0, y: 0 };

    const { width, height } = viewport.getBoundingClientRect();
    const scale = Math.max(
      width / image.naturalWidth,
      height / image.naturalHeight,
    ) * nextZoom;

    return {
      x: Math.max(0, (image.naturalWidth * scale - width) / 2),
      y: Math.max(0, (image.naturalHeight * scale - height) / 2),
    };
  };

  const handlePointerDown = (event) => {
    if (!imageRef.current?.naturalWidth) return;

    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      panX: pan.x,
      panY: pan.y,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;

    const limits = getPanLimits(zoom);
    setPan({
      x: clamp(drag.panX + event.clientX - drag.startX, -limits.x, limits.x),
      y: clamp(drag.panY + event.clientY - drag.startY, -limits.y, limits.y),
    });
  };

  const handleZoomChange = (event) => {
    const nextZoom = Number(event.target.value);
    const limits = getPanLimits(nextZoom);
    setZoom(nextZoom);
    setPan((current) => ({
      x: clamp(current.x, -limits.x, limits.x),
      y: clamp(current.y, -limits.y, limits.y),
    }));
  };

  const handleSave = () => {
    const image = imageRef.current;
    const viewport = viewportRef.current;
    if (!image?.naturalWidth || !viewport) {
      setError("This image could not be cropped. Please choose another.");
      return;
    }

    const { width, height } = viewport.getBoundingClientRect();
    const scale = Math.max(
      width / image.naturalWidth,
      height / image.naturalHeight,
    ) * zoom;
    const drawnWidth = image.naturalWidth * scale;
    const drawnHeight = image.naturalHeight * scale;
    const drawnLeft = (width - drawnWidth) / 2 + pan.x;
    const drawnTop = (height - drawnHeight) / 2 + pan.y;
    const cropSize = Math.min(width, height) * 0.75;
    const cropLeft = (width - cropSize) / 2;
    const cropTop = (height - cropSize) / 2;
    const sourceX = (cropLeft - drawnLeft) / scale;
    const sourceY = (cropTop - drawnTop) / scale;
    const sourceSize = cropSize / scale;
    const canvas = document.createElement("canvas");
    canvas.width = OUTPUT_SIZE;
    canvas.height = OUTPUT_SIZE;

    const context = canvas.getContext("2d");
    if (!context) {
      setError("Your browser could not crop this image.");
      return;
    }

    try {
      context.drawImage(
        image,
        sourceX,
        sourceY,
        sourceSize,
        sourceSize,
        0,
        0,
        OUTPUT_SIZE,
        OUTPUT_SIZE,
      );
      canvas.toBlob((blob) => {
        if (!blob) {
          setError("Your browser could not save this crop. Please try again.");
          return;
        }

        onSave?.(
          new File([blob], "profile-photo.png", {
            type: "image/png",
          }),
        );
      }, "image/png");
    } catch {
      setError("Your browser could not crop this image. Please try another.");
    }
  };

  return createPortal(
    <div
      className="photo-cropper__backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onCancel?.();
      }}
    >
      <section
        className="photo-cropper"
        role="dialog"
        aria-modal="true"
        aria-labelledby="photo-cropper-title"
      >
        <h2 className="photo-cropper__title" id="photo-cropper-title">
          Crop your photo
        </h2>
        <p className="photo-cropper__description">
          For best results, use a PNG or JPG image at least 300 x 300px.
        </p>

        <div
          ref={viewportRef}
          className="photo-cropper__viewport"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={() => {
            dragRef.current = null;
          }}
          onPointerCancel={() => {
            dragRef.current = null;
          }}
          onLostPointerCapture={() => {
            dragRef.current = null;
          }}
        >
          <img
            ref={imageRef}
            className="photo-cropper__image"
            src={imageUrl}
            alt=""
            draggable="false"
            style={{
              "--pan-x": `${pan.x}px`,
              "--pan-y": `${pan.y}px`,
              "--zoom": zoom,
            }}
            onError={() => setError("This image format cannot be previewed.")}
          />
          <div className="photo-cropper__circle" aria-hidden="true" />
        </div>

        {error && (
          <p className="photo-cropper__error" role="alert">
            {error}
          </p>
        )}

        <div className="photo-cropper__zoom">
          <i className="fa-regular fa-image" aria-hidden="true" />
          <input
            type="range"
            min="1"
            max="3"
            step="0.01"
            value={zoom}
            aria-label="Zoom photo"
            onChange={handleZoomChange}
          />
          <i className="fa-regular fa-image" aria-hidden="true" />
        </div>

        <div className="photo-cropper__actions">
          <button
            className="photo-cropper__cancel"
            type="button"
            onClick={onCancel}
          >
            Cancel
          </button>
          <button
            className="photo-cropper__save"
            type="button"
            onClick={handleSave}
          >
            Save Photo
          </button>
        </div>
      </section>
    </div>,
    document.body,
  );
};

export default PhotoCropper;
