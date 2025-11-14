'use client';

import React, { useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import 'react-quill/dist/quill.snow.css';
import { cn } from '@/lib/utils';
import type { ReactQuillProps } from 'react-quill';

// This is the correct, multi-step pattern to make react-quill work with React 18+ and Next.js.
// 1. Dynamic import with ssr: false.
const QuillEditor = dynamic(
  async () => {
    const { default: RQ } = await import('react-quill');

    // 2. A wrapper component that receives the forwarded ref.
    const QuillWrapper = ({ forwardedRef, ...props }: { forwardedRef: React.Ref<any> } & ReactQuillProps) => {
        // This useEffect hook is the critical patch.
        useEffect(() => {
            if (forwardedRef && typeof forwardedRef !== 'function') {
                const editor = forwardedRef.current?.getEditor();
                if (editor) {
                    const toolbar = editor.getModule('toolbar');
                    // This is the specific patch that prevents the findDOMNode error.
                    // It must be applied to the toolbar's container's internal ref.
                    if (toolbar?.container) {
                        (toolbar.container as any)._ref = null;
                    }
                }
            }
        }, [forwardedRef]);

        return <RQ ref={forwardedRef} {...props} />;
    };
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

// 3. React.forwardRef to correctly handle the ref.
export const RichTextEditor = React.forwardRef<any, RichTextEditorProps>(
    ({ id, value, onChange, placeholder, className, ...props }, ref) => {
      const internalRef = useRef<any>();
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
