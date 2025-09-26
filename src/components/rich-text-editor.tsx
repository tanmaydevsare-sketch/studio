
'use client';

import React, { useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import 'react-quill/dist/quill.snow.css';
import { cn } from '@/lib/utils';
import type { ReactQuillProps } from 'react-quill';
import type ReactQuill from 'react-quill';

const QuillEditor = dynamic(() => import('react-quill'), { ssr: false });

interface RichTextEditorProps extends ReactQuillProps {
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

export function RichTextEditor({ id, value, onChange, placeholder, className, ...props }: RichTextEditorProps) {
    const quillRef = useRef<ReactQuill | null>(null);

    useEffect(() => {
        if (quillRef.current) {
            const editor = quillRef.current.getEditor();
            if (editor && editor.getModule('toolbar')) {
                // This is the key fix: it prevents findDOMNode from being called on the toolbar
                // by react-quill's dependency, which is not compatible with React 18 Strict Mode.
                // @ts-ignore
                editor.getModule('toolbar').container.setAttribute('ref', null);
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
