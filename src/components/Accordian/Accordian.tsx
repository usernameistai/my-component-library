import React, { ReactNode } from 'react';
import { cva } from 'class-variance-authority';
import { twMerge } from 'tailwind-merge';

interface AccordianProps {
  children: ReactNode;
  variant?: "default" | "bordered";
  size?: "small" | "large";
};

const accordianStyles = cva("space-y-2", {
  variants: {
    variant: {
      default: "bg-white",
      bordered: "border border-gray-300 rounded-lg",
    },
    size: {
      small: "text-sm",
      large: "text-lg",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "large",
  },
});

const Accordian = ({ children, variant, size }: AccordianProps) => {
  return (
    <>
      <div 
        className={twMerge(accordianStyles({ variant, size }))}
      >
        {children}
      </div>
    </>
  );
};

export default Accordian;