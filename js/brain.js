username = localStorage.getItem("UsernameHi")

if (username) {
    document.getElementById("signup").style.display = "none"
    document.getElementById("app").style.display = "flex"
}
else {
    document.getElementById("app").style.display = "none"
    document.getElementById("signup").style.display = "block"
}


function AddUser() {
    localStorage.setItem("UsernameHi", document.getElementById("User-Name").value)
    localStorage.setItem("UserAgeHi", document.getElementById("User-Age").value)

    username = localStorage.getItem("UsernameHi")

    document.getElementById("app").style.display = "flex"
    document.getElementById("signup").style.display = "none"
}

let currentModel = "Hi neon"
function showBotMessage(message) {
    document.getElementById("bot-message").innerText = message;
}

function sendMessage() {
    const user = document.getElementById("user-message").value.toLowerCase();
    if (currentModel === "Hi neon") {
        document.getElementById("user-message").placeholder = "Write something..."
        let answer;
        if (user === "") {
            answer = "HI! How can I help you?"
        }
        else if (user.includes("iran")) {
            document.getElementById("app").style.display = "none";
            document.getElementById("error").style.display = "block"
            answer = "Okay but don`t speak about Iran!"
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
                "My name is Hi GPT 0.3 I can answer you",
                "I`m Hi GPT 0.3",
                "Hi GPTTTTTTTTTTTTTTTTTTTT!!!!!!!!!! 0.3"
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

        else if (user.includes("html")) {
            let answers = [
                "HTMl is a type of web developing languages like JS, CSS, React",
                "HTML is a type of web developing languages like JS, CSS, React"
            ]

            answer = answers[Math.floor(Math.random() * answers.length)];

        }

        else if (user.includes("github")) {
            let answers = [
                "Oh! Github. Github is a site with peoples and this site is famous in the programmers CV",
                "Github link is github.com and Github is a site with and this site is famous in the programmers CV"
            ]

            answer = answers[Math.floor(Math.random() * answers.length)];
        }

        else if (user.includes("teach")) {
            answer = "sorry but i can`t teach you anything :("
        } 

        else if (user.includes("okay")) {
            let answers = [
                "Oh. Thanks",
                "Hmm... Anything else?"
            ]

            answer = answers[Math.floor(Math.random() * answers.length)]
        }

        else if (user.includes("math")) {
            let answers = [
                "I`m not a calculator but you can use AmirCalc in AFN842`s Github",
                "I can`t do math :(",
                "I don`t no what is Math :("
            ]

            answer = answers[Math.floor(Math.random() * answers.length)];
        }

        else if (user.includes("Search")) {
            let answers = [
                "Now. I can`t search but in V 3.0 I will search :)",
                "Not now but in V 3.0 :)"
            ]

            answer = answers[Math.floor(Math.random() * answers.length)];
        }

        else if (user.includes("my name?")) {
            let answers = [
                "Your name is " + username,
                username
            ]

            answer = answers[Math.floor(Math.random() * answers.length)];
        }

        else {
            let answers = [
                "Sorry, But I don`t Understand you can say to my programmer to add this question or you can change model to Hi answer",
                "Sorry, i don`t Understand"
            ];

            answer = answers[Math.floor(Math.random() * answers.length)];
        }
        showBotMessage(answer);
        document.getElementById("user-message").value = "";
    };

    if (currentModel === "Hi answer") {
        if (user.includes("")) {
            showBotMessage("HI! How can I help you?")
        }
        
        let answer
        let answers = [
            "Hello how are you?",
            "Hi nice to see you!",
            "Hi bro!",
            "Hiiiiiiiii!!!!!!",
            "Hello! How are you?",
            "Hey there!",
            "Hello! Nice to meet you!",
            "Hi! What's up?",
            "Hey! How's your day?",
            "Hello, my friend!",
            "Hi! Good to see you!",
            "Hey! Welcome!",
            "Hello! What are you doing?",
            "Hiiii! Nice to see you!",
            "Good bye! See you soon",
            "Bye! Bye!",
            "Good bye!",
            "I'm doing great! How about you?",
            "I'm fine, thanks for asking!",
            "Pretty good! What about you?",
            "I'm doing well!",
            "Everything is going great!",
            "I'm happy to chat with you!",
            "Not bad at all!",
            "I'm feeling awesome!",
            "All good here!",
            "I'm great! Thanks for asking!",
            "My name is Hi GPT 0.3. I can answer you.",
            "I'm Hi GPT 0.3.",
            "Hi GPTTTTTTTTTTTTTTTTTTTT!!!!!!!!!! 0.3",
            "Python is a simple programming language.",
            "Python is a programming language.",
            "Python? It is a programming language.",
            "Oh Javascript! I was created with this language.",
            "It's a programming language for developing websites.",
            "HTML is a markup language used to build web pages.",
            "HTML works with CSS and JavaScript to create websites.",
            "Oh! GitHub. It's a platform for developers.",
            "GitHub is a platform where programmers share their code.",
            "Sorry, but I can't teach you anything yet :(",
            "Oh. Thanks!",
            "Hmm... Anything else?",
            "Sorry, but I don't understand. You can ask my programmer to add this question.",
            "Sorry, I don't understand.",
            "Hello! Welcome to HI GPT!",
            "Goodbye! See you soon!",
            "I'm HI GPT version 0.3!",
            "Hi! I'm HI GPT. I don't know the answer yet.",
            "JavaScript makes websites interactive.",
            "CSS styles web pages.",
            "HTML structures web pages.",
            "GitHub is a code hosting platform.",
            "You're welcome!",
            "Okay!",
            "I don't know that yet.",
            "Now. I can`t search but in V 3.0 I will search :)",
            "Not now but in V 3.0 :)",
            "I`m not a calculator but you can use AmirCalc in AFN842`s Github",
            "I can`t do math :(",
            "I don`t no what is Math :("
        ];

        
        document.getElementById("user-message").placeholder = "R.W.F.L.L Low acuaracy model...."
        answer = answers[Math.floor(Math.random() * answers.length)];

        showBotMessage(answer);
        document.getElementById("user-message").value = "";
    }
}

    
    
function backToHome() {
    document.getElementById("error").style.display = "none"
    document.getElementById("app").style.display = "flex"
}
function HideApp() {
    document.getElementById("app").style.display = "none"
}