
// content.js
console.log("👨‍🏫 Student Buddy active on this page!");

function getCurrentPlatform() {
    const url = window.location.href;
    if (url.includes("leetcode.com")) return "leetcode";
    if (url.includes("hackerrank.com")) return "hackerrank";
    if (url.includes("codechef.com")) return "codechef";
    return "unknown";
}

const platform = getCurrentPlatform();
console.log(`📌 Platform detected: ${platform}`);

if (platform === "leetcode") {
    console.log("🧠 Student Buddy active on LeetCode problem page!");
    initLeetCodeBuddy();
} else if (platform === "hackerrank") {
    console.log("🧠 Student Buddy active on HackerRank problem page!");
    initHackerRankBuddy();
} else if (platform === "codechef") {
    console.log("🧠 Student Buddy active on CodeChef problem page!");
    initCodeChefBuddy();
}

// Detect client-side route changes
function observeURLChange(callback) {
    let lastURL = location.href;
    new MutationObserver(() => {
        const currentURL = location.href;
        if (currentURL !== lastURL) {
            lastURL = currentURL;
            console.log("🔁 URL changed to:", currentURL);
            callback(); 
        }
    }).observe(document, { subtree: true, childList: true });
}

// Re-initialize on route change
observeURLChange(() => {
    const platform = getCurrentPlatform();
    if (platform === "leetcode") initLeetCodeBuddy();
    if (platform === "hackerrank") initHackerRankBuddy();
    if (platform === "codechef") initCodeChefBuddy();
});
