import { useState } from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

interface HeroCarouselProps {
  images: string[];
}

export function HeroCarousel({ images }: HeroCarouselProps) {
  const [currentSlide, setCurrentSlide] = useState(1);

  const settings = {
    className: "center",
    centerMode: true,
    infinite: true,
    centerPadding: "0",
    slidesToShow: 3,
    speed: 500,
    beforeChange: (_current: number, next: number) => setCurrentSlide(next),
    focusOnSelect: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 1,
          centerMode: true,
        }
      }
    ]
  };

  return (
    <div className="w-full max-w-[1400px] mx-auto px-6">
      <style>{`
        .slick-slide {
          padding: 0 20px;
          transition: all 0.3s ease;
          opacity: 0.5;
        }
        .slick-center {
          opacity: 1;
          transform: scale(1.15);
          z-index: 10;
        }
        .slick-slide img {
          border-radius: 8px;
          width: 100%;
          height: auto;
        }
        .slick-arrow {
          display: none !important;
        }
      `}</style>
      <Slider {...settings}>
        {images.map((image, index) => (
          <div key={index} className="px-4">
            <img
              src={image}
              alt={`Case study image ${index + 1}`}
              className="w-full h-auto object-cover"
            />
          </div>
        ))}
      </Slider>
    </div>
  );
}
