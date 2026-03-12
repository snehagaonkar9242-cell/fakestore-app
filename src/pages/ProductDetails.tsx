import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { Product } from "../types/Product";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data))
      .catch((err) => console.error(err));
  }, [id]);

  const addToBag = () => {
    if (!product) return;
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert(`${product.title} added to bag!`);
  };

  if (!product) return <h2 style={{ padding: "40px" }}>Loading...</h2>;

  return (
    <div
      style={{
        display: "flex",
        gap: "60px",
        padding: "50px",
        alignItems: "center",
        justifyContent: "center",
        flexWrap: "wrap",
        backgroundColor: "white", // ✅ full white background
        minHeight: "100vh",
      }}
    >
      {/* Product Image */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flex: "1",
        }}
      >
        <img
  src={product.image}
  alt={product.title}
  style={{
    width: "300px",   // fixed medium width
    height: "300px",  // fixed medium height
    objectFit: "contain",
    borderRadius: "40px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.4)",
    marginBottom: "20px",
  }}
/>
      </div>

      {/* Product Details */}
      <div style={{ maxWidth: "500px", flex: "2" }}>
        <h3>Brand Name</h3>
        <p>{product.title}</p>

        <h3 style={{ marginTop: "10px" }}>Category</h3>
        <p>{product.category}</p>

        <h3 style={{ marginTop: "10px" }}>Price</h3>
        <p style={{ color: "#ff3f6c", fontWeight: "bold" }}>₹ {product.price}</p>

        <h3 style={{ marginTop: "10px" }}>Description</h3>
        <p style={{ lineHeight: "1.6" }}>{product.description}</p>

        {/* Buttons Side by Side */}
        <div style={{ display: "flex", gap: "15px", marginTop: "25px" }}>
          {/* Add to Bag Button */}
          <button
            onClick={addToBag}
            style={{
              padding: "12px 25px",
              backgroundColor: "#ff3f6c",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "bold",
              boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
              transition: "all 0.2s",
            }}
            onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#e32f5c")}
            onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#ff3f6c")}
          >
            Add to Bag
          </button>

          {/* Back Button */}
          <button
            onClick={() => navigate(-1)}
            style={{
              padding: "12px 25px",
              backgroundColor: "skyblue",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "bold",
              boxShadow: "10 4px 10px rgba(0,0,0,0.3)",
              transition: "all 0.2s",
            }}
           
          >
            ← Back
          </button>
        </div>
      </div>
    </div>
  );
}