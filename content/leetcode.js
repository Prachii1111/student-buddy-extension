    // leetcode.js

    async function initLeetCodeBuddy() {
    if (!window.location.href.includes("/problems/")) return;

    const existingButton = document.getElementById("studentBuddyBtn");
    if (existingButton) existingButton.remove();

    const helpButton = document.createElement("button");
    helpButton.id = "studentBuddyBtn";
    helpButton.innerText = "🧠 Need Help?";
    helpButton.className = "student-buddy-btn"; 

    helpButton.addEventListener("click", async () => {
        const slug = window.location.pathname.split("/")[2];
        const hints = await getHintsForSlug(slug);
        createHintModal(hints);
    });

    document.body.appendChild(helpButton);
}

window.initLeetCodeBuddy = initLeetCodeBuddy;