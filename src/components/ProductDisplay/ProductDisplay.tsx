import type { ProductDisplayProps } from "../../types";


export function ProductDisplay(props: ProductDisplayProps) {
  const {
    product,
    showDescription = true,
    showStockStatus = true,
    onAddToCart,
    children
  } = props;

  return (
    <div className="product-card">

      {product.imageUrl && (
        <img
          src={product.imageUrl}
          alt={product.name}
          style={{ width: "100%", height: "150px", objectFit: "cover", borderRadius: "4px" }}
        />
      )}

      <div className = "product-details" >
      <h2><strong> {product.name}</strong></h2>
      <p className = "product-price">${product.price.toFixed(2)}</p>
      {showDescription && <p className= "product-description">{product.description}</p>}


      {showStockStatus && (
        // <p style={{ color: product.inStock ? "green" : "red" }}>
        //   {product.inStock ? "In Stock" : "Out of Stock"}
        // </p>

        <p className={product.inStock ? "in-stock" : "out-of-stock"}>
            {product.inStock ? "In Stock" : "Out of Stock"}
        </p>
      )}
      </div>
      {children}

      {onAddToCart && (
        <button 
        className="user-card-add-cart"
          onClick={() => onAddToCart(product.id)}>
          Add to Cart
        </button>
      )}
    </div>
  );
}










