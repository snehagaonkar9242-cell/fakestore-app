import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { Product } from "../types/Product";

export default function ProductDetails() {

  const { id } = useParams();
  const [product, setProduct] = useState<Product | null>(null);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data));
  }, [id]);

  if (!product) return <h2 style={{ padding: "40px" }}>Loading...</h2>;

  return (
    <div
      style={{
        display: "flex",
        gap: "60px",
        padding: "50px",
        alignItems: "center",
      }}
    >
      {/* Product Image */}
      <div>
        <img
          src={product.image}
          alt={product.title}
          style={{
            width: "300px",
            objectFit: "contain",
          }}
        />
      </div>

      {/* Product Details */}
      <div style={{ maxWidth: "500px" }}>

        <h3>Brand Name</h3>
        <p>{product.title}</p>

        <h3 style={{ marginTop: "10px" }}>Category</h3>
        <p>{product.category}</p>

        <h3 style={{ marginTop: "10px" }}>Price</h3>
        <p style={{ color: "#ff3f6c", fontWeight: "bold" }}>
          ₹ {product.price}
        </p>

        <h3 style={{ marginTop: "10px" }}>Description</h3>
        <p style={{ lineHeight: "1.6" }}>
          {product.description}
        </p>

        <button
          style={{
            marginTop: "25px",
            padding: "12px 25px",
            background: "#ff3f6c",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Add to Bag
        </button>

      </div>
    </div>
  );
}