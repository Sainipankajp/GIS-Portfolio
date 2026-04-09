import React, { useState } from "react";


const Page2 = ()  =>{
    const[name, setName]=useState("")
    const[password, setPassword]=useState("")
    const handle = (e) => {
     e.preventDefault("");
    console.log("Your Name is:",name);
    console.log("Your Password is:",password);
    setName("")
    setPassword("")
  }

    return(
              <div className="bg-cyan-600 h-screen flex flex-wrap items-center  justify-center ">
                <form onSubmit={(e)=>{
                    handle(e)
                }}>
                       
                       <div className="grid shadow-lg px-5 py-2 rounded-lg bg-cyan-700">
                        <h1 className="text-center font-bold text-4xl">Login</h1> 
                       <input className="border-2 rounded-lg mt-4 px-2" type="text" placeholder="Enter your name"
                        value={name}
                        onChange={(e)=>{
                            setName(e.target.value);
                        }}
                       />
                       
                       <input className="border-2 mt-4  rounded-lg px-2" type="password" placeholder="Enter your password"
                         value={password}
                        onChange={(e)=>{
                            setPassword(e.target.value);
                        }}
                       />
                       <button className="border-2 mt-4 rounded-lg hover:bg-cyan-800 active:scale-95 px-2">Submit</button>
                       </div>
                </form>
                     
              </div>
    )

}
export default Page2