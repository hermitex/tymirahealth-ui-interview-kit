import React from 'react';

import { TriangleAlert } from 'lucide-react';

/**
 * The `InputError` component in TypeScript React displays an error message with a visual indicator and
 * the error text.
 * @param  - The `InputError` component takes a single prop `error` which is a string. This component
 * renders an error message with a small icon (presumably a triangle alert icon) and the error message
 * text. The error message is styled with CSS classes for text size, color, and alignment.
 * @returns A JSX element is being returned, which includes a small element with a class name
 * "text-error flex items-center gap-x-1 text-xs". Inside the small element, there is a TriangleAlert
 * component with a size prop of 14, followed by a span element with a class name "sr-only" for screen
 * reader accessibility, and finally the error message being displayed.
 */
const InputError = ({ error }: { error: string }) => {
  return (
    <small className="text-error flex items-center gap-x-1 text-xs">
      {error ? (
        <>
          <TriangleAlert size={14} />
          <span className="sr-only">Input Error</span>
        </>
      ) : null}
      {error}
    </small>
  );
};

export default InputError;
