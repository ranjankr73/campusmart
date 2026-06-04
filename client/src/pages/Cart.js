import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
    fetchCart,
    removeFromCart,
    updateCartItem,
} from "../redux/slices/cartSlice";
import { Link, useNavigate } from "react-router-dom";
import { FaTrash } from "react-icons/fa";
import "./Cart.css";

function Cart() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { items, totalPrice, loading } = useSelector((state) => state.cart);
    const { isAuthenticated } = useSelector((state) => state.auth);

    useEffect(() => {
        if (isAuthenticated) {
            dispatch(fetchCart());
        }
    }, [dispatch, isAuthenticated]);

    const handleRemove = (productId) => {
        dispatch(removeFromCart(productId));
    };

    const handleQuantityChange = (productId, quantity) => {
        if (quantity > 0) {
            dispatch(updateCartItem({ productId, quantity }));
        }
    };

    const handleCheckout = () => {
        navigate("/checkout");
    };

    if (!isAuthenticated) {
        return (
            <div className="cart">
                <div className="empty-cart">
                    <p>
                        Please <Link to="/login">login</Link> to view your cart
                    </p>
                </div>
            </div>
        );
    }

    if (loading) {
        return <div className="loading">Loading cart...</div>;
    }

    if (items.length === 0) {
        return (
            <div className="cart">
                <div className="empty-cart">
                    <h2>Your cart is empty</h2>
                    <p>Continue shopping to add items to your cart</p>
                    <Link to="/" className="continue-shopping-btn">
                        Continue Shopping
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="cart">
            <h1>Shopping Cart</h1>
            <div className="cart-container">
                <div className="cart-items">
                    {items.map((item) => (
                        <div key={item.product._id} className="cart-item">
                            <img
                                src={item.product.image}
                                alt={item.product.name}
                            />
                            <div className="item-details">
                                <Link
                                    to={`/product/${item.product._id}`}
                                    className="item-name"
                                >
                                    {item.product.name}
                                </Link>
                                <p className="item-category">
                                    {item.product.category}
                                </p>
                            </div>
                            <div className="item-price">
                                ${(item.price * item.quantity).toFixed(2)}
                            </div>
                            <div className="quantity-control">
                                <button
                                    onClick={() =>
                                        handleQuantityChange(
                                            item.product._id,
                                            item.quantity - 1,
                                        )
                                    }
                                >
                                    -
                                </button>
                                <input
                                    type="number"
                                    value={item.quantity}
                                    onChange={(e) =>
                                        handleQuantityChange(
                                            item.product._id,
                                            parseInt(e.target.value),
                                        )
                                    }
                                />
                                <button
                                    onClick={() =>
                                        handleQuantityChange(
                                            item.product._id,
                                            item.quantity + 1,
                                        )
                                    }
                                    disabled={
                                        item.quantity >= item.product.stock
                                    }
                                >
                                    +
                                </button>
                            </div>
                            <button
                                className="remove-btn"
                                onClick={() => handleRemove(item.product._id)}
                            >
                                <FaTrash />
                            </button>
                        </div>
                    ))}
                </div>

                <div className="cart-summary">
                    <h2>Order Summary</h2>
                    <div className="summary-item">
                        <span>Subtotal:</span>
                        <span>${totalPrice.toFixed(2)}</span>
                    </div>
                    <div className="summary-item">
                        <span>Shipping:</span>
                        <span>FREE</span>
                    </div>
                    <div className="summary-item">
                        <span>Tax:</span>
                        <span>${(totalPrice * 0.08).toFixed(2)}</span>
                    </div>
                    <div className="summary-total">
                        <span>Total:</span>
                        <span>${(totalPrice * 1.08).toFixed(2)}</span>
                    </div>
                    <button className="checkout-btn" onClick={handleCheckout}>
                        Proceed to Checkout
                    </button>
                    <Link to="/" className="continue-shopping-link">
                        Continue Shopping
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default Cart;
