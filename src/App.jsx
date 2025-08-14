
import ProductCard from "./components/ProductCard";
import "./App.css";

export default function App() {
  const products = [
    {
      image: "https://m.media-amazon.com/images/I/819aUIq5RKL._AC_SL1500_.jpg",
      name: "Acrylic Paint Set",
      price: 499,
      description: "Vibrant colors for all your art projects."
    },
    {
      image: "https://down-ph.img.susercontent.com/file/ph-11134207-7qul9-lg3a4rpbadtc3a",
      name: "Fine Tip Brush Set",
      price: 299,
      description: "Perfect for detailed and precision work."
    },
    {
      image: "https://m.media-amazon.com/images/S/aplus-media-library-service-media/ae14cc9a-5042-487b-bedf-fdc87ee7ada1.__CR0,0,970,600_PT0_SX970_V1___.jpg",
      name: "Watercolor Brush Pack",
      price: 350,
      description: "Soft bristles ideal for watercolor techniques."
    },
    {
      image: "https://m.media-amazon.com/images/S/aplus-media-library-service-media/1f3ed0fe-1207-4fa7-aa6b-49ad6b4c5ac2.__CR0,0,970,600_PT0_SX970_V1___.png",
      name: "Canvas Panels (5-pack)",
      price: 450,
      description: "High-quality canvas for painting masterpieces."
    },
    {
      image: "https://m.media-amazon.com/images/I/811U6eGjzeL._AC_SL1500_.jpg",
      name: "Oil Pastel Set",
      price: 380,
      description: "Smooth blending and vibrant pigments."
    },
    {
      image: "https://down-id.img.susercontent.com/file/id-11134207-7qul4-li930zc29nn19b",
      name: "Sketchbook A4",
      price: 200,
      description: "Acid-free paper for sketching and doodling."
    }
  ];

   return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <h1>Caya Art Mini E-Commerce Store</h1>
      </header>

      {/* Products */}
      <div className="product-list">
        {products.map((item, index) => (
          <ProductCard
            key={index}
            image={item.image}
            name={item.name}
            price={item.price}
            description={item.description}
          />
        ))}
      </div>
    </div>
  );
}
