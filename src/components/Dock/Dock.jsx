import React from 'react';
import './Dock.css';

const Dock = ({ onAppClick }) => {
    const apps = [
        { name: 'Finder', icon: 'https://raw.githubusercontent.com/Prajwal-PK/macOS-Icons/master/icons/Finder.png' },
        { name: 'Safari', icon: 'https://raw.githubusercontent.com/Prajwal-PK/macOS-Icons/master/icons/Safari.png' },
        { name: 'Messages', icon: 'https://raw.githubusercontent.com/Prajwal-PK/macOS-Icons/master/icons/Messages.png' },
        { name: 'Mail', icon: 'https://raw.githubusercontent.com/Prajwal-PK/macOS-Icons/master/icons/Mail.png' },
        { name: 'Photos', icon: 'https://raw.githubusercontent.com/Prajwal-PK/macOS-Icons/master/icons/Photos.png' },
        { name: 'Terminal', icon: 'https://raw.githubusercontent.com/Prajwal-PK/macOS-Icons/master/icons/Terminal.png' },
        { name: 'App Store', icon: 'https://raw.githubusercontent.com/Prajwal-PK/macOS-Icons/master/icons/App%20Store.png' }
    ];

    return (
        <div className="dock-container">
            <div className="dock glass">
                {apps.map(app => (
                    <div
                        key={app.name}
                        className="dock-item"
                        title={app.name}
                        onClick={() => onAppClick && onAppClick(app.name)}
                    >
                        <img src={app.icon} alt={app.name} />
                        <div className="dock-dot"></div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Dock;
