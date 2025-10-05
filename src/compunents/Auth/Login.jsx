import React, { useState } from 'react'

const Login = ({handelLogin}) => {
    const [email, setemail] = useState("")
    const [password, setpassword] = useState("")
 const  submithandeeler=(e)=>{
 e.preventDefault()
 console.log("submit",email,password)
  handelLogin(email,password)
 setemail("")
 setpassword("")
 }
  return (
    <>
      <div className="flex h-screen w-screen items-center justify-center ">
        <div className="border-2 border-green-600 rounded-xl p-20 w-96 shadow-lg bg-slate-800">
          <h1 className='px-20 mb-8'>Login</h1>
          <form className="flex flex-col items-center justify-center w-full" onSubmit={(e)=>{
            submithandeeler(e)
          }}>
            <input value={email}
                onChange={(e)=>{
                    setemail(e.target.value)
                }}
              className="border-2 border-gray-600 rounded-full py-3 px-4 w-full text-white outline-none bg-transparent placeholder:text-gray-400 focus:border-green-500 transition-all duration-300"
              type="email"
              placeholder="Email"
            />
            <input value={password}
               onChange={(e)=>{
                    setpassword(e.target.value)
                }}
            required
              className ="border-2 border-gray-600 rounded-full py-3 px-4 w-full text-white outline-none bg-transparent placeholder:text-gray-400 mt-4 focus:border-green-500 transition-all duration-300"
              type="password"
              placeholder="Password"
            />
            <button required
              className="border-2 bg-indigo-500 bg-green-600 text-white rounded-full py-3 px-18 mt-5 hover:bg-indigo-600  hover:scale-105 transition-all duration-300 shadow-md"
              type="submit"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    </>
  )
}

export default Login
