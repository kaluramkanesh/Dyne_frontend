import { Card, CardContent, Typography, Grid } from "@mui/material";

export default function KPICards({ products }) {

    const total = products.length;

    const avgRating =
        (products.reduce((a, b) => a + Number(b.rating), 0) / total || 0).toFixed(2);

    return (

        <Grid container spacing={2}>

            <Grid item xs={12} md={4}>
                <Card>
                    <CardContent>
                        <Typography>Total Products</Typography>
                        <Typography variant="h5">{total}</Typography>
                    </CardContent>
                </Card>
            </Grid>

            <Grid item xs={12} md={4}>
                <Card>
                    <CardContent>
                        <Typography>Average Rating</Typography>
                        <Typography variant="h5">{avgRating}</Typography>
                    </CardContent>
                </Card>
            </Grid>

        </Grid>

    )
}
