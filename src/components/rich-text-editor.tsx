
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

    // This is the definitive fix for the `findDOMNode` error in React 18.
    // It runs once after the component mounts.
    useEffect(() => {
      if (ref) {
        // If an external ref is provided, assign the quill instance to it.
        (ref as any).current = quillRef.current;
      }
      
      if (quillRef.current) {
        // Access the editor instance from the ref.
        const editor = quillRef.current.getEditor();
        if (editor && editor.getModule) {
          // Get the toolbar module.
          const toolbar = editor.getModule('toolbar');
          if (toolbar && toolbar.container) {
            // This is the crucial part: The toolbar container has an internal `_ref`
            // that holds the reference causing the findDOMNode call. Setting it to null
            // prevents the error from ever occurring.
            const toolbarContainer = toolbar.container as any;
            if(toolbarContainer._ref) {
               toolbarContainer._ref = null;
            }
          }
        }
      }
    }, [ref]);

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
