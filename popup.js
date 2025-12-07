chrome.storage.local.get(["savedText"], (data) => {
    const list = document.getElementById("list");
    const items = data.savedText || [];
    let countSpan = document.getElementById('highlightCount');

    countSpan.textContent = `${items.length} highlights saved`;
    if (items.length === 0) {
        list.innerHTML = "<li>No highlights saved. </li>";
        return;
    }

    if (items.length === 0) {
        list.innerHTML = "<li>No highlights saved.</li>";
        return;
    }

    items.forEach((text) => {
        const li = document.createElement("li");
        li.textContent = text;
        list.appendChild(li);
    });
});


document.getElementById("viewBtn").addEventListener("click", () => {
    chrome.tabs.create({ url: "saved.html" });
});


//what object do we already read to get all saved highlights?