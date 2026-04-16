import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import Header from "../components/Header";

const products = [
   {
    id: 8,
    name: "Vivo Y56 5g Smarthphone ",
    price: 25000,
    oldPrice: 35999,
    discount: 15,
    image: "https://th.bing.com/th/id/OIP.UoPaCJwi9yQ-ib7sfolhXAHaGb?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
  },
  {
    id: 1,
    name: "Cetaphil Face Wash",
    price: 390,
    oldPrice: 459,
    discount: 125,
    image: "https://tse2.mm.bing.net/th/id/OIP.fMk9Dq8LQthvwOf4PtjYLQHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
  },
  {
    id: 2,
    name: "Mamaearth Vitamin C Face Wash",
    price: 249,
    oldPrice: 459,
    discount: 15,
    image: "https://th.bing.com/th/id/OIP._Dv0Fxi8tGTC4pYrMJbB2AHaHZ?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
  },
  {
    id: 2,
    name: "Boat Headphons",
    price: 2999,
    oldPrice: 4599,
    discount: 15,
    image: "https://m.media-amazon.com/images/I/41SVusu4r6L._AC_.jpg",
  },
  {
    id: 8,
    name: "Vivo T4 5g Smarthphone ",
    price: 25999,
    oldPrice: 30000,
    discount: 15,
    image: "https://tse3.mm.bing.net/th/id/OIP.XE1ktOciFOqavPNabOZFNQHaG8?rs=1&pid=ImgDetMain&o=7&rm=3",
  },
   {
    id: 8,
    name: "Vivo Y300 5g Smarthphone ",
    price: 26000,
    oldPrice: 32000,
    discount: 15,
    image: "https://th.bing.com/th/id/OIP.rmYxKOyiRIIXpBfvg63T4wHaFU?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
  },
  {
    id: 3,
    name: "Nivea Men Face Wash",
    price: 199,
    oldPrice: 459,
    discount: 15,
    image: "https://i5.walmartimages.com/asr/21442168-6937-4b37-a8af-ac08c98d7e6e_1.1803656b3b53e495612febb3af4f338e.jpeg",
  },
  {
    id: 5,
    name: "DELL Laptop",
    price: 86000,
    oldPrice: 120900,
    discount: 30,
    image: "https://m.media-amazon.com/images/I/61L5QgPvgqL._SL1500_.jpg",
  },
  {
    id: 4,
    name: "Lakme Face Cream",
    price: 320,
    oldPrice: 459,
    discount: 15,
    image: "https://tse2.mm.bing.net/th/id/OIP.z4A3rbqd1kiXIVlllpfw6QHaIV?rs=1&pid=ImgDetMain&o=7&rm=3",
  },
  
   {
    id: 5,
    name: "WOW Skin Science Face Wash",
    price: 299,
    oldPrice: 459,
    discount: 15,
    image: "https://cdn.shopify.com/s/files/1/0609/6096/4855/files/FXN-OAFW100_201.png?v=1775741011&width=1080&quality=60",
  },
  {
    id: 6,
    name: "Ponds Bright Beauty Cream",
    price: 210,
    oldPrice: 459,
    discount: 15,
    image: "https://tse2.mm.bing.net/th/id/OIP.MNJ6QQW9e-J0wyvyvfCOnAHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
  },
  {
    id: 7,
    name: "Garnier Face Wash",
    price: 180,
    oldPrice: 459,
    discount: 15,
    image: "https://tse3.mm.bing.net/th/id/OIP.6zUEGvBeWJeq_U2OFqthtgHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
  },
  {
    id: 8,
    name: "Clean & Clear Face Wash",
    price: 150,
    oldPrice: 459,
    discount: 15,
    image: "https://tse3.mm.bing.net/th/id/OIP.kh1GLQOXUFBlRVnifCczyQHaIA?rs=1&pid=ImgDetMain&o=7&rm=3",
  },
];

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const product = products.find((p) => p.id === Number(id));

  // 🔥 IMPORTANT FIX
  if (!product) {
    return <h2 style={{ padding: 20 }}>Product not found ❌</h2>;
  }

  return (
    <>
      <Header />

      <div className="product-page">
        <div className="product-left">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="product-center">
          <h2>{product.name}</h2>

          <h1 className="price">
            ₹{product.price}
            <span className="discount"> -{product.discount}%</span>
          </h1>

          <p className="old-price">₹{product.oldPrice}</p>
        </div>

        <div className="product-right">
          <button
            className="cart-btn"
            onClick={() => {
              localStorage.setItem("cart", JSON.stringify(product));
              navigate("/address");
            }}
          >
            Add to Cart
          </button>

          <button
  className="buy-btn"
  onClick={() => {
    localStorage.setItem("orderItem", JSON.stringify(product)); // ✅ SAVE
    navigate("/address"); // or /payment if direct
  }}
>
  Buy Now
</button>


        </div>
        
      </div>
      {/* 🔥 SUGGESTED PRODUCTS */}
<div className="suggest-wrapper">

  <h2 className="suggest-title">🔥 You may also like</h2>

  <div className="suggest-container">
    {products
      .filter((item) => item.id !== product.id)
      .slice(0, 6)
      .map((item) => (
        <div
          key={item.id}
          className="suggest-card"
          onClick={() => navigate(`/product/${item.id}`)}
        >
          <img src={item.image} alt={item.name} />
          <h4>{item.name}</h4>
          <p>₹{item.price}</p>
        </div>
      ))}
  </div>

</div>
    </>
  );
}

export default ProductDetails;