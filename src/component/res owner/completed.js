import React, { useState, useEffect } from 'react';
import Cookies from 'js-cookie';
import io from 'socket.io-client';
import "./current.css"
const SERVER_URL = "http://localhost:3000";
const socket = io(SERVER_URL);
function Completedorder(){
    const [orders,setOrders]=useState([])
    const restaurantData = JSON.parse(localStorage.getItem('restaurantInfo'));
    const restaurantId = restaurantData?.restaurantId
    console.log(restaurantId)
    useEffect(() => {
        const fetchInitialOrders = async () => {
            const token = Cookies.get('token res'); // Use your owner's token
            if (!token) return;

            try {
                const response = await fetch('http://localhost:3000/completed-orders', {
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

        
    }, [restaurantId]);

   

    return(
        <div className="current">
            <h1>Completed orders</h1>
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
                                <p className='status'>Status: </p>
                                <p className='completed'>Completed</p>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    )
}
export default Completedorder