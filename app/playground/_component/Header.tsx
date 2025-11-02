import { Button } from '@/components/ui/button'
import Image from 'next/image'
import React from 'react'

function Header() {
  return (
    <div className='flex justify-between p-3 h-15 shadow '>
        <Image src="/logo.png" height={40} width={45} alt="logo" />
        <Button>Save</Button>
    </div>
  )
}

export default Header