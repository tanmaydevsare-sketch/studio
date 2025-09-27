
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
    
    useEffect(() => {
      // This is the key fix for the "findDOMNode is not a function" error in React 18.
      // It finds the toolbar of any Quill editor on the page after it has rendered
      // and manually unsets the ref that causes the error.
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
