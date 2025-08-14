import React from 'react';

export default function PasswordStrengthMeter({ password, translations: t }) {
  const calculateStrength = (password) => {
    if (!password) return { score: 0, label: t.veryWeak };
    
    let score = 0;
    const checks = {
      length: password.length >= 8,
      lowercase: /[a-z]/.test(password),
      uppercase: /[A-Z]/.test(password),
      numbers: /\d/.test(password),
      symbols: /[^\w\s]/.test(password)
    };
    
    // Length scoring
    if (password.length >= 8) score += 1;
    if (password.length >= 12) score += 1;
    if (password.length >= 16) score += 1;
    
    // Character type scoring
    Object.values(checks).forEach(check => {
      if (check) score += 1;
    });
    
    // Determine strength level
    if (score <= 2) return { score: 1, label: t.veryWeak, color: 'bg-red-500' };
    if (score <= 4) return { score: 2, label: t.weak, color: 'bg-orange-500' };
    if (score <= 6) return { score: 3, label: t.medium, color: 'bg-yellow-500' };
    if (score <= 7) return { score: 4, label: t.strong, color: 'bg-green-500' };
    return { score: 5, label: t.veryStrong, color: 'bg-emerald-500' };
  };
  
  const strength = calculateStrength(password);
  const percentage = (strength.score / 5) * 100;
  
  return (
    <div className="card p-8">
      <h3 className="text-xl font-bold mb-6 flex items-center gap-3 text-white">
        <div className="w-10 h-10 bg-gradient-to-br from-accent-400 to-accent-600 rounded-xl flex items-center justify-center shadow-lg shadow-accent-500/25">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        {t.passwordStrength}
      </h3>
      
      <div className="space-y-4">
        {/* Strength Bar */}
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-base font-semibold text-white">{strength.label}</span>
            <span className="text-sm text-white/70 font-medium">{Math.round(percentage)}%</span>
          </div>
          
          <div className="w-full bg-white/20 rounded-full h-4 overflow-hidden backdrop-blur-sm">
            <div 
              className={`h-full transition-all duration-700 ease-out rounded-full ${strength.color || 'bg-white/30'}`}
              style={{ width: `${percentage}%` }}
            ></div>
          </div>
        </div>
        
        {/* Strength Indicators */}
        {password && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            <div className={`flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10 ${password.length >= 8 ? 'text-green-400' : 'text-white/60'}`}>
              <div className={`w-5 h-5 rounded-full flex items-center justify-center ${password.length >= 8 ? 'bg-green-500/20 text-green-400' : 'bg-white/10 text-white/40'}`}>
                {password.length >= 8 ? (
                  <svg className="w-2.5 h-2.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                ) : (
                  <svg className="w-2.5 h-2.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                )}
              </div>
              <span>{t.minLength}</span>
            </div>
            
            <div className={`flex items-center gap-2 ${/[A-Z]/.test(password) ? 'text-green-600' : 'text-gray-400'}`}>
              <div className={`w-4 h-4 rounded-full flex items-center justify-center ${/[A-Z]/.test(password) ? 'bg-green-100' : 'bg-gray-100'}`}>
                {/[A-Z]/.test(password) ? (
                  <svg className="w-2.5 h-2.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                ) : (
                  <svg className="w-2.5 h-2.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                )}
              </div>
              <span>{t.uppercase}</span>
            </div>
            
            <div className={`flex items-center gap-2 ${/[a-z]/.test(password) ? 'text-green-600' : 'text-gray-400'}`}>
              <div className={`w-4 h-4 rounded-full flex items-center justify-center ${/[a-z]/.test(password) ? 'bg-green-100' : 'bg-gray-100'}`}>
                {/[a-z]/.test(password) ? (
                  <svg className="w-2.5 h-2.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                ) : (
                  <svg className="w-2.5 h-2.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                )}
              </div>
              <span>{t.lowercase}</span>
            </div>
            
            <div className={`flex items-center gap-2 ${/\d/.test(password) ? 'text-green-600' : 'text-gray-400'}`}>
              <div className={`w-4 h-4 rounded-full flex items-center justify-center ${/\d/.test(password) ? 'bg-green-100' : 'bg-gray-100'}`}>
                {/\d/.test(password) ? (
                  <svg className="w-2.5 h-2.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                ) : (
                  <svg className="w-2.5 h-2.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                )}
              </div>
              <span>{t.numbers}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}