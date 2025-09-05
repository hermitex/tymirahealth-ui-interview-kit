import React from 'react';
import { CircleAlert } from 'lucide-react';
import Image from 'next/image';

const NothingtoShow = ({
  message,
  withIcon,
}: {
  message?: string;
  withIcon?: boolean;
}) => {
  return (
    <div className="flex flex-col justify-center mt-4 pt-12 pb-12 text-sm">
      {withIcon && (
        <div className="flex justify-center items-center mb-2">
          <Image
            src="/assets/images/commons/nothingToShow.svg"
            className="drop-shadow-lg w-14 h-14 text-gray-500"
            alt={'Nothing to show'}
          />
        </div>
      )}
      <div className="flex justify-center items-center gap-x-2 my-2">
        <CircleAlert />{' '}
        <span className="capitalize">{message || 'Nothing to show.'}</span>
      </div>
    </div>
  );
};

export default NothingtoShow;
