import { useParams } from "react-router-dom";
import products from "../utils/products";

function ProductDetail() {
  const { id } = useParams();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return <h2>Product not found</h2>;
  }

  return (
    <div>
      <h1>{product.title}</h1>
      <img src={product.image} alt={product.title} width="300" />
      <p>Price: ₹ {product.price}</p>
      <p>This is a detailed description of the product.</p>
    </div>
  );
}

export default ProductDetail;

