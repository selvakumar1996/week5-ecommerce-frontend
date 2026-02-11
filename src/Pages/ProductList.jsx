import { useState } from "react";
import products from "../utils/products";
import ProductCard from "../Components/ProductCard/ProductCard";
import SearchBar from "../Components/common/SearchBar";

function ProductList() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <h1>Products</h1>

      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

      {searchTerm && (
        <ul style={styles.suggestions}>
          {filteredProducts.map((product) => (
            <li
              key={product.id}
              style={styles.suggestionItem}
              onClick={() => setSearchTerm(product.title)}
            >
              {product.title}
            </li>
          ))}
        </ul>
      )}

      <div style={styles.grid}>
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}

        {filteredProducts.length === 0 && <p>No products found</p>}
      </div>
    </div>
  );
}

const styles = {
  grid: {
    display: "flex",
    gap: "20px",
    flexWrap: "wrap"
  },
  suggestions: {
    listStyle: "none",
    padding: 0,
    marginBottom: "20px",
    width: "300px",
    border: "1px solid #ccc",
    background: "#fff"
  },
  suggestionItem: {
    padding: "8px",
    cursor: "pointer"
  }
};

export default ProductList;

