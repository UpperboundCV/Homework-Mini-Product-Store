import ProductsLayout from "../components/ProductsLayout";
import Products from "../pages/Products";
import ProductsDetail from "../pages/ProductsDetail";
import { getProducts, getProductById } from "../api/posts";

export const productRoutes = {
  path: "/products",
  element: <ProductsLayout />,
  children: [
    {
      index: true,
      element: <Products />,
      loader: getProducts,
    },
    {
      path: ":id",
      element: <ProductsDetail />,
      loader: getProductById,
    },
  ],
};
