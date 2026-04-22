import React, { useState } from 'react'


const App = () => {

   const [title, setTitle] = useState("")
   const [details, setDetails] = useState("")
   const [task, setTask] = useState([])

  const submitHandler =(e)=>{
    e.preventDefault();

    const copyTask = [...task];

    copyTask.push({title, details})

    setTask(copyTask);
    console.log(task);
    

    
    setTitle("");
    setDetails("");

   
  }
  const deleteNote = (idx) => {
const copyTask = [...task];
copyTask.splice(idx, 1);
setTask(copyTask);

  }
 
  return (
    <div className='h-screen lg:flex bg-black text-white '>

      <form onSubmit={(e)=>{
        submitHandler(e)
      }}
       className='flex  flex-col p-10 lg: w-1/2 items-start  gap-4 '>
        <h1 className="text-4xl">Add Notes</h1>

       
       <input 
        type="text"
         placeholder="Enter Notes Heading" 
         className='px-5 py-2 w-full border-2 font-medium outline-none rounded'
         value={title}
         onChange={(e) => {
          setTitle(e.target.value)
         }}
         />
         
        <textarea type="text"
        className='px-5 py-2 w-full h-32 border-2 outline-none rounded font-medium'
         placeholder="Write details" 
         value={details}
         onChange={(e)=>{
          setDetails(e.target.value)
         }}/>
         

         <button
          className='bg-white active:scale-95 w-full  text-black px-5  py-2  outline-none font-medium rounded'>Add Note</button>

           

      </form>

      <div className=' lg:w-1/2 lg: border-l-2 p-10  '>
      <h1 className="text-3xl font-bold">Recent Notes</h1>

     <div className="flex flex-wrap items-start justify-start gap-5 mt-5 h-[90% ] overflow-auto">

      {task.map(function(elem, idx) {
        return (
          <div key={idx} className='flex flex-col justify-between bg-[url("https://tse2.mm.bing.net/th/id/OIP.EuTBj6LIMN_frWyIVzb1-QHaHa?pid=Api&P=0&h=180")] bg-cover bg-center bg-no-repeat text-black p-5 h-64 w-52 rounded-xl shadow-lg'>
            
            {/* Scrollable text area with HIDDEN scrollbar */}
            <div className="overflow-y-auto mb-4 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">  
              <h3 className="text-lg font-bold leading-tight break-words border-b border-black/20 pb-2">{elem.title}</h3>
              <p className="mt-3 text-sm font-bold text-gray-900 break-words">{elem.details}</p>
            </div>

            {/* Fixed button at the bottom */}
            <button 
              onClick={() => { deleteNote(idx) }} 
              className="w-full shrink-0 cursor-pointer active:scale-95 bg-red-500 hover:bg-red-600 py-2 text-sm rounded font-bold text-white transition-all"
            >
              Delete 
            </button>

          </div>
        );
      })}
     </div>
      </div>


    </div>
  )
}

export default App