import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

export function LanguageSwitcher() {
    const { i18n } = useTranslation();

    const changeLanguage = (lng: string) => {
        i18n.changeLanguage(lng);
    };

    const currentLang = i18n.language.split('-')[0]; // vi or en

    return (
        <div className="flex gap-4 items-center font-mono text-[10px] tracking-widest">
            <button
                onClick={() => changeLanguage('vi')}
                className={`transition-all border-none bg-transparent cursor-pointer ${
                    currentLang === 'vi' ? 'text-[var(--color-accent)] font-bold' : 'text-white/30 hover:text-white'
                }`}
            >
                VN
            </button>
            <span className="text-white/10">|</span>
            <button
                onClick={() => changeLanguage('en')}
                className={`transition-all border-none bg-transparent cursor-pointer ${
                    currentLang === 'en' ? 'text-[var(--color-accent)] font-bold' : 'text-white/30 hover:text-white'
                }`}
            >
                EN
            </button>
        </div>
    );
}
