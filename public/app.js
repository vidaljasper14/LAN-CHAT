// Connect to our chat server
const socket = io();

// Get the elements from our webpage
const form = document.getElementById("chat-form");
const input = document.getElementById("message-input");
const messages = document.getElementById("messages");

// When the user presses Send
form.addEventListener("submit", (event) => {

    // Stop the page from refreshing
    event.preventDefault();

    // Get the message
    const message = input.value.trim();

    // Don't send empty messages
    if (message === "") {
        return;
    }

    // Send the message to the server
    socket.emit("chat message", message);

    // Clear the input box
    input.value = "";
});

// When the server sends us a message
socket.on("chat message", (message) => {

    // Create a new list item
    const item = document.createElement("li");

    // Put the message inside it
    item.textContent = message;

    // Add it to the message list
    messages.appendChild(item);

    // Automatically scroll to the newest message
    messages.scrollTop = messages.scrollHeight;
});