import React, { useState, useEffect, useCallback } from 'react';
import PasswordStrengthMeter from '../components/PasswordStrengthMeter';
import PasswordDisplay from '../components/PasswordDisplay';
import LanguageSelector from '../components/LanguageSelector';
import Footer from '../components/Footer';

// Translation system
const translations = {
  ar: {
    title: "SecurePassGen",
    subtitle: "مولد كلمات المرور الآمنة",
    description: "أنشئ كلمات مرور قوية وآمنة لحماية حساباتك",
    passwordLength: "طول كلمة المرور",
    includeUppercase: "أحرف كبيرة (A-Z)",
    includeLowercase: "أحرف صغيرة (a-z)",
    includeNumbers: "أرقام (0-9)",
    includeSymbols: "رموز خاصة (!@#$%)",
    generatePassword: "إنشاء كلمة مرور",
    regenerate: "إنشاء جديدة",
    copyPassword: "نسخ كلمة المرور",
    passwordCopied: "تم نسخ كلمة المرور بنجاح!",
    generatedPassword: "كلمة المرور المُنشأة",
    strength: "قوة كلمة المرور",
    weak: "ضعيفة",
    medium: "متوسطة",
    strong: "قوية",
    veryStrong: "قوية جداً",
    characters: "حرف",
    settings: "الإعدادات",
    security: "الأمان",
    noDataStored: "لا يتم حفظ أي بيانات - كل شيء محلي على جهازك",
    metaDescription: "مولد كلمات مرور آمنة ومجاني - أنشئ كلمات مرور قوية لحماية حساباتك بأمان تام",
    metaKeywords: "مولد كلمات مرور, كلمات مرور آمنة, حماية الحسابات, أمان رقمي",
    securityResources: "موارد الأمان",
    passwordManagers: "مديري كلمات المرور",
    cybersecurityNews: "أخبار الأمن السيبراني",
    tools: "أدوات الأمان",
    privacyFirst: "الخصوصية أولاً",
    allRightsReserved: "جميع الحقوق محفوظة.",
    builtWith: "مبني باستخدام"
  },
  de: {
    title: "SecurePassGen",
    subtitle: "Sicherer Passwort-Generator",
    description: "Erstellen Sie starke und sichere Passwörter zum Schutz Ihrer Konten",
    passwordLength: "Passwort-Länge",
    includeUppercase: "Großbuchstaben (A-Z)",
    includeLowercase: "Kleinbuchstaben (a-z)",
    includeNumbers: "Zahlen (0-9)",
    includeSymbols: "Sonderzeichen (!@#$%)",
    generatePassword: "Passwort generieren",
    regenerate: "Neu generieren",
    copyPassword: "Passwort kopieren",
    passwordCopied: "Passwort erfolgreich kopiert!",
    generatedPassword: "Generiertes Passwort",
    strength: "Passwort-Stärke",
    weak: "Schwach",
    medium: "Mittel",
    strong: "Stark",
    veryStrong: "Sehr stark",
    characters: "Zeichen",
    settings: "Einstellungen",
    security: "Sicherheit",
    noDataStored: "Keine Daten gespeichert - alles bleibt lokal auf Ihrem Gerät",
    metaDescription: "Kostenloser sicherer Passwort-Generator - Erstellen Sie starke Passwörter zum Schutz Ihrer Konten mit vollständiger Sicherheit",
    metaKeywords: "Passwort Generator, sichere Passwörter, Kontoschutz, digitale Sicherheit",
    securityResources: "Sicherheitsressourcen",
    passwordManagers: "Passwort-Manager",
    cybersecurityNews: "Cybersicherheit News",
    tools: "Sicherheitstools",
    privacyFirst: "Datenschutz zuerst",
    allRightsReserved: "Alle Rechte vorbehalten.",
    builtWith: "Erstellt mit"
  },
  fr: {
    title: "SecurePassGen",
    subtitle: "Générateur de mots de passe sécurisés",
    description: "Créez des mots de passe forts et sécurisés pour protéger vos comptes",
    passwordLength: "Longueur du mot de passe",
    includeUppercase: "Majuscules (A-Z)",
    includeLowercase: "Minuscules (a-z)",
    includeNumbers: "Chiffres (0-9)",
    includeSymbols: "Caractères spéciaux (!@#$%)",
    generatePassword: "Générer le mot de passe",
    regenerate: "Régénérer",
    copyPassword: "Copier le mot de passe",
    passwordCopied: "Mot de passe copié avec succès!",
    generatedPassword: "Mot de passe généré",
    strength: "Force du mot de passe",
    weak: "Faible",
    medium: "Moyen",
    strong: "Fort",
    veryStrong: "Très fort",
    characters: "caractères",
    settings: "Paramètres",
    security: "Sécurité",
    noDataStored: "Aucune donnée stockée - tout reste local sur votre appareil",
    metaDescription: "Générateur de mots de passe sécurisés gratuit - Créez des mots de passe forts pour protéger vos comptes en toute sécurité",
    metaKeywords: "générateur mots de passe, mots de passe sécurisés, protection comptes, sécurité numérique",
    securityResources: "Ressources de sécurité",
    passwordManagers: "Gestionnaires de mots de passe",
    cybersecurityNews: "Actualités cybersécurité",
    tools: "Outils de sécurité",
    privacyFirst: "Confidentialité d'abord",
    allRightsReserved: "Tous droits réservés.",
    builtWith: "Construit avec"
  },
  en: {
    title: "SecurePassGen",
    subtitle: "Secure Password Generator",
    description: "Generate strong and secure passwords to protect your accounts",
    passwordLength: "Password Length",
    includeUppercase: "Uppercase Letters (A-Z)",
    includeLowercase: "Lowercase Letters (a-z)",
    includeNumbers: "Numbers (0-9)",
    includeSymbols: "Special Symbols (!@#$%)",
    generatePassword: "Generate Password",
    regenerate: "Regenerate",
    copyPassword: "Copy Password",
    passwordCopied: "Password copied successfully!",
    generatedPassword: "Generated Password",
    strength: "Password Strength",
    weak: "Weak",
    medium: "Medium",
    strong: "Strong",
    veryStrong: "Very Strong",
    characters: "characters",
    settings: "Settings",
    security: "Security",
    noDataStored: "No data stored - everything stays local on your device",
    metaDescription: "Free secure password generator - Create strong passwords to protect your accounts with complete security",
    metaKeywords: "password generator, secure passwords, account protection, digital security",
    securityResources: "Security Resources",
    passwordManagers: "Password Managers",
    cybersecurityNews: "Cybersecurity News",
    tools: "Security Tools",
    privacyFirst: "Privacy First",
    allRightsReserved: "All rights reserved.",
    builtWith: "Built with"
  }
};

