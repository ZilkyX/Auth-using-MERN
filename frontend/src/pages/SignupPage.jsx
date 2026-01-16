import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { User, LockIcon, MailIcon } from 'lucide-react'
import { Link } from 'react-router-dom'
import InputField from '../components/InputField'
import PasswordStrengthMeter from '../components/PasswordStrengthMeter'


const SignupPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSignup = (e) =>{
    e.preventDefault();
  }

  return (
    <motion.div
    initial={{opacity: 0, y:20}}
    animate={{opacity: 1, y:0}}
    transition={{duration: 0.5}}
    className='max-w-md w-full bg-teal-900 bg-opacity-50 backdrop-filter backdrop-blur-xl rounded-2xl shadow-xl overflow-hidden'
    >
      <div className='p-8'>
        <h2 className='text-3xl font-bold 
        mb-6 text-center bg-gradient-to-r from-green-500 to bg-emerald-50 
        text-transparent bg-clip-text'>
           Create Account 
        </h2>

        <form onSubmit={handleSignup}>
          <InputField icon={User}
          type='text'
          placeholder='Fullname'
          value={name}
          onChange={(e) => setName(e.target.value)}
          />
          <InputField icon={MailIcon}
          type='email'
          placeholder='Email Address'
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          />
          <InputField icon={LockIcon}
          type='password'
          placeholder='Password'
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          />

          <PasswordStrengthMeter password={password}/>

          <motion.button className='mt-5 w-full py-3 px-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white
          font-bold rounded-lg shadow-lg hover:from-green-600 hover:to-emerald-600 focus:outline-none focus:ring-2 
          focus:ring-green-500 focus:ring-offset-2 focus: ring-offset-gray-900 transition duration-200'
          whileHover={{scale: 1.02}}
          whileTap={{scale: 0.98}}
          >
            Sign Up
          </motion.button>
        </form>
      </div>

      <div className='py-4 px-8 bg-gray-900 bg-opacity-50 flex justify-center'>
        <p className='text-sm text-gray-400'> 
          Already have an account?
          <Link to={"/login"} className='text-green-400 hover:underline px-1'>Login</Link>
        </p>

      </div>

    </motion.div>
  )
}

export default SignupPage