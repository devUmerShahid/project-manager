import { useRef } from 'react';
import Input from './Input.jsx';
import Modal from './Modal.jsx'

export default function NewProject({onAdd, onCancel}){
    const modal=useRef();

    const title = useRef();
    const description= useRef();
    const dueDate=useRef();

    function handleSave(){
        const enteredTitle=title.current.value;
        const enteredDescription=description.current.value;
        const enteredDueDate=dueDate.current.value;

        //Validation will be added later
        if(enteredTitle.trim()=== '' || 
        enteredDescription.trim()==='' || 
        enteredDueDate.trim()==='')
        {
            modal.current.open();
            return;
        }
        

         onAdd({
        title: enteredTitle,
        description: enteredDescription,
        dueDate: enteredDueDate,
    })

    }

   

    return(
    <>
    <Modal ref={modal} buttonCaption="Okay!">
        <h2 className='font-bold mb-2 md:text-xl'>Invalid Input.</h2>
        <p>Oops!... Look like you forget to enter the input.</p>
    </Modal>
    <div className="w-[35rem] mt-16">
    <menu className="flex items-center justify-end gap-4 my-4">
        <li><button className="text-stone-800 hover:text-stone-950" onClick={onCancel}>Cancel</button></li>
        <li><button onClick={handleSave} className="px-6 py-2 rounded-md bg-stone-800 text-stone-50 hover:bg-stone-950">
        Save
        </button></li>        
    </menu>

    <div className="flex flex-col items-center gap-4">
        <Input ref={title} className="w-140 px-2 py-1 rounded-sm bg-stone-200" label="Title" />
        <Input ref={description} className="w-140 px-2 py-1 rounded-sm bg-stone-200" label="Description" textarea />
        <Input ref={dueDate} className="w-140 px-2 py-1 rounded-sm bg-stone-200 color-black-200" label="Due Date" type="date" />
    </div>
    </div>
    </>
    );
}