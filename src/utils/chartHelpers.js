
// PRODUCTS PER CATEGORY

export const getProductsPerCategory = (products) => {

    const map = {};

    products.forEach(p => {

        const category = p.category.split("|")[0];

        map[category] = (map[category] || 0) + 1;

    });

    return Object.entries(map).map(([name, value]) => ({
        name,
        value
    }));

};



// TOP REVIEWED PRODUCTS

export const getTopReviewed = (products) => {

    return [...products]
        .sort((a, b) => b.rating_count - a.rating_count)
        .slice(0, 5)
        .map(p => ({
            name: p.name.slice(0, 20),
            value: p.rating_count
        }));

};



// DISCOUNT HISTOGRAM

export const getDiscountHistogram = (products) => {

    const buckets = {
        "0-10": 0,
        "10-20": 0,
        "20-30": 0,
        "30+": 0
    };

    products.forEach(p => {

        const discount = Number(p.discount_percentage) * 100;

        if (discount <= 10) buckets["0-10"]++;
        else if (discount <= 20) buckets["10-20"]++;
        else if (discount <= 30) buckets["20-30"]++;
        else buckets["30+"]++;

    });

    return Object.entries(buckets).map(([range, count]) => ({
        range,
        count
    }));

};



// CATEGORY AVG RATING

export const getCategoryAvgRating = (products) => {

    const map = {};

    products.forEach(p => {

        const category = p.category.split("|")[0];

        if (!map[category]) {
            map[category] = { total: 0, count: 0 };
        }

        map[category].total += Number(p.rating);
        map[category].count++;

    });

    return Object.entries(map).map(([name, val]) => ({
        name,
        value: (val.total / val.count).toFixed(2)
    }));

};
