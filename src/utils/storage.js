
export const loadCartFromStorage = () => {
  try {
    const cart = localStorage.getItem("ecommerce_cart");
    return cart ? JSON.parse(cart) : null;
  } catch (error) {
    console.error("Error loading cart from storage:", error);
    return null;
  }
};

export const saveCartToStorage = (cart) => {
  try {
    localStorage.setItem("ecommerce_cart", JSON.stringify(cart));
  } catch (error) {
    console.error("Error saving cart to storage:", error);
  }
};

export const loadAuthFromStorage = () => {
  try {
    const auth = localStorage.getItem("ecommerce_auth");
    return auth ? JSON.parse(auth) : null;
  } catch (error) {
    console.error("Error loading auth from storage:", error);
    return null;
  }
};

export const saveAuthToStorage = (auth) => {
  try {
    localStorage.setItem("ecommerce_auth", JSON.stringify(auth));
  } catch (error) {
    console.error("Error saving auth to storage:", error);
  }
};

export const loadProductsFromStorage = () => {
  try {
    const products = localStorage.getItem("ecommerce_products");
    return products ? JSON.parse(products) : null;
  } catch (error) {
    console.error("Error loading products from storage:", error);
    return null;
  }
};

export const saveProductsToStorage = (products) => {
  try {
    localStorage.setItem("ecommerce_products", JSON.stringify(products));
  } catch (error) {
    console.error("Error saving products to storage:", error);
  }
};
