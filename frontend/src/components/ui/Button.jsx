import React from "react";
import { theme } from "../../theme/theme";

export default function Button({
  children,
  variant = "primary",
  onClick,
}) {
  const styles = {
    padding: "14px 36px",
    borderRadius: 30,
    border:
      variant === "secondary"
        ? `2px solid ${theme.colors.primary}`
        : "none",

    background:
      variant === "secondary"
        ? "transparent"
        : theme.gradients.main,

    color:
      variant === "secondary"
        ? theme.colors.textPrimary
        : "#fff",

    fontWeight: theme.fonts.bold,
    cursor: "pointer",

    boxShadow:
      variant === "primary"
        ? theme.shadow.button
        : "none",
  };

  return (
    <button style={styles} onClick={onClick}>
      {children}
    </button>
  );
}
