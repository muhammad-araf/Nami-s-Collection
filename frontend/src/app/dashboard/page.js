import UserRoute from "@/components/UserRoute";
import UserDashboardClient from "./UserDashboardClient";

export const metadata = {
  title: "My Account",
  description: "Your Nami's Collection account dashboard."
};

export default function DashboardPage() {
  return (
    <UserRoute>
      <UserDashboardClient />
    </UserRoute>
  );
}
