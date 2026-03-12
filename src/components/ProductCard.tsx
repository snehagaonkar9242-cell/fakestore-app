import { Link } from "react-router-dom";

export default function ProductCard({ product }: any) {
  return (
    <Link
      to={`/product/${product.id}`}
      style={{ textDecoration: "none", color: "black" }}
    >
      <div
        style={{
          border: "1px solid #ddd",
          padding: "13px",
          borderRadius: "10px",
          textAlign: "center",
          background: "white",
          boxShadow: "0 4px 12px black",
          height: "250px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          alignItems: "center"
        }}
      >
        <img
          src={product.image}
          alt={product.title}
          style={{
            height: "150px",
            width: "100%",
            objectFit: "contain"
          }}
        />

        <h4
          style={{
            fontSize: "14px",
            marginTop: "10px",
            height: "40px",
            overflow: "hidden"
          }}
        >
          {product.title}
        </h4>

        <p
          style={{
            color: "#ff3f6c",
            fontWeight: "bold",
            marginTop: "5px"
          }}
        >
          ₹ {product.price}
        </p>
      </div>
    </Link>
  );
}