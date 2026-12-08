import ProtectedRoute from "@/components/ProtectedRoute";
import OrderConfirmationClient from "./OrderConfirmationClient";

export const metadata = {
  title: "Order Confirmation",
  description: "Your Nami's Collection order confirmation."
};

export default function OrderConfirmationPage() {
  return (
    <ProtectedRoute>
      <OrderConfirmationClient />
    </ProtectedRoute>
  );
}
