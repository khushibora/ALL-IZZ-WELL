
import { RegisterForm } from '../components/RegisterForm'

const Register = () => {
  return (
    <div className='bg-green-300 w-full min-h-screen border-l-emerald-500 border-r-emerald-500 border-l-2 border-r-2 flex flex-row'>
        <div className='bg-green-200 w-full border-r-emerald-500 border-r-2 flex justify-center'>
            <RegisterForm/>
        </div>
        <div className='bg-green-200 w-full'>box2</div>
    </div>
  )
}

export default Register