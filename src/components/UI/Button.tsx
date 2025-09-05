import type { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  disabled?: boolean;
}

const Button = ({ children, disabled }: ButtonProps) => {
  return (
    <button
      disabled={disabled}
      className={`
        px-5 py-2 rounded font-medium transition
        ${disabled
          ? "bg-[#FEFEFF] text-black cursor-not-allowed"
          : "bg-[#3A10E5] text-white hover:bg-[#3A10E5E5] active:bg-[#3007DA]"}
      `}
    >
      {children}
    </button>
  );
};

export default Button;