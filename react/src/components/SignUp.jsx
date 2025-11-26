import phone from '../images/phone.png'
import google from '../icons/google.svg'
import { useState } from 'react'
import { NavLink , useNavigate } from 'react-router'
import api from "../api/axios"

function SignUp() {

    const navigate = useNavigate();

    const [form , setForm] = useState({
        name: "",
        email: "" ,
        password : "",
    });

    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const res = await api.post("/auth/register", form);
            console.log("REGISTER SUCCESS:", res.data);

            navigate("/login");
        } catch (err) {
            setError(err?.response?.data?.message || "Something went wrong");
        }
    };



    return(
        <>
        <div className='pt-20 flex gap-x-[130px]'>
            <img src={phone} alt="" />
            <form className='py-[125px] flex flex-col' onSubmit={handleSubmit}>
                <h1 className='font-semibold text-3xl pb-6'>Create an account</h1>
                <p className='pb-12' >Enter your details below</p>
                {error && <p className='text-red-500 pb-4'>{error}</p>}
                <input className='border-b mb-10 pb-1' placeholder='Name'  type="text" value={form.name} onChange={(e) => setForm({...form, name : e.target.value})}/>
                <input className='border-b mb-10 pb-1' placeholder='Email' type="email" value={form.email} onChange={(e) => setForm({...form , email: e.target.value })} />
                <input className='border-b mb-10 pb-1' placeholder='Password' type="password" value={form.password} onChange={(e) => setForm({...form , password: e.target.value })}  />
                <button className='bg-red-500 text-white rounded-[7px] py-4 px-[120px] mb-4' type='submit' >Create Account</button>
                <button className='border border-gray-500 flex justify-center rounded-[7px] gap-x-4 py-4 px-21 mb-8' ><img src={google} alt="" /> Sign up with Google</button>
                <div className='flex justify-center gap-x-4'>
                    <p className='text-gray-600'>Already have account?</p>
                    <NavLink to="/login">Log in</NavLink>
                </div>
            </form>


        </div>
        </>
    )
}


export default SignUp