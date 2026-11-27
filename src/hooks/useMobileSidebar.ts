import { useState, useEffect, useCallback } from 'react';

export function useMobileSidebar() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [tocOpen, setTocOpen] = useState(false);
  
  const openSidebar = useCallback(() => setSidebarOpen(true), []);
  const closeSidebar = useCallback(() => setSidebarOpen(false), []);
  const toggleSidebar = useCallback(() => setSidebarOpen(prev => !prev), []);
  
  const openToc = useCallback(() => setTocOpen(true), []);
  const closeToc = useCallback(() => setTocOpen(false), []);
  const toggleToc = useCallback(() => setTocOpen(prev => !prev), []);
  
  const closeAll = useCallback(() => {
    setSidebarOpen(false);
    setTocOpen(false);
  }, []);
  
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setSidebarOpen(false);
        setTocOpen(false);
      }
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  
  useEffect(() => {
    if (sidebarOpen || tocOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [sidebarOpen, tocOpen]);
  
  return {
    sidebarOpen,
    tocOpen,
    openSidebar,
    closeSidebar,
    toggleSidebar,
    openToc,
    closeToc,
    toggleToc,
    closeAll,
  };
}