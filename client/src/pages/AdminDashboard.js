import React from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import "./AdminDashboard.css";

function AdminDashboard() {
    const { user } = useSelector((state) => state.auth);

    if (!user || user.role !== "admin") {
        return <Navigate to="/" />;
    }

    return (
        <div className="admin-dashboard">
            <h1>Admin Dashboard</h1>
            <div className="admin-grid">
                <div className="admin-card">
                    <h3>Total Users</h3>
                    <p className="stat-number">--</p>
                </div>
                <div className="admin-card">
                    <h3>Total Products</h3>
                    <p className="stat-number">--</p>
                </div>
                <div className="admin-card">
                    <h3>Total Orders</h3>
                    <p className="stat-number">--</p>
                </div>
                <div className="admin-card">
                    <h3>Total Revenue</h3>
                    <p className="stat-number">$--</p>
                </div>
            </div>

            <div className="admin-sections">
                <div className="admin-section">
                    <h2>Recent Orders</h2>
                    <p>Order management section coming soon...</p>
                </div>
                <div className="admin-section">
                    <h2>Product Management</h2>
                    <p>Product management section coming soon...</p>
                </div>
                <div className="admin-section">
                    <h2>User Management</h2>
                    <p>User management section coming soon...</p>
                </div>
            </div>
        </div>
    );
}

export default AdminDashboard;
