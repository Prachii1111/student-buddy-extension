// hackerrank.js

console.log("📥 HackerRank script loaded");

async function initHackerRankBuddy() {
    console.log("🟡 Running HackerRank detection");

    const url = window.location.href;
    if (!url.includes("/challenges/")) {
        console.log("🔺 Not a challenge page. Skipping...");
        return;
    }

    if (document.getElementById("studentBuddyBtn")) {
        console.log("⚠️ Button already exists. Not injecting again.");
        return;
    }

    console.log("✅ Injecting Student Buddy button on HackerRank");

    const helpButton = document.createElement("button");
    helpButton.id = "studentBuddyBtn";
    helpButton.innerText = "🧠 Need Help?";
    helpButton.className = "student-buddy-btn";

    helpButton.addEventListener("click",async () => {
        const pathParts = window.location.pathname.split("/");
        const problemSlug = pathParts[pathParts.indexOf("challenges") + 1];

        const hints = await getHintsForSlug(problemSlug);
        createHintModal(hints);
    });

    document.body.appendChild(helpButton);
}

window.initHackerRankBuddy = initHackerRankBuddy;
