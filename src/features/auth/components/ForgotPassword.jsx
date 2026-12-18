import { useState } from "react";
import MButton from "../../../sharedComponents/molecules/MButton";
import "./ForgotPassword.css";

const ForgotPassword = ({ email, onBack, onEdit, onReset }) => {
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    onReset?.(email);
    setIsSent(true);
  };

  return (
    <section className="forgot-password">
      <button
        className="forgot-password__back"
        type="button"
        aria-label={isSent ? "Back to reset password" : "Back to log in"}
        onClick={isSent ? () => setIsSent(false) : onBack}
      >
        <i className="fa-solid fa-arrow-left" aria-hidden="true" />
      </button>

      <div className="forgot-password__email">
        <span>{email}</span>
        <button
          className="forgot-password__edit"
          type="button"
          onClick={onEdit}
        >
          Edit
        </button>
      </div>

      {!isSent ? (
        <div className="forgot-password__confirmation">
          <h2 className="forgot-password__title" id="registration-title">
            Check your inbox
          </h2>
          <p className="forgot-password__description">
            We&apos;ve sent a password reset link to {email}.
          </p>
          <MButton
            className="forgot-password__button"
            title="Back to Log In"
            size="small"
            fullWidth
            onClick={onBack}
            textColor="#FFFFFF"
            textStyle={{ fontSize: "11px", fontWeight: 600 }}
            style={{
              height: "36px",
              padding: "0 12px",
              borderRadius: "7px",
              backgroundColor: "#17161B",
            }}
          />
          <p className="forgot-password__resend">
            Didn&apos;t get it?{" "}
            <button type="button" onClick={handleSubmit}>
              Resend link
            </button>
          </p>
        </div>
      ) : (
        <>
          <h2 className="forgot-password__title" id="registration-title">
            Reset your password
          </h2>
          <p className="forgot-password__description">
            We&apos;ll send a reset link to the email above.
          </p>
          <form onSubmit={handleSubmit}>
            <MButton
              className="forgot-password__button"
              title="Send Reset Link"
              type="submit"
              size="small"
              fullWidth
              textColor="#FFFFFF"
              textStyle={{ fontSize: "12px", fontWeight: 600 }}
              style={{
                height: "42px",
                padding: "0 12px",
                borderRadius: "7px",
                backgroundColor: "#17161B",
              }}
            />
          </form>
        </>
      )}
    </section>
  );
};

export default ForgotPassword;