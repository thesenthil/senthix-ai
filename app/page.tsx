 "use client";

import Navbar from "@/components/Navbar";

import CodeEditor from "@/components/CodeEditor";

import {
  Panel,
  PanelGroup,
  PanelResizeHandle,
} from "react-resizable-panels";

export default function Home() {

  return (

    <main className="h-screen bg-black text-white flex flex-col overflow-hidden">

      {/* TOP NAVBAR */}
      <div className="h-[70px] border-b border-zinc-800 shrink-0">

        <Navbar />

      </div>

      {/* MAIN CONTENT */}
      <div className="flex-1 overflow-hidden">

        <PanelGroup direction="horizontal">

          {/* LEFT EXPLORER */}
          <Panel
            defaultSize={15}
            minSize={10}
          >

            <div className="h-full border-r border-zinc-800 bg-[#0d0d0d] p-5 overflow-auto">

              {/* TITLE */}
              <h1 className="text-4xl font-bold text-blue-500 mb-10">

                Explorer

              </h1>

              {/* MENU */}
              <div className="space-y-6 text-xl text-zinc-300">

                <div className="hover:text-blue-400 transition cursor-pointer">

                  Algorithms

                </div>

                <div className="hover:text-blue-400 transition cursor-pointer">

                  Data Structures

                </div>

                <div className="hover:text-blue-400 transition cursor-pointer">

                  Visualizations

                </div>

                <div className="hover:text-blue-400 transition cursor-pointer">

                  AI Assistant

                </div>

                <div className="hover:text-blue-400 transition cursor-pointer">

                  Saved Workspaces

                </div>

                <div className="hover:text-blue-400 transition cursor-pointer">

                  Interview Mode

                </div>

              </div>

            </div>

          </Panel>

          {/* RESIZE HANDLE */}
          <PanelResizeHandle className="w-[4px] bg-zinc-800 hover:bg-blue-500 transition-all duration-200" />

          {/* MAIN IDE */}
          <Panel
            defaultSize={85}
            minSize={40}
          >

            <div className="h-full overflow-hidden bg-[#111]">

              <CodeEditor />

            </div>

          </Panel>

        </PanelGroup>

      </div>

    </main>
  );
}