 "use client";

import {
  useEffect,
  useState,
} from "react";

import Editor from "@monaco-editor/react";

import axios from "axios";

import {
  Panel,
  PanelGroup,
  PanelResizeHandle,
} from "react-resizable-panels";

const starterCodes: Record<string, string> = {

  javascript: `function greet() {
  console.log("Welcome to Senthix AI");
}

greet();`,

  typescript: `const message: string = "Welcome to Senthix AI";

console.log(message);`,

  python: `def greet():
    print("Welcome to Senthix AI")

greet()`,

  java: `public class Main {

    public static void main(String[] args) {

        System.out.println("Welcome to Senthix AI");
    }
}`,

  cpp: `#include <iostream>
using namespace std;

int main() {

    cout << "Welcome to Senthix AI";

    return 0;
}`,

  c: `#include <stdio.h>

int main() {

    printf("Welcome to Senthix AI");

    return 0;
}`,

  csharp: `using System;

class Program {

    static void Main() {

        Console.WriteLine("Welcome to Senthix AI");
    }
}`,

  go: `package main

import "fmt"

func main() {

    fmt.Println("Welcome to Senthix AI")
}`,

  rust: `fn main() {

    println!("Welcome to Senthix AI");
}`,

  php: `<?php

echo "Welcome to Senthix AI";

?>`,

  ruby: `puts "Welcome to Senthix AI"`,

  swift: `print("Welcome to Senthix AI")`,

  kotlin: `fun main() {

    println("Welcome to Senthix AI")
}`,

  r: `print("Welcome to Senthix AI")`,

  sql: `SELECT * FROM users;`,

  html: `<!DOCTYPE html>
<html>
<head>
<title>Senthix AI</title>
</head>
<body>

<h1>Welcome to Senthix AI</h1>

</body>
</html>`,

  css: `body {

  background: black;
  color: white;
}`,
};

const fileNames: Record<string, string> = {

  javascript: "index.js",

  typescript: "index.ts",

  python: "main.py",

  java: "Main.java",

  cpp: "main.cpp",

  c: "main.c",

  csharp: "Program.cs",

  go: "main.go",

  rust: "main.rs",

  php: "index.php",

  ruby: "main.rb",

  swift: "main.swift",

  kotlin: "main.kt",

  r: "main.r",

  sql: "query.sql",

  html: "index.html",

  css: "styles.css",
};

