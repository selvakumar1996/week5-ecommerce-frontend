import { useNavigate } from "react-router-dom";
import { useCart } from "../../store/CartContext";

// ProductCard shows basic product info
function ProductCard({ product }) {
  const navigate = useNavigate();
const { addToCart } = useCart();

  return (
    <div
      style={styles.card}
      onClick={() => navigate(`/product/${product.id}`)}
    >
      <img
        src={product.image}
        alt={product.title}
        style={styles.image}
      />

      <h3>{product.title}</h3>
      <p>₹ {product.price}</p>

      {/* Add to cart button (logic handled later with global state) */}
      <button
  style={styles.button}
  onClick={(e) => {
    e.stopPropagation(); // prevents navigation
    addToCart(product); // adds product to global cart
  }}
>
  Add to Cart
</button>

    </div>
  );
}

const styles = {
  card: {
    border: "1px solid #ddd",
    padding: "10px",
    borderRadius: "8px",
    width: "200px",
    textAlign: "center",
    cursor: "pointer"
  },
  image: {
    width: "100%",
    height: "150px",
    objectFit: "contain"
  },
  button: {
    marginTop: "8px",
    padding: "6px 10px",
    background: "black",
    color: "white",
    border: "none",
    cursor: "pointer"
  }
};

export default ProductCard;



