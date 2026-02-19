import { useDispatch, useSelector } from "react-redux";
import Layout from "../Layouts/Layouts";
import CartItem from "../components/CartItem";
import { useEffect, useState } from "react";
import { PayPalScriptProvider, PayPalButtons } from "@paypal/react-paypal-js";
import axios from "axios";
import { BASE_URL } from "../Redux/Constants/BASE_URL";
import { orderAction, orderPaymentAction } from "../Redux/Actions/Order";
import { saveShippingAddressAction } from "../Redux/Actions/Cart";
import { ORDER_RESET } from "../Redux/Constants/Order";
import { useNavigate } from "react-router-dom";

export default function PlaceOrder() {
  const cart = useSelector((state) => state.cartReducer);
  const { cartItems, shippingAddress } = cart;
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const addDecimal = (num) => {
    return (Math.round(num * 100) / 100).toFixed(2);
  };

  const subtotal = addDecimal(
    cartItems.reduce((total, item) => total + item.qty * item.price, 0)
  );
  const taxPrice = addDecimal(Number(0.15 * subtotal).toFixed(2));
  const shippingPrice = addDecimal(subtotal > 100 ? 0 : 20);
  const total = (
    Number(subtotal) +
    Number(taxPrice) +
    Number(shippingPrice)
  ).toFixed(2);

  const [address, setAddress] = useState(shippingAddress.address || "");
  const [city, setCity] = useState(shippingAddress.city || "");
  const [postalCode, setpostalCode] = useState(shippingAddress.postalCode || "");
  const [country, setCountry] = useState(shippingAddress.country || "");
  const [clientId, setClientId] = useState(null);
  const [addressSaved, setAddressSaved] = useState(false);
  const [sdkReady, setSdkReady] = useState(false);

  const orderReducer = useSelector((state) => state.orderReducer);
  const { order, success } = orderReducer;
  const [paymentResult, setPaymentResult] = useState({});

  // Get user info to check if admin
  const userInfo = useSelector((state) => state.userLoginReducer.userInfo);

  // Check if test payment is enabled (only for admin users)
  const isTestPaymentEnabled = userInfo?.isAdmin && 
                               (import.meta.env.VITE_ENABLE_TEST_PAYMENT === 'true' || 
                                import.meta.env.MODE === 'development');

  useEffect(() => {
    getPaypalClientID();

    if (success && order && paymentResult) {
      dispatch({ type: ORDER_RESET });
      dispatch(orderPaymentAction(order._id, paymentResult));
      navigate(`/order/${order._id}`);
    }
  }, [success, dispatch, order, paymentResult, navigate]);

  const getPaypalClientID = async () => {
    try {
      const response = await axios.get(`${BASE_URL}/api/config/paypal`);
      const fetchedClientId = response.data;
      console.log('Fetched PayPal Client ID:', fetchedClientId);
      if (fetchedClientId && fetchedClientId.length > 0) {
        setClientId(fetchedClientId);
        setSdkReady(true);
      }
    } catch (error) {
      console.error("Error fetching PayPal client ID:", error);
      setSdkReady(false);
    }
  };

  const successPaymentHandler = async (paymentResult) => {
    try {
      setPaymentResult(paymentResult);
      dispatch(
        orderAction({
          orderItems: cart.cartItems,
          shippingAddress: cart.shippingAddress,
          totalPrice: total,
          paymentMethods: "paypal",
          price: subtotal,
          taxPrice: taxPrice,
          shippingPrice: shippingPrice,
        })
      );
    } catch (err) {
      console.error("Payment error:", err);
    }
  };

  const handleTestPayment = () => {
    const mockPaymentResult = {
      id: 'TEST_' + Date.now(),
      status: 'COMPLETED',
      create_time: new Date().toISOString(),
      payer: {
        email_address: 'test@medicalshop.com'
      }
    };
    successPaymentHandler(mockPaymentResult);
  };

  const saveShippingAddress = () => {
    if (!address || !city || !postalCode || !country) {
      alert("Please fill in all shipping address fields");
      return;
    }
    dispatch(
      saveShippingAddressAction({
        address,
        city,
        postalCode,
        country,
      })
    );
    setAddressSaved(true);
    setTimeout(() => setAddressSaved(false), 3000);
  };

  if (cartItems.length === 0) {
    return (
      <Layout>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <svg className="h-24 w-24 text-gray-400 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Your cart is empty</h2>
            <button
              onClick={() => navigate("/")}
              className="btn-medical-primary"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <PayPalScriptProvider 
        options={{ 
          "client-id": clientId || "test",
          currency: "USD",
          intent: "capture"
        }}
      >
        <div className="bg-gray-50 min-h-screen py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-8">Checkout</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left Column - Order Summary */}
              <div className="lg:col-span-2 space-y-6">
                {/* Cart Items */}
                <div className="bg-white rounded-xl shadow-sm p-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">Order Summary</h2>
                  <CartItem cartItems={cartItems} />
                </div>

                {/* Shipping Address */}
                <div className="bg-white rounded-xl shadow-sm p-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-6">Shipping Address</h2>
                  
                  {addressSaved && (
                    <div className="mb-4 bg-green-50 border border-green-200 rounded-lg p-4">
                      <p className="text-green-700 font-medium">Address saved successfully!</p>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Street Address
                      </label>
                      <input
                        type="text"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        className="input-medical"
                        placeholder="123 Main Street"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        City
                      </label>
                      <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="input-medical"
                        placeholder="New York"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Postal Code
                      </label>
                      <input
                        type="text"
                        value={postalCode}
                        onChange={(e) => setpostalCode(e.target.value)}
                        className="input-medical"
                        placeholder="10001"
                      />
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Country
                      </label>
                      <input
                        type="text"
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        className="input-medical"
                        placeholder="United States"
                      />
                    </div>
                  </div>

                  <button
                    onClick={saveShippingAddress}
                    className="mt-6 btn-medical-secondary w-full"
                  >
                    Save Shipping Address
                  </button>
                </div>
              </div>

              {/* Right Column - Price Summary & Payment */}
              <div className="lg:col-span-1">
                <div className="bg-white rounded-xl shadow-sm p-6 sticky top-24">
                  <h2 className="text-xl font-semibold text-gray-900 mb-6">Price Details</h2>

                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between text-gray-600">
                      <span>Subtotal</span>
                      <span className="font-medium">${subtotal}</span>
                    </div>
                    <div className="flex justify-between text-gray-600">
                      <span>Tax (15%)</span>
                      <span className="font-medium">${taxPrice}</span>
                    </div>
                    <div className="flex justify-between text-gray-600">
                      <span>Shipping</span>
                      <span className="font-medium">
                        {Number(shippingPrice) === 0 ? "FREE" : `${shippingPrice}`}
                      </span>
                    </div>
                    {Number(subtotal) > 100 && (
                      <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                        <p className="text-green-700 text-sm font-medium">
                          🎉 Free shipping on orders over $100!
                        </p>
                      </div>
                    )}
                    <div className="border-t border-gray-200 pt-4">
                      <div className="flex justify-between text-lg font-bold text-gray-900">
                        <span>Total</span>
                        <span className="text-blue-600">${total}</span>
                      </div>
                    </div>
                  </div>

                  {/* Payment Section */}
                  <div className="border-t border-gray-200 pt-6">
                    <h3 className="text-sm font-semibold text-gray-900 mb-4">Payment Method</h3>
                    
                    {/* Test Payment Button (Admin Only in Development) */}
                    {isTestPaymentEnabled && (
                      <div className="mb-4">
                        <button
                          onClick={handleTestPayment}
                          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-lg transition-colors shadow-sm"
                        >
                          💳 Complete Test Payment (Admin)
                        </button>
                        <p className="text-xs text-gray-500 text-center mt-2">
                          Admin test mode - simulates payment
                        </p>
                      </div>
                    )}

                    {/* PayPal Buttons */}
                    {clientId && sdkReady ? (
                      <div className={isTestPaymentEnabled ? "border-t border-gray-200 pt-4" : ""}>
                        {isTestPaymentEnabled && (
                          <p className="text-xs text-gray-500 mb-3 text-center">Or pay with PayPal / Card:</p>
                        )}
                        <PayPalButtons
                          createOrder={(data, actions) => {
                            return actions.order.create({
                              purchase_units: [{
                                amount: {
                                  currency_code: "USD",
                                  value: total,
                                },
                              }],
                            });
                          }}
                          onApprove={(data, actions) => {
                            return actions.order.capture().then(function (details) {
                              successPaymentHandler(details);
                            });
                          }}
                          onError={(err) => {
                            console.error("PayPal Error:", err);
                          }}
                          style={{
                            layout: "vertical",
                            color: "blue",
                            shape: "rect",
                            label: "pay",
                          }}
                        />
                        {!isTestPaymentEnabled && (
                          <p className="text-xs text-gray-500 text-center mt-3">
                            Pay with PayPal or Debit/Credit Card
                          </p>
                        )}
                      </div>
                    ) : (
                      <div className="text-center py-4">
                        <div className="spinner mx-auto mb-2"></div>
                        <p className="text-gray-600 text-sm">Loading payment options...</p>
                      </div>
                    )}
                  </div>

                  <div className="mt-6 text-center">
                    <p className="text-xs text-gray-500">
                      Secure payment powered by PayPal
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </PayPalScriptProvider>
    </Layout>
  );
}
