import React, { ReactNode, useState } from 'react';
import { cva } from 'class-variance-authority';
import { twMerge } from 'tailwind-merge';

interface AccordianSectionProps {
  children: ReactNode;
  title?: string;
  variant?: "default" | "bordered";
};

const accordianSectionStyles = cva("p-4", {
  variants: {
    variant: {
      default: "bg-gray-100",
      bordered: "border-b border-gray-300",
    },
  },
  defaultVariants: {
    variant: "default",
  }
});

const AccordianSection = ({ children, title, variant }: AccordianSectionProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div className={twMerge(accordianSectionStyles({ variant }))}>
        <div 
          className='flex justify-between cursor-pointer'
            onClick={() => setIsOpen(!isOpen)}
        >
          <h2>{title}</h2>
          <span>{isOpen ? '-' : '+'}</span>
        </div>
        {isOpen && <div className='mt-2'>{children}</div>}
      </div>
    </>
  );
};

export default AccordianSection;