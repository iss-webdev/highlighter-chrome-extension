chrome.storage.local.get(["savedText"], (data) => {
    const list = document.getElementById("lists");

    if(!data.savedText || data.savedText.length === 0){
        list.innerHTML = "<li>No saved text yet.</li>";
        return;
    }

    data.savedText.forEach(item =>{
        const li = document.createElement("li");
        li.textContent = item;
        list.appendChild(li);
    })
})