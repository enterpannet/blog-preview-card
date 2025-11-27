import image from './assets/images/Blog Image.svg'
import avatar from './assets/images/userpic.png'
function App() {


  return (
    <div className='w-full  flex flex-col justify-center items-center mt-auto mx-auto top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 absolute px-5'>
     <div className='w-full max-w-[384px] h-auto bg-white p-5 flex flex-col justify-center items-center border border-gray-200 rounded-2xl shadow-[15px_15px_0px_rgba(0,0,0,1)]'>
      <img src={image} alt="blog-preview-card" className='w-full h-auto object-cover rounded-2xl' />
      <div className='flex flex-col justify-start items-start mt-4 w-full'>
        <h1 className='text-xl font-bold text-black bg-[#F4D04E] px-2 py-1 rounded-lg'>Learning</h1>
        <p className='text-sm text-gray-500 mt-2'>Published 21 Dec 2023</p>
        <p className='text-2xl font-bold text-gray-950 my-4 hover:text-[#F4D04E] transition-all duration-300 cursor-pointer active:text-amber-400 focus:text-[#b49525] error:text-red-500'>HTML & CSS foundations</p>
        <p className='text-gray-500'>These languages are the backbone of every website, defining structure, content, and presentation.</p>
      </div>
      <div className='w-full flex justify-start items-center mt-4 gap-4'>       
        <img src={avatar} alt="avatar" className='w-10 h-10 rounded-full' />
        <p className='text-gray-500 font-bold'>John Doe</p>
      </div>
     </div>
    </div>
  )
}

export default App
