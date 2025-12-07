chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if(message.type === "SAVE_TEXT") {
        chrome.storage.local.get(["savedText"], (data) => {
            const updated = data.savedText ? [...data.savedText, message.text] : [message.text];

            chrome.storage.local.set({ savedText: updated}, () => {
                console.log("saved:", message.text);
            });
        });
    }
});