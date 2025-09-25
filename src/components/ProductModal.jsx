import React from "react";

export default function ProductModal({ product, onClose, onBuy, onAddToCart }) {

  const originalPrice = product.discountPercentage
    ? (product.price / (1 - product.discountPercentage / 100)).toFixed(2)
    : null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50 p-2">
      <div className="bg-white rounded-lg shadow-lg max-w-md w-full p-4 relative">
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-gray-500 hover:text-red-500"
        >
          ✖
        </button>

        {/* Product Image */}
        <img
          src={product.thumbnail}
          alt={product.title}
          className="h-48 w-full object-cover rounded-md mb-3"
        />

        {/* Title & Description */}
        <h2 className="text-xl font-bold mb-1">{product.title}</h2>
        <p className="text-gray-600 mb-2 text-sm">{product.description}</p>

        {/* Extra Details */}
        <p className="font-semibold text-sm">
          Category: {product.category}
        </p>
        <p className="font-semibold text-sm">Brand: {product.brand}</p>
        <p className="font-semibold text-xs text-gray-600">
          Rating: ⭐ {product.rating} &nbsp;|&nbsp; Stock: {product.stock}
        </p>

        {/* Price + Discount */}
        <div className="mt-2 mb-3">
          <span className="text-blue-600 font-bold text-lg">${product.price}</span>
          {originalPrice && (
            <span className="text-red-500 text-xs line-through ml-2">
              ${originalPrice}
            </span>
          )}
          {product.discountPercentage ? (
            <span className="ml-2 text-green-600 font-semibold text-xs">
              ({product.discountPercentage}% OFF)
            </span>
          ) : null}
        </div>

        {/* Action Buttons */}
        <div className="flex justify-between gap-2">
          <button
            onClick={() => onBuy(product)}
            className="flex-1 px-3 py-1 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm"
          >
            Buy
          </button>
          <button
            onClick={() => onAddToCart(product)}
            className="flex-1 px-3 py-1 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 text-sm"
          >
            Add to Cart
          </button>
          <button
            onClick={onClose}
            className="flex-1 px-3 py-1 bg-gray-400 text-white rounded-lg hover:bg-gray-500 text-sm"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
