import { SidebarProvider } from '@/components/ui/sidebar';
import React from 'react'
import Appheader from './_components/Appheader';
import { AppSidebar } from './_components/AppSidebar';

const layout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <SidebarProvider>
       <AppSidebar/>
    
            <div className='w-full'>
                   <Appheader/>
                {children}
                </div>
    </SidebarProvider>

  )
}

export default layout