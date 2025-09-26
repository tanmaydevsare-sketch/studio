
'use client';

import React, { useRef, useEffect } from 'react';
import dynamic from 'next/dynamic';
import 'react-quill/dist/quill.snow.css';
import { cn } from '@/lib/utils';
import type { ReactQuillProps } from 'react-quill';

// Dynamically import ReactQuill to prevent SSR issues
const ReactQuill = dynamic(
  async () => {
    const { default: RQ } = await import('react-quill');
    // The wrapper is necessary to forward the ref to the underlying ReactQuill component
    // eslint-disable-next-line react/display-name
    return ({ forwardedRef, ...props }: { forwardedRef: React.Ref<any> } & ReactQuillProps) => {
      return <RQ ref={forwardedRef} {...props} />;
    };
  },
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

export function RichTextEditor({ id, value, onChange, placeholder, className, ...props }: RichTextEditorProps) {
    const quillRef = useRef<any>(null);

    useEffect(() => {
      if (quillRef.current) {
        const editor = quillillRef.current.getEditor();
        if (editor && editor.getModule) {
            const toolbar = editor.getModule('toolbar');
            if (toolbar) {
                // This is the key fix: it prevents findDOMNode from being called on the toolbar
                toolbar.container.ref = null;
            }
        }
      }
    }, []);

    return (
      <div className={cn("rounded-md border-input bg-background", className)}>
        <ReactQuill
          forwardedRef={quillRef}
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
