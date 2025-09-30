
'use client';

import { useState } from 'react';
import { initialData } from '@/app/independent-instructor/website/page';
import { TemplateModern } from '@/components/website-templates/template-modern';
import { TemplateClassic } from '@/components/website-templates/template-classic';
import { TemplateMinimalist } from '@/components/website-templates/template-minimalist';

// In a real app, you would fetch instructor data based on `params.instructorId`
// and also fetch which template they have selected.
// For this demo, we'll use the hardcoded data and a simple toggle.

export default function InstructorSitePage({ params }: { params: { instructorId: string } }) {
    const [websiteData] = useState(initialData);

    // This would be fetched from the database
    const selectedTemplate = 'modern'; 

    const renderSelectedTemplate = () => {
        switch (selectedTemplate) {
            case 'modern':
                return <TemplateModern data={websiteData} />;
            case 'classic':
                return <TemplateClassic data={websiteData} />;
            case 'minimalist':
                return <TemplateMinimalist data={websiteData} />;
            default:
                return <TemplateModern data={websiteData} />;
        }
    };

    return (
        <div>
            {renderSelectedTemplate()}
        </div>
    );
}
