
'use client';

import React, { useEffect } from 'react';
import dynamic from 'next/dynamic';
import 'react-quill/dist/quill.snow.css';
import { cn } from '@/lib/utils';
import type { ReactQuillProps } from 'react-quill';

// Dynamically import ReactQuill to prevent SSR issues
const QuillEditor = dynamic(
    () => import('react-quill'), 
    { ssr: false }
);

const modules = {
  toolbar: [
    [{ 'header': [1, 2, 3, false] }],
    ['bold', 'italic', 'underline', 'strike'],
    [{'list': 'ordered'}, {'list': 'bullet'}],
    ['link'],
    ['clean']
  ],
};

const formats = [
  'header',
  'bold', 'italic', 'underline', 'strike',
  'list', 'bullet',
  'link'
];

interface RichTextEditorProps extends ReactQuillProps {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export const RichTextEditor = React.forwardRef<any, RichTextEditorProps>(
  ({ id, value, onChange, placeholder, className, ...props }, ref) => {
    
    // This is a workaround for a known issue in react-quill with React 18's Strict Mode.
    // The library uses findDOMNode which is deprecated and causes a crash.
    // This effect runs after render and manually nullifies the ref that causes the problem.
    useEffect(() => {
      const toolbars = document.querySelectorAll('.ql-toolbar');
      toolbars.forEach((toolbar) => {
        (toolbar as any)._ref = null;
      });
    }, []);
    
    return (
      <div className={cn("rounded-md border-input bg-background", className)}>
        <QuillEditor
          ref={ref}
          theme="snow"
          value={value}
          onChange={onChange}
          modules={modules}
          formats={formats}
          placeholder={placeholder}
          id={id}
          {...props}
        />
      </div>
    );
  }
);

RichTextEditor.displayName = 'RichTextEditor';
