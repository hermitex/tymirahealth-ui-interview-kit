'use client';

import { cn } from '@/lib/utils';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useRef } from 'react';

type Props = {
  handleClose: () => void;
  title?: string;
  classes?: string;
  noHeader?: boolean;
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
  noPadding?: boolean;
};

const ModalWrapper = ({
  handleClose,
  title,
  classes,
  noHeader,
  children,
  size,
  noPadding,
}: Props) => {
  const modalRef = useRef<HTMLDivElement>(null);

  const closeModal = (e: React.MouseEvent<HTMLDivElement>) => {
    if (modalRef.current === e.target) {
      handleClose();
    }
  };

  const sizesWidth = {
    sm: 'w-[95%] md:w-[50%]',
    md: 'w-[95%] md:w-[70%]',
    lg: 'w-[95%]',
  };

  return (
    <AnimatePresence>
      <motion.div
        ref={modalRef}
        onClick={closeModal}
        className="z-[999999] fixed inset-0 bg-black bg-opacity-80 backdrop-blur-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div
          className={cn(
            `top-1/2 left-1/2 fixed shadow-lg rounded-lg max-h-[90vh] overflow-y-scroll -translate-x-1/2 -translate-y-1/2 transform`,
            classes,
            sizesWidth[size || 'md'],
            noPadding ? 'bg-transparent' : 'bg-white'
          )}
          initial={{ y: '-50%', x: '-50%', scale: 0.5 }}
          animate={{ y: '-50%', x: '-50%', scale: 1 }}
          exit={{ y: '-50%', x: '-50%', scale: 0.5, opacity: 0 }}
        >
          <div className={cn(noPadding ? '' : `p-2 md:p-5`)}>
            {/* header */}
            {!noHeader ? (
              <div
                className={`flex items-center justify-between font-[600] text-[24px] ${
                  title ? 'pb-5' : ''
                }`}
              >
                <div>{title}</div>
                <div>
                  <X
                    onMouseDown={() => handleClose()}
                    className="cursor-pointer"
                  />
                </div>
              </div>
            ) : null}
            {/* body */}
            <div>{children}</div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ModalWrapper;
