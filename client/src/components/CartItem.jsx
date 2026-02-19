import { useDispatch } from "react-redux";
import { addToCartAction, removeFromCartAction } from "../Redux/Actions/Cart";

export default function CartItem({ cartItems }) {
  const dispatch = useDispatch();
  
  const removeFromCartHandler = (id) => {
    dispatch(removeFromCartAction(id));
  };

  const addToCartHandler = (id, qty) => {
    dispatch(addToCartAction(id, qty));
  };

  if (cartItems.length === 0) {
    return (
      <div className="text-center py-12">
        <svg className="h-16 w-16 text-gray-400 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
        </svg>
        <p className="text-gray-600 font-medium">Your cart is empty</p>
      </div>
    );
  }

  return (
    <div className="mt-8">
      <div className="flow-root">
        <ul role="list" className="-my-6 divide-y divide-gray-200">
          {cartItems.map((product) => (
            <li key={product.product} className="flex py-6">
              <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-lg border border-gray-200">
                <img
                  alt={product.name}
                  src={product.image}
                  className="h-full w-full object-cover object-center"
                />
              </div>

              <div className="ml-4 flex flex-1 flex-col">
                <div>
                  <div className="flex justify-between text-base font-medium text-gray-900">
                    <h3 className="line-clamp-2">{product.name}</h3>
                    <p className="ml-4 font-semibold text-blue-600">${product.price}</p>
                  </div>
                </div>
                
                <div className="flex flex-1 items-end justify-between text-sm">
                  <div className="flex items-center space-x-2">
                    <label className="text-gray-600">Qty:</label>
                    <select
                      value={product.qty}
                      onChange={(e) =>
                        addToCartHandler(product.product, Number(e.target.value))
                      }
                      className="rounded border border-gray-300 py-1 px-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      {[...Array(Math.min(product.countInStock, 10)).keys()].map((x) => (
                        <option key={x + 1} value={x + 1}>
                          {x + 1}
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeFromCartHandler(product.product)}
                    className="font-medium text-red-600 hover:text-red-700 transition-colors"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
