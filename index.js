//1
// const fs = require("node:fs");

// const readableStream = fs.createReadStream("./big.txt", {
//     encoding: "utf8"
// });

// readableStream.on("data", (chunk) => {
//     console.log(chunk);
// });

// readableStream.on("end", () => {
//     console.log("log each chunk");
// });

// readableStream.on("error", (err) => {
//     console.error(err.message);
// });


//2
// const fs = require("node:fs");

// const readableStream = fs.createReadStream("./source.txt");
// const writableStream = fs.createWriteStream("./dest.txt");

// readableStream.on("data", (chunk) => {
//     writableStream.write(chunk);
// });

// readableStream.on("end", () => {
//     console.log("File copied using streams");
// });

// readableStream.on("error", (err) => {
//     console.error(err.message);
// });


//3
// const fs = require("node:fs");
// const zlib = require("node:zlib");
// const { pipeline } = require("node:stream");

// const source = fs.createReadStream("./data.txt");
// const destination = fs.createWriteStream("./data.txt.gz");
// const gzip = zlib.createGzip();

// pipeline(source, gzip, destination, (err) => {
//     if (err) {
//         console.error("Pipeline failed:", err.message);
//     } else {
//         console.log("File compressed successfully");
//     }
// });


//Part2
//1
// const http = require("node:http");
// const fs = require("node:fs");
// const path = require("node:path");

// const filePath = path.join(__dirname, "users.json");

// const server = http.createServer((req, res) => {

//     if (req.url === "/user" && req.method === "POST") {

//         let body = "";
//         req.on("data", (chunk) => {
//             body += chunk;
//         });
//         req.on("end", () => {
//             try {
//                 const newUser = JSON.parse(body);
//                 fs.readFile(filePath, "utf8", (err, data) => {
//                     if (err) {
//                         res.writeHead(500, { "Content-Type": "application/json" });
//                         return res.end(JSON.stringify({ message: "Server Error" }));
//                     }

//                     let users = JSON.parse(data);
//                     const emailExists = users.find(u => u.email === newUser.email);
//                     if (emailExists) {
//                         res.writeHead(400, { "Content-Type": "application/json" });
//                         return res.end(JSON.stringify({ message: "Email already exists." }));
//                     }

//                     newUser.id = Date.now();
//                     users.push(newUser);

//                     fs.writeFile(filePath, JSON.stringify(users, null, 2), (err) => {
//                         if (err) {
//                             res.writeHead(500, { "Content-Type": "application/json" });
//                             return res.end(JSON.stringify({ message: "Server Error" }));
//                         }

//                         res.writeHead(201, { "Content-Type": "application/json" });
//                         res.end(JSON.stringify({ message: "User added successfully" }));
//                     });
//                 });

//             } catch (err) {
//                 res.writeHead(400, { "Content-Type": "application/json" });
//                 res.end(JSON.stringify({ message: "Invalid JSON" }));
//             }
//         });
//     } else {
//         res.writeHead(404, { "Content-Type": "application/json" });
//         res.end(JSON.stringify({ message: "Route not found" }));
//     }

// });

// server.listen(3000, () => {
//     console.log("Server running on port 3000");
// });


//2
// const http = require("node:http");  
// const fs = require("node:fs");       
// const path = require("node:path");  

// const filePath = path.join(__dirname, "users.json");

// const server = http.createServer((req, res) => {

//     if (req.url.startsWith("/user/") && req.method === "PATCH") {

//         let body = "";
//         req.on("data", chunk => { body += chunk; });

//         req.on("end", () => {
//             try {
//                 const updateData = JSON.parse(body); 
//                 const id = parseInt(req.url.split("/")[2]);
//                 fs.readFile(filePath, "utf8", (err, data) => {
//                     if (err) {
//                         res.writeHead(500, {"Content-Type":"application/json"});
//                         return res.end(JSON.stringify({message:"Server Error"}));
//                     }

//                     let users = JSON.parse(data);

//                     const userIndex = users.findIndex(u => u.id === id);
//                     if (userIndex === -1) {
//                         res.writeHead(404, {"Content-Type":"application/json"});
//                         return res.end(JSON.stringify({message:"User ID not found"}));
//                     }
//                     users[userIndex] = {...users[userIndex], ...updateData};

//                     fs.writeFile(filePath, JSON.stringify(users, null, 2), err => {
//                         if (err) {
//                             res.writeHead(500, {"Content-Type":"application/json"});
//                             return res.end(JSON.stringify({message:"Server Error"}));
//                         }
//                         const updatedField = Object.keys(updateData)[0]; 
//                         res.writeHead(200, {"Content-Type":"application/json"});
//                         res.end(JSON.stringify({message:`User ${updatedField} updated successfully.`}));
//                     });
//                 });

//             } catch {
//                 res.writeHead(400, {"Content-Type":"application/json"});
//                 res.end(JSON.stringify({message:"Invalid JSON"}));
//             }
//         });
//     }
//     else {
//         res.writeHead(404, {"Content-Type":"application/json"});
//         res.end(JSON.stringify({message:"Route not found"}));
//     }

