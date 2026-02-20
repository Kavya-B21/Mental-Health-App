import React from "react";
import { theme } from "../../theme/theme";

export default function Card({ children, style = {} }) {
  const base = {
    background: theme.colors.card,
    padding: theme.spacing.lg,
    borderRadius: theme.radius.lg,
    border: `1px solid ${theme.colors.border}`,
    boxShadow: theme.shadow.card,
  };

  return <div style={{ ...base, ...style }}>{children}</div>;
}
