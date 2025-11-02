import { SidebarTrigger } from '@/components/ui/sidebar'
import { UserButton } from '@clerk/nextjs'
import React from 'react'

const Appheader = () => {
  return (
    <div className='flex  h-[60px] justify-between items-center p-5 '>
   <SidebarTrigger className='size-10'/>
<UserButton/>
    </div>
  )
}

export default Appheader