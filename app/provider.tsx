"use client"
import { useUser } from '@clerk/nextjs';
import axios from 'axios';
import React, { useEffect } from 'react'
import { UserDetailContext } from '@/context/UserDetailContext';
function Provider({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
const {user}=useUser()
  
const [userDetail,setUserDetail]=React.useState<any>(null)

useEffect(() => {    
    if(user){
        createUser()
    }
}, [user])

    async function createUser(){
        try {
            const result = await axios.post('/api/users', { 
        })
        setUserDetail(result?.data?.user)
            console.log(result);    
        } catch (error) {
            console.log(error);
            
        }
    }
  return (
    <div>
        <UserDetailContext.Provider value={{userDetail,setUserDetail}}>{children}</UserDetailContext.Provider>
    </div>
  )
}

export default Provider