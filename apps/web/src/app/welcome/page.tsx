'use client'

import { useState, type SubmitEvent } from 'react'
import Button from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { loginRequest, registerRequest } from '../features/auth/api'
import { useRouter } from 'next/navigation'

export default function Welcome() {

  const router = useRouter()

  const [error, setError] = useState('')

  const [isLogin, setLogin] = useState(true)

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [repeatPassword, setRepeatPassword] = useState('')
  const [name, setName] = useState('')

  const [isSubmitting, setIsSubmitting] = useState(false)

  function handleSwitch(nextIsLogin: boolean) {
    setError('')
    setLogin(!nextIsLogin)
    setPassword('')
    setRepeatPassword('')
  }

  async function handleLogin(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    if (isSubmitting) return;

    setIsSubmitting(true)
    setError('')
    try {
      await loginRequest({
        email: email.trim(),
        password
      })
      router.refresh()
      router.push('/products')
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Error while login')
    } finally {
      setIsSubmitting(false)
  }
  }

  async function handleRegister(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    if (isSubmitting) return;

    setIsSubmitting(true)
    setError('')

    if (password != repeatPassword) {
      setError('Passwords don`t match');
      setIsSubmitting(false)
      return;
    }

    try {
      await registerRequest({
        name,
        email: email.trim(),
        password,
        repeat_password: repeatPassword
      })
      router.refresh()
      router.push('/products')
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Error while register')
    } finally {
      setIsSubmitting(false)
  }
  }

  return (
    <div className='w-full h-screen flex items-center justify-center'>
      <div className='w-ful h-fit flex flex-col items-center'>
        {isLogin ? (
          <form className='w-125 h-fit flex items-center justify-center flex-col gap-y-5' onSubmit={e => { handleLogin(e) }}>
            <Input onChange={(e) => { setEmail(e.target.value) }} value={email} className='w-125' id="login_email" label="Your email" type="email" name="login_email"/>
            <Input onChange={(e) => { setPassword(e.target.value) }} value={password} className='w-125' id="login_password" label="Your password" type="password" name="login_password" />
            <div onClick={() => handleSwitch(isLogin)} className='flex w-125 h-full items-start cursor-pointer'><span>Don`t have an account?</span></div>
            <Button className='w-125' text='Log in' type='submit' />
          </form>
        ) : (
            <form className='w-125 h-fit flex items-center justify-center flex-col gap-y-5' onSubmit={(e) => { handleRegister(e) }}>
              <Input onChange={(e) => { setName(e.target.value) }} value={name} className='w-125' id="signup_name" label="Your name" type="name" name="signup_name"/>
              <Input onChange={(e) => { setEmail(e.target.value) }} value={email} className='w-125' id="signup_email" label="Your email" type="email" name="signup_email"/>
              <Input onChange={(e) => { setPassword(e.target.value) }} value={password} className='w-125' id="signup_password" label="Your password" type="password" name="signup_password"/>
              <Input onChange={(e) => { setRepeatPassword(e.target.value) }} value={repeatPassword} className='w-125' id="signup_repeat_password" label="Your password" type="password" name="signup_repeat_password" />
              <div onClick={() => handleSwitch(isLogin)} className='flex w-125 h-full items-start cursor-pointer'>
                <span>Already have an account?</span>
              </div>
              <Button className='w-125' text='Sign up' type='submit' />
          </form>)}
        {error ? <span className='block mt-4 max-w-1/2 text-center text-red-500'>{error}</span> : null}
      </div>
    </div>
    )
}
