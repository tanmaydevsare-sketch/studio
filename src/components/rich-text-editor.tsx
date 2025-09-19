
'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import 'react-quill/dist/quill.snow.css';
import { cn } from '@/lib/utils';
import type ReactQuill from 'react-quill';

// Dynamically import ReactQuill to avoid SSR issues
const QuillEditor = dynamic(() => import('react-quill'), { ssr: false });

interface RichTextEditorProps {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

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

export const RichTextEditor = React.forwardRef<ReactQuill, RichTextEditorProps>(
  ({ id, value, onChange, placeholder, className }, ref) => {
    return (
      <div className={cn("rounded-md border-input bg-background", className)}>
        <QuillEditor
          forwardedRef={ref}
          theme="snow"
          value={value}
          onChange={onChange}
          modules={modules}
          formats={formats}
          placeholder={placeholder}
          id={id}
        />
      </div>
    );
  }
);

RichTextEditor.displayName = 'RichTextEditor';
