import React from 'react';
import { CircleAlert } from 'lucide-react';

/**
 * The InputHint component in TypeScript React displays a hint message with an icon.
 * @param  - The `InputHint` component takes a `hint` prop, which is a string that represents the hint
 * text to be displayed next to an input field. The component renders a small element with the hint
 * text and an icon (presumably a warning icon) to provide additional information or guidance to the
 * user
 * @returns A JSX element is being returned, which includes a small element containing a CircleAlert
 * icon, a span element with a visually hidden text "Input Hint", and the hint text provided as a prop.
 */
const InputHint = ({ hint }: { hint: string }) => {
  return (
    <small className="text-greyscale-darker flex items-center gap-x-1 text-xs">
      <CircleAlert size={14} />
      <span className="sr-only">Input Hint</span>
      {hint}
    </small>
  );
};

export default InputHint;
