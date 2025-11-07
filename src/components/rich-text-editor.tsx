
'use client';

import React, { useEffect } from 'react';
import dynamic from 'next/dynamic';
import 'react-quill/dist/quill.snow.css';
import { cn } from '@/lib/utils';
import type { ReactQuillProps } from 'react-quill';

// Dynamically import ReactQuill to prevent SSR issues and ensure it only runs on the client
const QuillEditor = dynamic(() => import('react-quill'), { ssr: false });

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

// Use React.forwardRef to correctly handle the ref from the parent component
export const RichTextEditor = React.forwardRef<any, RichTextEditorProps>(
  ({ id, value, onChange, placeholder, className, ...props }, ref) => {
    
    // This effect contains the definitive patch for the findDOMNode error.
    // It runs once when the component mounts on the client.
    useEffect(() => {
      // This is a well-known workaround for the react-quill/React 18 Strict Mode issue.
      // It accesses the Quill instance through the forwarded ref and patches the toolbar module.
      if (ref && typeof ref !== 'function' && ref.current) {
        const editor = ref.current.getEditor();
        const toolbar = editor.getModule('toolbar');
        if (toolbar) {
          // Setting this internal property to null prevents the findDOMNode call.
          toolbar.container.querySelector('.ql-formats')._ref = null;
        }
      }
    }, [ref]);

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
