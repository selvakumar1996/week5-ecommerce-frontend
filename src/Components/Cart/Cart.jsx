// Cart component
// Displays cart items and handles quantity changes

function Cart({ cartItems, onRemove, onIncrease, onDecrease }) {
  return (
    <div>
      <h2>Your Cart</h2>

      {/* Empty cart handling */}
      {cartItems.length === 0 && <p>Your cart is empty</p>}

      {/* Cart items */}
      {cartItems.map((item) => (
        <div key={item.id} style={styles.item}>
          <span>{item.title}</span>
          <span>₹ {item.price}</span>

          <div>
            <button onClick={() => onDecrease(item.id)}>-</button>
            <span style={styles.qty}>{item.quantity}</span>
            <button onClick={() => onIncrease(item.id)}>+</button>
          </div>

          <button onClick={() => onRemove(item.id)}>Remove</button>
        </div>
      ))}
    </div>
  );
}

const styles = {
  item: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "10px",
    gap: "10px"
  },
  qty: {
    margin: "0 10px"
  }
};

export default Cart;

