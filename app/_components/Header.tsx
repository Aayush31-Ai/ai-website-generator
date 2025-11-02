"use client"

import { Button } from "@/components/ui/button"
import { SignInButton, UserButton, useUser } from "@clerk/nextjs"
import Image from "next/image"
import Link from "next/link"


const Header = () => {
const {user} = useUser()
  return (
    <div className="py-3 px-5 flex items-center justify-between"> 
{/* logo */}

<div className="flex gap-1 items-center">
<Image src="/logo.png" height={40} width={45} alt="logo" />    
<h1 className="">Ai Website Generator</h1>
</div>


{/* contact */}

<div>
    <Button variant="ghost">Pricing</Button>
    <Button variant="ghost">Contact Us</Button>
</div>
{/* started */}
{
  user ?
<Link href={"/workspace"}>
<Button>WorkSpace</Button>
</Link>:<SignInButton mode="modal" forceRedirectUrl={"/workspace"}> 
  <Button>Get Started</Button>
</SignInButton> 

}


    </div>
  )
}

export default Header