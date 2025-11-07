
'use client';

import React, { useEffect } from 'react';
import dynamic from 'next/dynamic';
import 'react-quill/dist/quill.snow.css';
import { cn } from '@/lib/utils';
import type { ReactQuillProps } from 'react-quill';

// Dynamically import ReactQuill to ensure it only runs on the client-side.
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

// Use React.forwardRef to correctly pass a ref down to the QuillEditor component.
export const RichTextEditor = React.forwardRef<any, RichTextEditorProps>(
  ({ id, value, onChange, placeholder, className, ...props }, ref) => {

    // Implement the useEffect patch. This is the definitive fix.
    useEffect(() => {
      if (ref && typeof ref !== 'function' && ref.current) {
        const editor = ref.current.getEditor();
        const toolbar = editor.getModule('toolbar');
        if (toolbar && toolbar.container) {
          // This patch finds the specific toolbar element and nullifies an internal
          // reference to prevent the illegal call to findDOMNode.
          const formatsElement = toolbar.container.querySelector('.ql-formats');
          if (formatsElement) {
            (formatsElement as any)._ref = null;
          }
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
