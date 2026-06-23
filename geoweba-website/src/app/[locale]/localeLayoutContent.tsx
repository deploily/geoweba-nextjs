"use client"
import { ReactNode } from "react";
import { Box, ThemeProvider } from "@mui/material";
import { Footer, Navbar } from "./page";
import { createTheme } from "@mui/material/styles";


const TEAL = "#1a6b5a";
const TEAL_DARK = "#145047";
const GOLD = "#c8a84b";

const theme = createTheme({
    palette: {
        primary: { main: TEAL, dark: TEAL_DARK },
        secondary: { main: GOLD },
        background: { default: "#ffffff" },
        text: { primary: "#1a1a1a", secondary: "#555" },
    },
    typography: {
        fontFamily: "'DM Sans', Arial, sans-serif",
        h1: { fontWeight: 700 },
        h2: { fontWeight: 700 },
        h3: { fontWeight: 600 },
        button: { textTransform: "none", fontWeight: 600 },
    },
    components: {
        MuiAppBar: {
            styleOverrides: {
                root: { backgroundColor: TEAL, boxShadow: "none" },
            },
        },
    },
});


export default function LocaleLayoutContent({
    children,
    locale,
}: {
    children: ReactNode;
    locale: string;
}) {
    return (
        <ThemeProvider theme={theme}>
            <Box dir={locale === "ar" ? "rtl" : "ltr"}>
                <Navbar />
                {children}
                <Footer />
            </Box>
        </ThemeProvider>
    );
}
