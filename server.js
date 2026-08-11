const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static("public"));


// ========================================
// STORE TEAMS AND USERS IN MEMORY
// ========================================

const teams = {};
const users = {};


// ========================================
// USER CONNECTION
// ========================================

io.on("connection", (socket) => {

    console.log("A user connected:", socket.id);


    // ========================================
    // SET USERNAME
    // ========================================

    socket.on("set username", (username) => {

        username = username.trim();

        // Don't allow empty usernames
        if (username === "") {
            socket.emit("username error", "Username cannot be empty.");
            return;
        }


        // Check if username is already being used
        const usernameTaken = Object.entries(users).some(
            ([socketId, existingUsername]) => {

                return (
                    socketId !== socket.id &&
                    existingUsername.toLowerCase() === username.toLowerCase()
                );

            }
        );


        if (usernameTaken) {

            socket.emit(
                "username error",
                "That username is already being used."
            );

            return;
        }


        // Store username
        users[socket.id] = username;

        console.log(`${username} connected`);


        // Tell this user that the username was accepted
        socket.emit("username accepted", username);


        // Send updated user list to everyone
        io.emit(
            "users list",
            Object.values(users)
        );

    });


    // ========================================
    // GENERAL CHAT
    // ========================================

    socket.on("chat message", (data) => {

        const username = users[socket.id];

        // User must have a username
        if (!username) {
            return;
        }

        // Don't accept empty messages
        if (!data.message || data.message.trim() === "") {
            return;
        }


        // Send the server's username
        io.emit("chat message", {

            username: username,

            message: data.message.trim()

        });

    });


    // ========================================
    // CREATE TEAM
    // ========================================

    socket.on("create team", (data) => {

        const username = users[socket.id];

        // User must have a username
        if (!username) {
            return;
        }


        const teamName = data.teamName;
        const members = data.members;


        // Check team name
        if (!teamName || teamName.trim() === "") {
            return;
        }


        // Check members
        if (!Array.isArray(members) || members.length === 0) {
            return;
        }


        // ========================================
        // MAKE SURE CREATOR IS A MEMBER
        // ========================================

        if (!members.includes(username)) {

            members.push(username);

        }


        // ========================================
        // ONLY ALLOW REAL ONLINE USERS
        // ========================================

        const onlineUsers = Object.values(users);

        const validMembers = members.filter((member) => {

            return onlineUsers.includes(member);

        });


        // Make sure creator remains in team
        if (!validMembers.includes(username)) {

            validMembers.push(username);

        }


        // ========================================
        // CREATE UNIQUE TEAM ID
        // ========================================

        const teamId =
            "team-" +
            Date.now() +
            "-" +
            Math.random()
                .toString(36)
                .substring(2, 8);


        // ========================================
        // STORE TEAM
        // ========================================

        teams[teamId] = {

            id: teamId,

            name: teamName.trim(),

            members: validMembers

        };


        console.log(
            "Team created:",
            teams[teamId]
        );


        // ========================================
        // SEND TEAM ONLY TO ITS MEMBERS
        // ========================================

        Object.entries(users).forEach(
            ([socketId, memberUsername]) => {

                if (
                    validMembers.includes(memberUsername)
                ) {

                    io.to(socketId).emit(
                        "team created",
                        teams[teamId]
                    );

                }

            }
        );

    });


    // ========================================
    // JOIN TEAM
    // ========================================

    socket.on("join team", (teamId) => {

        const team = teams[teamId];

        // Team doesn't exist
        if (!team) {
            return;
        }


        // Get user's username from server
        const username = users[socket.id];

        if (!username) {
            return;
        }


        // Only team members can join
        if (!team.members.includes(username)) {

            console.log(
                `${username} tried to join ${team.name} without permission`
            );

            return;
        }


        // Join Socket.IO room
        socket.join(teamId);


        console.log(
            `${username} joined team ${team.name}`
        );

    });


    // ========================================
    // TEAM MESSAGE
    // ========================================

    socket.on("team message", (data) => {

        const teamId = data.teamId;

        const team = teams[teamId];

        // Team doesn't exist
        if (!team) {
            return;
        }


        // Get real username from server
        const username = users[socket.id];

        if (!username) {
            return;
        }


        // Make sure user belongs to team
        if (!team.members.includes(username)) {

            console.log(
                `${username} tried to send a message to ${team.name}`
            );

            return;
        }


        // Don't accept empty messages
        if (!data.message || data.message.trim() === "") {
            return;
        }


        // Send message only to team room
        io.to(teamId).emit("team message", {

            teamId: teamId,

            username: username,

            message: data.message.trim()

        });

    });


    // ========================================
    // DISCONNECT
    // ========================================

    socket.on("disconnect", () => {

        const username = users[socket.id];


        if (username) {

            console.log(
                `${username} disconnected`
            );


            // Remove user
            delete users[socket.id];


            // Update everyone with online users
            io.emit(
                "users list",
                Object.values(users)
            );

        }


        console.log(
            "A user disconnected:",
            socket.id
        );

    });

});


// ========================================
// START SERVER
// ========================================

const PORT = 3000;

server.listen(PORT, "0.0.0.0", () => {

    console.log(
        `LAN Chat running on port ${PORT}`
    );

});