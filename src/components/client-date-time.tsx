
'use client';

import { useState, useEffect } from 'react';
import { format } from 'date-fns';

interface ClientDateTimeProps {
    date: string;
    formatString: string;
}

export function ClientDateTime({ date, formatString }: ClientDateTimeProps) {
    const [formattedDate, setFormattedDate] = useState('');

    useEffect(() => {
        // This code runs only on the client, after hydration
        try {
            setFormattedDate(format(new Date(date), formatString));
        } catch (error) {
            // Fallback for invalid dates
            setFormattedDate('Invalid Date');
        }
    }, [date, formatString]);

    if (!formattedDate) {
        // Render nothing or a placeholder on the server and initial client render
        return null; 
    }

    return <span>{formattedDate}</span>;
}
