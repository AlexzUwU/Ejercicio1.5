document.addEventListener("DOMContentLoaded", () =>{
    let translatedButton = document.querySelector("#translateButton");
    translatedButton.addEventListener("click", async () =>{
        let inputText = document.querySelector("#inputText");

        //Obtener valor que se desa traducir
        const texto = document.querySelector("#inputText").value.trim();

        //Lenguaje de destino
        const targetLang = document.querySelector("#targetLang").value;

        if(!texto) return false;

        //Meter el mensaje del usuario a la caja de mensajes
        const userMessage = document.createElement("div");
        userMessage.className = "chat-message chat-message-user";
        userMessage.textContent = texto;

        const messageContainer = document.querySelector(".chat-messages");
        messageContainer.appendChild(userMessage);
        messageContainer.scrollTop = messageContainer.scrollHeight;

        //Peticion al Backend
        try {
            const response = await fetch("/api/traducir", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    texto,
                    targetLang
                }),
            });
            const data = await response.json();

            //Agregar el mensaje de la IA al Chat
            const botMessage = document.createElement("div");
            botMessage.className = "chat-message chat-message-bot";
            botMessage.textContent = data.translatedText;

            messageContainer.appendChild(botMessage);
            messageContainer.scrollTop = messageContainer.scrollHeight;

        } catch(error) {
            console.log("Error: ", error);
        }

        //Limpiar el input
        inputText.value = "";
    });
});