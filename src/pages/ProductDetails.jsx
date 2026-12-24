import { useEffect, useState } from "react";
import {
  Link,
  useParams
} from "react-router-dom";

import { getProductById } from "../services/api";
import { useCart } from "../context/useCart.js";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { addToCart } = useCart();

  useEffect(() => {
    const loadProduct = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getProductById(id);

        if (!data || !data.id) {
          throw new Error("Product not found");
        }

        setProduct(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [id]);

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return <ErrorMessage message={error} />;
  }

  return (
    <main className="container">
      <Link to="/" className="back-link">
        ← Back to Products
      </Link>

      <div className="details">
        <div className="details-image">
          <img
            src={product.image}
            alt={product.title}
          />
        </div>

        <div className="details-content">
          <p className="category">
            {product.category}
          </p>

          <h1>{product.title}</h1>

          <p className="rating">
            ★ {product.rating?.rate ?? "N/A"}
            <span>
              ({product.rating?.count ?? 0} reviews)
            </span>
          </p>

          <h2>${product.price.toFixed(2)}</h2>

          <p className="description">
            {product.description}
          </p>

          <button
            className="btn btn-primary details-button"
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </main>
  );
}

export default ProductDetails;