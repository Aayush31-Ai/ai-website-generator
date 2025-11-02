"use client";

import axios from "axios";
import { v4 as uuidv4 } from "uuid";
import { useRouter } from "next/navigation"; // ✅ App Router ke liye
import { useState } from "react";

export function useCreateProject() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const createProject = async (message: string) => {
    try {
      setLoading(true);

      const messages = [
        {
          role: "user",
          content: message,
        },
      ];

      const randomNumber = Math.floor(Math.random() * 10000);
      const projectId = uuidv4();
      const result = await axios.post("/api/project", {
        projectId: projectId,
        frameId: randomNumber,
        chatMessage: messages,
      });

      const path = `/playground/${projectId}?frameId=${randomNumber}`;
      // redirect after successful creation
      
try {
        router.push(path);
      } catch (err) {
        // router.push shouldn't block returning data; log if it fails
        console.warn("Router redirect failed:", err);
      }
      return result.data;
    } catch (error) {
      // axios error can contain response data with server error message
      // Log detailed info to aid debugging
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const e: any = error;
      console.error("Error creating project:", {
        message: e?.message,
        status: e?.response?.status,
        data: e?.response?.data,
      });
      // rethrow so callers can handle if needed
      throw error;
    } finally {
      setLoading(false);
    }
  };

  return { createProject, loading };
}
