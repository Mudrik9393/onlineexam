
import { createTheme } from "@mui/material/styles";

const theme = createTheme({
    palette: {
        mode: "light",

        primary: {
            main: "#173B67",
            dark: "#102A4C",
            light: "#426B9A",
            contrastText: "#FFFFFF",
        },

        secondary: {
            main: "#2196F3",
            contrastText: "#FFFFFF",
        },

        background: {
            default: "#F4F6FA",
            paper: "#FFFFFF",
        },

        success: {
            main: "#2E7D32",
        },

        error: {
            main: "#D32F2F",
        },

        warning: {
            main: "#ED6C02",
        },

        text: {
            primary: "#1D2939",
            secondary: "#667085",
        },
    },

    typography: {
        fontFamily: [
            "Inter",
            "Roboto",
            "Arial",
            "sans-serif",
        ].join(","),

        h1: {
            fontWeight: 700,
        },

        h2: {
            fontWeight: 700,
        },

        h3: {
            fontWeight: 700,
        },

        h4: {
            fontWeight: 700,
        },

        h5: {
            fontWeight: 600,
        },

        h6: {
            fontWeight: 600,
        },

        button: {
            textTransform: "none",
            fontWeight: 600,
        },
    },

    shape: {
        borderRadius: 10,
    },

    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: 8,
                    padding: "9px 20px",
                },
            },
        },

        MuiCard: {
            styleOverrides: {
                root: {
                    borderRadius: 12,
                    boxShadow: "0px 2px 12px rgba(16, 24, 40, 0.06)",
                },
            },
        },

        MuiPaper: {
            styleOverrides: {
                root: {
                    backgroundImage: "none",
                },
            },
        },
    },
});

export default theme;
