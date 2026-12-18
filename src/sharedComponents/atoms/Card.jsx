const Card = ({
  children,
  className = "",
  style = {},
  padding = "32px",
  ...props
}) => {
  return (
    <div
      {...props}
      className={className}
      style={{
        boxSizing: "border-box",
        width: "100%",
        padding,
        border: "1px solid #E2E0E6",
        borderRadius: "20px",
        backgroundColor: "#FFFFFF",
        boxShadow: "0 4px 16px rgba(24, 23, 29, 0.08)",
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export default Card;