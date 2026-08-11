// ========================================
// CONNECT TO CHAT SERVER
// ========================================

const socket = io();


// ========================================
// GET HTML ELEMENTS
// ========================================

const form = document.getElementById("chat-form");

const usernameInput =
    document.getElementById("username-input");

const input =
    document.getElementById("message-input");

const messages =
    document.getElementById("messages");

const themeButton =
    document.getElementById("theme-button");

const usernameButton =
    document.getElementById("username-button");

const generalChatButton =
    document.getElementById("general-chat-button");

const createTeamButton =
    document.getElementById("create-team-button");

const createTeamPanel =
    document.getElementById("create-team-panel");

const teamNameInput =
    document.getElementById("team-name-input");

const memberList =
    document.getElementById("member-list");

const createTeamConfirm =
    document.getElementById("create-team-confirm");

const cancelTeamButton =
    document.getElementById("cancel-team-button");

const teamList =
    document.getElementById("team-list");

const currentChat =
    document.getElementById("current-chat");


// ========================================
// VARIABLES
// ========================================

let username = "";

let currentTeamId = null;

let users = [];


// ========================================
// MESSAGE STORAGE
// ========================================

// General chat messages
const generalMessages = [];

// Team messages
// Example:
// teamMessages["team-123"] = [messages...]
const teamMessages = {};


// ========================================
// SET USERNAME
// ========================================

usernameButton.addEventListener("click", () => {

    const name =
        usernameInput.value.trim();


    if (name === "") {

        alert("Please enter a username.");

        return;
    }


    username = name;

    socket.emit("set username", username);

});


// ========================================
// USERNAME ACCEPTED
// ========================================

socket.on("username accepted", (acceptedUsername) => {

    username = acceptedUsername;

    usernameInput.disabled = true;

    usernameButton.disabled = true;

    usernameButton.textContent =
        "Username Set";

});


// ========================================
// USERNAME ERROR
// ========================================

socket.on("username error", (message) => {

    alert(message);

    usernameInput.disabled = false;

    usernameButton.disabled = false;

    usernameButton.textContent =
        "Set Username";

    username = "";

});


// ========================================
// RECEIVE ONLINE USERS
// ========================================

socket.on("users list", (userList) => {

    users = userList;

    console.log(
        "Online users:",
        users
    );


    if (
        createTeamPanel.style.display === "block"
    ) {

        loadMemberList();

    }

});


// ========================================
// SEND CHAT MESSAGE
// ========================================

form.addEventListener("submit", (event) => {

    event.preventDefault();

    const message =
        input.value.trim();


    if (username === "") {

        alert(
            "Please set your username first."
        );

        return;
    }


    if (message === "") {
        return;
    }


    // ====================================
    // TEAM MESSAGE
    // ====================================

    if (currentTeamId !== null) {

        socket.emit(
            "team message",
            {
                teamId: currentTeamId,
                message: message
            }
        );

    }


    // ====================================
    // GENERAL MESSAGE
    // ====================================

    else {

        socket.emit(
            "chat message",
            {
                message: message
            }
        );

    }


    input.value = "";

});


// ========================================
// RECEIVE GENERAL CHAT MESSAGE
// ========================================

socket.on("chat message", (data) => {

    // Store message
    generalMessages.push(data);


    // Only display it if General Chat
    // is currently selected

    if (currentTeamId === null) {

        addMessageToScreen(data);

    }

});


// ========================================
// RECEIVE TEAM MESSAGE
// ========================================

socket.on("team message", (data) => {

    const teamId = data.teamId;


    // Create storage for this team
    // if it doesn't exist

    if (!teamMessages[teamId]) {

        teamMessages[teamId] = [];

    }


    // Store message
    teamMessages[teamId].push(data);


    // Only display if this team is open

    if (currentTeamId === teamId) {

        addMessageToScreen(data);

    }

});


// ========================================
// DISPLAY ONE MESSAGE
// ========================================

function addMessageToScreen(data) {

    const item =
        document.createElement("li");


    item.textContent =
        `${data.username}: ${data.message}`;


    messages.appendChild(item);


    messages.scrollTop =
        messages.scrollHeight;

}


// ========================================
// DISPLAY GENERAL CHAT HISTORY
// ========================================

function showGeneralMessages() {

    messages.innerHTML = "";


    generalMessages.forEach((message) => {

        addMessageToScreen(message);

    });

}


