"use client";

import { useParams, useSearchParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import Header from "../_component/Header";
import Chatsection from "../_component/Chatsection";
import WebDesignSection from "../_component/WebDesignSection";
import SelectedSetting from "../_component/SelectedSetting";
import axios from "axios";
import { systemPrompt } from "../_component/prompt";

export type Message = {
  role: string;
  content: string;
};

export type Details = {
  projectId: string;
  frameId: string;
  code: string;
  chatMessage: Message[];
};

function Page() {
  const [details, setDetails] = useState<Details>();
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [generatedCode, setGeneratedCode] = useState("");

  const { projectId } = useParams();
  const searchParams = useSearchParams();
  const frameId = searchParams.get("frameId");

  // ✅ Load frame details when frameId changes
  useEffect(() => {
    if (frameId) getDetails();
  }, [frameId]);

//  add message to setMessage on pageReload



  // ✅ Fetch project + frame details
  const getDetails = async () => {
    try {
      const result = await axios.get(
        `/api/frame?projectId=${projectId}&frameId=${frameId}`
      );
      console.log("Frame Details:", result.data);
      setDetails(result.data);
      setMessages(result.data.chatMessage)
if(result.data.chatMessage?.length==1){
  // sendMessage(result.data.chatMessage[0].content);
}
else{
setMessages(result.data.chatMessage)
}

    } catch (error) {
      console.error("Error fetching details:", error);
    }
  };


useEffect(()=>{
if(messages.length>1 && !loading){
  saveMessage()
}
},[messages])


//  saving Message

const saveMessage=async()=>{
  try {
    const result = await axios.put("/api/chat",{
      frameId:frameId,
      message:messages
    })

    console.log(result);
    
  } catch (error) {
    console.log("internal server error");
    
  }
}

  // ✅ Send message to AI and stream response
  const sendMessage = async (userInput: string) => {
    try {
      setLoading(true);
      setGeneratedCode("");
      setMessages((prev) => [...prev, { role: "user", content: userInput }]);

      // 🔹 Start streaming request
      const response = await fetch("/api/ai-model", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: [
            {
              role: "user",
              content: systemPrompt.replace("{userInput}", userInput),
            },
          ],
        }),
      });

      if (!response.body) throw new Error("No stream received from API");

      const reader = response.body.getReader();
      const decoder = new TextDecoder();

      let aiResponse = "";
      let isCode = false;

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        aiResponse += chunk;

        // 🔹 Detect if code starts
        if (!isCode && aiResponse.includes("```html")) {
          isCode = true;
          const index = aiResponse.indexOf("```html") + 7;
          const initialCode = aiResponse.slice(index);
          setGeneratedCode((prev) => prev + initialCode);
        } else if (isCode) {
          setGeneratedCode((prev) => prev + chunk);
        }
      }

      // 🔹 After streaming ends
      if (!isCode) {
        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: aiResponse },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: "✅ Your code is ready!" },
        ]);
      }
    } catch (err) {
      console.error("Error during AI stream:", err);
    } finally {
      setLoading(false);
    }
  };

useEffect(()=>{
console.log(generatedCode);

},[generatedCode])

  return (
    <div className="overflow-x-hidden">
      {/* Header */}
      <Header />

      <div className="flex flex-row min-h-[calc(100vh-60px)] w-screen">
        {/* Chat Section */}
        <Chatsection
          chatMessage={messages?? []}
          onSend={(input: string) => sendMessage(input)}
          loading={loading}
        />

        {/* Web Design Section */}
        <WebDesignSection  />

        {/* Settings Section */}
        <SelectedSetting />
      </div>
    </div>
  );
}

export default Page;
