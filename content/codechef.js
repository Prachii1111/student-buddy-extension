async function initCodeChefBuddy() {
    console.log("Codechef script loaded");

    const url = window.location.href;
    if(!url.includes("/problems")) {
        console.log("Not a problem page. Skipping...");
        return;
    }

    if(document.getElementById("studentBuddyBtn")) {
        console.log("Button already exists. Not injecting again.");
        return;
    }

    const helpButton = document.createElement("button");
    helpButton.id = "studentBuddyBtn";
    helpButton.innerText = "🧠 Need Help?";
    helpButton.className = "student-buddy-btn";

    helpButton.addEventListener("click", async () => {
        const slug = window.location.pathname.split("/").pop(); // Get last part of URL
        const hints = await getHintsForSlug(slug);
        createHintModal(hints);
    });

    document.body.appendChild(helpButton);

}

window.initCodeChefBuddy = initCodeChefBuddy;
