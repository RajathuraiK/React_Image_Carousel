
import { useState, useEffect } from "react";
import "./App.css";

function App() {

  // Step 1: List of images
  const images = [
    "/images/image1.jpg",
    "/images/image2.jpg",
    "/images/image3.jpg"
  ];

  // Step 2: State management
  const [currentIndex, setCurrentIndex] = useState(0);

  // Step 3: Next image
  const nextImage = () => {
    setCurrentIndex((prevIndex) =>
      (prevIndex + 1) % images.length
    );
  };

  // Step 4: Previous image
  const previousImage = () => {
    setCurrentIndex((prevIndex) =>
      (prevIndex - 1 + images.length) % images.length
    );
  };

  // Step 5: Automatic rotation
  useEffect(() => {

    const interval = setInterval(() => {
      nextImage();
    }, 3000);

    return () => clearInterval(interval);

  }, []);

  // Step 6: Display image
  return (
    <div className="carousel-container">

      <h1>Image Carousel</h1>

      <div className="carousel">

        <button onClick={previousImage}>
          ❮
        </button>

        <img
          src={images[currentIndex]}
          alt={`Slide ${currentIndex + 1}`}
        />

        <button onClick={nextImage}>
          ❯
        </button>

      </div>

      <p>
        Image {currentIndex + 1} of {images.length}
      </p>

    </div>
  );
}

export default App;
