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

      <h2> {product.name}</h2>
      <p>${product.price.toFixed(2)}</p>
      {showDescription && <p>{product.description}</p>}


      {showStockStatus && (
        <p style={{ color: product.inStock ? "green" : "red" }}>
          {product.inStock ? "In Stock" : "Out of Stock"}
        </p>
      )}

      {children}

      {onAddToCart && (
        <button onClick={() => onAddToCart(product.id)}>
          Add to Cart
        </button>
      )}
    </div>
  );
}










