    const checkboxes = {
    leetcode: document.getElementById("leetcode"),
    hackerrank: document.getElementById("hackerrank"),
    codechef: document.getElementById("codechef"),
    };

    const modelSelector = document.getElementById("modelSelector");

    // Load previously saved AI model
    chrome.storage.sync.get("aiModel", (data) => {
    if (data.aiModel) modelSelector.value = data.aiModel;
    });

    // Save AI model on change
    modelSelector.addEventListener("change", () => {
    chrome.storage.sync.set({ aiModel: modelSelector.value });
    });

    // Load platform toggle states
    chrome.storage.sync.get("enabledPlatforms", (data) => {
    const platforms = data.enabledPlatforms || {};
    Object.keys(checkboxes).forEach((platform) => {
        checkboxes[platform].checked = platforms[platform] ?? true;
    });
    });

    // Save platform states on toggle
    Object.keys(checkboxes).forEach((platform) => {
    checkboxes[platform].addEventListener("change", () => {
        chrome.storage.sync.get("enabledPlatforms", (data) => {
        const updated = data.enabledPlatforms || {};
        updated[platform] = checkboxes[platform].checked;
        chrome.storage.sync.set({ enabledPlatforms: updated });
        });
    });
    });
