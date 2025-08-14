
import React from "react";

export default function Layout({ children }) {
  return (
    <div className="min-h-screen">
      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700&display=swap');
        
        :root {
          --font-inter: 'Inter', sans-serif;
          --font-cairo: 'Cairo', sans-serif;
        }
        
        body {
          font-family: var(--font-inter);
          margin: 0;
          padding: 0;
        }
        
        .font-arabic {
          font-family: var(--font-cairo);
        }
        
        [dir="rtl"] {
          text-align: right;
        }
        
        [dir="ltr"] {
          text-align: left;
        }
        
        /* تحسين الانتقالات */
        * {
          transition: all 0.2s ease-in-out;
        }
        
        /* تحسين التمرير */
        html {
          scroll-behavior: smooth;
        }
        
        /* تحسين الشاشات الصغيرة */
        @media (max-width: 768px) {
          .container {
            padding-left: 1rem;
            padding-right: 1rem;
          }
        }
      `}</style>
      
      {/* إضافة meta tags لتحسين SEO */}
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="robots" content="index, follow" />
        <meta name="author" content="SecurePassGen" />
        
        {/* Open Graph tags */}
        <meta property="og:site_name" content="SecurePassGen" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="/og-image.png" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        
        {/* Favicon */}
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%234F46E5'><path d='M12 1L3 5V11C3 16.55 6.84 21.74 12 23C17.16 21.74 21 16.55 21 11V5L12 1Z'/></svg>" />
        
        {/* منع التخزين المؤقت للبيانات الحساسة */}
        <meta httpEquiv="Cache-Control" content="no-store, no-cache, must-revalidate, max-age=0" />
        <meta httpEquiv="Pragma" content="no-cache" />
        <meta httpEquiv="Expires" content="0" />
      </head>
      
      {children}
    </div>
  );
}
