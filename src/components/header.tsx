import { Heading1 } from 'lucide-react'
import React from 'react'
import { Input } from './ui/input'
import { Button } from './ui/button'
import { auth } from '@/auth'

import { signIn } from "@/app/actions/sign-in"
import { signOut } from "@/app/actions/sign-out"
import { Avatar, AvatarFallback, AvatarImage } from '@radix-ui/react-avatar'

import {Popover, PopoverContent, PopoverTrigger} from "@radix-ui/react-popover"

import {LogOut} from "lucide-react"
    import { Separator } from '@radix-ui/react-separator';
const HeaderPage = async () => {

  const session = await auth();

  return (
    <div className='grid grid-cols-3 h-16 items-center'>
      <div className='flex justify-start'>
        <div><h1 className=' font-bold text-2xl'>Discuss</h1></div>
      </div>
      <div className='flex justify-center'>
        <Input type='text' placeholder=' Searching a Post' />
      </div>
      <div className='flex justify-end gap-2'>

        {session?.user ? (
          
          <Popover>
            <PopoverTrigger className='PopoverTrigger'>
               <Avatar className='AvatarRoot'>
          <AvatarImage src={session.user.image || ""} alt=" @radix-ui" />
          <AvatarFallback>CN</AvatarFallback>
        </Avatar>
            </PopoverTrigger>
           <PopoverContent className='PopoverContent'>
            <h1>{session.user.name}</h1>
            <Separator className='my-2'/> 
            <form action={signOut}>
              <Button type='submit'> <LogOut/>Sign Out</Button>
            </form>

           </PopoverContent>



          </Popover>
          
          
          ) : (
          <>
            <form action={signIn}>
              <Button variant={'outline'} >Sign In</Button>
            </form>
            <form action={signIn}><Button>Sign Up</Button></form>
          </>
        )
        }
      </div>
    </div>
  )
}

export default HeaderPage