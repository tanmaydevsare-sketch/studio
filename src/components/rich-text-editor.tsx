
'use client';

import React, { useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import 'react-quill/dist/quill.snow.css';
import { cn } from '@/lib/utils';
import type { ReactQuillProps } from 'react-quill';

// Dynamically import ReactQuill to prevent SSR issues
const QuillEditor = dynamic(() => import('react-quill'), { ssr: false });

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
    const quillRef = useRef<any>(null);

    useEffect(() => {
      if (ref) {
        (ref as any).current = quillRef.current;
      }
    }, [ref]);

    // This is the fix for the findDOMNode error
    useEffect(() => {
        if (quillRef.current) {
            const editor = quillRef.current.getEditor();
            if (editor && editor.getModule) {
                const toolbar = editor.getModule('toolbar');
                if (toolbar && toolbar.container) {
                    const originalGetBoundingClientRect = toolbar.container.getBoundingClientRect;
                    toolbar.container.getBoundingClientRect = () => {
                        // Prevent the error by returning a default DOMRect
                        return new DOMRect(0, 0, 0, 0);
                    };
                    // This is another layer of protection to nullify the internal ref if possible
                    if ((toolbar.container as any)._ref) {
                        (toolbar.container as any)._ref = null;
                    }
                }
            }
        }
    }, []);

    return (
      <div className={cn("rounded-md border-input bg-background", className)}>
        <QuillEditor
          ref={quillRef}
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
