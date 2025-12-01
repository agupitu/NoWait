import React from 'react';
import BottomNav from './BottomNav';

const Layout = ({ children }) => {
    return (
        <div className="layout">
            <main className="content" style={{ paddingBottom: 'calc(80px + var(--safe-area-bottom))' }}>
                {children}
            </main>
            <BottomNav />
        </div>
    );
};

export default Layout;
