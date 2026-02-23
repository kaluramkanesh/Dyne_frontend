import {
    Box,
    Grid,
    TextField,
    Select,
    MenuItem,
    CircularProgress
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

    const { data, loading } = useSelector(s => s.analytics);

    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("all");
    const [rating, setRating] = useState("all");

    useEffect(() => {
        dispatch(getProducts());
    }, []);

    // FILTER LOGIC (EXACT REQUIREMENT)

    const filtered = useMemo(() => {

        return data.filter(p => {

            const matchSearch =
                p.name.toLowerCase().includes(search.toLowerCase());

            const matchCategory =
                category === "all" || p.category.includes(category);

            const matchRating =
                rating === "all" || Number(p.rating) >= Number(rating);

            return matchSearch && matchCategory && matchRating;

        });

    }, [data, search, category, rating]);

    // CHART DATA

    const categoryChart = getProductsPerCategory(filtered);
    const topReviewed = getTopReviewed(filtered);
    const discountHistogram = getDiscountHistogram(filtered);
    const avgRatingChart = getCategoryAvgRating(filtered);

    if (loading)
        return <CircularProgress />;

    return (

        <Box sx={{ p: 3 }}>

            {/* FILTERS */}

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
                        <MenuItem value="Home&Kitchen">Home & Kitchen</MenuItem>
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
