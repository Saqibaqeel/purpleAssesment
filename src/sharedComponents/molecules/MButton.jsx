// src/components/RButton/index.jsx

import { COLORS } from "../../constant/color";

// ==========================================
// COLORS
// ==========================================
const BUTTON_COLORS = {
  primary: '#1E1E1E',
  secondary: "#4D4D4D",
  info: "#580B7B",
  success: COLORS.success,
  error: "#FF9228",
  warning: COLORS.warning,
  grey: COLORS.gray,
  white: COLORS.secondary,
  red: "#BC1414",
};

// ==========================================
// COMPONENT
// ==========================================
const MButton = ({
  title,
  variant = "contained", // contained | outlined | text | icon
  color = "primary",
  disabled = false,
  loading = false,
  fullWidth = false,
  startIcon,
  endIcon,
  onClick,
  style = {},
  className = "",
  textStyle = {},
  textClassName = "",
  textColor="#FFFFFF",
  fontWeight = 200,
  size = "medium",
  type = "button",
}) => {
  const sizeStyles = {
    small: {
      height: "36px",
      padding: "0 16px",
      fontSize: "14px",
      lineHeight: "20px",
    },
    medium: {
      height: "48px",
      padding: "0 24px",
      fontSize: "16px",
      lineHeight: "24px",
    },
    large: {
      height: "56px",
      padding: "0 28px",
      fontSize: "16px",
      lineHeight: "24px",
    },
  };

  const selectedSize = sizeStyles[size] || sizeStyles.medium;

  // ==========================================
  // BACKGROUND COLOR
  // ==========================================
  const getBackgroundColor = () => {
    switch (color) {
      case "secondary":
        return BUTTON_COLORS.secondary;

      case "success":
        return BUTTON_COLORS.success;

      case "error":
        return BUTTON_COLORS.error;

      case "white":
        return BUTTON_COLORS.white;

      case "red":
        return BUTTON_COLORS.red;
       case "grey":
        return BUTTON_COLORS.grey;
      case "info":
        return BUTTON_COLORS.info;

      default:
        return BUTTON_COLORS.primary;
    }
  };

  const backgroundColor =
    variant === "contained"
      ? getBackgroundColor()
      : "transparent";

  const defaultTextColor =
    variant === "contained"
      ? [BUTTON_COLORS.white, BUTTON_COLORS.grey].includes(backgroundColor)
        ? BUTTON_COLORS.primary
        : BUTTON_COLORS.white
      : getBackgroundColor();

  const finalTextColor =
    textColor || defaultTextColor;

  // ==========================================
  // VARIANT STYLE
  // ==========================================
  const variantStyle = (() => {
    switch (variant) {
      case "outlined":
        return {
          background: "transparent",
          border: `1px solid ${getBackgroundColor()}`,
        };

      case "text":
        return {
          background: "transparent",
          border: "none",
        };

      case "icon":
        return {
          background: "transparent",
          width: "40px",
          height: "40px",
          padding: 0,
        };

      default:
        return {
          background: backgroundColor,
          border: "none",
        };
    }
  })();

  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={
        disabled || loading
          ? undefined
          : onClick
      }
      className={className}
      style={{
        height: selectedSize.height,
        padding:
          variant === "icon"
            ? 0
            : selectedSize.padding,

        borderRadius: style.borderRadius || "8px",
        cursor:
          disabled || loading
            ? "not-allowed"
            : "pointer",

        display: "flex",
        alignItems: "center",
        justifyContent: "center",

        opacity: disabled ? 0.5 : 1,

        width: fullWidth ? "100%" : "auto",

        transition: "0.2s",

        gap: "8px",
        fontFamily: '"Inter", Arial, sans-serif',

        ...variantStyle,
        ...style,
      }}
    >
      {/* ==========================================
          LOADING
      ========================================== */}
      {loading ? (
        <span
          style={{
            color: finalTextColor,
            fontFamily: '"Inter", Arial, sans-serif',
            fontSize: selectedSize.fontSize,
            lineHeight: selectedSize.lineHeight,
            fontWeight,
          }}
        >
          Loading...
        </span>
      ) : (
        <>
          {startIcon}

          {variant !== "icon" && title && (
            <span
              className={textClassName}
              style={{
                color: finalTextColor,
                fontFamily: '"Inter", Arial, sans-serif',
                fontSize: selectedSize.fontSize,
                lineHeight: selectedSize.lineHeight,
                fontWeight,
                whiteSpace: "nowrap",
                color: textColor,
                ...textStyle,
              }}
            >
              {title}
            </span>
          )}

          {endIcon}
        </>
      )}
    </button>
  );
};

export default MButton;