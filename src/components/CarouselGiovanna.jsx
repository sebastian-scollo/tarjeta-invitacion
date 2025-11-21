import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import React from "react";
import Slider from "react-slick";

const CarouselGiovanna = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: true,
  };

  const images = [
    "/images/gio1.jpg",
    "/images/gio2.jpg",
    "/images/gio3.jpg",
  ];

  return (
    <div className="w-full max-w-md mx-auto mt-4 rounded-2xl overflow-hidden shadow-lg">
      <Slider {...settings}>
        {images.map((src, index) => (
          <div key={index}>
            <img
              src={src}
              alt={`Giovanna ${index + 1}`}
              className="w-full h-[450px] object-cover"
            />
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default CarouselGiovanna;

