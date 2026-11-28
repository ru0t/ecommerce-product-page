import { useState } from "react";

import image1 from "../assets/image-product-1.jpg";
import image2 from "../assets/image-product-2.jpg";
import image3 from "../assets/image-product-3.jpg";
import image4 from "../assets/image-product-4.jpg";
import thumbnail1 from "../assets/image-product-1-thumbnail.jpg";
import thumbnail2 from "../assets/image-product-2-thumbnail.jpg";
import thumbnail3 from "../assets/image-product-3-thumbnail.jpg";
import thumbnail4 from "../assets/image-product-4-thumbnail.jpg";

const images = [
  { image: image1, thumbnail: thumbnail1 },
  { image: image2, thumbnail: thumbnail2 },
  { image: image3, thumbnail: thumbnail3 },
  { image: image4, thumbnail: thumbnail4 },
];

const Product = () => {
  const [selectedImage, setSelectedImage] = useState(0);

  return (
    <div className="flex flex-col gap-8 w-[40%]">
      <div className="featured-image">
        <img
          src={images[selectedImage].image}
          alt="Sneaker"
          className="rounded-2xl"
        />
      </div>

      <div className="thumbnails flex w-full gap-4">
        {images.map((image, index) => (
          <img
            src={image.thumbnail}
            key={index}
            alt={`View product image ${index + 1}`}
            onClick={() => setSelectedImage(index)}
            className="min-w-0 flex-1 aspect-square rounded-xl object-cover cursor-pointer"
          />
        ))}
      </div>
    </div>
  );
};

export default Product;
