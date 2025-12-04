
import { User } from "./components/UserProfileCard/UserProfileCard";
import { ProductDisplay } from "./components/ProductDisplay/ProductDisplay";
import { AlertBox } from "./components/AlertBox/AlertBox";
import avatarImage from './assets/images/avatar.jpg';
import headphoneImage from "./assets/images/headphone.jpg";
import "./App.css";


//Sample user data
const user = {
    id: '1',
    name: 'John Doe',
    email: 'john.doe@example.com',
    role: 'Software Engineer',
    avatarUrl: avatarImage
};

//product
const product = {
    id: '1',
    name: 'Wireless Headphones',
    price: 199.99,
    description: 'High-quality wireless headphones with noise cancellation.',
    imageUrl: headphoneImage,
    inStock: true
};

export default function App() {
  return (

      <div className="app-container">
       {/* flex flex-col items-center justify-start max-w-[900px] w-full mx-auto "> */}

        <AlertBox
          type="success"
          message="Product added to cart!"
          onClose={() => alert("Alert Closed")}
        >
          <p className="text-sm">You can now continue using the application</p>
        </AlertBox>

        <User
          user={user}
          showEmail={true}
          showRole={true}
          onEdit={(userId) => alert(`Editing user ${userId}`)}
        >
          <div className="text-sm text-gray-500 text-center w-full">
            Last login: 2 hours ago
          </div>
        </User>

        <hr />

        <ProductDisplay
          product={product}
          showDescription={true}
          showStockStatus={true}
          onAddToCart={(productId) => alert(`Added product ${productId} to cart`)}
        >
          <div className="text-sm text-gray-500">
            Free shipping available
          </div>
        </ProductDisplay>
      </div>

  );
}
