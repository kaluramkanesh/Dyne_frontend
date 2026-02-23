import {
    AppBar,
    Toolbar,
    Typography,
    Box,
    IconButton,
    InputBase,
    Avatar,
    Badge
} from "@mui/material";

import NotificationsIcon from "@mui/icons-material/Notifications";
import SearchIcon from "@mui/icons-material/Search";

export default function Navbar() {

    return (
        <AppBar
            position="fixed"
            elevation={0}
            sx={{
                background: "#ffffff",
                color: "#111827",
                borderBottom: "1px solid #e5e7eb"
            }}
        >
            <Toolbar sx={{ justifyContent: "space-between" }}>

                {/* LEFT SECTION */}
                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>

                    <Typography
                        variant="h6"
                        sx={{
                            fontWeight: 700,
                            letterSpacing: 0.5
                        }}
                    >
                        🚀 Product Analytics
                    </Typography>

                </Box>

                {/* CENTER SEARCH */}
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        background: "#f3f4f6",
                        px: 2,
                        py: 0.5,
                        borderRadius: 2,
                        width: { xs: "50%", md: "35%" }
                    }}
                >
                    <SearchIcon sx={{ color: "#6b7280", mr: 1 }} />
                    <InputBase
                        placeholder="Search dashboard..."
                        fullWidth
                        sx={{ fontSize: 14 }}
                    />
                </Box>

                {/* RIGHT SECTION */}
                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>

                    <IconButton>
                        <Badge badgeContent={4} color="error">
                            <NotificationsIcon />
                        </Badge>
                    </IconButton>

                    <Avatar
                        sx={{
                            width: 36,
                            height: 36,
                            background: "#111827",
                            fontSize: 14
                        }}
                    >
                        K
                    </Avatar>

                </Box>

            </Toolbar>
        </AppBar>
    );
}
