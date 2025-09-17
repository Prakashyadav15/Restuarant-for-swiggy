import React, { useState, useEffect } from 'react';
import Cookies from 'js-cookie';
import io from 'socket.io-client';
import "./current.css"
const SERVER_URL = "http://localhost:3000";
const socket = io(SERVER_URL);
function Currentorder(){
    const [orders,setOrders]=useState([])
    const restaurantData = JSON.parse(localStorage.getItem('restaurantInfo'));
    const restaurantId = restaurantData?.restaurantId
    console.log(restaurantId)
    useEffect(() => {
        const fetchInitialOrders = async () => {
            const token = Cookies.get('token res'); // Use your owner's token
            if (!token) return;

            try {
                const response = await fetch('http://localhost:3000/live-orders', {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                if (response.ok) {
                    const initialOrders = await response.json();
                    setOrders(initialOrders);
                }
            } catch (err) {
                console.error("Failed to fetch initial orders:", err);
            }
        };

        fetchInitialOrders();
        if (!restaurantId) return; 
        socket.emit('join_restaurant_room', restaurantId);

        const handleNewOrder = (newOrder) => {
            alert(`New Order Received! #${newOrder.order_id}`);
            setOrders(prevOrders => [newOrder, ...prevOrders]);
        };

        socket.on('new_order', handleNewOrder);

        return () => {
            socket.off('new_order', handleNewOrder);
        };
    }, [restaurantId]);

    const handleUpdateStatus = async (orderId, newStatus) => {
        const token = Cookies.get('token res'); // Make sure you have the owner's token
        try {
            const response = await fetch(`http://localhost:3000/update-order-status/${orderId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
                body: JSON.stringify({ status: newStatus })
            });

            if (response.ok) {
                setOrders(prevOrders =>
                    prevOrders.map(order =>
                        order.order_id === orderId ? { ...order, status: newStatus } : order
                    )
                );
            } else {
                alert("Failed to update status.");
            }
        } catch (err) {
            console.error("Error:", err);
        }
    };

    return(
        <div className="current">
            <h1>Live Orders</h1>
            <div className="order-list">
                {orders.length === 0 ? (
                    <p>No live orders yet.</p>
                ) : (
                    orders.map(order => (
                        <div key={order.order_id} className="order-card">
                            <h3>Order #{order.order_id} (User ID: {order.user_id} Customer: {order.username}) </h3>
                            <ul>
                                {JSON.parse(order.items).map(item => (
                                    <li key={item.id}> {item.name}</li>
                                ))}
                            </ul>
                            <p className="total">Total: ₹{order.total_price}</p>
                            <div className="status-control">
                                <label>Status: </label>
                                <select
                                    value={order.status}
                                    onChange={(e) => handleUpdateStatus(order.order_id, e.target.value)}
                                >
                                    <option value="Placed">Placed</option>
                                    <option value="Accepted">Accepted</option>
                                    <option value="Preparing">Preparing</option>
                                    <option value="Ready">Ready for Pickup</option>
                                    <option value="completed">Completed</option>
                                </select>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    )
}
export default Currentorder