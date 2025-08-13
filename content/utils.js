// utils.js
function getCurrentPlatform() {
    const host = window.location.hostname;
    if(host.includes("leetcode.com")) return "leetcode";
    if(host.includes("hackerrank.com")) return "hackerrank";
    if(host.includes("codechef.com")) return "codechef";
    return "unknown";
}
