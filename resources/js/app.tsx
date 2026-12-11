import { createInertiaApp } from '@inertiajs/react';

const appName = import.meta.env.VITE_APP_NAME || 'Laravel';

void createInertiaApp({
    title: (title) => {
        if (!title) {
            return appName;
        }

        // Titles that already carry the brand name are used as written.
        return title.includes(appName) ? title : `${title} - ${appName}`;
    },
    progress: {
        color: '#4B5563',
    },
});
