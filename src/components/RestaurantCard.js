// src/components/RestaurantCard.js
import React from 'react';
import { Link } from 'react-router-dom';

// Basic styling for the card
const cardStyle = {
  border: '1px solid #ddd',
  borderRadius: '8px',
  padding: '16px',
  margin: '16px',
  width: '300px',
  boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
  backgroundColor: '#fff',
};

const imgStyle = {
  width: '100%',
  height: '150px',
  objectFit: 'cover',
  borderRadius: '4px',
};

const linkStyle = {
  textDecoration: 'none',
  color: 'inherit'
};

function RestaurantCard({ restaurant }) {
  return (
    // 2. Wrap the div in a Link component
    <Link to={`/restaurant/${restaurant.id}`} style={linkStyle}>
      <div style={cardStyle}>
        <img 
          src={restaurant.image_url} 
          alt={restaurant.name} 
          style={imgStyle} 
        />
        <h3>{restaurant.name}</h3>
        <p>{restaurant.cuisine_type}</p>
        <p>{restaurant.address}</p>
      </div>
    </Link>
  );
}
export default RestaurantCard;

