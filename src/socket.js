import { io } from "socket.io-client";

const SOCKET_URL = "http://localhost:8080";

const socket = io(SOCKET_URL, {
  transports: ["websocket"],
  reconnection: true,
});

export default socket;


// import React, { useEffect } from "react";
// import socket from "./socket"; // path to the socket.js file

// const UserClient = () => {
//   useEffect(() => {
//     // Send user ID to backend to register
//     socket.emit("register", "user123");

//     // Listen for notification from backend
//     socket.on("notification", (data) => {
//       alert("New Notification: " + data.message);
//     });

//     // Clean up on component unmount
//     return () => {
//       socket.off("notification");
//     };
//   }, []);

//   return (
//     <div>
//       <h1>User Panel</h1>
//       <p>Waiting for notifications...</p>
//     </div>
//   );
// };

// export default UserClient;
