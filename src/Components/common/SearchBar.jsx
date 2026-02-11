function SearchBar({ searchTerm, setSearchTerm }) {
  return (
    <input
      type="text"
      placeholder="Search products..."
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
      style={styles.input}
    />
  );
}

const styles = {
  input: {
    padding: "10px",
    width: "300px",
    marginBottom: "20px",
    fontSize: "16px"
  }
};

export default SearchBar;
