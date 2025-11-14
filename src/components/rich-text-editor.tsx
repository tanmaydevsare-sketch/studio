
'use client';

import React, { useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import 'react-quill/dist/quill.snow.css';
import { cn } from '@/lib/utils';
import type { ReactQuillProps } from 'react-quill';

// Dynamically import ReactQuill to prevent SSR issues
// This wrapper is the key to fixing the findDOMNode error.
const QuillEditor = dynamic(
  async () => {
    const { default: RQ } = await import('react-quill');
    
    // The forwardRef is essential to get the Quill instance
    const QuillWrapper = ({ forwardedRef, ...props }: { forwardedRef: React.Ref<any> } & ReactQuillProps) => <RQ ref={forwardedRef} {...props} />;
    QuillWrapper.displayName = 'QuillWrapper';
    return QuillWrapper;
  },
  { ssr: false }
);

const modules = {
  toolbar: [
    [{ 'header': [1, 2, 3, false] }],
    ['bold', 'italic', 'underline', 'strike'],
    [{'list': 'ordered'}, {'list': 'bullet'}],
    ['link', 'image', 'video'],
    ['clean']
  ],
};

const formats = [
  'header',
  'bold', 'italic', 'underline', 'strike',
  'list', 'bullet',
  'link', 'image', 'video'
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
      const quillRef = useRef<any>();
      
      // The useEffect patch to prevent the findDOMNode error
      useEffect(() => {
        if (quillRef.current) {
          const editor = quillRef.current.getEditor();
          const toolbar = editor.getModule('toolbar');
          if (toolbar && toolbar.container) {
            // This is the magic line that fixes the issue.
            // It finds the specific formats container and nullifies its internal ref
            // before it can cause the findDOMNode error.
            const formatsContainer = toolbar.container.querySelector('.ql-formats');
            if (formatsContainer) {
              (formatsContainer as any)._ref = null;
            }
          }
        }
      }, []);

      return (
        <div className={cn("rounded-md border-input bg-background", className)}>
          <QuillEditor
            // Assign the ref here
            forwardedRef={ref || quillRef}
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
});

RichTextEditor.displayName = 'RichTextEditor';
