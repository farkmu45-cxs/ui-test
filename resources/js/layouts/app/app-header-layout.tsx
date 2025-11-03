import { AppContent } from '@/components/app-content';
import { AppHeader } from '@/components/app-header';
import { AppShell } from '@/components/app-shell';
import { type BreadcrumbItem } from '@/types';
import type { PropsWithChildren } from 'react';

export default function AppHeaderLayout({
    children,
    breadcrumbs,
    breadcrumbTitle
}: PropsWithChildren<{ breadcrumbs?: BreadcrumbItem[], breadcrumbTitle?: string }>) {
    return (
        <AppShell>
            <AppHeader breadcrumbTitle={breadcrumbTitle} breadcrumbs={breadcrumbs} />
            <AppContent>{children}</AppContent>
        </AppShell>
    );
}
