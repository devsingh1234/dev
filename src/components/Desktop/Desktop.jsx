import React, { useState, useEffect } from 'react';
import MenuBar from '../MenuBar/MenuBar';
import Dock from '../Dock/Dock';
import DesktopIcon from '../DesktopIcon/DesktopIcon';
import Window from '../Window/Window';
import FolderView from '../FolderView/FolderView';
import ASCIIText from '../ASCIIText/ASCIIText';
import Safari from '../Safari/Safari';
import AboutMe from '../AboutMe/AboutMe';
import FaultyTerminal from '../FaultyTerminal/FaultyTerminal';
import './Desktop.css';

const Desktop = () => {
    const [openWindows, setOpenWindows] = useState([]);
    const [activeWindow, setActiveWindow] = useState(null);

    // Default open Safari on launch
    useEffect(() => {
        openSafari();
    }, []);

    const toggleWindow = (id, title, content) => {
        const existing = openWindows.find(w => w.id === id);
        if (existing) {
            setActiveWindow(id);
        } else {
            setOpenWindows([...openWindows, { id, title, content }]);
            setActiveWindow(id);
        }
    };

    const openSafari = () => {
        toggleWindow('safari', 'Safari - About Me',
            <Safari>
                <AboutMe />
            </Safari>
        );
    };

    const closeWindow = (id) => {
        setOpenWindows(openWindows.filter(w => w.id !== id));
        if (activeWindow === id) setActiveWindow(null);
    };

    const rootItems = [
        { name: 'Public', type: 'folder', id: 'public-folder' },
        { name: 'Users', type: 'folder', id: 'users-folder' },
        { name: 'System', type: 'folder', id: 'system-folder' },
        { name: 'Applications', type: 'folder', id: 'apps-folder' },
    ];

    const publicItems = [
        { name: 'Welcome', type: 'file', id: 'ascii-app' },
        { name: 'About.txt', type: 'file', id: 'about-file' },
        { name: 'Contact.txt', type: 'file', id: 'contact-file' },
    ];

    const openItem = (item) => {
        if (item.id === 'public-folder') {
            toggleWindow('public', 'Public',
                <FolderView items={publicItems} onOpenItem={openItem} />
            );
        } else if (item.id === 'ascii-app') {
            toggleWindow('ascii', 'Welcome to my Portfolio',
                <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#060010', overflow: 'hidden' }}>
                    <div style={{ width: '80%', height: '80%' }}>
                        <ASCIIText
                            text="DIVYANSH"
                            asciiFontSize={4}
                            textFontSize={80}
                            textColor="#fdf9f3"
                            planeBaseHeight={4}
                            enableWaves={true}
                        />
                    </div>
                </div>
            );
        }
    };

    return (
        <div className="desktop">
            <FaultyTerminal
                scale={1.2}
                digitSize={1.5}
                brightness={0.4}
                tint="#ffffff"
            />
            <MenuBar />

            <div className="desktop-icons">
                <DesktopIcon
                    id="mac-hd"
                    title="Macintosh HD"
                    icon="/icons/disk.png"
                    onOpen={() => toggleWindow('mac-hd', 'Macintosh HD',
                        <FolderView items={rootItems} onOpenItem={openItem} />
                    )}
                />
            </div>

            {openWindows.map(win => (
                <Window
                    key={win.id}
                    id={win.id}
                    title={win.title}
                    isActive={activeWindow === win.id}
                    onClose={() => closeWindow(win.id)}
                    onFocus={() => setActiveWindow(win.id)}
                >
                    {win.content}
                </Window>
            ))}

            <Dock onAppClick={(appName) => {
                if (appName === 'Safari') openSafari();
            }} />
        </div>
    );
};

export default Desktop;