// });
// server.listen(3000, () => {
//     console.log("Server running on port 3000");
// });


//3
// const http = require("node:http");
// const fs = require("node:fs");
// const path = require("node:path");

// const filePath = path.join(__dirname, "users.json");
// const server = http.createServer((req, res) => {

//     if (req.url.startsWith("/user/") && req.method === "DELETE") {

//         const id = parseInt(req.url.split("/")[2]);
//         fs.readFile(filePath, "utf8", (err, data) => {
//             if (err) {
//                 res.writeHead(500, {"Content-Type":"application/json"});
//                 return res.end(JSON.stringify({message:"Server Error"}));
//             }
//             let users = JSON.parse(data);

//             const userIndex = users.findIndex(u => u.id === id);

//             if (userIndex === -1) {
//                 res.writeHead(404, {"Content-Type":"application/json"});
//                 return res.end(JSON.stringify({message:"User ID not found."}));
//             }
//             users.splice(userIndex, 1);
//             fs.writeFile(filePath, JSON.stringify(users, null, 2), err => {
//                 if (err) {
//                     res.writeHead(500, {"Content-Type":"application/json"});
//                     return res.end(JSON.stringify({message:"Server Error"}));
//                 }
//                 res.writeHead(200, {"Content-Type":"application/json"});
//                 res.end(JSON.stringify({message:"User deleted successfully."}));
//             });
//         });
//     } else {
//         res.writeHead(404, {"Content-Type":"application/json"});
//         res.end(JSON.stringify({message:"Route not found"}));
//     }

// });
// server.listen(3000, () => {
//     console.log("Server running on port 3000");
// });


//4
// const http = require("node:http");
// const fs = require("node:fs");
// const path = require("node:path");
// const filePath = path.join(__dirname, "users.json");

// const server = http.createServer((req, res) => {
//     console.log(req.method, req.url);


//     if (req.url === "/user" && req.method === "GET") {
//         fs.readFile(filePath, "utf8", (err, data) => {
//             if (err) {
//                 res.writeHead(500, { "Content-Type": "application/json" });
//                 return res.end(JSON.stringify({ message: "Server Error" }));
//             }
//             res.writeHead(200, { "Content-Type": "application/json" });
//             res.end(data);
//         });
//     } else {
//         res.writeHead(404, { "Content-Type": "application/json" });
//         res.end(JSON.stringify({ message: "Route not found" }));
//     }
// });
// server.listen(3000, () => {
//     console.log("Server running on port 3000");
// });

//5
// const http = require("node:http");
// const fs = require("node:fs");
// const path = require("node:path");
// const filePath = path.join(__dirname, "users.json");

// const server = http.createServer((req, res) => {

//     if (req.url.startsWith("/user/") && req.method === "GET") {

//         const id = parseInt(req.url.split("/")[2]);
//         fs.readFile(filePath, "utf8", (err, data) => {
//             if (err) {
//                 res.writeHead(500, { "Content-Type": "application/json" });
//                 return res.end(JSON.stringify({ message: "Server Error" }));
//             }
//             const users = JSON.parse(data);
//             const user = users.find(u => u.id === id);
//             if (!user) {
//                 res.writeHead(404, { "Content-Type": "application/json" });
//                 return res.end(JSON.stringify({ message: "User not found" }));
//             }
//             res.writeHead(200, { "Content-Type": "application/json" });
//             res.end(JSON.stringify(user));
//         });
//     } else {
//         res.writeHead(404, { "Content-Type": "application/json" });
//         res.end(JSON.stringify({ message: "Route not found" }));
//     }
// });
// server.listen(3000, () => {
//     console.log("Server running on port 3000");
// });


//Part 3
//1
// The Event Loop is a mechanism in Node.js that handles asynchronous operations
// It continuously checks the Call Stack and when it is empty it takes tasks from the Event Queue and executes them
// It allows Node.js to perform non blocking I/O operations using a single thread

//2
// Libuv is a C library used by Node.js to handle asynchronous operations
// It manages the Event Loop, Thread Pool file system operations networking and other system level tasks
// It enables Node.js to perform non blocking I/O

//3
// When an asynchronous operation like fs.readFile is called Node.js delegates it to Libuv
// If needed it is executed in the Thread Pool
// Once completed the callback is placed in the Event Queue
// The Event Loop then moves it to the Call Stack when it is empty

//4
//  Call Stack: Executes synchronous code
// Event Queue: Stores completed asynchronous callbacks waiting to be executed
// Event Loop: Monitors the Call Stack and moves tasks from the Event Queue to the Call Stack when it becomes empty

//5
// The Thread Pool is a group of worker threads default size is 4 used to handle heavy operations like file system crypto and DNS tasks
// Windows:set UV_THREADPOOL_SIZE=8
// node index.js
// Mac/Linux:UV_THREADPOOL_SIZE=8 node index.js

//6
// Blocking code stops execution until the task is completed (e.g., fs.readFileSync)
// Non blocking code allows execution to continue while the task runs in the background (e.g., fs.readFile)
// Node.js uses non blocking execution to improve performance and handle many requests efficiently