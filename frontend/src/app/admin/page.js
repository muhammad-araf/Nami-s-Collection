import AdminRoute from "@/components/AdminRoute";
import AdminDashboardClient from "./AdminDashboardClient";

export const metadata = {
  title: "Admin Dashboard",
  description: "Nami's Collection admin dashboard."
};

export default function AdminPage() {
  return (
    <AdminRoute>
      <AdminDashboardClient />
    </AdminRoute>
  );
}
