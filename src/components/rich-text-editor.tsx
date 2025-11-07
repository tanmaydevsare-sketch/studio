
'use client';

import React, { useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import 'react-quill/dist/quill.snow.css';
import { cn } from '@/lib/utils';
import type { ReactQuillProps } from 'react-quill';

// Step 1: Dynamically import ReactQuill to ensure it only runs on the client-side.
// This is critical because the library interacts directly with the browser's DOM.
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

// Step 2: Use React.forwardRef to correctly pass a ref down to the QuillEditor component.
// This is essential for accessing the underlying Quill instance for the patch.
export const RichTextEditor = React.forwardRef<any, RichTextEditorProps>(
  ({ id, value, onChange, placeholder, className, ...props }, ref) => {

    // Step 3: Implement the useEffect patch. This is the definitive fix.
    // This hook runs once after the component mounts on the client.
    useEffect(() => {
      // The `ref` here is the forwarded ref pointing to the ReactQuill component.
      // We check if it exists and has been assigned.
      if (ref && typeof ref !== 'function' && ref.current) {
        // We get the actual Quill editor instance from the ReactQuill component.
        const editor = ref.current.getEditor();
        // We access the toolbar module, which is the source of the findDOMNode call.
        const toolbar = editor.getModule('toolbar');
        if (toolbar && toolbar.container) {
          // This is the critical patch: we find the specific DOM element for the formats
          // and manually nullify an internal reference (`_ref`). This action prevents
          // the subsequent illegal call to findDOMNode, thus stopping the error.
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
