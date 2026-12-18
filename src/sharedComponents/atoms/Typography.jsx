import { COLORS } from "../../constant/color";

const VARIANTS = {
  h1: {
    fontSize: "40px",
    lineHeight: "48px",
    fontWeight: 700,
  },
  h2: {
    fontSize: "32px",
    lineHeight: "40px",
    fontWeight: 700,
  },
  h3: {
    fontSize: "28px",
    lineHeight: "36px",
    fontWeight: 700,
  },
  h4: {
    fontSize: "24px",
    lineHeight: "32px",
    fontWeight: 700,
  },
  h5: {
    fontSize: "20px",
    lineHeight: "28px",
    fontWeight: 700,
  },
  h6: {
    fontSize: "18px",
    lineHeight: "24px",
    fontWeight: 700,
  },
  subtitle1: {
    fontSize: "16px",
    lineHeight: "24px",
    fontWeight: 600,
  },
  subtitle2: {
    fontSize: "14px",
    lineHeight: "20px",
    fontWeight: 600,
  },
  caption: {
    fontSize: "12px",
    lineHeight: "16px",
    fontWeight: 400,
  },
  body2: {
    fontSize: "14px",
    lineHeight: "20px",
    fontWeight: 400,
  },
  body1: {
    fontSize: "16px",
    lineHeight: "24px",
    fontWeight: 400,
  },
  overline: {
    fontSize: "12px",
    lineHeight: "16px",
    fontWeight: 600,
    textTransform: "uppercase",
  },
  subtitle: {
    fontSize: "24px",
    lineHeight: "32px",
    fontWeight: 700,
  },
};

const Typography = ({
  children,
  variant = "body1",
  color = "secondary",
  align = "left",
  className = "",
  style = {},
  numberOfLines,
  responsive = true,
  ...props
}) => {
  const variantStyle = VARIANTS[variant] || VARIANTS.body1;

  return (
    <>
      {/* Responsive Typography */}
      {responsive && (
        <style>
          {`
            @media (max-width: 768px) {
              .responsive-text-h5 {
                font-size: 22px !important;
                line-height: 30px !important;
              }

              .responsive-text-h6 {
                font-size: 18px !important;
                line-height: 26px !important;
              }

              .responsive-text-subtitle {
                font-size: 20px !important;
                line-height: 28px !important;
              }

              .responsive-text-body2 {
                font-size: 16px !important;
                line-height: 22px !important;
              }

              .responsive-text-body1 {
                font-size: 13px !important;
                line-height: 20px !important;
              }

              .responsive-text-caption {
                font-size: 11px !important;
                line-height: 16px !important;
              }
            }
          `}
        </style>
      )}

      <p
        className={`${className} responsive-text-${variant}`}
        style={{
          margin: 0,
          fontFamily: '"Inter", Arial, sans-serif',
          ...variantStyle,
          color: COLORS[color] || COLORS.secondary,
          textAlign: align,

          ...(numberOfLines && {
            overflow: "hidden",
            display: "-webkit-box",
            WebkitLineClamp: numberOfLines,
            WebkitBoxOrient: "vertical",
          }),

          ...style,
        }}
        {...props}
      >
        {children}
      </p>
    </>
  );
};

export default Typography;