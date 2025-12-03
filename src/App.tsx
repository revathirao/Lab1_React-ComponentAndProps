import React, { useState } from 'react';
import { AlertBox } from './components/AlertBox/AlertBox';
import { User } from './components/UserProfileCard/UserProfileCard';
// import { ProductDisplay } from './components/ProductDisplay/ProductDisplay';


const App = () => {
  const [showAlert, setShowAlert] = useState(false);
  const [cartItems, setCartItems] = useState<string[]>([]);
 

  return (
    <div className="p-4">
      {showAlert && (
        <AlertBox
          type="success"
          message="Product added to cart!"
          onClose={() => setShowAlert(false)}
        />
      )}
 
    </div>
  );
};
