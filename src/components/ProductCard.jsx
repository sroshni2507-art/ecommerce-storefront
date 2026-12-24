import { Link } from "react-router-dom";
import { useCart } from "../context/useCart.js";

function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <article className="product-card">
      <Link
        to={`/product/${product.id}`}
        className="product-image"
      >
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
        />
      </Link>

      <div className="product-content">
        <p className="category">
          {product.category}
        </p>

        <Link
          to={`/product/${product.id}`}
          className="product-title"
        >
          {product.title}
        </Link>

        <p className="rating">
          ★ {product.rating?.rate ?? "N/A"}
          <span>
            ({product.rating?.count ?? 0} reviews)
          </span>
        </p>

        <div className="product-bottom">
          <h3>${product.price.toFixed(2)}</h3>

          <button
            className="btn btn-primary"
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;