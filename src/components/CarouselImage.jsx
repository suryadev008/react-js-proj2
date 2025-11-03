import Carousel from 'react-bootstrap/Carousel';
import { useState } from 'react';

function CarouselImage({ imageUrl, altText }) {
    console.log("imageUrl",imageUrl)
    console.log("altText",altText)
  return (
    <img 
    style={{height:'600px',width:'auto',objectFit: 'cover'}}
      src={imageUrl} 
      alt={altText}
      className="d-block w-100"
    />
  );
}

export default CarouselImage;