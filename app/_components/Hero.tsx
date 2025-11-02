"use client";
import { Button } from "@/components/ui/button";
import { SignInButton, useUser } from "@clerk/nextjs";
import {
  HomeIcon,
  ImageDown,
  Key,
  LayoutDashboard,
  Loader,
  MoveUp,
  User,
} from "lucide-react";
import Link from "next/link";
import React from "react";
import { useCreateProject } from "../_utlity/CreateProject";
import { ro } from "date-fns/locale";
import { useRouter } from "next/router";
import { toast } from "sonner";

function Hero() {
  const [inputValue, setInputValue] = React.useState("");


  const {createProject,loading} = useCreateProject();

 const handleClick=async()=>{
   try {
     const result = await createProject(inputValue)
     console.log(result);
     toast.success("Project created successfully");
   } catch (err) {
     console.error("Create project failed (UI):", err);
     toast.error("Failed to create project");
   }
 }

  const { user } = useUser();
  const suggestions = [
    {
      label: "Dashboard",
      prompt:
        "Create an analytics dashboard to track customers and revenue data for a SaaS",
      icon: LayoutDashboard,
    },
    {
      label: "SignUp Form",
      prompt:
        "Create a modern sign up form with email/password fields, Google and Github login options, and terms checkbox",
      icon: Key,
    },
    {
      label: "Hero",
      prompt:
        "Create a modern header and centered hero section for a productivity SaaS. Include a badge for feature announcement, a title with a subtle gradient effect, subtitle, CTA, small social proof and an image.",
      icon: HomeIcon,
    },
    {
      label: "User Profile Card",
      prompt:
        "Create a modern user profile card component for a social media website",
      icon: User,
    },
  ];

  return (
    <div className="min-h-[calc(100vh-60px)] flex flex-col items-center justify-center bg-linear-to-br from-gray-50 to-gray-100 p-4">
      <div className="text-center mb-8 max-w-2xl">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">
          What Should We Design?
        </h1>
        <h2 className="text-lg md:text-xl text-gray-600">
          Generate, Edit and Explore Designs with AI — Export clean code
          instantly.
        </h2>
      </div>

      <div className="w-full max-w-2xl">
        <div className="relative">
          <textarea
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Describe your idea..."
            className="w-full h-32 p-4 pr-12 text-gray-800 bg-white border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none placeholder:text-gray-400"
          />
          <div className="absolute bottom-3 right-3 flex space-x-3">
            <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
              <ImageDown className="h-4 w-4 text-gray-500" />
            </Button>

            {user ? (
                <Button
                  size="sm"
                  className="h-8 w-8 p-0"
                  disabled={!inputValue || loading}
                  onClick={handleClick}
                >
                  {loading ? <Loader className="animate-spin h-4 w-4 text-gray-200" /> :  <MoveUp className="h-4 w-4 text-gray-200 font-extrabold" />}
                 
                </Button>

            ) : (
              <SignInButton mode="modal" forceRedirectUrl={"/workspace"}>
                <Button
                  size="sm"
                  className="h-8 w-8 p-0"
                  disabled={!inputValue}
                >
                  <MoveUp className="h-4 w-4 text-gray-200 font-extrabold" />
                </Button>
              </SignInButton>
            )}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2">
          {suggestions.map((suggestion) => {
            const Icon = suggestion.icon;
            return (
              <Button
                key={suggestion.label}
                variant="outline"
                className="justify-start flex gap-0 h-auto py-3 px-4 text-left hover:bg-gray-50 transition-colors"
                onClick={() => setInputValue(suggestion.prompt)}
              >
                <Icon className="mr-3 h-5 w-5 text-gray-600" />
                <span className="font-medium text-gray-800">
                  {suggestion.label}
                </span>
              </Button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default Hero;
