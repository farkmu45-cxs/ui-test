import AppHeaderLayout from '@/layouts/app/app-header-layout';
import { type BreadcrumbItem } from '@/types';
import { type ReactNode } from 'react';

interface AppLayoutProps {
    children: ReactNode;
    breadcrumbs?: BreadcrumbItem[];
    breadcrumbTitle?: string;
}

export default ({ children, breadcrumbs, breadcrumbTitle, ...props }: AppLayoutProps) => (
    <AppHeaderLayout breadcrumbTitle={breadcrumbTitle} breadcrumbs={breadcrumbs} {...props}>
        {children}
    </AppHeaderLayout>
);
