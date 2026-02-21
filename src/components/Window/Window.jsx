import React, { useState, useRef } from 'react';
import './Window.css';

const Window = ({ id, title, children, onClose, onFocus, isActive }) => {
    const [pos, setPos] = useState({ x: 100 + (Math.random() * 50), y: 100 + (Math.random() * 50) });
    const isDragging = useRef(false);
    const offset = useRef({ x: 0, y: 0 });

    const handleMouseDown = (e) => {
        onFocus();
        isDragging.current = true;
        offset.current = {
            x: e.clientX - pos.x,
            y: e.clientY - pos.y
        };
        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('mouseup', handleMouseUp);
    };

    const handleMouseMove = (e) => {
        if (!isDragging.current) return;
        setPos({
            x: e.clientX - offset.current.x,
            y: e.clientY - offset.current.y
        });
    };

    const handleMouseUp = () => {
        isDragging.current = false;
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', handleMouseUp);
    };

    return (
        <div
            className={`window glass ${isActive ? 'active' : ''}`}
            style={{
                left: pos.x,
                top: pos.y,
                zIndex: isActive ? 101 : 100
            }}
            onClick={onFocus}
        >
            <div className="window-header" onMouseDown={handleMouseDown}>
                <div className="window-controls">
                    <div className="control close" onClick={(e) => { e.stopPropagation(); onClose(); }}></div>
                    <div className="control minimize"></div>
                    <div className="control maximize"></div>
                </div>
                <div className="window-title">{title}</div>
            </div>
            <div className="window-content">
                {children}
            </div>
        </div>
    );
};

export default Window;
