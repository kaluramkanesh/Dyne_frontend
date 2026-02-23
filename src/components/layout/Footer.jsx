import { Box, Typography } from "@mui/material";

export default function Footer() {

    return (
        <Box sx={{
            mt: 6,
            py: 2,
            textAlign: "center",
            borderTop: "1px solid #eee"
        }}>
            <Typography variant="body2">
                © 2026 Analytics Dashboard
            </Typography>
        </Box>
    )
}