export default function PasswordGenerator() {
  const [language, setLanguage] = useState('en');
  const [password, setPassword] = useState('');
  const [passwordLength, setPasswordLength] = useState(16);
  const [includeUppercase, setIncludeUppercase] = useState(true);
  const [includeLowercase, setIncludeLowercase] = useState(true);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(true);
  const [showPassword, setShowPassword] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);

  const t = translations[language];

  // Auto-detect language
  const detectLanguage = useCallback(() => {
    try {
      const browserLang = navigator.language.toLowerCase();
      
      if (browserLang.startsWith('ar')) {
        return 'ar';
      } else if (browserLang.startsWith('de')) {
        return 'de';
      } else if (browserLang.startsWith('fr')) {
        return 'fr';
      } else {
        return 'en';
      }
    } catch (error) {
      return 'en';
    }
  }, []);

  useEffect(() => {
    const savedLanguage = localStorage.getItem('securepassgen-language');
    if (savedLanguage && translations[savedLanguage]) {
      setLanguage(savedLanguage);
    } else {
      const detectedLang = detectLanguage();
      setLanguage(detectedLang);
      localStorage.setItem('securepassgen-language', detectedLang);
    }
  }, [detectLanguage]);

  // Update SEO when language changes
  useEffect(() => {
    document.title = t.title;
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    
    // Update meta tags
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', t.metaDescription);
    }
    
    const metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords) {
      metaKeywords.setAttribute('content', t.metaKeywords);
    }
  }, [language, t]);

  // Cryptographically secure random number generator
  const getSecureRandomInt = (max) => {
    const array = new Uint32Array(1);
    const maxValidValue = Math.floor(0xFFFFFFFF / max) * max;
    
    let randomValue;
    do {
      crypto.getRandomValues(array);
      randomValue = array[0];
    } while (randomValue >= maxValidValue);
    
    return randomValue % max;
  };

  // Generate password function with cryptographically secure randomness
  const generatePassword = useCallback(() => {
    setIsGenerating(true);
    
    setTimeout(() => {
      let charset = '';
      if (includeUppercase) charset += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
      if (includeLowercase) charset += 'abcdefghijklmnopqrstuvwxyz';
      if (includeNumbers) charset += '0123456789';
      if (includeSymbols) charset += '!@#$%^&*()_+-=[]{}|;:,.<>?';
      
      if (charset === '') {
        setPassword('');
        setIsGenerating(false);
        return;
      }
      
      let result = '';
      for (let i = 0; i < passwordLength; i++) {
        result += charset.charAt(getSecureRandomInt(charset.length));
      }
      
      setPassword(result);
      setIsGenerating(false);
    }, 500);
  }, [passwordLength, includeUppercase, includeLowercase, includeNumbers, includeSymbols]);

  // Copy to clipboard
  const copyToClipboard = useCallback(async () => {
    if (!password) return;
    
    try {
      await navigator.clipboard.writeText(password);
      // Show toast notification
      const toast = document.createElement('div');
      toast.className = 'fixed top-4 right-4 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg z-50';
      toast.textContent = t.passwordCopied;
      document.body.appendChild(toast);
      
      setTimeout(() => {
        document.body.removeChild(toast);
      }, 3000);
    } catch (err) {
      console.error('Failed to copy password:', err);
    }
  }, [password, t.passwordCopied]);

  // Handle language change
  const handleLanguageChange = (newLanguage) => {
    setLanguage(newLanguage);
    localStorage.setItem('securepassgen-language', newLanguage);
  };

  return (
    <div className={`min-h-screen p-4 ${language === 'ar' ? 'font-cairo' : 'font-inter'}`}>
      {/* Header */}
      <header className="max-w-4xl mx-auto mb-8">
        <div className="card p-8 mb-6">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl flex items-center justify-center shadow-lg shadow-primary-500/25">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white mb-1">{t.title}</h1>
                <p className="text-white/80 text-lg">{t.subtitle}</p>
              </div>
            </div>
            <LanguageSelector 
              currentLanguage={language} 
              onLanguageChange={handleLanguageChange} 
            />
          </div>
          
          <p className="text-white/90 text-center max-w-2xl mx-auto text-lg leading-relaxed">
            {t.description}
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Password Display */}
          <div className="space-y-6">
            <PasswordDisplay
              password={password}
              showPassword={showPassword}
              onToggleVisibility={() => setShowPassword(!showPassword)}
              onCopy={copyToClipboard}
              onRegenerate={generatePassword}
              isGenerating={isGenerating}
              translations={t}
            />
            
            <PasswordStrengthMeter
              password={password}
              translations={t}
            />
          </div>

          {/* Settings */}
          <div className="space-y-6">
            <div className="card p-8">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-3 text-white">
                <div className="w-8 h-8 bg-gradient-to-br from-primary-400 to-primary-600 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                {t.settings}
              </h3>
              
              <div className="space-y-6">
                {/* Password Length */}
                <div>
                  <label className="label mb-2 block">
                    {t.passwordLength}: {passwordLength} {t.characters}
                  </label>
                  <input
                    type="range"
                    min="4"
                    max="50"
                    value={passwordLength}
                    onChange={(e) => setPasswordLength(parseInt(e.target.value))}
                    className="w-full h-3 bg-white/20 rounded-full appearance-none cursor-pointer slider"
                    style={{
                      background: `linear-gradient(to right, #d946ef 0%, #c026d3 ${(passwordLength - 4) / 46 * 100}%, rgba(255,255,255,0.2) ${(passwordLength - 4) / 46 * 100}%, rgba(255,255,255,0.2) 100%)`
                    }}
                  />
                </div>

                {/* Character Options */}
                <div className="space-y-5">
                  <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300">
                    <label className="label text-white/90 font-medium">{t.includeUppercase}</label>
                    <input
                      type="checkbox"
                      checked={includeUppercase}
                      onChange={(e) => setIncludeUppercase(e.target.checked)}
                      className="w-5 h-5 text-primary-500 bg-white/10 border-white/30 rounded-md focus:ring-primary-400 focus:ring-2 transition-all duration-300"
                    />
                  </div>
                  
                  <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300">
                    <label className="label text-white/90 font-medium">{t.includeLowercase}</label>
                    <input
                      type="checkbox"
                      checked={includeLowercase}
                      onChange={(e) => setIncludeLowercase(e.target.checked)}
                      className="w-5 h-5 text-primary-500 bg-white/10 border-white/30 rounded-md focus:ring-primary-400 focus:ring-2 transition-all duration-300"
                    />
                  </div>
                  
                  <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300">
                    <label className="label text-white/90 font-medium">{t.includeNumbers}</label>
                    <input
                      type="checkbox"
                      checked={includeNumbers}
                      onChange={(e) => setIncludeNumbers(e.target.checked)}
                      className="w-5 h-5 text-primary-500 bg-white/10 border-white/30 rounded-md focus:ring-primary-400 focus:ring-2 transition-all duration-300"
                    />
                  </div>
                  
                  <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300">
                    <label className="label text-white/90 font-medium">{t.includeSymbols}</label>
                    <input
                      type="checkbox"
                      checked={includeSymbols}
                      onChange={(e) => setIncludeSymbols(e.target.checked)}
                      className="w-5 h-5 text-primary-500 bg-white/10 border-white/30 rounded-md focus:ring-primary-400 focus:ring-2 transition-all duration-300"
                    />
                  </div>
                </div>

                {/* Generate Button */}
                <button
                  onClick={generatePassword}
                  disabled={isGenerating}
                  className="w-full btn btn-primary h-12 text-base font-semibold"
                >
                  {isGenerating ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      {t.generatePassword}
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                      </svg>
                      {t.generatePassword}
                    </div>
                  )}
                </button>
              </div>
            </div>

            {/* Security Notice */}
            <div className="card p-6 bg-green-50 border-green-200">
              <h3 className="text-lg font-semibold mb-2 flex items-center gap-2 text-green-800">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                {t.security}
              </h3>
              <p className="text-green-700 text-sm">
                {t.noDataStored}
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer translations={t} />
    </div>
  );
}