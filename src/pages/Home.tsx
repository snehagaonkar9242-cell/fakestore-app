import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";

export default function Home() {

  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  return (
    <div style={{ padding: "40px" }}>

      {/* First Heading */}
      <h1 style={{ textAlign: "center", color:"#E65100",marginBottom: "30px", textShadow: "3px 3px 6px black"}}>
        SHOPPING MART
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4,1fr)",
          gap: "20px"
        }}
      >
        {products.map((product:any) => (
          <ProductCard key={product.id} product={product}/>
        ))}
      </div>

    </div>
  );
}