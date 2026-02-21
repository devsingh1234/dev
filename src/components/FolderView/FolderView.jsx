import React from 'react';
import './FolderView.css';

const FolderView = ({ items, onOpenItem }) => {
    return (
        <div className="folder-view">
            {items.map(item => (
                <div key={item.name} className="folder-item" onDoubleClick={() => onOpenItem(item)}>
                    <div className="item-icon">
                        {item.type === 'folder' ? '📁' : '📄'}
                    </div>
                    <span className="item-name">{item.name}</span>
                </div>
            ))}
        </div>
    );
};

export default FolderView;
