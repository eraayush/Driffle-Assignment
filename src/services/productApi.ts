export const searchProducts = async (query: string) => {
  const res = await fetch(`/api/products?q=${query}`);
  return res.json();
};
