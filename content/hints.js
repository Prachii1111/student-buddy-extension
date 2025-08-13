    // hints.js

    const hintsData = {
    "two-sum": {
        hint: "Try using a hashmap to store previously seen numbers.",
        question: "Can you reduce the time complexity from O(n²)?",
        approach: "Use a single pass hashmap to check complement."
    },
    "reverse-linked-list": {
        hint: "Think about changing the next pointers while traversing.",
        question: "Can you do this in-place with constant space?",
        approach: "Use 3 pointers: prev, curr, next."
    },
    "simple-array-sum": {
        hint: "Try looping through the array and adding each element.",
        question: "Can you solve it without using any external libraries?",
        approach: "Use a simple `for` loop or `reduce()` to accumulate the sum."
    },    
    "compare-the-triplets": {
        hint: "Compare scores index by index for both players.",
        question: "What happens when they are equal?",
        approach: "Use a loop and compare corresponding elements."
    },
    "FLOW001": {
        hint: "Use simple integer addition for two inputs.",
        question: "Are you reading multiple test cases correctly?",
        approach: "Use a loop to read and add each test case."
    }


    };

    // Hybrid logic  
    async function getHintsForSlug(slug) {
        if (hintsData[slug]) {
            return hintsData[slug];
        }
        // If not found, use AI fallback
    const aiHint = await fetchHintFromAI(slug);
    return aiHint || {
        hint: "No hints available right now.",
        question: "Try breaking down the problem.",
        approach: "Start with brute-force and optimize."
    };
    }
