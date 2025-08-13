// background.js

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.type === "GET_AI_MODEL") {
        chrome.storage.sync.get("aiModel", (data) => {
            sendResponse(data.aiModel || "mistralai/mistral-7b-instruct");
        });
        return true; 
    }
});
