import React from 'react';
import './DesktopIcon.css';

const DesktopIcon = ({ title, icon, onOpen }) => {
    return (
        <div className="desktop-icon" onDoubleClick={onOpen}>
            <div className="icon-wrapper">
                {/* Fallback to emoji if icon fails for now */}
                <div className="icon-placeholder">📁</div>
            </div>
            <span className="icon-title">{title}</span>
        </div>
    );
};

export default DesktopIcon;
