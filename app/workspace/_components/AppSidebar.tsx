"use client";
import { Button } from "@/components/ui/button";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
} from "@/components/ui/sidebar";
import Image from "next/image";
import { useContext, useEffect } from "react";
import { UserDetailContext } from "@/context/UserDetailContext";
import { Progress } from "@/components/ui/progress";
import { UserButton } from "@clerk/nextjs";

export function AppSidebar() {
  const { userDetail } = useContext(UserDetailContext);

  // Mock projects for demo — replace with actual state logic as needed
  const projects = []; // or use useState if dynamic


  return (
    <Sidebar className="flex flex-col bg-white border-r border-gray-200 h-full">
      {/* Sidebar Header */}
      <SidebarHeader className="p-4 flex flex-col gap-4 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <Image src="/logo.png" height={40} width={45} alt="logo" className="shrink-0" />
          <h1 className="text-lg font-semibold text-gray-900 truncate">AI Website Builder</h1>
        </div>
        <Button className="w-full rounded-md bg-black text-white hover:bg-gray-800">
          Add Project
        </Button>
      </SidebarHeader>

      {/* Sidebar Content */}
      <SidebarContent className="flex-1 overflow-y-auto p-4">
        <SidebarGroup>
          <SidebarGroupLabel className="text-sm font-medium text-gray-700 mb-2">
            Projects
          </SidebarGroupLabel>
          {projects.length === 0 ? (
            <p className="text-gray-500 text-sm italic">No projects yet</p>
          ) : (
            // <ul className="space-y-2">
            //   {projects.map((project, index) => (
            //     <li key={index} className="text-gray-900 hover:text-gray-700 cursor-pointer">
            //       {/* Render project item here */}
            //       Project {index + 1}
            //     </li>
            //   ))}
            // </ul>

            <h1>Projects</h1>
          )}
        </SidebarGroup>
      </SidebarContent>

      {/* Sidebar Footer */}
      <SidebarFooter className="p-4 border-t border-gray-200 space-y-4">
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-700">Remaining Credits</span>
            <span className="font-medium text-gray-900">
              {userDetail?.credit ?? 0}
            </span>
          </div>
          <Progress value={100} className="h-2 [&>div]:bg-black" />
          <Button className="w-full">Ugrade to Pro</Button>
        </div>
        <div className="pt-2">
          <UserButton
            appearance={{
              elements: {
                userButtonTrigger: "w-full justify-start px-0",
                userButtonBox: "w-full",
                userButtonOuterIdentifier: "text-gray-900 font-medium",
              },
            }}
          />
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}