import { forwardRef, InputHTMLAttributes, Ref } from "react";

interface IProps extends InputHTMLAttributes<HTMLInputElement> {}

const Input = forwardRef(
  ({ className = "", ...rest }: IProps, ref: Ref<HTMLInputElement>) => {
    return (
      <input
        ref={ref}
        className={`
          w-full
          border border-gray-300 
          rounded-lg 
          px-3 py-2.5 
          text-md
          focus:outline-none 
          focus:ring-2 
          focus:ring-indigo-600 
          focus:border-indigo-600
          transition
          ${className}
        `}

        {...rest}
      />
    );
  }
);

Input.displayName = "Input";

export default Input;
