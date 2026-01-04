'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

const Modal = ({ children }) => {
  const router = useRouter();
  const dialogueRef = useRef(null);

  useEffect(() => {
    if (!dialogueRef.current.open) {
      dialogueRef.current.open = true;
    }
  }, []);

  function onHide() {
    router.back();
  }

  return createPortal(
    <dialog
      ref={dialogueRef}
      className='shadow-teal-700 shadow-md border border-teal-600 flex flex-col p-2 rounded-md dark:bg-black dark:bg-opacity-10 dark:text-gray-100'
    >
      <span onClick={onHide} className='flex justify-end cursor-pointer'>
        <Image src='/xmark.svg' alt='close' width={30} height={30} />
      </span>
      {children}
    </dialog>,
    document.getElementById('modal-root-container')
  );
};

export default Modal;
