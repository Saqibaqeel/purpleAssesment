import { useId, useState } from "react";

export const Input = ({
  label,
  placeholder = "",
  value,
  defaultValue = "",
  onChange,
  type = "text",
  error,
  helperText,
  disabled = false,
  required = false,
  fullWidth = true,
  flex = "1 1 0%",
  startIcon,
  endIcon,
  className = "",
  style = {},
  inputContainerStyle = {},
  inputStyle = {},
  id,
  name,
  ...props
}) => {
  const generatedId = useId();
  const inputId = id || generatedId;
  const messageId = `${inputId}-message`;
  const [focused, setFocused] = useState(false);
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue);
  const isControlled = value !== undefined;
  const inputValue = isControlled ? value : uncontrolledValue;
  const hasError = Boolean(error);
  const message = typeof error === "string" ? error : helperText;

  const handleChange = (event) => {
    if (!isControlled) setUncontrolledValue(event.target.value);
    onChange?.(event);
  };

  const borderColor = error ? "#D83933" : focused ? "#580B7B" : "#E5E7EB";

  return (
    <div
      className={className}
      style={{
        width: fullWidth ? "100%" : "auto",
        minWidth: 0,
        flex,
        ...style,
      }}
    >
      {label && (
        <label
          htmlFor={inputId}
          style={{
            display: "block",
            marginBottom: "6px",
            color: "#18171D",
            fontSize: "14px",
            fontWeight: 500,
          }}
        >
          {label}
        </label>
      )}

      <div
        style={{
          display: "flex",
          alignItems: "center",
          height: "56px",
          width: "100%",
          border: `1px solid ${borderColor}`,
          borderRadius: "12px",
          backgroundColor: "#FFFFFF",
          boxShadow: focused ? "0 0 0 3px rgba(88, 11, 123, 0.08)" : "none",
          transition: "border-color 160ms ease, box-shadow 160ms ease",
          opacity: disabled ? 0.55 : 1,
          ...inputContainerStyle,
        }}
      >
        {startIcon && (
          <span
            aria-hidden="true"
            style={{ display: "flex", marginLeft: "16px", flexShrink: 0 }}
          >
            {startIcon}
          </span>
        )}

        <input
          {...props}
          id={inputId}
          name={name}
          type={type}
          value={inputValue}
          placeholder={placeholder}
          required={required}
          disabled={disabled}
          aria-invalid={hasError || undefined}
          aria-describedby={message ? messageId : undefined}
          onChange={handleChange}
          onFocus={(event) => {
            setFocused(true);
            props.onFocus?.(event);
          }}
          onBlur={(event) => {
            setFocused(false);
            props.onBlur?.(event);
          }}
          style={{
            width: "100%",
            height: "100%",
            minWidth: 0,
            border: "none",
            outline: "none",
            background: "transparent",
            color: "#18171D",
            fontFamily: '"Inter", Arial, sans-serif',
            fontSize: "14px",
            lineHeight: "20px",
            padding: "0 16px",
            ...inputStyle,
          }}
        />

        {endIcon && (
          <span
            aria-hidden="true"
            style={{ display: "flex", marginRight: "16px", flexShrink: 0 }}
          >
            {endIcon}
          </span>
        )}
      </div>

      {message && (
        <p
          id={messageId}
          style={{
            margin: "6px 0 0",
            color: hasError ? "#D83933" : "#6B7280",
            fontSize: "12px",
            lineHeight: "16px",
          }}
        >
          {message}
        </p>
      )}
    </div>
  );
};

export default Input;
