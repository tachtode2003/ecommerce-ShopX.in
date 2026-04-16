import React from "react";
import FooterNav from "../components/FooterNav";
import { useNavigate } from "react-router-dom";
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

function Home() {
  const navigate = useNavigate();

  return (
    <>
      <Header />

      {/* 🔥 PRODUCT GRID */}
      <div className="row">
        {products.map((p) => (
          <div
            key={p.id}
            className="card"
            onClick={() => navigate(`/product/${p.id}`)}
          >
            <img src={p.image} alt={p.name} />
            <h3>{p.name}</h3>
            <p>₹{p.price}</p>
          </div>
        ))}
      </div>

      {/* 🔥 OFFERS SECTION */}
      <div className="offers-section">

        {/* ELECTRONICS */}
        <div className="offer-row">
          <h3>
            Best Deals on Electronics
            <span> See all</span>
          </h3>

          <div className="offer-items">
            <img src="https://th.bing.com/th/id/OIP.UoPaCJwi9yQ-ib7sfolhXAHaGb?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3" alt="Vivo Y56" />
            <img src="https://m.media-amazon.com/images/I/61uA2UVnYWL._SL1500_.jpg" alt="Vivo T4" />
            <img src="https://m.media-amazon.com/images/I/61L1ItFgFHL._SL1500_.jpg" alt="Vivo Y300" />
            <img src="https://m.media-amazon.com/images/I/71TPda7cwUL._SL1500_.jpg" alt="Dell Laptop" />
          </div>
          {/* ACCESSORIES */}
        <div className="offer-row">
          <h3>
            Trending Accessories
            <span> Shop now</span>
          </h3>

          <div className="offer-items">
            <img src="https://m.media-amazon.com/images/I/61u1VALn6JL._SL1500_.jpg" alt="Headphones" />
             <img src="https://m.media-amazon.com/images/I/61L1ItFgFHL._SL1500_.jpg" alt="Vivo Y300" />
             <img src="https://i5.walmartimages.com/asr/21442168-6937-4b37-a8af-ac08c98d7e6e_1.1803656b3b53e495612febb3af4f338e.jpeg" alt="Nivea" />
            <img src="https://tse2.mm.bing.net/th/id/OIP.MNJ6QQW9e-J0wyvyvfCOnAHaHa?rs=1&pid=ImgDetMain&o=7&rm=3" alt="Ponds" />
          </div>
        </div>

        </div>

        {/* BEAUTY PRODUCTS */}
        <div className="offer-row">
          <h3>
            Up to 50% off | Beauty & Skincare
            <span> See more</span>
          </h3>

          <div className="offer-items">
            <img src="https://tse2.mm.bing.net/th/id/OIP.fMk9Dq8LQthvwOf4PtjYLQHaHa?rs=1&pid=ImgDetMain&o=7&rm=3" alt="Cetaphil" />
            <img src="https://th.bing.com/th/id/OIP._Dv0Fxi8tGTC4pYrMJbB2AHaHZ?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3" alt="Mamaearth" />
            <img src="https://i5.walmartimages.com/asr/21442168-6937-4b37-a8af-ac08c98d7e6e_1.1803656b3b53e495612febb3af4f338e.jpeg" alt="Nivea" />
            <img src="https://tse2.mm.bing.net/th/id/OIP.MNJ6QQW9e-J0wyvyvfCOnAHaHa?rs=1&pid=ImgDetMain&o=7&rm=3" alt="Ponds" />
          </div>
        </div>

        {/* CATEGORY GRID */}
        <div className="category-grid">

          <div className="category-box">
            <h4>Smartphones</h4>
            <img src="https://th.bing.com/th/id/OIP.UoPaCJwi9yQ-ib7sfolhXAHaGb?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3" alt="phone" />
            <p>See more</p>
          </div>

          <div className="category-box">
            <h4>Beauty Products</h4>
            <img src="https://tse2.mm.bing.net/th/id/OIP.MNJ6QQW9e-J0wyvyvfCOnAHaHa?rs=1&pid=ImgDetMain&o=7&rm=3" alt="beauty" />
            <p>See more</p>
          </div>

          <div className="category-box">
            <h4>Electronics</h4>
            <img src="https://m.media-amazon.com/images/I/71TPda7cwUL._SL1500_.jpg" alt="laptop" />
            <p>See more</p>
          </div>

          <div className="category-box">
            <h4>Accessories</h4>
            <img src="https://m.media-amazon.com/images/I/61u1VALn6JL._SL1500_.jpg" alt="accessories" />
            <p>See more</p>
          </div>

        </div>
        <>

  {/* your content */}

  <FooterNav /> {/* 🔥 ADD THIS */}
</>

      </div>

    </>
  );
}

export default Home;