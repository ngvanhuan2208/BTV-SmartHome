import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { name: "Mon", revenue: 120 },
  { name: "Tue", revenue: 200 },
  { name: "Wed", revenue: 170 }
];

export default function RevenueChart() {
  return (
    <div className="h-64 rounded-xl bg-white p-4 shadow">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="revenue" fill="#2563eb" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
