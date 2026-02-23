import { Button, CircularProgress } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { uploadExcel } from "../../features/analytics/analyticsSlice";

export default function FileUpload() {

    const dispatch = useDispatch();

    const { uploadLoading } = useSelector(s => s.analytics);

    const handleChange = (e) => {

        const file = e.target.files[0];

        if (!file) return;

        const formData = new FormData();

        formData.append("file", file);

        console.log("UPLOAD DISPATCH");

        dispatch(uploadExcel(formData));

    };

    return (

        <Button
            variant="contained"
            component="label"
            disabled={uploadLoading}
        >

            {uploadLoading ? "Uploading..." : "Upload Excel"}

            <input hidden type="file" onChange={handleChange} />

            {uploadLoading && <CircularProgress size={20} />}

        </Button>

    );
}