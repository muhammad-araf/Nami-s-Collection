// Carries the just-placed order from Checkout to Order Confirmation during
// client-side navigation (mirrors the old React Router location state:
// a page refresh clears it, exactly like before).
let lastOrder = null;

export const setLastOrder = (order) => { lastOrder = order; };
export const getLastOrder = () => lastOrder;
