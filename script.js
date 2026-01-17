(()=>{

let encryptedMessage = "";

fetch("encrypted_msg.txt")
    .then(value => value.text())
    .then(value => {
        encryptedMessage = value;
        document.querySelector("p.message").innerText = encryptedMessage;
    });

function decryptMessage(msg="", key="") {
    if (key == "") return msg;
    let decryptedMessage = "";
    for (let i = 0; i < msg.length; i++) {
        let keyIndex = i % key.length;

        let decryptedChar = msg.charCodeAt(i) - key.charCodeAt(keyIndex);
        decryptedMessage += String.fromCharCode([decryptedChar]);
    }
    return decryptedMessage;
}

addEventListener("DOMContentLoaded", () => {
    document.querySelector("button").addEventListener("click", () => {
        let responses = [];
        document.querySelectorAll("input").forEach(elem => {
            responses.push(elem.value);
        });
        let tryKey = responses.join("");
        let decrypted = decryptMessage(encryptedMessage, tryKey);
        document.querySelector("p.message").innerText = decrypted;
    });
});

})();