
'use client';

import React, { useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import 'react-quill/dist/quill.snow.css';
import { cn } from '@/lib/utils';
import type { ReactQuillProps } from 'react-quill';
import type Quill from 'quill';

// Dynamically import ReactQuill to prevent SSR issues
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
  value: string | { text: string };
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export const RichTextEditor = React.forwardRef<any, RichTextEditorProps>(
  ({ id, value, onChange, placeholder, className, ...props }, ref) => {
    const quillRef = useRef<any>(null);

    // This is the definitive fix for the `findDOMNode` error in React 18 strict mode.
    // It runs once after the component mounts and patches the Quill instance.
    useEffect(() => {
      if (quillRef.current) {
        const editor: Quill = quillRef.current.getEditor();
        const toolbar = editor.getModule('toolbar');
        if (toolbar) {
          // This is a known workaround for the `findDOMNode` issue.
          // It programmatically sets an internal ref of the toolbar to null,
          // preventing the illegal `findDOMNode` call.
          (toolbar as any)._ref = null;
        }
      }
    }, []);

    useEffect(() => {
      if (ref) {
        (ref as any).current = quillRef.current;
      }
    }, [ref]);

    const editorValue = typeof value === 'string' ? value : value?.text || '';

    return (
      <div className={cn("rounded-md border-input bg-background", className)}>
        <QuillEditor
          ref={quillRef}
          theme="snow"
          value={editorValue}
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
