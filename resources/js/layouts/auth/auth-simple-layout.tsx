import { Link } from '@inertiajs/react';
import { type PropsWithChildren } from 'react';
import { LanguageSwitcher } from '@/components/language-switcher';
import { useBrand } from '@/contexts/brand-context';
import { useFavicon } from '@/hooks/use-favicon';
import { getImagePath } from '@/utils/helpers';
import ApplicationLogo from '@/components/application-logo';
import CookieConsent from '@/components/cookie-consent';
import { usePage } from '@inertiajs/react';

interface AuthLayoutProps {
    name?: string;
    title?: string;
    description?: string;
}

export default function AuthSimpleLayout({
    children,
    title,
    description,
}: PropsWithChildren<AuthLayoutProps>) {
    const { settings, getPrimaryColor } = useBrand();
    const { adminAllSetting } = usePage().props as any;
    useFavicon();
    
    const logoSrc = settings.themeMode === 'dark' ? (settings.logo_light || settings.logo_dark) : (settings.logo_dark || settings.logo_light);
    const primaryColor = getPrimaryColor();
    
    return (
        <div className="min-h-screen flex w-full relative overflow-hidden bg-gray-50 dark:bg-slate-950">
            <style>{`
                .bg-primary {
                    background-color: ${primaryColor} !important;
                    color: white !important;
                }
                .bg-primary:hover {
                    background-color: ${primaryColor}dd !important;
                }
                .border-primary {
                    border-color: ${primaryColor} !important;
                }
                .text-primary {
                    color: ${primaryColor} !important;
                }
            `}</style>
            
            {/* Language Switcher */}
            <div className="absolute top-6 right-6 z-50 md:block hidden">
                <LanguageSwitcher />
            </div>

            {/* Left Panel - Visuals */}
            <div className="hidden lg:flex lg:w-1/2 relative items-center justify-center p-12 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 z-0"></div>
                
                {/* Abstract shape */}
                <div 
                    className="absolute -top-24 -left-24 w-96 h-96 rounded-full blur-3xl opacity-20 z-0"
                    style={{ backgroundColor: primaryColor }}
                ></div>
                <div 
                    className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full blur-3xl opacity-20 z-0"
                    style={{ backgroundColor: primaryColor }}
                ></div>
                
                {/* Pattern Overlay */}
                <div 
                    className="absolute inset-0 opacity-30 z-0" 
                    style={{
                        backgroundImage: `radial-gradient(circle at center, ${primaryColor} 1.5px, transparent 1.5px)`,
                        backgroundSize: '40px 40px'
                    }}
                ></div>

                <div className="relative z-10 text-center max-w-lg">
                    <div className="mb-8 inline-block p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-xl">
                         {logoSrc ? (
                            <img src={getImagePath(logoSrc)} alt={settings.titleText || 'Logo'} className="h-16 w-auto mx-auto drop-shadow-lg filter brightness-0 invert" />
                        ) : (
                            <ApplicationLogo className="h-16 w-16 mx-auto text-white" />
                        )}
                    </div>
                    <h1 className="text-4xl font-bold text-white mb-6 tracking-tight">
                        Welcome to {settings.titleText || 'deskshark.in'}
                    </h1>
                    <p className="text-lg text-slate-300 leading-relaxed">
                        The all-in-one powerful solution to manage your business operations smoothly and effectively.
                    </p>
                </div>
            </div>

            {/* Right Panel - Form */}
            <div className="flex flex-col justify-center w-full lg:w-1/2 p-8 sm:p-12 lg:p-24 relative z-10">
                <div className="w-full max-w-md mx-auto relative">
                    
                    {/* Mobile Logo */}
                    <div className="lg:hidden text-center mb-10">
                         {logoSrc ? (
                            <img src={getImagePath(logoSrc)} alt={settings.titleText || 'Logo'} className="h-12 w-auto mx-auto" />
                        ) : (
                            <ApplicationLogo className="h-12 w-12 mx-auto text-primary" />
                        )}
                    </div>

                    <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-gray-200/50 dark:border-slate-800/50 rounded-2xl p-8 shadow-2xl relative overflow-hidden">
                        {/* Decorative top border */}
                        <div className="absolute top-0 left-0 right-0 h-1" style={{ backgroundColor: primaryColor }}></div>
                        
                        <div className="mb-8">
                            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{title}</h2>
                            <p className="text-gray-500 dark:text-gray-400 text-sm">{description}</p>
                        </div>
                        
                        {children}
                    </div>
                    
                    {/* Footer */}
                    <div className="mt-8 text-center">
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                            {settings.footerText || `© ${new Date().getFullYear()} deskshark.in. All rights reserved.`}
                        </p>
                    </div>
                </div>
            </div>
            
            <CookieConsent settings={adminAllSetting || {}} />
        </div>
    );
}