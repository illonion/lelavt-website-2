import { createTheme } from "@mui/material/styles";

const line = "rgba(178, 229, 176, .28)";

export const theme = createTheme({
    palette: {
        mode: "dark",
        primary: { main: "#b2e5b0", contrastText: "#07141a" },
        text: { primary: "#eaf6ea", secondary: "#b4cdbf" },
        background: { paper: "#07141a" },
        divider: line,
    },
    typography: { fontFamily: "var(--font)" },
    shape: { borderRadius: 16 },
    components: {
        MuiOutlinedInput: {
            styleOverrides: {
                root: {
                    backgroundColor: "rgba(7, 20, 26, .4)",
                    "& .MuiOutlinedInput-notchedOutline": { borderColor: line },
                    "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "#7ff3ee" },
                },
            },
        },
        MuiMenu: {
            styleOverrides: {
                paper: { backgroundImage: "none", border: `1px solid ${line}` },
            },
        },
        MuiButton: {
            styleOverrides: {
                root: { borderRadius: 999, textTransform: "none", fontWeight: 800 },
            },
        },
    },
});