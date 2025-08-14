import React from 'react';

export default function Footer({ translations: t }) {
  const currentYear = new Date().getFullYear();
  
  const backlinks = [
    {
      category: t.securityResources || 'Security Resources',
      links: [
        { name: 'NIST Password Guidelines', url: 'https://pages.nist.gov/800-63-3/sp800-63b.html', external: true },
        { name: 'Have I Been Pwned', url: 'https://haveibeenpwned.com/', external: true },
        { name: 'OWASP Security Guide', url: 'https://owasp.org/www-project-top-ten/', external: true }
      ]
    },
    {
      category: t.passwordManagers || 'Password Managers',
      links: [
        { name: 'Bitwarden', url: 'https://bitwarden.com/', external: true },
        { name: '1Password', url: 'https://1password.com/', external: true },
        { name: 'LastPass', url: 'https://www.lastpass.com/', external: true }
      ]
    },
    {
      category: t.cybersecurityNews || 'Cybersecurity News',
      links: [
        { name: 'Krebs on Security', url: 'https://krebsonsecurity.com/', external: true },
        { name: 'Schneier on Security', url: 'https://www.schneier.com/', external: true },
        { name: 'The Hacker News', url: 'https://thehackernews.com/', external: true }
      ]
    },
    {
      category: t.tools || 'Security Tools',
      links: [
        { name: 'Two Factor Auth List', url: 'https://2fa.directory/', external: true },
        { name: 'Privacy Tools', url: 'https://www.privacytools.io/', external: true },
        { name: 'Security Checklist', url: 'https://securitycheckli.st/', external: true }
      ]
    }
  ];
  
  return (
    <footer className="bg-white/80 backdrop-blur-sm border-t border-gray-200 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Backlinks Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {backlinks.map((category, index) => (
            <div key={index} className="space-y-4">
              <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider">
                {category.category}
              </h3>
              <ul className="space-y-2">
                {category.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a
                      href={link.url}
                      target={link.external ? '_blank' : '_self'}
                      rel={link.external ? 'noopener noreferrer' : undefined}
                      className="text-gray-600 hover:text-primary-600 transition-colors text-sm"
                    >
                      {link.name}
                      {link.external && (
                        <svg className="inline w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        {/* Security Notice */}
        <div className="border-t border-gray-200 pt-8 mb-8">
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-start">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-green-800">
                  {t.privacyFirst || 'Privacy First'}
                </h3>
                <div className="mt-2 text-sm text-green-700">
                  <p>
                    {t.noDataStored || 'No passwords are stored or transmitted. All generation happens locally in your browser for maximum security.'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Bottom Section */}
        <div className="border-t border-gray-200 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
                  </svg>
                </div>
                <span className="text-lg font-bold text-gray-900">SecurePassGen</span>
              </div>
            </div>
            
            <div className="text-center md:text-right">
              <p className="text-sm text-gray-500">
                © {currentYear} SecurePassGen. {t.allRightsReserved || 'All rights reserved.'}
              </p>
              <p className="text-xs text-gray-400 mt-1">
                {t.builtWith || 'Built with'} React + Vite + Tailwind CSS
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}