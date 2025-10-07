export default function Button({children, ...props}){
    return(
        <button className="md:text-base text-xs px-4 py-2 rounded-md my-1 bg-stone-700 text-stone-400
             hover:text-stone-100 hover:bg-stone-600" {...props}>
                {children}
             </button>
    );
}