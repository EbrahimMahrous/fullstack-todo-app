import { TextareaHTMLAttributes } from "react";

interface IProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {}

const Textarea = ({ ...rest }: IProps) => {
  return (
    <textarea
      {...rest}
      rows={6}
      className="
        border border-gray-300 shadow-md rounded-md p-2
        focus:border-indigo-600 focus:outline-none focus:ring-1
      "
    />
  );
};

export default Textarea;
