// // src/components/HeroSlider.js
// import React from 'react';
// import Slider from 'react-slick';
// import 'slick-carousel/slick/slick.css'; 
// import 'slick-carousel/slick/slick-theme.css';
// import './HeroSlider.css'; // You can style it further here

// const slides = [
//   {
//     id: 1,
//     image: '/images/slide1.jpg',
//     title: 'Nike Air Max 90',
//     description: 'Legendary comfort and bold design',
//   },
//   {
//     id: 2,
//     image: '/images/slide2.jpg',
//     title: 'Adidas Ultraboost',
//     description: 'Run with power and style',
//   },
//   {
//     id: 3,
//     image: '/images/slide3.jpg',
//     title: 'Puma RS-X',
//     description: 'Retro vibes, modern tech',
//   },
//   {
//     id: 4,
//     image: '/images/slide4.jpg',
//     title: 'Reebok Classic',
//     description: 'Timeless sneakers for daily wear',
//   },
//   {
//     id: 5,
//     image: '/images/slide5.jpg',
//     title: 'Converse Chuck 70',
//     description: 'Classic high-top reinvented',
//   },
//   {
//     id: 6,
//     image: '/images/slide6.jpg',
//     title: 'New Balance 574',
//     description: 'Comfortable and stylish everyday shoes',
//   },
// ];

// const HeroSlider = () => {
//   const settings = {
//     dots: true,
//     infinite: true,
//     autoplay: true,
//     speed: 500,
//     autoplaySpeed: 3000,
//     slidesToShow: 1,
//     slidesToScroll: 1,
//   };

//    return (
//     <div className="hero-slider">
//       <div className="hero-slide">
//         <img src={hero1} alt="Shoe Banner 1" />
//         <div className="hero-content">
//           <h1 className="hero-title">Find Your Fit</h1>
//           <p className="hero-subtext">Comfort for Every Journey</p>
//           <p className="hero-discount">82% OFF</p>
//           <button className="hero-button">Shop +</button>
//         </div>
//       </div>

//       <div className="hero-slide">
//         <img src={hero2} alt="Shoe Banner 2" />
//         <div className="hero-content">
//           <h1 className="hero-title">Run with Style</h1>
//           <p className="hero-subtext">Premium Collection Available</p>
//           <p className="hero-discount">Flat 70% OFF</p>
//           <button className="hero-button">Explore</button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default HeroSlider;
