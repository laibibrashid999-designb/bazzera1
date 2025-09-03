import React from 'react';

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
}

const Link: React.FC<LinkProps> = ({ href, children, onClick, ...props }) => {
  const isExternal = href.startsWith('http');

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isExternal) {
      // Let the browser handle the external link navigation
      return;
    }
    
    e.preventDefault();

    // Call the passed onClick handler if it exists (e.g., to close a dropdown)
    if (onClick) {
      onClick(e);
    }

    // Only update hash if it's different to trigger the router
    if (window.location.hash !== href) {
      window.location.hash = href;
    } else {
      // If we are already on the page, the hashchange event won't fire.
      // Manually scroll to top for a consistent experience.
      window.scrollTo(0, 0);
    }
  };

  if (isExternal) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
        {children}
      </a>
    );
  }

  return (
    <a href={href} onClick={handleClick} {...props}>
      {children}
    </a>
  );
};

export default Link;