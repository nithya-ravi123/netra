import React, {useRef,useState} from 'react'

const App = () => {
    // const [input, setInput] =useState('');
    // console.log(input);
    const nameRef=useRef(null);


    const handleClick=()=>{
        nameRef.current.focus();
    }

    const clearInput=()=>{
        nameRef.current.value='';
    }


    const changeColor=()=>{
        nameRef.current.style.backgroundColor='red';
    }
  return (
    <div>
        <h1>Student  Registration</h1>
        <input type="text" ref={nameRef} />
        <button onClick={handleClick}>Focus</button>
        <button onClick={clearInput}>Clear</button>
        <button onClick={changeColor}>Change Color</button>
    </div>
  )
}

export default App