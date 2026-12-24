import { useEffect, useState } from "react";
import {
  getProducts,
  getCategories
} from "../services/api";

import ProductCard from "../components/ProductCard";
import SearchFilter from "../components/SearchFilter";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("default");

  const loadProducts = async () => {
    try {
      setLoading(true);
      setError("");

      const [productData, categoryData] =
        await Promise.all([
          getProducts(),
          getCategories()
        ]);

      setProducts(productData);
      setCategories(categoryData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let ignore = false;

    Promise.all([getProducts(), getCategories()])
      .then(([productData, categoryData]) => {
        if (!ignore) {
          setProducts(productData);
          setCategories(categoryData);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (!ignore) {
          setError(err.message);
          setLoading(false);
        }
      });

    return () => {
      ignore = true;
    };
  }, []);

  let filteredProducts = products.filter((product) => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "all" ||
      product.category === category;

    return matchesSearch && matchesCategory;
  });

  if (sort === "low") {
    filteredProducts = [...filteredProducts].sort(
      (a, b) => a.price - b.price
    );
  }

  if (sort === "high") {
    filteredProducts = [...filteredProducts].sort(
      (a, b) => b.price - a.price
    );
  }

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return (
      <ErrorMessage
        message={error}
        onRetry={loadProducts}
      />
    );
  }

  return (
    <main className="container">
      <section className="hero">
        <p className="hero-label">
          DISCOVER YOUR FAVORITES
        </p>

        <h1>Everything you need, in one place.</h1>

        <p>
          Explore quality products and enjoy a simple
          shopping experience.
        </p>
      </section>

      <section className="shop-section">
        <div className="section-heading">
          <h2>Our Products</h2>

          <p>{filteredProducts.length} products found</p>
        </div>

        <SearchFilter
          search={search}
          setSearch={setSearch}
          category={category}
          setCategory={setCategory}
          sort={sort}
          setSort={setSort}
          categories={categories}
        />

        {filteredProducts.length === 0 ? (
          <div className="state-container">
            <h3>No products found</h3>
            <p>Try another search or category.</p>
          </div>
        ) : (
          <div className="product-grid">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default Home;