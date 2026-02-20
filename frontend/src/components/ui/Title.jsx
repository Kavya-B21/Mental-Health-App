import React from "react";
import { theme } from "../../theme/theme";

export default function Title({ children }) {
  return (
    <h2
      style={{
        color: theme.colors.primary,
        fontWeight: theme.fonts.title,
        marginBottom: theme.spacing.md,
      }}
    >
      {children}
    </h2>
  );
}
