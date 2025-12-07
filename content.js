document.addEventListener("mouseup", () => {
    try {
        if (!window.getSelection) return;

        const selectedText = window.getSelection().toString().trim();
        if (!selectedText) return;

        if (!chrome || !chrome.runtime || !chrome.runtime.sendMessage) {
            console.warn("Chrome API not available on this page.");
            return;
        }

        chrome.runtime.sendMessage({
            type: "SAVE_TEXT",
            text: selectedText
        });

    } catch (err) {
        console.warn("content.js error:", err);
    }
});
