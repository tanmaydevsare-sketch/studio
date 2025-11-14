
'use client';

import React, { useEffect } from 'react';
import dynamic from 'next/dynamic';
import 'react-quill/dist/quill.snow.css';
import { cn } from '@/lib/utils';
import type { ReactQuillProps } from 'react-quill';

// QuillEditor must be dynamically imported with ssr: false
const QuillEditor = dynamic(
  async () => {
    const { default: RQ } = await import('react-quill');
    // The forwardRef is important to get the Quill instance.
    return ({ forwardedRef, ...props }: { forwardedRef: React.Ref<any>; } & ReactQuillProps) => <RQ ref={forwardedRef} {...props} />;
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

// Use React.forwardRef to correctly pass a ref down to the QuillEditor component.
export const RichTextEditor = React.forwardRef<any, RichTextEditorProps>(
  ({ id, value, onChange, placeholder, className, ...props }, ref) => {
    
    // This is the definitive patch for the findDOMNode error.
    useEffect(() => {
      // The ref is forwarded from this component to the dynamic QuillEditor.
      const currentRef = ref as React.RefObject<any>;

      if (currentRef && currentRef.current) {
        const editor = currentRef.current.getEditor();
        const toolbar = editor.getModule('toolbar');
        
        // This is the critical part: find the specific toolbar element 
        // and nullify an internal reference to prevent the illegal call to findDOMNode.
        if (toolbar && toolbar.container) {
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
          forwardedRef={ref}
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
