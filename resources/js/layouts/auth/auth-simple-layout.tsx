import { Link } from '@inertiajs/react';
import AppLogoIcon from '@/components/app-logo-icon';
import { home } from '@/routes';
import type { AuthLayoutProps } from '@/types';

export default function AuthSimpleLayout({
    children,
    title,
    description,
}: AuthLayoutProps) {
    return (
        <div className="or-auth-shell flex min-h-svh flex-col items-center justify-start bg-background px-3 py-3 sm:justify-center sm:px-6 sm:py-6 md:p-10">
            <div className="w-full max-w-sm">
                <div className="or-auth-panel flex flex-col gap-5 rounded-md border-2 border-primary border-opacity-20 p-3 transition-opacity duration-100 ease-in-out hover:border-opacity-100 sm:gap-8 sm:p-4">
                    <div className="or-auth-heading grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3 sm:flex sm:flex-col sm:gap-4">
                        <Link
                            href={home()}
                            className="flex items-center justify-center font-medium sm:flex-col sm:gap-2"
                        >
                            <div className="flex h-8 w-8 items-center justify-center rounded-md sm:mb-1 sm:h-9 sm:w-9">
                                <AppLogoIcon className="size-8 fill-current text-[var(--foreground)] dark:text-white sm:size-9" />
                            </div>
                            <span className="sr-only">{title}</span>
                        </Link>

                        <div className="min-w-0 space-y-1 text-left sm:space-y-2 sm:text-center">
                            <h1 className="text-lg font-medium leading-tight sm:text-xl">{title}</h1>
                            <p className="text-xs leading-relaxed text-muted-foreground sm:text-center sm:text-sm">
                                {description}
                            </p>
                        </div>
                    </div>
                    <div className="or-auth-body min-w-0 p-0 sm:p-3">
                        {children}
                    </div>

                </div>
            </div>
        </div>
    );
}
