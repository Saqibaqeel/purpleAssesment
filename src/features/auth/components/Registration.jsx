import { useState } from "react";
import Input from "../../../sharedComponents/molecules/Input";
import MButton from "../../../sharedComponents/molecules/MButton";
import OTPInput from "../../../sharedComponents/molecules/OtpInput";
import ForgotPassword from "./ForgotPassword";
import "./Registration.css";

const PASSWORD_REQUIREMENT =
  "Password must be 8+ characters and include a letter, a number, and a symbol.";

const Registration = ({
  onContinue,
  onGoogleSignIn,
  onAppleSignIn,
  error,
  helperText,
  onForgotPassword,
  onStepChange,
}) => {
  const [method, setMethod] = useState("email");
  const [value, setValue] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [verificationCode, setVerificationCode] = useState("");
  const [step, setStep] = useState("email");

  const isEmail = method === "email";
  const isPasswordStep = step === "password";
  const isVerificationStep = step === "verification";
  const isVerificationCodeValid = /^\d{6}$/.test(verificationCode);
  const isPasswordValid =
    password.length >= 8 &&
    /[A-Za-z]/.test(password) &&
    /\d/.test(password) &&
    /[^A-Za-z0-9\s]/.test(password);

  const handleSubmit = (event) => {
    event.preventDefault();

    if (isVerificationStep) {
      if (!isVerificationCodeValid) return;
      onContinue?.({ method, value, verificationCode });
      return;
    }

    if (isEmail && !isPasswordStep) {
      setStep("password");
      return;
    }

    if (!isEmail) {
      setVerificationCode("");
      setStep("verification");
      onStepChange?.("verification");
      return;
    }

    if (isPasswordStep && !isPasswordValid) return;

    onContinue?.({ method, value, ...(isPasswordStep ? { password } : {}) });
  };

  return (
    <>
      {isVerificationStep ? (
        <section className="registration registration--verification">
          <button
            className="registration__back"
            type="button"
            aria-label="Back to phone number"
            onClick={() => {
              setVerificationCode("");
              setStep("email");
              onStepChange?.("email");
            }}
          >
            <i className="fa-solid fa-arrow-left" aria-hidden="true" />
          </button>

          <h2 className="registration__verification-title" id="registration-title">
            Enter verification code
          </h2>
          <p className="registration__verification-description">
            We sent a 6-digit code to {value}.
          </p>

          <form
            className="registration__verification-form"
            onSubmit={handleSubmit}
          >
            <div role="group" aria-label="6-digit verification code">
              <OTPInput
                length={6}
                value={verificationCode}
                onChange={setVerificationCode}
                label=""
                ariaLabel="Verification code digit"
                borderColor="#E5E4E9"
                bgColor="#FFFFFF"
                textColor="#302D37"
                gap="clamp(8px, 3vw, 28px)"
                inputStyle={{
                  minWidth: "0",
                  maxWidth: "62px",
                  height: "clamp(48px, 6.5vw, 62px)",
                  borderRadius: "9px",
                  fontSize: "clamp(14px, 1.7vw, 16px)",
                }}
              />
            </div>

            <p className="registration__verification-resend">
              Didn&apos;t get a code? <span>Resend in 00:30</span>
            </p>

            <MButton
              className="registration__verify"
              title="Verify"
              type="submit"
              size="small"
              fullWidth
              disabled={!isVerificationCodeValid}
              textColor={isVerificationCodeValid ? "#FFFFFF" : "#A5A4AA"}
              textStyle={{ fontSize: "14px", fontWeight: 600 }}
              style={{
                height: "54px",
                padding: "0 12px",
                borderRadius: "9px",
                opacity: 1,
                backgroundColor: isVerificationCodeValid ? "#17161B" : "#E5E5E7",
              }}
            />
          </form>
        </section>
      ) : step === "reset" ? (
        <ForgotPassword
          email={value}
          onBack={() => setStep("password")}
          onEdit={() => {
            setPassword("");
            setStep("email");
          }}
          onReset={onForgotPassword}
        />
      ) : isPasswordStep ? (
        <section className="registration registration--password">
          <button
            className="registration__back"
            type="button"
            aria-label="Back to email"
            onClick={() => {
              setPassword("");
              setShowPassword(false);
              setStep("email");
            }}
          >
            <i className="fa-solid fa-arrow-left" aria-hidden="true" />
          </button>

          <div className="registration__email">
            <span>{value}</span>
            <button
              className="registration__edit"
              type="button"
              onClick={() => {
                setPassword("");
                setShowPassword(false);
                setStep("email");
              }}
            >
              Edit
            </button>
          </div>

          <h2 className="registration__password-title" id="registration-title">
            Create a password
          </h2>
          <p className="registration__password-description">
            You&apos;re creating a new Creators.app account.
          </p>

          <form
            className="registration__password-form"
            onSubmit={handleSubmit}
          >
            <Input
              id="registration-password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder="Create a password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              error={password && !isPasswordValid ? PASSWORD_REQUIREMENT : error}
              helperText={helperText}
              required
              inputContainerStyle={{
                height: "42px",
                borderRadius: "7px",
              }}
              inputStyle={{ padding: "0 11px", fontSize: "11px" }}
              endIcon={
                <button
                  className="registration__password-visibility"
                  type="button"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  onClick={() => setShowPassword((visible) => !visible)}
                >
                  <i
                    className={`fa-regular ${
                      showPassword ? "fa-eye-slash" : "fa-eye"
                    }`}
                    aria-hidden="true"
                  />
                </button>
              }
            />

            <button
              className="registration__forgot-password"
              type="button"
              onClick={() => setStep("reset")}
            >
              Forgot password?
            </button>

            <MButton
              className="registration__login"
              title="Create Account"
              type="submit"
              size="small"
              fullWidth
              disabled={!isPasswordValid}
              textColor={isPasswordValid ? "#FFFFFF" : "#A5A4AA"}
              textStyle={{ fontSize: "11px", fontWeight: 600 }}
              style={{
                height: "36px",
                padding: "0 12px",
                borderRadius: "7px",
                backgroundColor: isPasswordValid ? "#17161B" : "#E5E5E7",
              }}
            />
          </form>
        </section>
      ) : (
      <>
      <section className="registration">
        <div className="registration__mark" aria-hidden="true" />
        <h2 className="registration__title" id="registration-title">
          Welcome to Creators.app
        </h2>
        <p className="registration__description">
          Please sign in or sign up below.
        </p>

        <form className="registration__form" onSubmit={handleSubmit}>
          <div className="registration__field-heading">
            <label htmlFor="registration-value">
              {isEmail ? "Email" : "Mobile Number"}
            </label>
            <button
              className="registration__method-toggle"
              type="button"
              onClick={() => {
                setMethod(isEmail ? "phone" : "email");
                setValue("");
                setVerificationCode("");
              }}
            >
              <i
                className={`registration__icon fa-solid ${
                  isEmail ? "fa-mobile-screen-button" : "fa-envelope"
                }`}
                aria-hidden="true"
              />
              {isEmail ? "Use Mobile Number" : "Use Email"}
            </button>
          </div>

          <Input
            id="registration-value"
            name={isEmail ? "email" : "phone"}
            type={isEmail ? "email" : "tel"}
            autoComplete={isEmail ? "email" : "tel"}
            placeholder={isEmail ? "you@email.com" : "+1 (555) 000-0000"}
            value={value}
            onChange={(event) => setValue(event.target.value)}
            error={error}
            helperText={helperText}
            required
            inputContainerStyle={{
              height: "38px",
              borderRadius: "8px",
            }}
            inputStyle={{ padding: "0 10px", fontSize: "12px" }}
          />

          <MButton
            className="registration__continue"
            title={`Continue with ${isEmail ? "Email" : "Mobile Number"}`}
            type="submit"
            size="small"
            fullWidth
            disabled={!value.trim()}
            startIcon={
              !isEmail ? (
                <i
                  className="registration__icon fa-solid fa-mobile-screen-button"
                  aria-hidden="true"
                />
              ) : undefined
            }
            textColor={value.trim() ? "#FFFFFF" : "#8A8990"}
            textStyle={{ fontSize: "11px", fontWeight: 600 }}
            style={{
              height: "38px",
              padding: "0 12px",
              borderRadius: "7px",
              backgroundColor: value.trim() ? "#17161B" : "#E5E5E7",
            }}
          />
        </form>
      </section>

      <div className="registration__social">
        <MButton
          className="registration__social-button"
          title="Sign in with Google"
          variant="outlined"
          color="grey"
          textColor="#302D37"
          startIcon={
            <svg
              className="registration__icon registration__google-icon"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                fill="#4285F4"
                d="M24 12.27c0-.79-.07-1.55-.2-2.27H12v4.3h6.72c-.29 1.4-1.1 2.58-2.31 3.38v2.82h3.74c2.19-2.02 3.45-5 3.45-8.23z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.12 0 5.73-1.04 7.64-2.82l-3.74-2.82c-1.04.7-2.37 1.12-3.9 1.12-3.01 0-5.56-2.03-6.47-4.77H1.67v2.91A12 12 0 0 0 12 24z"
              />
              <path
                fill="#FBBC05"
                d="M5.53 14.71a7.2 7.2 0 0 1 0-4.6V7.2H1.67a12 12 0 0 0 0 10.66l3.86-3.15z"
              />
              <path
                fill="#EA4335"
                d="M12 4.75c1.7 0 3.22.58 4.42 1.72l3.31-3.31C17.73 1.21 15.12 0 12 0A12 12 0 0 0 1.67 6.09l3.86 3.02C6.44 6.78 8.99 4.75 12 4.75z"
              />
            </svg>
          }
          size="small"
          fullWidth
          onClick={onGoogleSignIn}
          style={{
            height: "34px",
            padding: "0 12px",
            border: "1px solid #E6E4E9",
            borderRadius: "8px",
            backgroundColor: "#F5F5F5",
          }}
          textStyle={{ fontSize: "11px", fontWeight: 600 }}
        />
        <MButton
          className="registration__social-button"
          title="Sign in with Apple"
          variant="outlined"
          color="grey"
          textColor="#302D37"
          startIcon={
            <i
              className="registration__icon registration__apple-icon fa-brands fa-apple"
              aria-hidden="true"
            />
          }
          size="small"
          fullWidth
          onClick={onAppleSignIn}
          style={{
            height: "34px",
            padding: "0 12px",
            border: "1px solid #E6E4E9",
            borderRadius: "8px",
            backgroundColor: "#F5F5F5",
          }}
          textStyle={{ fontSize: "11px", fontWeight: 600 }}
        />
      </div>
      </>
      )}
    </>
  );
};

export default Registration;