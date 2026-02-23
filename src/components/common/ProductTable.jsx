import { DataGrid } from "@mui/x-data-grid";

export default function ProductTable({ rows }) {

    const columns = [

        { field: "name", headerName: "Product", flex: 1 },
        { field: "category", headerName: "Category", flex: 1 },
        { field: "rating", headerName: "Rating" },
        { field: "discount_percentage", headerName: "Discount" }

    ];

    return (

        <div style={{ height: 400 }}>

            <DataGrid
                rows={rows}
                columns={columns}
                pageSizeOptions={[10]}
                pagination
            />

        </div>

    );

}
