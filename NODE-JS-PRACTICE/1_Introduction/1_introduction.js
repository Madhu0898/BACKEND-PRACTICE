// 📌 1. What is Node.js?

// Node.js is an open-source JavaScript runtime environment that runs JavaScript outside the browser — on your computer/server. Traditionally JavaScript was only used for frontend (what happens in the browser). With Node.js, you can write JavaScript on the backend too.

//----------------------------------------------------------------------

// 🧠 Backend                                 vs        Frontend (Simple Terms)
// Frontend                                          	Backend
// Runs in the browser (Chrome/Firefox)	                Runs on the server
// Handles what user sees (UI)	                        Handles data, logic, and servers
// Uses JavaScript/HTML/CSS                           	Can use Node.js (JavaScript), Python, Java, etc.
// Example: Button click events                      	Example: API data fetching

// Before Node.js:

// JavaScript in browser only (frontend)

// Backend used other languages

// With Node.js:

// JavaScript can now run on the backend too — one language for both.
//----------------------------------------------------------------------

// 📌 2. How Node.js Uses Chrome V8 & Event-Driven Architecture
// 🧩 Chrome V8 Engine

// Node.js runs JavaScript using Chrome’s V8 engine — the same engine that powers Google Chrome.

// V8 compiles JavaScript into machine code for fast execution.

// 🔁 Event-Driven Architecture

// Node.js works around the idea of events — things that happen like a network request arriving or a file finishing reading. Instead of waiting for tasks (like reading a file) to finish one by one, Node.js listens for events and reacts to them when they occur — this makes it faster and scalable.

// There’s a key part called the event loop:

// 🚀 Event Loop (Easy Explanation):

// Think of it like a “to-do list” of tasks.

// Node.js picks tasks from the list, does them, and then checks again.

// If a task takes time (like reading a file), it gets registered and the loop continues with other tasks.

// This is why Node.js can handle many requests “at the same time” without slowing down.
//----------------------------------------------------------------------

// 📌 3. Install & Setup
// 📍 Install Node.js and npm

// Go to nodejs.org and download the installer for your PC/Mac.

// Install it (npm comes bundled with Node.js).

// npm = Node Package Manager — used to install reusable code libraries.
//----------------------------
// 📍 Check Versions

// After installing, open terminal/cmd and run:

// node -v
// npm -v

// You should see version numbers — this means Node and npm are installed correctly.
//----------------------------------------------------------------------

// 📍 Setup VS Code or Your Editor

// Download Visual Studio Code (VS Code) for writing Node.js code.

// Recommended extensions:

// JavaScript/Node syntax highlighting

// ESLint (code linting)
//----------------------------------------------------------------------

// 📌 4. Node.js Basics
// 🔹 console.log
// console.log("Hello Node.js!");

// This prints text to the terminal — similar to alert() in browser.
//----------------------------------------------------------------------

// 🔹 Global Objects

// Node.js has global objects like process and __dirname that are available anywhere (similar to window in browsers but for Node).
//----------------------------------------------------------------------

// 🔹 Modules (Import/Export)

// Node.js lets you split code into multiple files using modules.

// CommonJS (older style):

// const fs = require('fs'); // import

// ES Module (new style):

// import express from "express";

// Modules let you organize code into separate files and reuse code easily.
//----------------------------------------------------------------------

// 📌 5. Understanding the Event Loop & Asynchronous Programming
// 🧠 Synchronous vs Asynchronous

// Synchronous (blocking): Code waits — one line at a time.

// Asynchronous (non-blocking): Code starts a task and continues without waiting.

// Node.js is mainly asynchronous, meaning it starts operations and moves on without waiting for them to finish — this helps handle multiple operations efficiently.
//----------------------------------------------------------------------

// 🟡 Callbacks

// A callback is a function passed to another function to run later:

// fs.readFile('file.txt', (err, data) => {
//   console.log(data);
// });
//----------------------------------------------------------------------

// 🟡 Promises

// Promises are a more modern way to handle async tasks:

// fs.promises.readFile('file.txt')
// .then(data => console.log(data));
//----------------------------------------------------------------------

// 🟡 Async/Await

// The cleanest modern syntax:

// async function readData() {
//   const data = await fs.promises.readFile('file.txt');
//   console.log(data);
// }
// readData();

// This makes async code look like normal synchronous code.
//----------------------------------------------------------------------

// 📌 6. npm & Package Management
// 🟢 npm init

// Start a Node.js project:

// npm init -y

// This creates package.json (project config).
//----------------------------------------------------------------------

// 🟢 npm install

// Install a package (like Express):

// npm install express

// This adds the package to your project and lets you use it with require or import.
//----------------------------------------------------------------------

// 🟢 Using Third-Party Packages

// After installing, you can use it like:

// import express from 'express';

// npm gives access to thousands of packages that save time — like handling HTTP servers, databases, utilities, etc.
//----------------------------------------------------------------------

// 🔑 Summary (Quick Look)

// ✔ Node.js = Server-side JavaScript runtime.
// ✔ Built on Chrome V8 Engine for speed.
// ✔ Uses event-driven & async model → handles many requests efficiently.
// ✔ Install Node.js + npm to begin building backend apps.
// ✔ Learn modules, event loop, callbacks, async/await for real apps.
//----------------------------------------------------------------------

let a = "hello world";
console.log(a);

function user(a, b) {
  console.log(a + b);
}

user(6, 4);
