import { useState } from "react";
import { useForm } from "react-hook-form"

function FormDemo2(){

    const {register,handleSubmit,formState: { errors }} = useForm();

    const [users,setuser]=useState([])

    const SubmitForm=(obj)=>{

    
        console.log(obj)
        //update users obj
        setuser([...users,obj])

    }

   return(
    <div className="flex flex-col justify-center items-center min-h-screen bg-blue-100 p-8">
        <form onSubmit={handleSubmit(SubmitForm)} className="bg-pink-400 p-6 rounded-lg mb-8">
            <h1 className="text-5xl text-center bg-pink-400">Form Demo</h1>
            <div>
              <label className="block">
                <input type="text" {...register("FirstName",{required:true,minLength:4,maxLength:6})} placeholder="Firstname" className="mt-1 block"/>
                {errors.FirstName && <span className="text-red-600 text-sm">FirstName is required and must be 4-6 characters</span>}
              </label>
            </div>
            <div>
              <label className="block">
                <input type="text" {...register("LastName",{required:true,minLength:3})} placeholder="Lastname" className="mt-1 block"/>
              </label>
            </div>
            <div>
              <label className="block">
                <input type="Email" {...register("Email",{required:true})} placeholder="Email" className="mt-1 block"/>
              </label>
            </div>
            <div>
              <label className="block">
                <input type="Date" {...register("DoB",{required:true,minLength:3})} placeholder="DoB" className="mt-1 block"/>
              </label>

              <button type="submit" className="bg-amber-300 text-center mb-2 items-center">SUBMIT</button>
            </div>

        </form>

        <div className="w-full max-w-2xl">
          <h1 className="text-3xl font-bold text-center mb-4">List of Users</h1>
          <table className="w-full border-collapse border border-gray-400">
            <thead>
                <tr className="bg-gray-200">
                    <th className="border border-gray-400 p-2">First Name</th>
                    <th className="border border-gray-400 p-2">Last Name</th>
                    <th className="border border-gray-400 p-2">Email</th>
                    <th className="border border-gray-400 p-2">DOB</th>
                </tr>
            </thead>
            <tbody>
                {users.map((userObj)=>{
                    return(
                    <tr key={userObj.Email}>
                        <td className="border border-gray-400 p-2">{userObj.FirstName}</td>
                        <td className="border border-gray-400 p-2">{userObj.LastName}</td>
                        <td className="border border-gray-400 p-2">{userObj.Email}</td>
                        <td className="border border-gray-400 p-2">{userObj.DoB}</td>
                    </tr>
                    )
                })}
            </tbody>
          </table>
        </div>

    </div>
   )
}

export default FormDemo2;