
import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const images = [
    'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1000',
    'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1000',
    'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1000',
    'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=1000'
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentIndex((prev) =>
      (prev - 1 + images.length) % images.length
    );
  };

  useEffect(() => {
    const interval = setInterval(nextImage, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="container">
      <header>
        <h1>Nature Image Carousel</h1>
        <p>Explore the beauty of nature</p>
      </header>

      <div className="carousel">
        <img
          src={images[currentIndex]}
          alt="Nature"
          className="carousel-image"
        />

        <button className="prev" onClick={prevImage}>
          ❮
        </button>

        <button className="next" onClick={nextImage}>
          ❯
        </button>
      </div>

      <div className="dots">
        {images.map((image, index) => (
          <button
            key={index}
            className={currentIndex === index ? 'dot active' : 'dot'}
            onClick={() => setCurrentIndex(index)}
          />
        ))}
      </div>

      <p className="counter">
        Image {currentIndex + 1} of {images.length}
      </p>

      <footer>
        <p>Name: AGASH S | Register Number: YOUR REGISTER NUMBER</p>
        <p>© 2026 Nature Image Carousel</p>
      </footer>
    </div>
  );
}

export default App;
