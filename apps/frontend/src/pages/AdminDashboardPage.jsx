import RevenueChart from "../features/admin/RevenueChart";

export default function AdminDashboardPage() {
  return (
    <main className="mx-auto max-w-5xl space-y-4 p-6">
      <h1 className="text-2xl font-semibold">Admin Dashboard</h1>
      <RevenueChart />
    </main>
  );
}