// ========================================
// DISPLAY TEAM CHAT HISTORY
// ========================================

function showTeamMessages(teamId) {

    messages.innerHTML = "";


    // If this team doesn't have messages yet
    if (!teamMessages[teamId]) {

        return;

    }


    teamMessages[teamId].forEach((message) => {

        addMessageToScreen(message);

    });

}


// ========================================
// DARK / LIGHT MODE
// ========================================

themeButton.addEventListener("click", () => {

    document.body.classList.toggle(
        "dark-mode"
    );


    if (
        document.body.classList.contains(
            "dark-mode"
        )
    ) {

        themeButton.textContent =
            "☀️";

    } else {

        themeButton.textContent =
            "🌙";

    }

});


// ========================================
// GENERAL CHAT BUTTON
// ========================================

generalChatButton.addEventListener(
    "click",
    () => {

        currentTeamId = null;


        currentChat.textContent =
            "💬 General Chat";


        // Show previous General Chat messages
        showGeneralMessages();

    }
);


// ========================================
// OPEN CREATE TEAM PANEL
// ========================================

createTeamButton.addEventListener(
    "click",
    () => {

        if (username === "") {

            alert(
                "Please set your username first."
            );

            return;
        }


        createTeamPanel.style.display =
            "block";


        loadMemberList();

    }
);


// ========================================
// CANCEL CREATE TEAM
// ========================================

cancelTeamButton.addEventListener(
    "click",
    () => {

        createTeamPanel.style.display =
            "none";


        teamNameInput.value = "";

        memberList.innerHTML = "";

    }
);


// ========================================
// LOAD AVAILABLE MEMBERS
// ========================================

function loadMemberList() {

    memberList.innerHTML = "";


    const availableUsers =
        users.filter((user) => {

            return user !== username;

        });


    if (availableUsers.length === 0) {

        const message =
            document.createElement("p");


        message.textContent =
            "No other users are currently online.";


        message.style.color = "#777";


        memberList.appendChild(message);

        return;

    }


    availableUsers.forEach((user) => {

        const label =
            document.createElement("label");


        const checkbox =
            document.createElement("input");


        checkbox.type = "checkbox";

        checkbox.value = user;

        checkbox.className =
            "team-member";


        label.appendChild(checkbox);

        label.appendChild(
            document.createTextNode(
                " " + user
            )
        );


        memberList.appendChild(label);

    });

}


// ========================================
// CREATE TEAM
// ========================================

createTeamConfirm.addEventListener(
    "click",
    () => {

        const teamName =
            teamNameInput.value.trim();


        if (username === "") {

            alert(
                "Please set your username first."
            );

            return;

        }


        if (teamName === "") {

            alert(
                "Please enter a team name."
            );

            return;

        }


        const selectedMembers =
            document.querySelectorAll(
                ".team-member:checked"
            );


        const members = [username];


        selectedMembers.forEach(
            (checkbox) => {

                members.push(
                    checkbox.value
                );

            }
        );


        socket.emit(
            "create team",
            {
                teamName: teamName,
                members: members
            }
        );


        teamNameInput.value = "";

        memberList.innerHTML = "";

        createTeamPanel.style.display =
            "none";

    }
);


// ========================================
// TEAM CREATED
// ========================================

socket.on("team created", (team) => {

    addTeamToList(team);


    if (
        team.members.includes(username)
    ) {

        socket.emit(
            "join team",
            team.id
        );

    }

});


// ========================================
// ADD TEAM TO LIST
// ========================================

function addTeamToList(team) {

    const existingTeam =
        document.querySelector(
            `[data-team-id="${team.id}"]`
        );


    if (existingTeam) {
        return;
    }


    const button =
        document.createElement("button");


    button.textContent =
        `👥 ${team.name}`;


    button.className =
        "team-button";


    button.setAttribute(
        "data-team-id",
        team.id
    );


    button.addEventListener(
        "click",
        () => {

            openTeam(team);

        }
    );


    teamList.appendChild(button);

}


// ========================================
// OPEN TEAM CHAT
// ========================================

function openTeam(team) {

    currentTeamId = team.id;


    currentChat.textContent =
        `👥 ${team.name}`;


    // Display this team's previous messages
    showTeamMessages(team.id);


    // Join Socket.IO room
    socket.emit(
        "join team",
        team.id
    );

}