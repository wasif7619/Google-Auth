'use client'
import { useRouter } from 'next/navigation';
const Home = () => {

 const router = useRouter()

  const handleLogin =()=>
  {
    router.push("/login")
  }
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <p className="text-white font-bold py-2 px-4 rounded">press Button To Login</p>
      <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded" onClick={handleLogin}>
        Lets Go
      </button>
    </div>
  )
}

export default Home
