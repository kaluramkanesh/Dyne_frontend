import {
    Drawer,
    Toolbar,
    List,
    ListItemButton,
    ListItemText
} from "@mui/material";

import { useDispatch, useSelector } from "react-redux";
import { uploadExcel } from "../../features/analytics/analyticsSlice";

const drawerWidth = 240;

export default function Sidebar() {

    const dispatch = useDispatch();
    const { uploadLoading } = useSelector(s => s.analytics);

    const handleFileChange = (e) => {

        const file = e.target.files[0];
        if (!file) return;

        const formData = new FormData();
        formData.append("file", file);

        dispatch(uploadExcel(formData));
    };

    return (
        <Drawer
            variant="permanent"
            sx={{
                width: drawerWidth,
                "& .MuiDrawer-paper": {
                    width: drawerWidth,
                    background: "#111827",
                    color: "#fff"
                }
            }}
        >
            <Toolbar />

            <List>

                <ListItemButton>
                    <ListItemText primary="Dashboard" />
                </ListItemButton>

                {/* Upload Button FIXED */}
                <ListItemButton component="label" disabled={uploadLoading}>

                    <ListItemText
                        primary={uploadLoading ? "Uploading..." : "Upload Data"}
                    />

                    <input
                        hidden
                        type="file"
                        accept=".xlsx,.xls,.csv"
                        onChange={handleFileChange}
                    />

                </ListItemButton>

                <ListItemButton>
                    <ListItemText primary="Analytics" />
                </ListItemButton>

            </List>

        </Drawer>
    );
}