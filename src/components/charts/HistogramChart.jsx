import { BarChart, Bar, XAxis, YAxis } from "recharts";

export default function HistogramChart({ data }) {
    return (
        <BarChart width={500} height={300} data={data}>
            <XAxis dataKey="range" />
            <YAxis />
            <Bar dataKey="count" />
        </BarChart>
    );
}
