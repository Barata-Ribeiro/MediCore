import { Toaster } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { initializeTheme } from '@/hooks/use-appearance';
import AppLayout from '@/layouts/app-layout';
import AuthLayout from '@/layouts/auth-layout';
import ExamsLayout from '@/layouts/exams/layout';
import FitnessLayout from '@/layouts/fitness/layout';
import SettingsLayout from '@/layouts/settings/layout';
import { createInertiaApp } from '@inertiajs/react';
import { echo } from '@inertiajs/react/echo';
import { putConfig, withModal } from '@inertiaui/modal-react';
import { configureEcho } from '@laravel/echo-react';

const appName = import.meta.env['VITE_APP_NAME'] ?? 'Laravel';

configureEcho({ broadcaster: 'reverb' });

// Modal configuration
putConfig({
    modal: {
        maxWidth: 'full',
    },
});

void createInertiaApp({
    strictMode: true,
    live: echo(),
    title: (title) => `${title} - ${appName}`,
    layout: (name) => {
        switch (true) {
            case name === 'welcome':
            case name === 'error-page':
                return null;
            case name.startsWith('auth/'):
                return AuthLayout;
            case name.startsWith('settings/'):
                return [AppLayout, SettingsLayout];
            case name.startsWith('exams/'):
                return [AppLayout, ExamsLayout];
            case name.startsWith('fitness/'):
                return [AppLayout, FitnessLayout];
            default:
                return AppLayout;
        }
    },
    withApp(app) {
        return withModal(
            <TooltipProvider delay={0}>
                {app}
                <Toaster duration={8000} position="top-right" richColors closeButton />
            </TooltipProvider>,
        );
    },
    progress: { color: '#4B5563' },
    defaults: {
        prefetch: {
            cacheFor: '1m',
            hoverDelay: 150,
        },
    },
});

// This will set light / dark mode on load...
initializeTheme();
