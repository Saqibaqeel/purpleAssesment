import { useCallback, useEffect, useRef, useState } from "react";
import PhotoCropper from "./PhotoCropper";

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ACCEPTED_FILE_TYPES = ["image/jpeg", "image/png"];

const AvatarPicker = ({ onChange }) => {
  const inputRef = useRef(null);
  const previewUrlRef = useRef("");
  const sourceUrlRef = useRef("");
  const [previewUrl, setPreviewUrl] = useState("");
  const [sourceUrl, setSourceUrl] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    return () => {
      if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
      if (sourceUrlRef.current) URL.revokeObjectURL(sourceUrlRef.current);
    };
  }, []);

  const handleImageChange = (event) => {
    const selectedFile = event.target.files?.[0];
    event.target.value = "";
    if (!selectedFile) return;

    if (!ACCEPTED_FILE_TYPES.includes(selectedFile.type)) {
      setError("Please choose a PNG or JPG image.");
      return;
    }

    if (selectedFile.size > MAX_FILE_SIZE) {
      setError("This file is too large. Please choose an image 5 MB or smaller.");
      return;
    }

    let objectUrl;
    try {
      objectUrl = URL.createObjectURL(selectedFile);
    } catch {
      setError("This image could not be opened. Please choose another file.");
      return;
    }

    if (sourceUrlRef.current) URL.revokeObjectURL(sourceUrlRef.current);
    sourceUrlRef.current = objectUrl;
    setSourceUrl(objectUrl);
    setError("");
  };

  const handleCancel = useCallback(() => {
    if (sourceUrlRef.current) URL.revokeObjectURL(sourceUrlRef.current);
    sourceUrlRef.current = "";
    setSourceUrl("");
  }, []);

  const handleSave = useCallback((croppedFile) => {
    let objectUrl;
    try {
      objectUrl = URL.createObjectURL(croppedFile);
    } catch {
      setError("Your profile photo could not be saved. Please try another image.");
      handleCancel();
      return;
    }

    if (sourceUrlRef.current) URL.revokeObjectURL(sourceUrlRef.current);
    sourceUrlRef.current = "";
    setSourceUrl("");

    if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
    previewUrlRef.current = objectUrl;
    setPreviewUrl(objectUrl);
    setError("");
    onChange?.(croppedFile);
  }, [handleCancel, onChange]);

  return (
    <div className="avatar-picker">
      <input
        ref={inputRef}
        className="avatar-picker__input"
        type="file"
        accept="image/png,image/jpeg"
        aria-label="Choose profile picture"
        onChange={handleImageChange}
      />
      <button
        className="avatar-picker__button"
        type="button"
        aria-label={previewUrl ? "Change profile picture" : "Add profile picture"}
        onClick={() => inputRef.current?.click()}
      >
        {previewUrl ? (
          <img src={previewUrl} alt="" className="avatar-picker__preview" />
        ) : (
          <i className="fa-regular fa-user" aria-hidden="true" />
        )}
        <span className="avatar-picker__add" aria-hidden="true">
          <i className="fa-solid fa-plus" />
        </span>
      </button>
      {error && (
        <p className="avatar-picker__error" role="alert">
          <i className="fa-solid fa-triangle-exclamation" aria-hidden="true" />
          {error}
        </p>
      )}
      {sourceUrl && (
        <PhotoCropper
          imageUrl={sourceUrl}
          onCancel={handleCancel}
          onSave={handleSave}
        />
      )}
    </div>
  );
};

export default AvatarPicker;
