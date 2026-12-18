import { useEffect } from "react";
import Card from "../atoms/Card";
import "./AuthModal.css";

const AuthModal = ({ isOpen, onClose, children, maxWidth = "440px" }) => {
  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose?.();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="auth-modal__backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose?.();
      }}
    >
      <Card
        className="auth-modal__card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="registration-title"
        padding="0"
        style={{ maxWidth, overflow: "hidden" }}
      >
        {children}
      </Card>
    </div>
  );
};

export default AuthModal;