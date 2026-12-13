# Ex 05 Image Carousel

## Date: 13.12.2026

## Name: AGASH S

## Reg No: 212224040014

## AIM

To develop an Image Carousel using React Hooks (useState and useEffect) with automatic image rotation and navigation controls.

## ALGORITHM

### STEP 1 – Initial Setup:

Create a React application using Vite.

Import the required React Hooks and CSS file.

Define a list of images to display in the carousel.

### STEP 2 – State Management:

Use the useState Hook to maintain the current image index.

Initialize currentIndex to 0 to display the first image.

### STEP 3 – Navigation Controls:

**Next Image:**

Create a function to move to the next image when the Next button is clicked.

Use modulo to return to the first image after the last image.

**Previous Image:**

Create a function to move to the previous image when the Previous button is clicked.

If the first image is displayed, move to the last image.

### STEP 4 – Displaying the Image:

Use the currentIndex value to display the selected image.

Display navigation dots and the current image number.

### STEP 5 – Automatic Image Rotation:

Use the useEffect Hook to automatically change the image every 3 seconds.

Use setInterval to change the image continuously.

Clear the interval using clearInterval when the component is unmounted.

### STEP 6 – Styling:

Use CSS to design the Image Carousel.

Add navigation buttons, image styling, navigation dots and footer details.

Make the website responsive for different screen sizes.

## PROGRAM

### App.jsx:
```

import React, { useState, useEffect } from "react";

function App() {
  const images = [
    "/images/image1.svg",
    "/images/image2.svg",
    "/images/image3.svg"
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  function nextImage() {
    setCurrentIndex((currentIndex + 1) % images.length);
  }

  function previousImage() {
    setCurrentIndex((currentIndex - 1 + images.length) % images.length);
  }

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((index) => (index + 1) % images.length);
    }, 3000);

    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <div className="container">
      <h1>Image Carousel</h1>
      <div className="carousel">
        <img src={images[currentIndex]} alt={"Slide " + (currentIndex + 1)} />
        <div className="controls">
          <button onClick={previousImage}>Previous</button>
          <span>{currentIndex + 1} / {images.length}</span>
          <button onClick={nextImage}>Next</button>
        </div>
      </div>
    </div>
  );
}

export default App;
```



### index.css:
```
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: Arial, sans-serif;
  background: #f2f4f8;
}

.container {
  text-align: center;
  padding: 35px 15px;
}

h1 {
  color: #222;
}

.carousel {
  width: min(650px, 95%);
  margin: 25px auto;
  padding: 15px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 3px 12px rgba(0, 0, 0, 0.15);
}

.carousel img {
  display: block;
  width: 100%;
  height: 340px;
  object-fit: cover;
  border-radius: 8px;
}

.controls {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 22px;
  margin-top: 18px;
}

button {
  padding: 10px 18px;
  border: none;
  border-radius: 6px;
  background: #2457a6;
  color: white;
  cursor: pointer;
  font-size: 15px;
}

button:hover {
  background: #173d78;
}

.controls span {
  font-weight: bold;
}
```

### main.jsx:

```
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./style.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

## OUTPUT


![Image Carousel Output](screenshots/Screenshot%202026-12-13%20141752.png)

## RESULT

Thus, the Image Carousel application was successfully developed using React Hooks. The application displays images with automatic rotation and manual navigation controls.