import {
    Box,
    Grid,
    TextField,
    Select,
    MenuItem,
    CircularProgress,
    Pagination,
    Stack,
    Typography
} from "@mui/material";

import { useDispatch, useSelector } from "react-redux";
import { useEffect, useMemo, useState } from "react";

import { getProducts } from "../features/analytics/analyticsSlice";

import ProductTable from "../components/common/ProductTable";
import CustomBarChart from "../components/charts/BarChart";
import HistogramChart from "../components/charts/HistogramChart";

import {
    getProductsPerCategory,
    getTopReviewed,
    getDiscountHistogram,
    getCategoryAvgRating
} from "../utils/chartHelpers";


export default function Dashboard() {

    const dispatch = useDispatch();

    const { data = [], loading, pagination } =
        useSelector(s => s.analytics);

    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("all");
    const [rating, setRating] = useState("all");
    const [page, setPage] = useState(1);

    // 🔥 Fetch products with pagination
    useEffect(() => {
        dispatch(getProducts({ page, limit: 100 }));
    }, [page, dispatch]);

    // 🔥 Filter logic (SAFE)
    const filtered = useMemo(() => {

        return data.filter(p => {

            const name = p?.name || "";
            const cat = p?.category || "";
            const rate = Number(p?.rating || 0);

            const matchSearch =
                name.toLowerCase().includes(search.toLowerCase());

            const matchCategory =
                category === "all" || cat.includes(category);

            const matchRating =
                rating === "all" || rate >= Number(rating);

            return matchSearch && matchCategory && matchRating;

        });

    }, [data, search, category, rating]);


    // 🔥 Chart Data
    const categoryChart = getProductsPerCategory(filtered);
    const topReviewed = getTopReviewed(filtered);
    const discountHistogram = getDiscountHistogram(filtered);
    const avgRatingChart = getCategoryAvgRating(filtered);

    if (loading)
        return (
            <Box sx={{ display: "flex", justifyContent: "center", mt: 5 }}>
                <CircularProgress />
            </Box>
        );

    return (

        <Box sx={{ p: 3 }}>

            {/* FILTER SECTION */}

            <Grid container spacing={2}>

                <Grid item xs={12} md={4}>
                    <TextField
                        label="Search Product"
                        fullWidth
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                    />
                </Grid>

                <Grid item xs={12} md={4}>
                    <Select
                        fullWidth
                        value={category}
                        onChange={e => setCategory(e.target.value)}
                    >
                        <MenuItem value="all">All Categories</MenuItem>
                        <MenuItem value="Home&Kitchen">
                            Home & Kitchen
                        </MenuItem>
                    </Select>
                </Grid>

                <Grid item xs={12} md={4}>
                    <Select
                        fullWidth
                        value={rating}
                        onChange={e => setRating(e.target.value)}
                    >
                        <MenuItem value="all">All Ratings</MenuItem>
                        <MenuItem value="4">4+</MenuItem>
                        <MenuItem value="3">3+</MenuItem>
                    </Select>
                </Grid>

            </Grid>


            {/* TABLE */}

            <Box sx={{ mt: 3 }}>
                <ProductTable rows={filtered} />
            </Box>


            {/* ✅ PROFESSIONAL PAGINATION */}

            <Stack
                spacing={2}
                alignItems="center"
                sx={{ mt: 4 }}
            >

                <Typography variant="body2" color="text.secondary">
                    Page {pagination?.page || 1} of {pagination?.totalPages || 1}
                </Typography>

                <Pagination
                    count={pagination?.totalPages || 1}
                    page={page}
                    color="primary"
                    shape="rounded"
                    size="large"
                    onChange={(e, value) => setPage(value)}
                    sx={{
                        "& .MuiPaginationItem-root": {
                            fontWeight: 600
                        }
                    }}
                />

            </Stack>


            {/* CHARTS */}

            <Grid container spacing={3} sx={{ mt: 3 }}>

                <Grid item xs={12} md={6}>
                    <CustomBarChart data={categoryChart} />
                </Grid>

                <Grid item xs={12} md={6}>
                    <CustomBarChart data={topReviewed} />
                </Grid>

                <Grid item xs={12} md={6}>
                    <HistogramChart data={discountHistogram} />
                </Grid>

                <Grid item xs={12} md={6}>
                    <CustomBarChart data={avgRatingChart} />
                </Grid>

            </Grid>

        </Box>

    );
}
