import React, { useEffect } from 'react';

interface FacebookFeedProps {
  pageUrl: string;
}

const FacebookFeed: React.FC<FacebookFeedProps> = ({ pageUrl }) => {
  useEffect(() => {
    // Debounced resize handler to re-parse FB widget
    let resizeTimer: ReturnType<typeof setTimeout>;
    
    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (window.FB) {
          window.FB.XFBML.parse();
        }
      }, 500);
    };

    window.addEventListener('resize', handleResize);

    // Load Facebook SDK if not already loaded or just parse if it is
    if (window.FB) {
      window.FB.XFBML.parse();
    } else if (!document.getElementById('facebook-jssdk')) {
      const script = document.createElement('script');
      script.id = 'facebook-jssdk';
      script.src = "https://connect.facebook.net/en_US/sdk.js#xfbml=1&version=v18.0";
      script.async = true;
      script.defer = true;
      script.crossOrigin = "anonymous";
      
      script.onload = () => {
        if (window.FB) {
          window.FB.XFBML.parse();
        }
      };
      
      document.body.appendChild(script);
    }

    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(resizeTimer);
    };
  }, []);

  return (
    <div className="flex flex-col items-center w-full bg-[var(--surface)] border border-[var(--border)] p-2 sm:p-6 rounded-xl shadow-sm transition-all duration-300">
      <h3 className="font-heading text-lg sm:text-xl text-[var(--foreground)] mb-6 self-start px-2 sm:px-0 uppercase tracking-widest opacity-80">
        Latest Facebook Posts
      </h3>
      <div className="w-full flex justify-center overflow-hidden bg-white/5 rounded-lg min-h-[500px]">
        {/* Facebook Page Plugin */}
        <div 
          className="fb-page" 
          data-href={pageUrl}
          data-tabs="timeline" 
          data-width="500" 
          data-height="800" 
          data-small-header="false" 
          data-adapt-container-width="true" 
          data-hide-cover="false" 
          data-show-facepile="true"
        >
          <blockquote cite={pageUrl} className="fb-xfbml-parse-ignore">
            <a href={pageUrl}>JPCS - UE Manila Chapter</a>
          </blockquote>
        </div>
      </div>
    </div>
  );
};

export default FacebookFeed;

// Type definition for window.FB
declare global {
  interface FacebookSDK {
    XFBML: {
      parse: () => void;
    };
  }

  interface Window {
    FB?: FacebookSDK;
  }
}
