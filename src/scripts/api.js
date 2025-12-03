// src/scripts/api.js
export async function fetchStoryFromAI(prompt) {
    const response = await fetch("/api/generate-story", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt })
    });

    const data = await response.json();
    return data.story;
}
