function showBotMessage(message) {
    document.getElementById("bot-message").innerText = message;
}

function sendMessage() {
    const user = document.getElementById("user-message").value.toLowerCase();

    let answer;
    if (user === "") {
        answer = "HI! How can I help you?"
    }
    else if (user.includes("hi")) {
        let answers = [
            "Hello how are you?",
            "Hi nice to see you!",
            "Hi bro!",
            "Hiiiiiiiii!!!!!!"
        ];

        answer = answers[Math.floor(Math.random() * answers.length)];
    }
    
    else if (user.includes("hello")) {
        let answers = [
            "Hello! How are you?",
            "Hey there!",
            "Hello! Nice to meet you!",
            "Hi! What's up?",
            "Hey! How's your day?",
            "Hello, my friend!",
            "Hi! Good to see you!",
            "Hey! Welcome!",
            "Hello! What are you doing?",
            "Hiiii! Nice to see you!"
        ];

        answer = answers[Math.floor(Math.random() * answers.length)];
    }

    else if (user.includes("bye")) {
        let answers = [
            "Good bye! see you soon",
            "Bye! Bye!",
            "Good bye!"
        ]

        answer = answers[Math.floor(Math.random() * answers.length)];
    }

    else if (user.includes("how")) {
        let answers = [
            "I'm doing great! How about you?",
            "I'm fine, thanks for asking!",
            "Pretty good! What about you?",
            "I'm doing well!",
            "Everything is going great!",
            "I'm happy to chat with you!",
            "Not bad at all!",
            "I'm feeling awesome!",
            "All good here!",
            "I'm great! Thanks for asking!"
        ];
    
        answer = answers[Math.floor(Math.random() * answers.length)];
    }

    else if (user.includes("your name")) {
        let answers = [
            "My name is Hi GPT 0.1.1 I can answer you",
            "I`m Hi GPT 0.1.1",
            "Hi GPTTTTTTTTTTTTTTTTTTTT!!!!!!!!!! 0.1.1"
        ]

        answer = answers[Math.floor(Math.random() * answers.length)];
    }

    else if (user.includes("python")) {
        let answers = [
            "Python is a simple programming language",
            "Python is a programming language",
            "Python? it is a programming language"
        ]

        answer = answers[Math.floor(Math.random() * answers.length)];
    }

    else if (user.includes("javascript")) {
        let answers = [
            "Oh Javascript! I created with this language",
            "It`s a programming language for developing websites"
        ]

        answer = answers[Math.floor(Math.random() * answers.length)];
    }

    else {
        let answers = [
            "Sorry, But I don`t Understand you can say to my programmer to add this question",
            "Sorry, i don`t Understand"
        ];

        answer = answers[Math.floor(Math.random() * answers.length)];
    }
    showBotMessage(answer);
    document.getElementById("user-message").value = "";
};