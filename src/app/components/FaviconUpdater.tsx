import { useEffect } from 'react';
import faviconImg from 'figma:asset/e521a0edcb661e70729003fc062d3e6d080ec2a6.png';

export function FaviconUpdater() {
  useEffect(() => {
    // Update the favicon link elements
    const updateFavicon = () => {
      // Remove old favicon links
      const existingLinks = document.querySelectorAll('link[rel*="icon"]');
      existingLinks.forEach(link => link.remove());

      // Add new favicon link
      const link = document.createElement('link');
      link.rel = 'icon';
      link.type = 'image/png';
      link.href = faviconImg;
      document.head.appendChild(link);

      // Add apple-touch-icon
      const appleLink = document.createElement('link');
      appleLink.rel = 'apple-touch-icon';
      appleLink.href = faviconImg;
      document.head.appendChild(appleLink);
    };

    updateFavicon();
  }, []);

  return null;
}