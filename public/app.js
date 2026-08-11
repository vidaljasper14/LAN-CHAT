// Connect to our chat server
const socket = io();

// Get the elements from our webpage
const form = document.getElementById("chat-form");
const usernameInput = document.getElementById("username-input");
const input = document.getElementById("message-input");
const messages = document.getElementById("messages");
const themeButton = document.getElementById("theme-button");


// ===============================
// SEND CHAT MESSAGE
// ===============================

form.addEventListener("submit", (event) => {

    // Stop the page from refreshing
    event.preventDefault();

    // Get username and message
    const username = usernameInput.value.trim();
    const message = input.value.trim();

    // Don't send if username or message is empty
    if (username === "" || message === "") {
        return;
    }

    // Send username and message to the server
    socket.emit("chat message", {
        username: username,
        message: message
    });

    // Clear the message input
    input.value = "";
});


// ===============================
// RECEIVE CHAT MESSAGE
// ===============================

socket.on("chat message", (data) => {

    // Create a new list item
    const item = document.createElement("li");

    // Show username and message
    item.textContent = `${data.username}: ${data.message}`;

    // Add it to the message list
    messages.appendChild(item);

    // Automatically scroll to the newest message
    messages.scrollTop = messages.scrollHeight;
});


// ===============================
// DARK / LIGHT MODE
// ===============================

themeButton.addEventListener("click", () => {

    // Toggle dark mode
    document.body.classList.toggle("dark-mode");

    // Change button icon
    if (document.body.classList.contains("dark-mode")) {

        themeButton.textContent = "☀️";

    } else {

        themeButton.textContent = "🌙";

    }
});