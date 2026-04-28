import React, { useState } from 'react';
import { Link } from '@inertiajs/react';
import { LayoutGrid, Search, X, ArrowRight } from 'lucide-react';
import { 
    Dialog, 
    DialogContent, 
    DialogHeader, 
    DialogTitle, 
    DialogTrigger,
    DialogClose
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { allMenuItems } from '@/utils/menu';
import { useTranslation } from 'react-i18next';
import { cn } from '@/lib/utils';

export function MegaMenu() {
    const { t } = useTranslation();
    const [searchQuery, setSearchQuery] = useState("");
    const menuItems = allMenuItems();

    const filteredItems = menuItems.filter(item => {
        const matchesMain = item.title.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesChildren = item.children?.some(child => 
            child.title.toLowerCase().includes(searchQuery.toLowerCase())
        );
        return matchesMain || matchesChildren;
    });

    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button variant="ghost" size="icon" className="h-9 w-9 rounded-full hover:bg-primary/10 hover:text-primary transition-colors">
                    <LayoutGrid className="h-5 w-5" />
                    <span className="sr-only">{t('Mega Menu')}</span>
                </Button>
            </DialogTrigger>
            <DialogContent className="max-w-6xl w-[95vw] p-0 gap-0 bg-white/95 dark:bg-slate-950/95 backdrop-blur-xl border-slate-200 dark:border-slate-800 shadow-2xl rounded-2xl overflow-hidden">
                <DialogHeader className="p-6 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div>
                            <DialogTitle className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                                {t('Quick Navigation')}
                            </DialogTitle>
                            <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
                                {t('Access all modules and features from one place')}
                            </p>
                        </div>
                        <div className="relative w-full md:w-80 group">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-primary transition-colors" />
                            <Input 
                                placeholder={t('Search modules...')}
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="pl-10 bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 focus-visible:ring-primary focus-visible:border-primary rounded-xl"
                            />
                        </div>
                    </div>
                </DialogHeader>

                <div className="p-8 max-h-[70vh] overflow-y-auto scrollbar-thin scrollbar-thumb-slate-200 dark:scrollbar-thumb-slate-800">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                        {filteredItems.map((item) => (
                            <div key={item.title} className="space-y-4 group">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                                        {item.icon && <item.icon className="h-5 w-5" />}
                                    </div>
                                    <h3 className="font-bold text-slate-900 dark:text-white text-lg group-hover:text-primary transition-colors">
                                        {item.title}
                                    </h3>
                                </div>
                                
                                <ul className="space-y-1.5 pl-1.5 border-l-2 border-slate-100 dark:border-slate-800 ml-5 group-hover:border-primary/30 transition-colors">
                                    {item.children?.map((child) => (
                                        <li key={child.title}>
                                            <DialogClose asChild>
                                                <Link 
                                                    href={child.href || '#'} 
                                                    className="flex items-center justify-between px-3 py-1.5 rounded-lg text-sm text-slate-600 dark:text-slate-400 hover:bg-primary/5 hover:text-primary transition-all group/item"
                                                >
                                                    <span className="flex items-center gap-2">
                                                        {child.icon && <child.icon className="h-3.5 w-3.5 opacity-60 group-hover/item:opacity-100" />}
                                                        {child.title}
                                                    </span>
                                                    <ArrowRight className="h-3 w-3 opacity-0 -translate-x-2 group-hover/item:opacity-100 group-hover/item:translate-x-0 transition-all" />
                                                </Link>
                                            </DialogClose>
                                        </li>
                                    ))}
                                    {(!item.children || item.children.length === 0) && item.href && (
                                        <li>
                                            <DialogClose asChild>
                                                <Link 
                                                    href={item.href} 
                                                    className="flex items-center justify-between px-3 py-1.5 rounded-lg text-sm text-slate-600 dark:text-slate-400 hover:bg-primary/5 hover:text-primary transition-all group/item font-medium"
                                                >
                                                    <span>{t('Go to')} {item.title}</span>
                                                    <ArrowRight className="h-3 w-3 opacity-0 -translate-x-2 group-hover/item:opacity-100 group-hover/item:translate-x-0 transition-all" />
                                                </Link>
                                            </DialogClose>
                                        </li>
                                    )}
                                </ul>
                            </div>
                        ))}
                    </div>
                    
                    {filteredItems.length === 0 && (
                        <div className="flex flex-col items-center justify-center py-20 text-center">
                            <div className="p-4 rounded-full bg-slate-100 dark:bg-slate-800 mb-4">
                                <Search className="h-8 w-8 text-slate-400" />
                            </div>
                            <h4 className="text-xl font-semibold text-slate-900 dark:text-white">{t('No results found')}</h4>
                            <p className="text-slate-500 dark:text-slate-400 mt-2">{t('Try searching for a different keyword')}</p>
                        </div>
                    )}
                </div>

                <div className="p-4 bg-slate-50 dark:bg-slate-900/50 border-t border-slate-100 dark:border-slate-800 flex justify-center">
                    <p className="text-xs text-slate-400 font-medium tracking-wider uppercase">
                        deskshark.in ERP System Hub
                    </p>
                </div>
            </DialogContent>
        </Dialog>
    );
}
