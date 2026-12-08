import ProtectedRoute from "@/components/ProtectedRoute";
import ProfileClient from "./ProfileClient";

export const metadata = {
  title: "My Profile",
  description: "Your Nami's Collection profile settings."
};

export default function ProfilePage() {
  return (
    <ProtectedRoute>
      <ProfileClient />
    </ProtectedRoute>
  );
}
