
'use client';

import React, { useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import 'react-quill/dist/quill.snow.css';
import { cn } from '@/lib/utils';
import type { ReactQuillProps } from 'react-quill';

// The wrapper is necessary to correctly handle the ref forwarding with dynamic import.
const QuillEditor = dynamic(
  async () => {
    const { default: RQ } = await import('react-quill');
    const QuillWrapper = ({ forwardedRef, ...props }: { forwardedRef: React.Ref<any> } & ReactQuillProps) => <RQ ref={forwardedRef} {...props} />;
    QuillWrapper.displayName = 'QuillWrapper';
    return QuillWrapper;
  },
  {
    ssr: false,
  }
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
      const internalRef = useRef<any>();

      useEffect(() => {
        // This is the patch to prevent the findDOMNode error.
        const currentRef = ref || internalRef;
        if (currentRef && currentRef.current) {
          const editor = currentRef.current.getEditor();
          if (editor && editor.getModule('toolbar')) {
            const toolbar = editor.getModule('toolbar');
            // This is the critical part of the fix.
            if (toolbar.container) {
                (toolbar.container as any)._ref = null;
            }
          }
        }
      }, [ref]);

      return (
        <div className={cn("rounded-md border-input bg-background", className)}>
          <QuillEditor
            forwardedRef={ref || internalRef}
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
