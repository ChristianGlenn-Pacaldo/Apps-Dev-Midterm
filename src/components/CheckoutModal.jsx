import React from "react";

export default function CheckoutModal({ cart, onClose, onClearCart }) {
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const handleConfirm = () => {
    alert(`Purchased $${total}!`);
    onClearCart();           
    onClose();               
    localStorage.removeItem("cart"); 
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50 p-4">
      <div className="bg-white rounded-lg shadow-lg max-w-md w-full p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-red-500"
        >
          ✖
        </button>

        <h2 className="text-2xl font-bold mb-4">🧾 Checkout</h2>

        {cart.length === 0 ? (
          <p className="text-gray-600">Your cart is empty.</p>
        ) : (
          <>
            <ul className="divide-y mb-4">
              {cart.map((item, idx) => (
                <li key={idx} className="py-2 flex justify-between">
                  <span>{item.title}</span>
                  <span>${item.price}</span>
                </li>
              ))}
            </ul>

            <p className="font-bold text-lg">Total: ${total}</p>

            <button
              onClick={handleConfirm}
              className="mt-4 w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
            >
              Confirm Purchase
            </button>
          </>
        )}
      </div>
    </div>
  );
}
