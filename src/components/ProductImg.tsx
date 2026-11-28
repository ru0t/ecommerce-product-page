import { useState } from "react";

import image1 from "../assets/image-product-1.jpg";
import image2 from "../assets/image-product-2.jpg";
import image3 from "../assets/image-product-3.jpg";
import image4 from "../assets/image-product-4.jpg";
import thumbnail1 from "../assets/image-product-1-thumbnail.jpg";
import thumbnail2 from "../assets/image-product-2-thumbnail.jpg";
import thumbnail3 from "../assets/image-product-3-thumbnail.jpg";
import thumbnail4 from "../assets/image-product-4-thumbnail.jpg";
import iconClose from "../assets/icon-close.svg";
import iconNext from "../assets/icon-next.svg";
import iconPrevious from "../assets/icon-previous.svg";

const images = [
  { image: image1, thumbnail: thumbnail1 },
  { image: image2, thumbnail: thumbnail2 },
  { image: image3, thumbnail: thumbnail3 },
  { image: image4, thumbnail: thumbnail4 },
];

const Product = () => {
  const [selectedImage, setSelectedImage] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const showPrevious = () => {
    setSelectedImage((index) => (index - 1 + images.length) % images.length);
  };

  const showNext = () => {
    setSelectedImage((index) => (index + 1) % images.length);
  };

  return (
    <div className="flex w-[40%] flex-col gap-8">
      <button
        type="button"
        onClick={() => setLightboxOpen(true)}
        aria-label="Open product image"
        className="desktop-featured-image block w-full cursor-zoom-in"
      >
        <img
          src={images[selectedImage].image}
          alt="Sneaker"
          className="w-full rounded-2xl"
        />
      </button>

      <div className="mobile-slideshow">
        <img src={images[selectedImage].image} alt="Sneaker" />
        <button
          type="button"
          onClick={showPrevious}
          aria-label="Previous image"
          className="mobile-slideshow-control mobile-slideshow-previous"
        >
          <img src={iconPrevious} alt="" />
        </button>
        <button
          type="button"
          onClick={showNext}
          aria-label="Next image"
          className="mobile-slideshow-control mobile-slideshow-next"
        >
          <img src={iconNext} alt="" />
        </button>
      </div>

      <div className="product-thumbnails flex w-full gap-4">
        {images.map((image, index) => (
          <button
            key={image.thumbnail}
            type="button"
            onClick={() => setSelectedImage(index)}
            aria-label={`Show product image ${index + 1}`}
            aria-pressed={selectedImage === index}
            className={`min-w-0 flex-1 overflow-hidden rounded-xl border-2 ${
              selectedImage === index ? "border-orange" : "border-transparent"
            }`}
          >
            <img
              src={image.thumbnail}
              alt=""
              className="aspect-square w-full object-cover"
            />
          </button>
        ))}
      </div>

      {lightboxOpen && (
        <div className="lightbox-overlay fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Product image gallery"
            className="w-full max-w-lg"
          >
            <div className="mb-4 flex justify-end">
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close lightbox"
              >
                <img
                  src={iconClose}
                  alt=""
                  className="h-4 w-4 brightness-0 invert"
                />
              </button>
            </div>

            <div className="relative">
              <img
                src={images[selectedImage].image}
                alt="Sneaker"
                className="w-full rounded-2xl"
              />

              <button
                type="button"
                onClick={showPrevious}
                aria-label="Previous image"
                className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white p-4"
              >
                <img src={iconPrevious} alt="" />
              </button>

              <button
                type="button"
                onClick={showNext}
                aria-label="Next image"
                className="absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2 rounded-full bg-white p-4"
              >
                <img src={iconNext} alt="" />
              </button>
            </div>

            <div className="mt-6 flex gap-4">
              {images.map((image, index) => (
                <button
                  key={image.thumbnail}
                  type="button"
                  onClick={() => setSelectedImage(index)}
                  aria-label={`Show product image ${index + 1}`}
                  aria-pressed={selectedImage === index}
                  className={`min-w-0 flex-1 overflow-hidden rounded-xl border-2 ${
                    selectedImage === index
                      ? "border-orange"
                      : "border-transparent"
                  }`}
                >
                  <img
                    src={image.thumbnail}
                    alt=""
                    className="aspect-square w-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Product;
