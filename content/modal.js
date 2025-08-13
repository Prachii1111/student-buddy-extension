function createHintModal(hints) {
    console.log("🧪 Modal received:", hints); 

    const existingModal = document.getElementById("studentBuddyModal");
    if (existingModal) existingModal.remove();

    const modalHTML = `
        <div id="studentBuddyModal" style="
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: #fbfcfc;
            color: #222;
            padding: 24px;
            border-radius: 12px;
            box-shadow: 0 8px 24px rgba(0,0,0,0.3);
            z-index: 10000;
            max-width: 500px;
            width: 90%;
            font-family: 'Segoe UI', sans-serif;
        ">
            <h2 style="margin-top: 0; color: #007bff;">🧠 Student Buddy</h2>
            <p><strong>💡 Hint:</strong> ${hints.hint}</p>
            <p><strong>❓ Guiding Question:</strong> ${hints.question}</p>
            <p><strong>🧭 Approach:</strong> ${hints.approach}</p>
            <button id="closeBuddyModal" style="
                background: #007bff;
                color: white;
                padding: 8px 14px;
                border: none;
                border-radius: 6px;
                margin-top: 12px;
                cursor: pointer;
                font-size: 14px;
            ">Close</button>
        </div>
    `;

    const wrapper = document.createElement("div");
    wrapper.innerHTML = modalHTML;
    document.body.appendChild(wrapper);

    document.getElementById("closeBuddyModal").addEventListener("click", () => {
        document.getElementById("studentBuddyModal").remove();
    });
}
