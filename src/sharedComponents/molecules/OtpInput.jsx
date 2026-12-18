import { useRef, useEffect } from "react";

const OTPInput = ({
  length = 4,
  value = "",
  onChange,
  borderColor = "#7B2CBF",
  bgColor = "#FFFFFF",
  textColor = "#fff",
  label = "OTP",
  ariaLabel = "OTP digit",
  gap = "4px",
  inputStyle = {},
}) => {
  const inputRefs = useRef([]);

  useEffect(() => {
    if (!value.trim()) {
      inputRefs.current[0]?.focus();
    }
  }, [value]);

  const handleChange = (e, index) => {
    const digit = e.target.value.slice(-1);
    if (digit && !/^\d$/.test(digit)) return;

    const digits = value.padEnd(length, " ").slice(0, length).split("");
    digits[index] = digit || " ";
    onChange(digits.join(""));

    if (digit && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace") {
      const digits = value.padEnd(length, " ").slice(0, length).split("");
      if (digits[index] !== " ") {
        digits[index] = " ";
        onChange(digits.join(""));
      } else if (index > 0) {
        inputRefs.current[index - 1]?.focus();
        digits[index - 1] = " ";
        onChange(digits.join(""));
      }
    } else if (e.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === "ArrowRight" && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (event, index) => {
    const pastedDigits = event.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, length - index);
    if (!pastedDigits) return;

    event.preventDefault();
    const digits = value.padEnd(length, " ").slice(0, length).split("");
    pastedDigits.split("").forEach((digit, offset) => {
      digits[index + offset] = digit;
    });
    onChange(digits.join(""));
    inputRefs.current[Math.min(index + pastedDigits.length, length - 1)]?.focus();
  };

  return (
    <div style={{ width: "100%" }}>
      {label && (
        <label
          style={{
            display: "block",
            marginBottom: "6px",
            color: textColor,
            fontSize: "13px",
            fontWeight: "500",
          }}
        >
          {label}
        </label>
      )}

      {/* OTP Boxes */}
      <div
        style={{
          display: "flex",
          gap,
          width: "100%",
        }}
      >
        {Array.from({ length }).map((_, index) => (
          <input
            key={index}
            ref={(el) => (inputRefs.current[index] = el)}
            type="text"
            inputMode="numeric"
            maxLength={1}
            aria-label={`${ariaLabel} ${index + 1}`}
            value={value[index] && value[index] !== " " ? value[index] : ""}
            onChange={(e) => handleChange(e, index)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            onPaste={(e) => handlePaste(e, index)}
            style={{
              flex: 1,
              minWidth: "40px",
              maxWidth: "48px",
              height: "40px",
              textAlign: "center",
              borderRadius: "12px",
              border: `1px solid ${borderColor}`,
              background: bgColor,
              color: textColor,
              fontSize: "15px",
              outline: "none",
              boxSizing: "border-box",
              ...inputStyle,
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default OTPInput;