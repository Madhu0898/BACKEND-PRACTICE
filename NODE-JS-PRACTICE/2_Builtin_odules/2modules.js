// ⭐️ What are Node.js Core Modules?

// Core modules are built-in libraries that come with Node.js — you don’t install them with npm. You can use them directly with require() or import. They let you do powerful things (like work with files, create servers, get OS info, and manage paths) without extra downloads.

// 🔎 How to Use a Core Module

// All core modules are included in Node.js — just import them:

// const fs = require('fs');
// const path = require('path');
// const os = require('os');
// const http = require('http');

// No npm install needed.

//----------------------------------------------------------------------
// 🖥️ 1. OS Module

// 👉 The os module gives you information about the operating system where your Node.js app is running.

// 🔹 What it can show

// 💻 Platform (Windows, Linux, etc.) (os.platform())

// 🧠 CPU architecture (os.arch())

// 🧠 Free memory (os.freemem())

// 📊 Total memory (os.totalmem())

// 🧠 Why it matters

// Useful when your program needs to monitor resources or behave differently on different machines.

// let os = require("os");

// console.log(os.type()); // to see OS type
// console.log(os.version()); // to see
// console.log(os.freemem());// to see free memory
// console.log(os.cpus()); // to see CPU info
// console.log("CPU architecture:", os.arch()); // to see CPU architecture

//----------------------------------------------------------------------
// 🛣️ 1. __dirname & __filename
// 👉 __dirname and __filename are special variables in Node.js that give you the directory name and file name of the current module.
// console.log(__dirname); // to see current directory
// console.log(__filename); // to see current file name

// They help you work with file paths relative to the current file.

//----------------------------------------------------------------------

// 🛣️ 2. Path Module

// 👉 The path module helps you work with file paths (like directory locations) in a safe, cross-platform way.

// 🔹 What it does

// 🧱 Join paths (path.join)

// 📄 Get filename or extension (path.basename, path.extname)

// 📌 Resolve to absolute path (path.resolve)

// 🧠 Why it matters

// Different systems (Windows, macOS, Linux) use different separators (\ vs /). The path module hides these differences for you.

// 📌 Basic Example
// const path = require("path");

// console.log(path.join(__dirname, "files", "data.txt")); // to join paths correctly
// console.log(path.dirname(__filename)); // to see directory name
// console.log(path.basename(__filename)); // to see file name
// console.log(path.extname(__filename)); // to see file extension

// console.log(path.parse(__filename)); // to return an object with root, dir, base, ext, name

// This builds a correct path to data.txt even if you switch computers.

//----------------------------------------------------------------------

// 📁 3. File System (fs) Module

// 👉 The fs module lets your Node.js app work with files and directories — read, write, update, delete, etc.

// 🔹 What it can do

// 📖 Read files (fs.readFile)

// ✍️ Write files (fs.writeFile)

// ➕ Append data (fs.appendFile)

// ❌ Delete files (fs.unlink)

// 📂 Create/Delete folders (fs.mkdir, fs.rmdir)

// 🧠 Why it matters

// Most apps need to work with files (logs, user data, uploads). The fs module gives you both asynchronous (non-blocking) and synchronous (blocking) methods.

// 📌 Basic Example

const fs = require("fs");

// 📖 Read files (fs.readFile)

// fs.readFile("demo.txt", "utf8", (err, data) => {
//   if (err) {
//     console.log(err);
//   }
//   console.log(data);
// });

// This reads a file without blocking the rest of the program.
//------------------------------------
// ✍️ Write files (fs.writeFile)

// fs.writeFile("demo1.txt", "Hi I'm Learning Node.js and Express.js ", (err) => {
//   if (err) {
//     console.log(err);
//   }
//   console.log("file created dynamically");
// });
//--------------
// fs.rename("demo1.txt", "demo2.txt", (err) => {
//   if (err) {
//     console.log(err);
//   }
//   console.log("file created dynamically");
// });

//-----------------------------------------------------------------------------------------------

// ❌ Delete files (fs.unlink)

// fs.unlink("demo2.txt", (err) => {
//   if (err) {
//     console.log(err);
//   } else {
//     console.log("file deleted successfully..");
//   }
// });

//-----------------------------------------------------------------------------------------------

// 🌐 4. HTTP Module

// 👉 The http module lets you create web servers or make HTTP requests — all with JavaScript.

// 🔹 What it does

// 🖥️ Create a web server (http.createServer)

// 📨 Handle client requests

// 📬 Send responses to browsers or clients

// 🧠 Why it matters

// This is the foundation of any backend — web servers, REST APIs, microservices, etc.

// 📌 Basic Example

const http = require("http");

// const server = http.createServer((req, res) => {
//   res.writeHead(200, { 'Content-Type': 'text/plain' });
//   res.end('Hello from Node.js server!');
// });

// server.listen(3000, () => {
//   console.log('Server listening on port 3000');
// });

//-----------------------

// const myServer = http.createServer((request, response) => {
//   response.write("Welcome to NodeJs Server");
//   response.end();
// });
// myServer.listen(3300);
// This creates a server you can open in a browser at http://localhost:3000.

// 🧠 Summary — What Each Does
// Module	       Purpose
// fs	           Work with files and directories
// path	           Build and manipulate file paths
// os	           Get OS-level system info
// http	           Create servers and handle web traffic
