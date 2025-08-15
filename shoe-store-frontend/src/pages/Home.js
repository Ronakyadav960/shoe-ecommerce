import React, { useEffect, useState } from 'react';
import productsData from '../data/product';
import { useCart } from '../context/CartContext';
import Slider from 'react-slick';
import './Home.css';

import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

// Hero images
import hero1 from '../assets/hero/hero1.jpg';
import hero2 from '../assets/hero/hero2.jpg';
import hero3 from '../assets/hero/hero3.jpg';
import hero4 from '../assets/hero/hero4.jpg';
import hero5 from '../assets/hero/hero5.jpg';
import hero6 from '../assets/hero/hero6.jpg';

const Home = () => {
  const { addToCart } = useCart();
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [brand, setBrand] = useState('');
  const [size, setSize] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  const heroImages = [hero1, hero2, hero3, hero4, hero5, hero6];

  useEffect(() => {
    let filtered = productsData;

    if (search) {
      filtered = filtered.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase())
      );
    }
    if (brand) {
      filtered = filtered.filter((p) => p.brand === brand);
    }
    if (size) {
      filtered = filtered.filter((p) => String(p.size) === size);
    }
    if (maxPrice) {
      filtered = filtered.filter((p) => p.price <= Number(maxPrice));
    }

    setProducts(filtered);
  }, [search, brand, size, maxPrice]);

  const sliderSettings = {
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3000,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
  };

  return (
    <div className="w-full">
      {/* Top Blue Bar */}
      <div className="bg-blue-800 h-3"></div>

      {/* Hero Slider */}
      <section className="hero-slider">
        <Slider {...sliderSettings}>
          {heroImages.map((img, index) => (
            <div className="hero-slide" key={index}>
              <img src={img} alt={`Slide ${index + 1}`} />
              <div className="hero-content">
                <h1 className="hero-title">Find Your Fit</h1>
                <p className="hero-subtext">Comfort for Every Journey</p>
                <p className="hero-discount">Up to 82% OFF</p>
                <button className="hero-button">Shop +</button>
              </div>
            </div>
          ))}
        </Slider>
      </section>

      {/* Filters */}
      <div className="p-6">
        <h2 className="text-3xl font-bold mb-4 text-center text-gray-800">Explore Shoes</h2>

        <div className="mb-10 grid grid-cols-1 md:grid-cols-4 gap-4">
          <input
            type="text"
            placeholder="Search by name"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-400"
          />
          <select
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
            className="p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-400"
          >
            <option value="">All Brands</option>
            <option value="Nike">Nike</option>
            <option value="Adidas">Adidas</option>
            <option value="Puma">Puma</option>
          </select>
          <select
            value={size}
            onChange={(e) => setSize(e.target.value)}
            className="p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-400"
          >
            <option value="">All Sizes</option>
            <option value="7">7</option>
            <option value="8">8</option>
            <option value="9">9</option>
            <option value="10">10</option>
          </select>
          <input
            type="number"
            placeholder="Max Price"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-400"
          />
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {products.length > 0 ? (
            products.map((product) => (
              <div
                key={product._id || product.id}
                className="bg-white rounded-xl shadow-md hover:shadow-lg transition duration-300 p-4 flex flex-col justify-between"
              >
                {/* <img src={`/images/${product.image}`}
                 alt={product.name} 

                  
                  className="w-full h-65 object-contain mb-4 rounded product-image"
                /> */}
                <img src="/images/nike-air-max-90.webp" alt="Shoe" />
                  <img src="/images/adidas-ultraboost.jpg" alt="Shoe" />
                    <img src="/images/puma-rsx.webp" alt="Shoe" />

                <h3 className="font-semibold text-lg text-gray-800">{product.name}</h3>
                <p className="text-gray-500 text-sm">Size: {product.size}</p>
                <p className="text-gray-500 text-sm">Brand: {product.brand}</p>
                <p className="text-gray-800 font-bold mt-1">₹{product.price}</p>
                <button
                  onClick={() => addToCart(product)}
                  className="mt-4 bg-black text-white px-4 py-2 rounded hover:bg-gray-800 transition"
                >
                  Add to Cart
                </button>
              </div>
            ))
          ) : (
            <p className="col-span-full text-center text-gray-500 text-lg">No products found.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
