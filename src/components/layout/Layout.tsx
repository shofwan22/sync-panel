import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Activity, Menu, X } from 'lucide-react';
import { ThemeToggle } from '../ThemeToggle/ThemeToggle';
import styles from './Layout.module.css';
import { cn } from '../../lib/utils';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className={styles.container}>
      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div 
          className={styles.sidebarOverlay} 
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={cn(styles.sidebar, isSidebarOpen && styles.sidebarOpen)}>
        <div className={styles.logoContainer}>
          <div className={styles.logoMark}>//</div>
          <span className={styles.logoText}>Sync Panel</span>
          {/* Close button on mobile */}
          <button 
            className={styles.mobileCloseBtn}
            onClick={() => setIsSidebarOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <nav className={styles.nav}>
          <NavLink
            to="/"
            end
            className={({ isActive }) => cn(styles.navItem, isActive && styles.active)}
          >
            <Activity size={18} />
            Integrations
          </NavLink>
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className={styles.main}>
        <header className={styles.header}>
          <div className={styles.headerLeft}>
            <button 
              className={styles.mobileMenuBtn}
              onClick={() => setIsSidebarOpen(true)}
            >
              <Menu size={20} />
            </button>
            <div className={styles.headerBreadcrumbs}>
              <span className={styles.desktopOnly}>Workspace</span>
              <span className={cn(styles.separator, styles.desktopOnly)}>/</span>
              <span className={styles.current}>Integrations</span>
            </div>
          </div>
          <div className={styles.userProfile}>
            <ThemeToggle />
            <div className={styles.avatar}>A</div>
            <span className={cn(styles.userName, styles.desktopOnly)}>AdminUser</span>
          </div>
        </header>

        <div className={styles.content}>
          {children}
        </div>
      </main>
    </div>
  );
};
