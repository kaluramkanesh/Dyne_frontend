import { Box, Toolbar } from "@mui/material";

import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import Footer from "./Footer";

const drawerWidth = 240;

export default function MainLayout({ children }) {

    return (

        <Box sx={{ display: "flex", background: "#f9fafb" }}>

            <Navbar />

            <Sidebar />

            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    p: 3,
                    marginLeft: `${drawerWidth}px`
                }}
            >

                <Toolbar />

                {children}

                <Footer />

            </Box>

        </Box>

    );

}
