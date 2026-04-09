import React, { useState } from "react";

const Page3 = () => {
    const[num, setNum]=useState(0)
    const Increase = () =>{
        setNum(num+1);
    }
    const Decrease = () =>{
        setNum(num-1);
    }
    const Reset = () =>{
        setNum(0)
    }
    
    return (
        <div className="h-screen w-full   bg-cyan-600">
            <div className="">
            <h1 className="font-bold text-9xl ml-25">{num}</h1>
            <button className="rounded-lg active:scale-95 border-2 mr-4 ml-4 bg-cyan-900  px-2" onClick={Increase}>Increase</button>
            <button className="rounded-lg active:scale-95 border-2 mr-4 bg-cyan-900  px-2" onClick={Decrease}>Decrease</button>
            <button className="rounded-lg active:scale-95 border-2 bg-cyan-900  px-2" onClick={Reset}>Reset</button>
           </div>                           
        </div>
    )
}
export default Page3