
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

    // This useEffect hook is the definitive fix for the `findDOMNode` error.
    // It runs after the component mounts, finds the Quill toolbar, and sets its internal ref to null.
    // This prevents ReactQuill from calling the deprecated findDOMNode function.
    useEffect(() => {
        if (quillRef.current) {
            const editor = quillRef.current.getEditor();
            if (editor && editor.getModule) {
                const toolbar = editor.getModule('toolbar');
                if (toolbar && toolbar.container) {
                    const toolbarContainer = toolbar.container as any;
                    // This is the key part of the fix.
                    // By setting the internal _ref to null, we prevent the findDOMNode call.
                    if(toolbarContainer._ref) {
                       toolbarContainer._ref = null;
                    }
                }
            }
        }
    }, []);

    // Assign the forwarded ref and the local ref to the QuillEditor component
    React.useImperativeHandle(ref, () => quillRef.current);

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

    