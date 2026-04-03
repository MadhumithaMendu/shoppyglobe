import { useFetchProducts } from "../hooks/useFetchProducts";
import ProductItem from "./ProductItem";

export default function ProductList() {
  const products = useFetchProducts();

  return (
    <div className="product-container">
      {products.map(product => (
        <ProductItem key={product.id} product={product} />
      ))}
    </div>
  );
}