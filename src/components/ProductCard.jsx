import "./ProductCard.css";

function ProductCard({ product, onAddToCart }) {
    
  const { title, price, category, stock, thumbnail } = product;

  const inStock = stock > 0;

  return (
    <div className="product-card">
      <img src={thumbnail} alt={title} />

      <h3>{title}</h3>
      <p><strong>Category:</strong> {category}</p>
      <p><strong>Price:</strong> ₹{price}</p>

      <p
        style={{
          color: inStock ? "green" : "red",
          fontWeight: "bold"
        }}
      >
        {inStock ? "In Stock" : "Out of Stock"}
      </p>

      <button
        disabled={!inStock}
        onClick={() => onAddToCart(product)}
      >
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;
