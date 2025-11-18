import React, { useState } from 'react'

const Login = ({handleLogin}) => {

    

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const submitHandler = (e) => {
        console.log("email:", email, "password:", password) ; 
        e.preventDefault();
        // Handle login logic here
        handleLogin(email,password);
        setEmail("");
        setPassword("");
    }

  return (
    <div className='flex justify-center items-center h-screen w-screen'>
        <div className='border-2 border-emerald-600 p-20 rounded-xl'>
            <form onSubmit={(e)=>{submitHandler(e)}} className='flex flex-col items-center justify-center'>
                <input 
                value={email}
                onChange={(e)=>{
                    setEmail(e.target.value)
                }}
                required className='border-2 border-emerald-600 py-4 px-5 rounded-full test-xl outline-none bg-transparent placeholder:text-gray-400'
                    type="email" 
                    placeholder='Enter Your Email'
                />
                <input 
                value={password}
                onChange={(e)=>{
                    setPassword(e.target.value)
                }}
                required className='border-2 border-emerald-600 py-4 px-5 rounded-full test-xl outline-none bg-transparent placeholder:text-gray-4f00 mt-4'
                    type="password" 
                    placeholder='Enter Your Password'
                />
                <button type='submit' className='border-2 border-none bg-emerald-600 py-4 px-5 rounded-full test-xl text-white outline-none  placeholder:text-white mt-5'  >Login</button>
            </form>

        </div>
    </div>
  )
}

export default Login
