import { createPortal } from 'react-dom';
import { useImperativeHandle, useRef, forwardRef } from 'react';

const Modal = forwardRef(function Modal({ children, buttonCaption }, ref) {
  const dialog = useRef();

  useImperativeHandle(ref, () => {
    return {
      open() {
        dialog.current.showModal();
      },
    };
  });

  return createPortal(
    <dialog ref={dialog} className='backdrop:bg-slate-900/90 p-4 rounded-md shadow-md fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2'>
      {children}
      <form method="dialog" className='text-right'>
        <button className='px-6 py-2 mt-6 rounded-md bg-stone-800 text-stone-50 hover:bg-stone-950'>{buttonCaption}</button>
      </form>
    </dialog>,
    document.getElementById('modal-root')
  );
});

export default Modal;



// import {createPortal} from 'react-dom'
// import { useImperativeHandle, useRef, forwardRef} from 'react';

// const Modal= forwardRef(function Modal({childern, buttonCaption}, ref){
//     const dialog= useRef()
//     useImperativeHandle(ref, ()=>{
//         return{
//             open(){
//                 dialog.current.showModal();
//             }
//         };
//     });

//     return createPortal(
//     <dialog ref={dialog}>{childern}
//     <form method='dialog'>
//         <button>{buttonCaption}</button>
//     </form>
//     </dialog>,
//     document.getElementById('modal-root') 
//     );
// });

// export default Modal;