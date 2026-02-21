import React from 'react';
import './Safari.css';

const Safari = ({ children }) => {
    return (
        <div className="safari-browser">
            <div className="safari-navbar">
                <div className="safari-nav-left">
                    <div className="nav-btn">‹</div>
                    <div className="nav-btn">›</div>
                </div>
                <div className="safari-address-bar">
                    <span className="address-icon">🔒</span>
                    <span className="address-text">divyansh.kumar.singh</span>
                    <span className="address-refresh">↻</span>
                </div>
                <div className="safari-nav-right">
                    <div className="nav-btn">⊞</div>
                    <div className="nav-btn">↑</div>
                </div>
            </div>
            <div className="safari-content">
                {children}
            </div>
        </div>
    );
};

export default Safari;
