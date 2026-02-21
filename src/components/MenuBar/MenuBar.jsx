import React, { useState, useEffect } from 'react';
import './MenuBar.css';

const MenuBar = () => {
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    const formatTime = (date) => {
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    const formatDate = (date) => {
        return date.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' });
    };

    return (
        <div className="menubar glass">
            <div className="menubar-left">
                <div className="menu-item apple-icon"></div>
                <div className="menu-item bold">Finder</div>
                <div className="menu-item">File</div>
                <div className="menu-item">Edit</div>
                <div className="menu-item">View</div>
                <div className="menu-item">Go</div>
                <div className="menu-item">Window</div>
                <div className="menu-item">Help</div>
            </div>
            <div className="menubar-right">
                <div className="menu-item">Wi-Fi</div>
                <div className="menu-item">Battery</div>
                <div className="menu-item">Control Center</div>
                <div className="menu-item datetime">
                    {formatDate(time)} {formatTime(time)}
                </div>
            </div>
        </div>
    );
};

export default MenuBar;
