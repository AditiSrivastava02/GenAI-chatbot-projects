function sendMessage() {

    let inputBox =
        document.getElementById("user-input");

    let userText =
        inputBox.value.toLowerCase();

    if(userText === "") {
        return;
    }

    let chatBox =
        document.getElementById("chat-box");

    // Show user message
    chatBox.innerHTML +=
        `<div class="user-message">
            ${userText}
        </div>`;

    // Bot response
    let botReply = "";

    if(userText.includes("hello")) {
        botReply = "Hello Student!";
    }
    else if(userText.includes("how are you")) {
        botReply = "I am doing great!";
    }
    else if(userText.includes("python")) {
        botReply = "Python is a popular programming language.";
    }
    else if(userText.includes("ai")) {
        botReply = "AI stands for Artificial Intelligence.";
    }
    else {
        botReply =
        "Sorry, I don't understand that yet.";
    }

    // Show bot message
    chatBox.innerHTML +=
        `<div class="bot-message">
            ${botReply}
        </div>`;

    inputBox.value = "";

    chatBox.scrollTop =
        chatBox.scrollHeight;
}