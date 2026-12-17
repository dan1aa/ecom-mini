'use client'

import { useState } from 'react'
import Button from '../../components/ui/Button'
import { Input } from '@/components/ui/Input'

export default function Welcome() {

  const [isLogin, setLogin] = useState(true)


  return (
    <div className='w-ful h-screen flex items-center justify-center'>
      {isLogin ? (
        <form className='w-125 h-fit flex items-center justify-center flex-col gap-y-5' onSubmit={e => { e.preventDefault() }}>
          <Input className='w-125' id="login_email" label="Your email" type="email" name="login_email"/>
          <Input className='w-125' id="login_password" label="Your password" type="password" name="login_password" />
          <div onClick={() => setLogin(false)} className='flex w-125 h-full items-start cursor-pointer'><span>Don`t have an account?</span></div>
          <Button className='w-125' text='Log in' />
        </form>
      ) : (
          <form className='w-125 h-fit flex items-center justify-center flex-col gap-y-5' onSubmit={e => { e.preventDefault() }}>
            <Input className='w-125' id="signup_email" label="Your email" type="email" name="signup_email"/>
            <Input className='w-125' id="signup_password" label="Your password" type="password" name="signup_password"/>
            <Input className='w-125' id="signup_repeat_password" label="Your password" type="password" name="signup_repeat_password" />
            <div onClick={() => setLogin(true)} className='flex w-125 h-full items-start cursor-pointer'>
              <span>Already have an account?</span>
            </div>
            <Button className='w-125' text='Sign up' />
        </form>)}
    </div>
    )
}
