import { createTheme } from '@mui/material/styles';
import { colors, typography, spacing, shadows, borderRadius } from './tokens';

const baseTheme = createTheme({
  palette: {
    primary: { main: colors.primary[500] },
    secondary: { main: colors.secondary[500] },
    success: { main: colors.success.main },
    error: { main: colors.error.main },
    warning: { main: colors.warning.main },
    info: { main: colors.info.main },
    grey: colors.grey,
  },
  typography: {
    fontFamily: typography.fontFamily,
    fontSize: typography.fontSize,
    h1: typography.h1,
    h2: typography.h2,
    h3: typography.h3,
    body1: typography.body1,
    body2: typography.body2,
  },
  spacing: (factor: number) => `${spacing.unit * factor}px`,
  shape: {
    borderRadius: parseFloat(borderRadius.md) * 16,
  },
  shadows: shadows as any,
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: borderRadius.md,
          fontWeight: 500,
        },
      },
      defaultProps: {
        disableElevation: true,
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: borderRadius.lg,
          boxShadow: shadows[1],
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        size: 'small',
        variant: 'outlined',
        fullWidth: true,
      },
    },
  },
});

export const theme = createTheme({
  ...baseTheme,
  palette: {
    ...baseTheme.palette,
    mode: 'light',
    background: { default: colors.background.default, paper: colors.background.paper },
    text: { primary: colors.text.primary, secondary: colors.text.secondary },
  },
});

export const darkTheme = createTheme({
  ...baseTheme,
  palette: {
    ...baseTheme.palette,
    mode: 'dark',
    background: { default: colors.grey[900], paper: colors.grey[800] },
    text: { primary: colors.grey[100], secondary: colors.grey[300] },
  },
});

export default theme;
