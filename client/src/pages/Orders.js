import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUserOrders } from "../redux/slices/orderSlice";
import { FaBox } from "react-icons/fa";
import "./Orders.css";

function Orders() {
    const dispatch = useDispatch();
    const { orders, loading } = useSelector((state) => state.orders);

    useEffect(() => {
        dispatch(fetchUserOrders());
    }, [dispatch]);

    if (loading) return <div className="loading">Loading orders...</div>;

    if (orders.length === 0) {
        return (
            <div className="orders-empty">
                <FaBox className="empty-icon" />
                <h2>No orders yet</h2>
                <p>You haven't placed any orders yet. Start shopping now!</p>
            </div>
        );
    }

    const getStatusColor = (status) => {
        switch (status) {
            case "pending":
                return "status-pending";
            case "confirmed":
                return "status-confirmed";
            case "processing":
                return "status-processing";
            case "shipped":
                return "status-shipped";
            case "delivered":
                return "status-delivered";
            case "cancelled":
                return "status-cancelled";
            default:
                return "";
        }
    };

    return (
        <div className="orders">
            <h1>My Orders</h1>
            <div className="orders-container">
                {orders.map((order) => (
                    <div key={order._id} className="order-card">
                        <div className="order-header">
                            <div>
                                <h3>
                                    Order #
                                    {order._id.substring(0, 8).toUpperCase()}
                                </h3>
                                <p className="order-date">
                                    Placed on{" "}
                                    {new Date(
                                        order.createdAt,
                                    ).toLocaleDateString()}
                                </p>
                            </div>
                            <span
                                className={`status-badge ${getStatusColor(order.status)}`}
                            >
                                {order.status.charAt(0).toUpperCase() +
                                    order.status.slice(1)}
                            </span>
                        </div>

                        <div className="order-items">
                            <h4>Items:</h4>
                            {order.items.map((item, index) => (
                                <div key={index} className="order-item">
                                    <span>{item.product.name}</span>
                                    <span>x{item.quantity}</span>
                                    <span className="item-price">
                                        $
                                        {(item.price * item.quantity).toFixed(
                                            2,
                                        )}
                                    </span>
                                </div>
                            ))}
                        </div>

                        <div className="order-details">
                            <div className="detail-row">
                                <span>Total Amount:</span>
                                <span className="amount">
                                    ${order.totalAmount.toFixed(2)}
                                </span>
                            </div>
                            <div className="detail-row">
                                <span>Payment Status:</span>
                                <span
                                    className={`payment-status ${order.paymentStatus}`}
                                >
                                    {order.paymentStatus}
                                </span>
                            </div>
                            {order.trackingNumber && (
                                <div className="detail-row">
                                    <span>Tracking Number:</span>
                                    <span>{order.trackingNumber}</span>
                                </div>
                            )}
                            {order.estimatedDelivery && (
                                <div className="detail-row">
                                    <span>Estimated Delivery:</span>
                                    <span>
                                        {new Date(
                                            order.estimatedDelivery,
                                        ).toLocaleDateString()}
                                    </span>
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Orders;
