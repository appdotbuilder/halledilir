import React from 'react';
import { Head } from '@inertiajs/react';
// Import the same component as welcome.tsx since it's the same functionality
import Welcome from '@/pages/welcome';

interface Service {
    id: number;
    title: string;
    description: string;
    city: string;
    category: string;
    price?: number;
    images?: string[];
    status: string;
    created_at: string;
    user: {
        id: number;
        name: string;
        surname: string;
        full_name: string;
    };
    offers_count: number;
}

interface Props {
    services: {
        data: Service[];
        links: Array<{
            url: string | null;
            label: string;
            active: boolean;
        }>;
        meta: {
            current_page: number;
            last_page: number;
            total: number;
        };
    };
    cities: string[];
    categories: string[];
    filters: {
        city?: string;
        category?: string;
    };
    [key: string]: unknown;
}

export default function ServicesIndex(props: Props) {
    return (
        <>
            <Head title="Hizmetler - halledilir.net" />
            <Welcome {...props} />
        </>
    );
}