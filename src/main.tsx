
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { ThemeProvider, CssBaseline } from "@mui/material";
import { SnackbarProvider } from "notistack";

import App from "./App";
import theme from "./theme/theme";

import "./index.css";

ReactDOM.createRoot(
    document.getElementById("root")!
).render(
    <React.StrictMode>
        <ThemeProvider theme={theme}>
            <CssBaseline />

            <SnackbarProvider
                maxSnack={3}
                autoHideDuration={3000}
                anchorOrigin={{
                    vertical: "top",
                    horizontal: "right",
                }}
            >
                <BrowserRouter>
                    <App />
                </BrowserRouter>
            </SnackbarProvider>

        </ThemeProvider>
    </React.StrictMode>
);
