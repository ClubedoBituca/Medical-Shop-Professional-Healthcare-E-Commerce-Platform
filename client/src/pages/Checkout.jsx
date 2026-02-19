import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle,
} from "@headlessui/react";
import { XMarkIcon } from "@heroicons/react/24/outline";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import CartItem from "../components/CartItem";

export default function Checkout({ open, setOpen }) {
  const cart = useSelector((state) => state.cartReducer);
  const { cartItems } = cart;

  const total = cartItems
    .reduce((total, item) => total + item.qty * item.price, 0)
    .toFixed(2);

  return (
    <Dialog open={open} onClose={() => setOpen(false)} className="relative z-50">
      <DialogBackdrop
        transition
        className="fixed inset-0 bg-gray-900 bg-opacity-75 transition-opacity duration-300 ease-in-out data-[closed]:opacity-0"
      />

      <div className="fixed inset-0 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10">
            <DialogPanel
              transition
              className="pointer-events-auto w-screen max-w-md transform transition duration-300 ease-in-out data-[closed]:translate-x-full"
            >
              <div className="flex h-full flex-col bg-white shadow-xl">
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-6 border-b border-gray-200">
                  <DialogTitle className="text-xl font-bold text-gray-900">
                    Shopping Cart
                  </DialogTitle>
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <span className="sr-only">Close panel</span>
                    <XMarkIcon aria-hidden="true" className="h-6 w-6" />
                  </button>
                </div>

                {/* Cart Items */}
                <div className="flex-1 overflow-y-auto px-6">
                  <CartItem cartItems={cartItems} />
                </div>

                {/* Footer */}
                <div className="border-t border-gray-200 px-6 py-6 bg-gray-50">
                  <div className="flex justify-between text-lg font-semibold text-gray-900 mb-4">
                    <p>Subtotal</p>
                    <p className="text-blue-600">${total}</p>
                  </div>
                  <p className="text-sm text-gray-500 mb-6">
                    Shipping and taxes will be calculated at checkout.
                  </p>
                  
                  {cartItems.length > 0 ? (
                    <Link
                      to="/placeorder"
                      onClick={() => setOpen(false)}
                      className="block w-full btn-medical-primary text-center text-lg py-3 mb-4"
                    >
                      Proceed to Checkout
                    </Link>
                  ) : (
                    <button
                      disabled
                      className="block w-full bg-gray-300 text-gray-500 font-medium py-3 rounded-lg text-lg mb-4 cursor-not-allowed"
                    >
                      Cart is Empty
                    </button>
                  )}
                  
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="block w-full text-center text-blue-600 hover:text-blue-700 font-medium transition-colors"
                  >
                    Continue Shopping →
                  </button>
                </div>
              </div>
            </DialogPanel>
          </div>
        </div>
      </div>
    </Dialog>
  );
}
