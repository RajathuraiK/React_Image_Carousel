# React_Image_Carousel

## Date: 17.11.2026

## Name: Rajathurai K

## Reg.no: 212225100036

## AIM
To create an Image Carousel using React 

## ALGORITHM
### STEP 1 Initial Setup:
Input: A list of images to display in the carousel.

Output: A component displaying the images with navigation controls (e.g., next/previous buttons).

### Step 2 State Management:
Use a state variable (currentIndex) to track the index of the current image displayed.

The carousel starts with the first image, so initialize currentIndex to 0.

### Step 3 Navigation Controls:
Next Image: When the "Next" button is clicked, increment currentIndex.

If currentIndex is at the end of the image list (last image), loop back to the first image using modulo:
currentIndex = (currentIndex + 1) % images.length;

Previous Image: When the "Previous" button is clicked, decrement currentIndex.

If currentIndex is at the beginning (first image), loop back to the last image:
currentIndex = (currentIndex - 1 + images.length) % images.length;

### Step 4 Displaying the Image:
The currentIndex determines which image is displayed.

Using the currentIndex, display the corresponding image from the images list.

### Step 5 Auto-Rotation:
Set an interval to automatically change the image after a set amount of time (e.g., 3 seconds).

Use setInterval to call the nextImage() function at regular intervals.

Clean up the interval when the component unmounts using clearInterval to prevent memory leaks.

## PROGRAM

### App.jsx

```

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

```

### App.css

```

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: Arial, sans-serif;
  background: #e9eef5;
}

.carousel-container {
  text-align: center;
  margin-top: 80px;
}

.carousel-container h1 {
  margin-bottom: 30px;
  color: #222;
}

.carousel {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
}

.carousel img {
  width: 500px;
  height: 300px;
  object-fit: cover;
  border-radius: 12px;
  box-shadow: 0 5px 15px rgba(0,0,0,0.2);
}

.carousel button {
  padding: 12px 18px;
  font-size: 22px;
  cursor: pointer;
  border: none;
  border-radius: 50%;
  background: #2563eb;
  color: white;
}

.carousel button:hover {
  background: #1e40af;
}

.carousel-container p {
  margin-top: 20px;
  font-size: 16px;
}

```

## OUTPUT

![alt text](output-01.png)


![alt text](output-02.png)


![alt text](output-03.png)


## RESULT
The program for creating Image Carousel using React is executed successfully.