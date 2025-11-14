'use client';

import React, { useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import 'react-quill/dist/quill.snow.css';
import { cn } from '@/lib/utils';
import type { ReactQuillProps } from 'react-quill';

// The dynamic import with ssr: false is the first critical step.
const QuillEditor = dynamic(
  async () => {
    const { default: RQ } = await import('react-quill');
    
    // This wrapper component is necessary to forward the ref correctly.
    // It receives the ref from React.forwardRef and passes it to the underlying ReactQuill component.
    const QuillWrapper = ({ forwardedRef, ...props }: { forwardedRef: React.Ref<any> } & ReactQuillProps) => {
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

// React.forwardRef is the second critical step to get the ref object.
export const RichTextEditor = React.forwardRef<any, RichTextEditorProps>(
    ({ id, value, onChange, placeholder, className, ...props }, ref) => {
  const internalRef = useRef<any>(null);

  // This useEffect hook is the third and final critical step: the patch itself.
  useEffect(() => {
    const currentRef = ref ? (ref as React.RefObject<any>) : internalRef;
    if (currentRef?.current) {
      const editor = currentRef.current.getEditor();
      const toolbar = editor.getModule('toolbar');

      // This is the core of the patch. It finds the toolbar's DOM container
      // and manually sets a property to null to prevent the findDOMNode call.
      if (toolbar && toolbar.container) {
          (toolbar.container as any)._ref = null;
      }
    }
  }, [ref]);

  return (
    <div className={cn("rounded-md border-input bg-background", className)}>
      <QuillEditor
        // Assign the forwarded ref or the internal ref to the dynamically imported component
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
