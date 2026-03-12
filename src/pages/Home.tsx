import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";

export default function Home() {
  const [products, setProducts] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  // Filter products by search & category
  const filteredProducts = products.filter((product) => {
    const matchSearch = product.title
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchCategory =
      category === "all" || product.category === category;
    return matchSearch && matchCategory;
  });

  // Sidebar button styles
  const btn = {
    width: "100%",
    padding: "10px",
    marginBottom: "10px",
    border: "none",
    borderRadius: "6px",
    background: "#eee",
    cursor: "pointer",
    textAlign: "left" as const,
  };

  const activeBtn = {
    ...btn,
    background: "#E65100",
    color: "white",
    fontWeight: "bold",
  };

  // Product card wrapper style
  const cardWrapper = {
    backgroundColor: "white",
    borderRadius: "10px",
    boxShadow: "0 6px 20px rgba(0,0,0,0.5)", // dark shadow
    height: "380px", // all cards same height
    display: "flex",
    flexDirection: "column" as const,
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px",
    transition: "transform 0.2s",
    width: "100%",
    maxWidth: "250px",
  };

  return (
    <div
      style={{
        padding: "40px",
        minHeight: "100vh",
        backgroundColor: "#f5f5f5",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      {/* Heading */}
      <h1
        style={{
          textAlign: "center",
          backgroundColor: "#E65100", // orange box
          color: "white",
          padding: "25px 40px", // bigger padding for full heading box
          borderRadius: "10px",
          width: "88%", // full width heading
          maxWidth: "1200px",
          boxShadow: "3px 3px 6px rgba(0,0,0,0.3)",
          marginBottom: "30px",
        }}
      >
        SHOPPING MART
      </h1>

      {/* Layout: Sidebar + Products */}
      <div style={{ display: "flex", gap: "40px", width: "100%", maxWidth: "1200px" }}>
        {/* Sidebar */}
        <div
          style={{
            width: "220px",
            background: "#faf7f2",
            padding: "25px",
            borderRadius: "10px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            height: "fit-content",
          }}
        >
          <h3 style={{ marginBottom: "15px" }}>Categories</h3>
          <button
            onClick={() => setCategory("all")}
            style={category === "all" ? activeBtn : btn}
          >
            All Products
          </button>
          <button
            onClick={() => setCategory("electronics")}
            style={category === "electronics" ? activeBtn : btn}
          >
            Electronics
          </button>
          <button
            onClick={() => setCategory("jewelery")}
            style={category === "jewelery" ? activeBtn : btn}
          >
            Jewelry
          </button>
          <button
            onClick={() => setCategory("men's clothing")}
            style={category === "men's clothing" ? activeBtn : btn}
          >
            Men's Clothing
          </button>
          <button
            onClick={() => setCategory("women's clothing")}
            style={category === "women's clothing" ? activeBtn : btn}
          >
            Women's Clothing
          </button>
        </div>

        {/* Products Section */}
        <div style={{ flex: 1 }}>
          {/* Search */}
          <input
            type="text"
            placeholder="Search product"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              padding: "13px",
              width: "100%",
              maxWidth: "350px",
              borderRadius: "4px",
              border: "1px solid #ccc",
              marginBottom: "30px",
            }}
          />

         {/* Product Grid */} <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "20px", }} > {filteredProducts.map((product) => ( <ProductCard key={product.id} product={product} /> ))} </div> </div> </div> </div> ); }