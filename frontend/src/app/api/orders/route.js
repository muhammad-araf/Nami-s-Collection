import { connectDB } from "@/lib/db";
import Order from "@/lib/models/Order";
import { products } from "@/lib/serverProducts";
import { json, readBody, authenticateUser, handleError } from "@/lib/apiAuth";

export const dynamic = "force-dynamic";

const productLookup = new Map(products.map((product) => [product.id, product]));

export const POST = async (request) => {
  const { user, response } = await authenticateUser(request);
  if (response) return response;

  try {
    await connectDB();
    const { items, shipping } = await readBody(request);
    if (!Array.isArray(items) || items.length === 0) {
      return json({ message: "Your cart is empty" }, 400);
    }

    const requiredShippingFields = ["fullName", "email", "phone", "address", "city", "postalCode"];
    if (!shipping || requiredShippingFields.some((field) =>
      typeof shipping[field] !== "string" || !shipping[field].trim()
    )) {
      return json({ message: "Please complete all delivery details" }, 400);
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(shipping.email)) {
      return json({ message: "Enter a valid email address" }, 400);
    }
    if (!/^\d{11}$/.test(shipping.phone)) {
      return json({ message: "Phone number must contain exactly 11 digits" }, 400);
    }

    const orderItems = [];
    for (const item of items) {
      if (!item || typeof item !== "object") {
        return json({ message: "One or more cart items are invalid" }, 400);
      }
      const product = productLookup.get(Number(item.productId));
      const quantity = Number(item.quantity);
      if (!product || !Number.isInteger(quantity) || quantity < 1 || quantity > 10) {
        return json({ message: "One or more cart items are invalid" }, 400);
      }
      orderItems.push({
        productId: product.id,
        name: product.name,
        category: product.category,
        image: product.image,
        price: product.price,
        quantity
      });
    }

    const total = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const order = await Order.create({ user: user._id, items: orderItems, shipping, total });
    return json({ message: "Order placed successfully", order }, 201);
  } catch (error) {
    return handleError(error);
  }
};
