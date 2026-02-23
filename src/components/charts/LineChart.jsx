import { LineChart, Line, XAxis, YAxis, Tooltip } from "recharts";

export default function CustomLineChart({ data }) {
    return (
        <LineChart width={500} height={300} data={data}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Line dataKey="value" />
        </LineChart>
    );
}