const CodeEditor = () => {

  const [language, setLanguage] =
    useState("javascript");

  const [code, setCode] =
    useState(
      starterCodes.javascript
    );

  const [output, setOutput] =
    useState("");

  const [aiInput, setAiInput] =
    useState("");

  const [aiResponse, setAiResponse] =
    useState(
      "Hello 👋 I can help debug code, explain algorithms, optimize solutions, and improve your code."
    );

  const [loading, setLoading] =
    useState(false);

  const [runningCode, setRunningCode] =
    useState(false);
    const [
  terminalOpen,
  setTerminalOpen,
] = useState(false);

const [
  terminalInput,
  setTerminalInput,
] = useState("");

const [
  terminalOutput,
  setTerminalOutput,
] = useState<string[]>([]);

  const [savedProjects, setSavedProjects] =
    useState<any[]>([]);

  // MULTI FILE SYSTEM
  const [files, setFiles] =
  useState<any[]>([

    {
      type: "folder",

      name: "src",

      children: [

        {
          type: "file",
          id: Date.now(),

          name: "index.js",

          language:
            "javascript",

          content:
            starterCodes.javascript,
        },
      ],
    },
  ]);
  const [
  workspaceLoaded,
  setWorkspaceLoaded,
] = useState(false);

  const [activeFileIndex, setActiveFileIndex] =
  useState(0);

 const [
  activeFolderIndex,
  setActiveFolderIndex,
] = useState(0);

const [
  activeFile,
  setActiveFile,
] = useState({
  folderIndex: 0,
  fileIndex: 0,
});

  // OPEN TABS
  const [openTabs, setOpenTabs] =
    useState<any[]>([
      {
        id: 1,
        
        name: "index.js",
        language: "javascript",
      },
    ]);

  // GET TOKEN
  const getToken = () => {

    const cookie =
      document.cookie
        .split("; ")
        .find((row) =>
          row.startsWith(
            "senthix_token="
          )
        );

    return cookie
      ? cookie.split("=")[1]
      : "";
  };

  // LOAD PROJECTS
  useEffect(() => {

  const savedWorkspace =
    localStorage.getItem(
      "senthix_workspace"
    );

  if (savedWorkspace) {

    const parsed =
      JSON.parse(
        savedWorkspace
      );

    if (parsed.files) {

      setFiles(
        parsed.files
      );
    }

    if (parsed.tabs) {

      setOpenTabs(
        parsed.tabs
      );
    }
  }

  setWorkspaceLoaded(
    true
  );

}, []);
useEffect(() => {

  if (
    !workspaceLoaded
  ) {

    return;
  }

  localStorage.setItem(

    "senthix_workspace",

    JSON.stringify({

      files,

      tabs: openTabs,
    })
  );

}, [
  files,
  openTabs,
  workspaceLoaded,
]);
  useEffect(() => {

    fetchSavedProjects();

  }, []);

  const fetchSavedProjects =
    async () => {

      try {

        const token =
          getToken();

        const response =
          await axios.get(
            "http://localhost:5000/api/save/all",

            {
              headers: {

                Authorization:
                  `Bearer ${token}`,
              },
            }
          );

        setSavedProjects(
          response.data.codes
        );

      } catch (error) {

        console.log(error);
      }
    };

  // CREATE FILE
   // CREATE FILE
const createNewFile = () => {

  const fileName =
    prompt(
      "Enter file name"
    );

  if (!fileName) return;

  const newFile = {

    type: "file",
    id: Date.now(),

    name: fileName,

    language:
      "javascript",

    content:
      starterCodes.javascript,
  };

  const updatedFiles =
    [...files];

  updatedFiles[activeFolderIndex]
    .children.push(
      newFile
    );

  setFiles(updatedFiles);

  setOpenTabs([
    ...openTabs,
    {
      id: newFile.id,
      name: fileName,
      language:
        "javascript",
    },
  ]);
};

  // OPEN FILE
  const openFile = (
  folderIndex: number,
  fileIndex: number
) => {

  const selectedFile =
    files[
      folderIndex
    ].children[
      fileIndex
    ];

  setActiveFileIndex(
    fileIndex
  );
  setActiveFile({
  folderIndex,
  fileIndex,
});

  setLanguage(
    selectedFile.language
  );

  setCode(
    selectedFile.content
  );

  const exists =
    openTabs.find(
      (tab: any) =>
        tab.name ===
        selectedFile.name
    );

  if (!exists) {

    setOpenTabs([
      ...openTabs,
      {
        name:
          selectedFile.name,

        language:
          selectedFile.language,
      },
    ]);
  }
};

  // SWITCH TAB
 const switchTab = (
  tabName: string
) => {

  const fileIndex =
    files.findIndex(
      (file: any) =>
        file.name ===
        tabName
    );

  if (fileIndex !== -1) {

    openFile(
  0,
  fileIndex
);
  }
};
  // CLOSE TAB
  const closeTab = (
    tabName: string
  ) => {

    if (openTabs.length === 1)
      return;

    const updatedTabs =
      openTabs.filter(
        (tab) =>
          tab.name !== tabName
      );

    setOpenTabs(updatedTabs);

    // IF ACTIVE TAB CLOSED
    if (
      files[
        activeFileIndex
      ]?.name === tabName
    ) {

      const firstTab =
        updatedTabs[0];

      const fileIndex =
        files.findIndex(
          (file) =>
            file.name ===
            firstTab.name
        );

      if (fileIndex !== -1) {

        openFile(
  0,
  fileIndex
);
      }
    }
  };

  // RENAME FILE
  const renameFile = (
    index: number
  ) => {

    const newName =
      prompt(
        "Enter new file name"
      );

    if (!newName) return;

    const oldName =
      files[index].name;

    const updatedFiles =
      [...files];

    updatedFiles[index].name =
      newName;

    setFiles(updatedFiles);

    const updatedTabs =
      openTabs.map((tab) =>

        tab.name === oldName
          ? {
              ...tab,
              name: newName,
            }
          : tab
      );

    setOpenTabs(updatedTabs);
  };

  // DELETE FILE
  const deleteFile = (
    index: number
  ) => {

    if (files.length === 1) {

      alert(
        "Cannot delete last file"
      );

      return;
    }

    const targetFile =
      files[index];

    const updatedFiles =
      files.filter(
        (_, i) => i !== index
      );

    setFiles(updatedFiles);

    setOpenTabs(

      openTabs.filter(
        (tab) =>
          tab.name !==
          targetFile.name
      )
    );

    setActiveFileIndex(0);

    setLanguage(
      updatedFiles[0].language
    );

    setCode(
      updatedFiles[0].content
    );
  };
  // CREATE FOLDER
const createFolder = () => {

  const folderName =
    prompt(
      "Enter folder name"
    );

  if (!folderName) return;

  const newFolder = {

    type: "folder",

    name: folderName,

    children: [],
  };

  setFiles([
    ...files,
    newFolder,
  ]);
};
  
  // SAVE CODE
  const saveCode = async () => {

    try {

      const token =
        getToken();

      await axios.post(

        "http://localhost:5000/api/save/save",

        {
          language,
          code,
        },

        {
          headers: {

            Authorization:
              `Bearer ${token}`,
          },
        }
      );

      alert(
        "✅ Code saved successfully"
      );

      fetchSavedProjects();

    } catch (error) {

      console.log(error);

      alert(
        "❌ Save failed"
      );
    }
  };

  // RUN CODE
  const runCode = async () => {

    try {

      setRunningCode(true);

      setOutput(
        "⚡ Executing code..."
      );

      // JAVASCRIPT
      if (language === "javascript") {

        const logs: string[] = [];

        const originalLog =
          console.log;

        console.log = (...args) => {

          logs.push(
            args.join(" ")
          );
        };

        try {

          eval(code);

          setOutput(
            logs.join("\n") ||
            "✅ Program executed successfully."
          );

        } catch (err: any) {

          setOutput(
            `❌ ${err.toString()}`
          );
        }

        console.log = originalLog;

        return;
      }

      // HTML
      if (language === "html") {

        const newWindow =
          window.open();

        if (newWindow) {

          newWindow.document.write(
            code
          );

          newWindow.document.close();
        }

        setOutput(
          "✅ HTML preview opened."
        );

        return;
      }

      // CSS
      if (language === "css") {

        setOutput(
          "✅ CSS loaded successfully."
        );

        return;
      }

      // BACKEND EXECUTION
      const response =
        await axios.post(
          "http://localhost:5000/api/code/run",
          {
            language,
            code,
          }
        );

      setOutput(
        response.data.output
      );

    } catch (error) {

      setOutput(
        "⚠ Execution service unavailable."
      );

    } finally {

      setRunningCode(false);
    }
  };

  // AI CHAT
  const askAI = async () => {

    if (!aiInput.trim()) return;

    try {

      setLoading(true);

      setAiResponse(
        "🤖 Senthix AI is thinking..."
      );

      const response =
        await axios.post(
          "http://localhost:5000/api/ai/chat",
          {
            message: aiInput,
          }
        );

      setAiResponse(
        response.data.reply
      );

    } catch (error) {

      setAiResponse(
        "⚠ AI service temporarily unavailable."
      );

    } finally {

      setLoading(false);
    }
  };

  // LANGUAGE CHANGE
  const handleLanguageChange = (
    newLanguage: string
  ) => {

    setLanguage(newLanguage);

    setCode(
      starterCodes[newLanguage]
    );

    setOutput("");
  };

  return (

    <div className="h-full flex overflow-hidden bg-black">

      {/* EXPLORER */}
      <div className="w-[300px] border-r border-zinc-800 bg-[#0d0d0d] flex flex-col">

        {/* HEADER */}
        <div className="p-4 border-b border-zinc-800 flex items-center justify-between">

          <h2 className="text-2xl font-bold text-blue-500">

            Explorer

          </h2>

           <div className="flex gap-2">

  <button
    onClick={createNewFile}
    className="
      bg-blue-600
      hover:bg-blue-700
      px-3
      py-1
      rounded-lg
    "
  >

    +

  </button>

  <button
    onClick={createFolder}
    className="
      bg-yellow-600
      hover:bg-yellow-700
      px-3
      py-1
      rounded-lg
    "
  >

    📁

  </button>

</div>

        </div>

        {/* FILES */}
        <div className="p-3 space-y-2 border-b border-zinc-800">

          {files.map(
  (item, index) => (

    <div key={index}>

      {/* FOLDER */}
      {item.type ===
        "folder" && (

         <div className="mb-5">

  <div

  onDragOver={(e) =>
    e.preventDefault()
  }

  onDrop={(e) => {

    const data =
      JSON.parse(

        e.dataTransfer.getData(
          "file"
        )
      );

    const sourceFolder =
      data.folderIndex;

    const sourceFile =
      data.fileIndex;

    // SAME FOLDER
    if (
      sourceFolder ===
      index
    ) {

      return;
    }

    const updatedFiles =
      [...files];

    const movedFile =
      updatedFiles[
        sourceFolder
      ].children[
        sourceFile
      ];

    // REMOVE FROM OLD
    updatedFiles[
      sourceFolder
    ].children.splice(
      sourceFile,
      1
    );

    // ADD TO NEW
    updatedFiles[
      index
    ].children.push(
      movedFile
    );

    setFiles(
      updatedFiles
    );
  }}

  onClick={() =>
    setActiveFolderIndex(
      index
    )
  }
    className={`
      font-bold
      text-lg
      mb-3
      cursor-pointer
      px-3
      py-2
      rounded-lg
      transition
      ${
        activeFolderIndex ===
        index
          ? "bg-yellow-600 text-white"
          : "text-yellow-400 hover:bg-zinc-800"
      }
    `}
  >

    📁 {item.name}

  </div>

  <div className="ml-4 space-y-3">

            {item.children.map(
              (
                file: any,
                childIndex: number
              ) => (

                <div
  key={childIndex}

  draggable

  onDragStart={(e) => {

    e.dataTransfer.setData(

      "file",

      JSON.stringify({

        folderIndex: index,

        fileIndex: childIndex,
      })
    );
  }}

  onClick={() => {

                    setLanguage(
                      file.language
                    );

                    setCode(
                      file.content
                    );
                  }}
                  className="
                    p-3
                    rounded-xl
                    border
                    border-zinc-800
                    bg-zinc-900
                    cursor-pointer
                    hover:border-blue-500
                    transition
                  "
                >

                  <div className="font-semibold text-blue-400">

                    {file.name}

                  </div>

                  <div className="text-xs text-zinc-400 mt-1">

                    {file.language}

                  </div>

                </div>
              )
            )}

          </div>

        </div>
      )}

    </div>
  )
)}

        </div>

        {/* CLOUD PROJECTS */}
        <div className="flex-1 overflow-auto p-3 space-y-3">

          <h3 className="text-lg font-bold text-green-400">

            Cloud Projects

          </h3>

          {savedProjects.map(
            (project) => (

              <div
                key={project._id}
                onClick={() => {

                  setLanguage(
                    project.language
                  );

                  setCode(
                    project.code
                  );
                }}
                className="
                  bg-zinc-900
                  hover:bg-zinc-800
                  cursor-pointer
                  rounded-xl
                  p-4
                  transition
                  border
                  border-zinc-800
                "
              >

                <div className="text-blue-400 font-semibold mb-2">

                  {project.language.toUpperCase()}

                </div>

                <div className="text-sm text-zinc-400 line-clamp-3">

                  {project.code}

                </div>

              </div>
            )
          )}

        </div>

      </div>

      {/* MAIN */}
      <div className="flex-1 flex flex-col overflow-hidden">

        {/* TOP TABS */}
        <div className="flex items-center overflow-x-auto bg-[#111] border-b border-zinc-800">

        {openTabs.map(
  (tab, index) => (

    <div
      key={index}
      className={`
        flex
        items-center
        gap-3
        px-5
        py-3
        border-r
        border-zinc-800
        whitespace-nowrap
        transition
        ${
          files[
            activeFileIndex
          ]?.name ===
          tab.name
            ? "bg-[#1a1a1a] text-blue-400"
            : "bg-[#111] text-zinc-400 hover:text-white"
        }
      `}
    >

      <span
        onClick={() =>
          switchTab(
            tab.name
          )
        }
        className="cursor-pointer"
      >

        {tab.name}

      </span>

      <button
  onClick={(e) => {

    e.stopPropagation();

    closeTab(
      tab.name
    );
  }}
  className="
    text-red-400
    hover:text-red-300
  "
>

  ×

</button>

    </div>
  )
)}

        </div>

        {/* TOP BAR */}
        <div className="flex items-center justify-between p-4 border-b border-zinc-800 bg-[#16161d]">

          <div className="flex items-center gap-4">

            <div className="bg-black border border-zinc-700 px-4 py-2 rounded-lg text-zinc-300">

              {fileNames[language]}

            </div>

            <select
              value={language}
              onChange={(e) =>
                handleLanguageChange(
                  e.target.value
                )
              }
              className="
                bg-zinc-900
                border
                border-zinc-700
                px-4
                py-2
                rounded-lg
                text-white
              "
            >

              {Object.keys(
                fileNames
              ).map((lang) => (

                <option
                  key={lang}
                  value={lang}
                >

                  {lang}

                </option>
              ))}

            </select>

          </div>

          <div className="flex items-center gap-4">

            <button
              onClick={saveCode}
              className="
                bg-zinc-800
                hover:bg-zinc-700
                px-6
                py-3
                rounded-xl
                font-semibold
              "
            >

              Save Code

            </button>

            <button
              onClick={runCode}
              disabled={runningCode}
              className="
                bg-blue-600
                hover:bg-blue-700
                disabled:bg-zinc-700
                px-8
                py-3
                rounded-xl
                font-semibold
              "
            >

              {runningCode
                ? "Running..."
                : "Run Code"}

            </button>

          </div>

        </div>

        {/* EDITOR + OUTPUT */}
        <div className="flex-1 overflow-hidden">

          <PanelGroup direction="vertical">

            <Panel
              defaultSize={65}
              minSize={30}
            >

              <Editor
                height="100%"
                language={language}
                theme="vs-dark"
                value={code}
                onChange={(value) => {

  const updatedCode =
    value || "";

  setCode(
    updatedCode
  );

  const updatedFiles =
    [...files];

  updatedFiles[
    activeFolderIndex
  ].children[
    activeFileIndex
  ].content =
    updatedCode;

  setFiles(
    updatedFiles
  );
}}
                options={{
                  fontSize: 18,
                  minimap: {
                    enabled: true,
                  },
                  automaticLayout: true,
                  wordWrap: "off",
                  scrollBeyondLastLine: false,
                }}
              />
               

            </Panel>
<div className="p-3 border-t border-zinc-800 bg-[#111]">

  <button
    onClick={() =>
      setTerminalOpen(
        !terminalOpen
      )
    }
    className="
      bg-zinc-800
      hover:bg-zinc-700
      px-4
      py-2
      rounded-lg
      text-sm
      text-white
    "
  >

    Terminal

  </button>

</div>

{terminalOpen && (

  <div
    className="
      h-[220px]
      border-t
      border-zinc-800
      bg-black
      flex
      flex-col
    "
  >

    <div
      className="
        flex-1
        overflow-auto
        p-4
        text-sm
        font-mono
        text-green-400
      "
    >

      {terminalOutput.map(
        (
          line,
          index
        ) => (

          <div key={index}>

            {line}

          </div>
        )
      )}

    </div>

    <div
      className="
        border-t
        border-zinc-800
        p-3
      "
    >

      <input
        value={terminalInput}
        onChange={(e) =>
          setTerminalInput(
            e.target.value
          )
        }

        onKeyDown={(e) => {

          if (
            e.key ===
            "Enter"
          ) {

            const command =
              terminalInput.trim();

            let response =
              "";

            if (
              command ===
              "help"
            ) {

              response =
`Available commands:

help
clear
ls
pwd
whoami
date`;
            }

            else if (
              command ===
              "clear"
            ) {

              setTerminalOutput(
                []
              );

              setTerminalInput(
                ""
              );

              return;
            }

            else if (
              command ===
              "ls"
            ) {

              response =
                files
                  .map(
                    (
                      folder: any
                    ) =>
                      `📁 ${folder.name}`
                  )
                  .join("\n");
            }

            else if (
              command ===
              "pwd"
            ) {

              response =
                "/workspace/senthix-ai";
            }

            else if (
              command ===
              "whoami"
            ) {

              response =
                "rajneesh";
            }

            else if (
              command ===
              "date"
            ) {

              response =
                new Date().toString();
            }

            else {

              response =
                `Command not found: ${command}`;
            }

            setTerminalOutput([
              ...terminalOutput,

              `$ ${command}`,

              response,
            ]);

            setTerminalInput(
              ""
            );
          }
        }}

        placeholder="Enter command..."
        className="
          w-full
          bg-zinc-900
          border
          border-zinc-700
          rounded-lg
          px-4
          py-2
          outline-none
          text-white
          font-mono
        "
      />

    </div>

  </div>
)}
            <PanelResizeHandle className="h-[4px] bg-zinc-800 hover:bg-blue-500 transition-all duration-200" />

            <Panel
              defaultSize={35}
              minSize={15}
            >

              <div className="h-full bg-black overflow-auto p-5 border-t border-zinc-800">

                <h2 className="text-4xl font-bold text-green-400 mb-4">

                  Console Output

                </h2>

                <pre className="text-lg text-white whitespace-pre-wrap leading-8">

                  {output ||
                    "Run your code to see output"}

                </pre>

              </div>
 

            </Panel>

          </PanelGroup>

        </div>

      </div>

      {/* AI PANEL */}
      <div className="w-[420px] border-l border-zinc-800 bg-black flex flex-col">

        <div className="p-5 border-b border-zinc-800">

          <h2 className="text-3xl font-bold text-blue-500">

            Senthix AI Assistant

          </h2>

        </div>

        <div className="flex-1 overflow-auto p-5">

          <div className="bg-zinc-900 rounded-2xl p-5 text-lg whitespace-pre-wrap text-white leading-8">

            {aiResponse}

          </div>

        </div>

        <div className="p-5 border-t border-zinc-800 flex gap-3">

          <input
            type="text"
            value={aiInput}
            onChange={(e) =>
              setAiInput(
                e.target.value
              )
            }
            onKeyDown={(e) => {

              if (e.key === "Enter") {

                askAI();
              }
            }}
            placeholder="Ask Senthix AI..."
            className="
              flex-1
              bg-zinc-900
              border
              border-zinc-700
              rounded-xl
              px-4
              py-3
              text-white
              outline-none
            "
          />

          <button
            onClick={askAI}
            disabled={loading}
            className="
              bg-blue-600
              hover:bg-blue-700
              disabled:bg-zinc-700
              px-6
              rounded-xl
              font-semibold
            "
          >

            {loading
              ? "..."
              : "Send"}

          </button>

        </div>

      </div>

    </div>
  );
};

export default CodeEditor;