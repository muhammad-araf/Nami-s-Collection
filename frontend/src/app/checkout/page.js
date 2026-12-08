import ProtectedRoute from "@/components/ProtectedRoute";
import CheckoutClient from "./CheckoutClient";

export const metadata = {
  title: "Checkout",
  description: "Delivery and cash-on-delivery checkout at Nami's Collection."
};

export default function CheckoutPage() {
  return (
    <ProtectedRoute>
      <CheckoutClient />
    </ProtectedRoute>
  );
}
