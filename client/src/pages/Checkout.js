import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { createOrder } from "../redux/slices/orderSlice";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "./Checkout.css";

function Checkout() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { items, totalPrice } = useSelector((state) => state.cart);
    const { loading } = useSelector((state) => state.orders);
    const [formData, setFormData] = useState({
        shippingAddress: {
            street: "",
            city: "",
            state: "",
            zipCode: "",
            country: "",
        },
        paymentMethod: "credit_card",
    });

    if (items.length === 0) {
        return (
            <div className="checkout-empty">
                <p>Your cart is empty. Please add items before checkout.</p>
            </div>
        );
    }

    const handleChange = (e) => {
        const { name, value } = e.target;
        if (name.startsWith("address.")) {
            const field = name.replace("address.", "");
            setFormData((prev) => ({
                ...prev,
                shippingAddress: { ...prev.shippingAddress, [field]: value },
            }));
        } else {
            setFormData((prev) => ({ ...prev, [name]: value }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (
            !formData.shippingAddress.street ||
            !formData.shippingAddress.city ||
            !formData.shippingAddress.zipCode ||
            !formData.shippingAddress.country
        ) {
            toast.error("Please fill in all address fields");
            return;
        }

        dispatch(createOrder(formData)).then((result) => {
            if (!result.error) {
                toast.success("Order placed successfully!");
                navigate("/orders");
            } else {
                toast.error(result.payload);
            }
        });
    };

    return (
        <div className="checkout">
            <h1>Checkout</h1>
            <div className="checkout-container">
                <form onSubmit={handleSubmit} className="checkout-form">
                    <h2>Shipping Address</h2>
                    <div className="form-group">
                        <label>Street:</label>
                        <input
                            type="text"
                            name="address.street"
                            value={formData.shippingAddress.street}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>City:</label>
                        <input
                            type="text"
                            name="address.city"
                            value={formData.shippingAddress.city}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>State:</label>
                        <input
                            type="text"
                            name="address.state"
                            value={formData.shippingAddress.state}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="form-group">
                        <label>Zip Code:</label>
                        <input
                            type="text"
                            name="address.zipCode"
                            value={formData.shippingAddress.zipCode}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Country:</label>
                        <input
                            type="text"
                            name="address.country"
                            value={formData.shippingAddress.country}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <h2>Payment Method</h2>
                    <div className="form-group">
                        <label>Payment Method:</label>
                        <select
                            name="paymentMethod"
                            value={formData.paymentMethod}
                            onChange={handleChange}
                        >
                            <option value="credit_card">Credit Card</option>
                            <option value="debit_card">Debit Card</option>
                            <option value="upi">UPI</option>
                            <option value="wallet">Digital Wallet</option>
                        </select>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="place-order-btn"
                    >
                        {loading ? "Processing..." : "Place Order"}
                    </button>
                </form>

                <div className="order-summary">
                    <h2>Order Summary</h2>
                    <div className="summary-items">
                        {items.map((item) => (
                            <div
                                key={item.product._id}
                                className="summary-item"
                            >
                                <div>
                                    <span>{item.product.name}</span>
                                    <span className="qty">
                                        x{item.quantity}
                                    </span>
                                </div>
                                <span className="price">
                                    ${(item.price * item.quantity).toFixed(2)}
                                </span>
                            </div>
                        ))}
                    </div>
                    <div className="summary-totals">
                        <div className="total-row">
                            <span>Subtotal:</span>
                            <span>${totalPrice.toFixed(2)}</span>
                        </div>
                        <div className="total-row">
                            <span>Shipping:</span>
                            <span>FREE</span>
                        </div>
                        <div className="total-row">
                            <span>Tax (8%):</span>
                            <span>${(totalPrice * 0.08).toFixed(2)}</span>
                        </div>
                        <div className="total-row grand-total">
                            <span>Total:</span>
                            <span>${(totalPrice * 1.08).toFixed(2)}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Checkout;
