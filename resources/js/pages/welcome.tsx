import { Link, Head } from "@inertiajs/react";
import { PageProps } from "@/types";
import { 
    CheckCircle2, 
    Rocket, 
    ShieldCheck, 
    BarChart3, 
    Users2, 
    Zap,
    LayoutDashboard,
    ArrowRight
} from "lucide-react";

export default function Welcome({
    auth,
}: PageProps) {
    return (
        <div className="min-h-screen bg-white dark:bg-slate-950 font-sans selection:bg-primary/20 selection:text-primary">
            <Head title="Welcome to deskshark.in" />
            
            {/* Navigation */}
            <nav className="fixed top-0 w-full z-50 bg-white/70 dark:bg-slate-950/70 backdrop-blur-md border-b border-slate-100 dark:border-slate-800">
                <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center">
                            <Rocket className="h-5 w-5 text-white" />
                        </div>
                        <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">deskshark.in</span>
                    </div>
                    
                    <div className="flex items-center gap-4">
                        {auth.user ? (
                            <Link
                                href={route("dashboard")}
                                className="inline-flex items-center gap-2 bg-primary text-white px-5 py-2 rounded-full font-medium hover:bg-primary/90 transition-all shadow-lg shadow-primary/20"
                            >
                                <LayoutDashboard className="h-4 w-4" />
                                Dashboard
                            </Link>
                        ) : (
                            <>
                                <Link
                                    href={route("login")}
                                    className="text-slate-600 dark:text-slate-400 hover:text-primary transition-colors font-medium"
                                >
                                    Log in
                                </Link>
                                <Link
                                    href={route("register")}
                                    className="bg-primary text-white px-6 py-2 rounded-full font-medium hover:bg-primary/90 transition-all shadow-lg shadow-primary/20"
                                >
                                    Get Started
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-primary/5 blur-[120px] rounded-full pointer-events-none"></div>
                
                <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-semibold mb-6 animate-fade-in">
                        <Zap className="h-4 w-4" />
                        New: AI-Powered Analytics
                    </div>
                    <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight mb-8">
                        The ultimate <span className="text-primary">Business Operating System</span>
                    </h1>
                    <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-600 dark:text-slate-400 mb-10">
                        Streamline your projects, finance, CRM, and HR all in one unified platform. Build smarter, scale faster with deskshark.in.
                    </p>
                    
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link
                            href={route("register")}
                            className="w-full sm:w-auto bg-primary text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-primary/90 transition-all shadow-xl shadow-primary/25 flex items-center justify-center gap-2"
                        >
                            Start Free Trial
                            <ArrowRight className="h-5 w-5" />
                        </Link>
                        <a href="#features" className="w-full sm:w-auto bg-white dark:bg-slate-900 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 px-8 py-4 rounded-full text-lg font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-all">
                            View Features
                        </a>
                    </div>
                    
                    <div className="mt-20 relative">
                        <div className="absolute -inset-1 bg-gradient-to-r from-primary/50 to-primary/10 blur-2xl opacity-20"></div>
                        <div className="relative bg-slate-900 rounded-2xl border border-white/10 shadow-2xl overflow-hidden aspect-[16/9]">
                            {/* Dashboard Preview Placeholder */}
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="text-center">
                                    <LayoutDashboard className="h-20 w-20 text-white/10 mx-auto mb-4" />
                                    <p className="text-white/20 font-medium">Platform Interface Preview</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section id="features" className="py-24 bg-slate-50 dark:bg-slate-900/50">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">Everything you need to grow</h2>
                        <p className="text-slate-600 dark:text-slate-400 max-w-xl mx-auto">One platform for your entire business lifecycle, from lead to delivery.</p>
                    </div>
                    
                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { title: 'Project Management', icon: Rocket, desc: 'Plan, track, and collaborate on any project with powerful agile tools.' },
                            { title: 'Account & Finance', icon: BarChart3, desc: 'Invoicing, expenses, and tax management with automated reporting.' },
                            { title: 'CRM & Sales', icon: Users2, desc: 'Manage your entire pipeline and close deals faster with our CRM.' },
                            { title: 'HRM & Payroll', icon: CheckCircle2, desc: 'From onboarding to payroll, manage your team effortlessly.' },
                            { title: 'Advanced Security', icon: ShieldCheck, desc: 'Enterprise-grade security and role-based permissions for total control.' },
                            { title: 'Lightning Fast', icon: Zap, desc: 'Optimized for speed and performance, providing a seamless experience.' },
                        ].map((feature, i) => (
                            <div key={i} className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-100 dark:border-slate-800 hover:shadow-2xl hover:shadow-primary/5 transition-all group">
                                <div className="h-12 w-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                                    <feature.icon className="h-6 w-6" />
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">{feature.title}</h3>
                                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-12 border-t border-slate-100 dark:border-slate-800">
                <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
                    <div className="flex items-center gap-2">
                        <div className="h-6 w-6 bg-primary rounded flex items-center justify-center">
                            <Rocket className="h-4 w-4 text-white" />
                        </div>
                        <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">deskshark.in</span>
                    </div>
                    
                    <p className="text-slate-500 text-sm">
                        © {new Date().getFullYear()} deskshark.in. All rights reserved.
                    </p>
                    
                    <div className="flex items-center gap-6">
                        <a href="#" className="text-slate-500 hover:text-primary transition-colors text-sm">Privacy Policy</a>
                        <a href="#" className="text-slate-500 hover:text-primary transition-colors text-sm">Terms of Service</a>
                    </div>
                </div>
            </footer>
        </div>
    );
}
