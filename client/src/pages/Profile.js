import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getUserProfile } from "../redux/slices/authSlice";
import { toast } from "react-toastify";
import axios from "../utils/api";
import "./Profile.css";

function Profile() {
    const dispatch = useDispatch();
    const { user, loading } = useSelector((state) => state.auth);
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        address: {
            street: "",
            city: "",
            state: "",
            zipCode: "",
            country: "",
        },
    });

    useEffect(() => {
        dispatch(getUserProfile());
    }, [dispatch]);

    useEffect(() => {
        if (user) {
            setFormData({
                name: user.name || "",
                phone: user.phone || "",
                address: user.address || {},
            });
        }
    }, [user]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        if (name.startsWith("address.")) {
            const field = name.replace("address.", "");
            setFormData((prev) => ({
                ...prev,
                address: { ...prev.address, [field]: value },
            }));
        } else {
            setFormData((prev) => ({ ...prev, [name]: value }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem("token");
            await axios.put("/api/users/profile", formData, {
                headers: { Authorization: `Bearer ${token}` },
            });
            toast.success("Profile updated successfully!");
            setIsEditing(false);
            dispatch(getUserProfile());
        } catch (error) {
            toast.error(error.response?.data?.message || "Update failed");
        }
    };

    if (loading) return <div className="loading">Loading profile...</div>;

    return (
        <div className="profile">
            <h1>My Profile</h1>
            <div className="profile-card">
                {!isEditing ? (
                    <div className="profile-view">
                        <div className="profile-section">
                            <h3>Personal Information</h3>
                            <div className="info-item">
                                <span className="label">Name:</span>
                                <span className="value">{user?.name}</span>
                            </div>
                            <div className="info-item">
                                <span className="label">Email:</span>
                                <span className="value">{user?.email}</span>
                            </div>
                            <div className="info-item">
                                <span className="label">Phone:</span>
                                <span className="value">
                                    {user?.phone || "Not provided"}
                                </span>
                            </div>
                        </div>

                        <div className="profile-section">
                            <h3>Address</h3>
                            <div className="info-item">
                                <span className="label">Street:</span>
                                <span className="value">
                                    {user?.address?.street || "Not provided"}
                                </span>
                            </div>
                            <div className="info-item">
                                <span className="label">City:</span>
                                <span className="value">
                                    {user?.address?.city || "Not provided"}
                                </span>
                            </div>
                            <div className="info-item">
                                <span className="label">State:</span>
                                <span className="value">
                                    {user?.address?.state || "Not provided"}
                                </span>
                            </div>
                            <div className="info-item">
                                <span className="label">Zip Code:</span>
                                <span className="value">
                                    {user?.address?.zipCode || "Not provided"}
                                </span>
                            </div>
                            <div className="info-item">
                                <span className="label">Country:</span>
                                <span className="value">
                                    {user?.address?.country || "Not provided"}
                                </span>
                            </div>
                        </div>

                        <button
                            className="edit-btn"
                            onClick={() => setIsEditing(true)}
                        >
                            Edit Profile
                        </button>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="profile-edit">
                        <h3>Edit Profile</h3>
                        <div className="form-group">
                            <label>Name:</label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="form-group">
                            <label>Phone:</label>
                            <input
                                type="tel"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="form-group">
                            <label>Street:</label>
                            <input
                                type="text"
                                name="address.street"
                                value={formData.address.street || ""}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="form-group">
                            <label>City:</label>
                            <input
                                type="text"
                                name="address.city"
                                value={formData.address.city || ""}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="form-group">
                            <label>State:</label>
                            <input
                                type="text"
                                name="address.state"
                                value={formData.address.state || ""}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="form-group">
                            <label>Zip Code:</label>
                            <input
                                type="text"
                                name="address.zipCode"
                                value={formData.address.zipCode || ""}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="form-group">
                            <label>Country:</label>
                            <input
                                type="text"
                                name="address.country"
                                value={formData.address.country || ""}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="button-group">
                            <button type="submit">Save Changes</button>
                            <button
                                type="button"
                                onClick={() => setIsEditing(false)}
                                className="cancel-btn"
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                )}
            </div>
        </div>
    );
}

export default Profile;
