
    async function fetchHintFromAI(slug) {
        const OPENROUTER_API_KEY = "Your api key"; //OpenRouter API key

        const model = await new Promise((resolve) => {
            chrome.runtime.sendMessage({ type: "GET_AI_MODEL" }, (response) => {
                resolve(response);
            });
        });

        const prompt = `You're a coding tutor.Use short, clear sentences (1-2 lines max each). For the problem titled "${slug}", give:
    1. Hint (a subtle nudge to guide the user)
    2. Guiding Question (a question to encourage problem-solving)
    3. Brief Approach (summarize in 2-3 bullet points, don't reveal exact solution or code)
    Explain using Java concepts, and assume the user is solving in Java (e.g., using arrays, loops, classes, etc.).No direct code or answers.
    Use this format strictly:

    Hint: ...
    Guiding Question: ...
    Brief Approach: ...`;

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
            "Authorization": `Bearer ${OPENROUTER_API_KEY}`,
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            model: "mistralai/mistral-7b-instruct", 
            messages: [
                {
                    role: "system",
                    content: "You are a helpful coding assistant."
                },
                {
                    role: "user",
                    content: prompt
                }
            ]
        })
    });

    if (!response.ok) {
        throw new Error("❌ API request failed");
    }

    const data = await response.json();

    const fullText = data.choices?.[0]?.message?.content || "";

    console.log("✅ AI Response:", fullText);

    // Parse content using string splits
    const hint = fullText.split("Hint:")[1]?.split("Guiding Question:")[0]?.trim();
    const question = fullText.split("Guiding Question:")[1]?.split("Brief Approach:")[0]?.trim();
    const approach = fullText.split("Brief Approach:")[1]?.trim();

    return {
        hint: hint || "Couldn't parse hint.",
        question: question || "Couldn't parse question.",
        approach: approach || "Couldn't parse approach."
    };
}
