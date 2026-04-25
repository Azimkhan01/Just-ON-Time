'use client'
import Link from 'next/link'
import { useSelector } from 'react-redux'

function TakeAppointment({helper}) {

    const user = useSelector((s)=>s.user)
    console.log(user);
    console.log(helper);
    

    async function Appointment()
    {
        const sentEmail = await fetch('/api/appointment',{
            method: "POST",
            body:JSON.stringify({
                email: user.email,
                name:user.user,
                helperId:helper._id
            })
        })
        const res = await sentEmail
        console.log(res);
        
    }

  return (
    <div onClick={Appointment}>
        <Link
                href={`/user/appointment/${helper._id}`}
                className="mt-4 block text-center bg-blue-400 hover:bg-blue-500 text-white py-2 rounded-lg transition"
              >
                Take Appointment
              </Link>
    </div>
  )
}

export default TakeAppointment