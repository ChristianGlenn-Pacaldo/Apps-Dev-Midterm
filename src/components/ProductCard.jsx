import React from "react";

export default function ProductCard({ product, onClick }) {
  return (
    <div
      onClick={() => onClick(product)}
      className="bg-white shadow-md rounded-lg overflow-hidden hover:shadow-xl hover:scale-105 transition-transform cursor-pointer"
    >
      <img
        src={product.thumbnail}
        alt={product.title}
        className="h-48 w-full object-cover"
      />
      <div className="p-4">
        <h2 className="font-semibold text-lg">{product.title}</h2>
        <p className="text-sm text-gray-600">{product.category}</p>
        <p className="text-blue-600 font-bold mt-2">
          ${product.price}{" "}
          {product.discountPercentage ? (
            <span className="text-red-500 text-sm line-through ml-2">
              {Math.round(product.price * 100 / (100 - product.discountPercentage))}
            </span>
          ) : null}
        </p>
      </div>
    </div>
  );
}
