const API_URL = "https://dummyjson.com/products";

export const getProducts = async () => {
  try {
    const response = await fetch(`${API_URL}?limit=100`);

    if (!response.ok) {
      throw new Error("Products fetch failed");
    }

    const data = await response.json();

    return data.products;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const getProductById = async (id) => {
  try {
    const response = await fetch(`${API_URL}/${id}`);

    if (!response.ok) {
      throw new Error("Product fetch failed");
    }

    const data = await response.json();

    return data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};