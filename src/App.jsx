import {useRef,useState} from 'react';
export default function App(){
 const inputRef=useRef(null);
 const [image,setImage]=useState(null);
 const handleClick=()=>inputRef.current.click();
 const handleChange=e=>{
  const file=e.target.files[0];
  if(file) setImage(URL.createObjectURL(file));
 };
 return(
 <div className='wrapper'>
  <div className='card'>
   <h2>Image Upload Preview</h2>
   <div className='box'>
    {image?<img src={image} alt='Preview'/>:<p>No Image Selected</p>}
   </div>
   <input type='file' accept='image/*' ref={inputRef} onChange={handleChange} hidden/>
   <button onClick={handleClick}>Upload Image</button>
  </div>
 </div>);
}