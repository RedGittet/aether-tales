import { fetchStoryFromAI } from "./api.js";
import { updateChatBox } from "./ui.js";

document.addEventListener("DOMContentLoaded", () => {
    const userInput = document.getElementById("user-input");
    const startButton = document.getElementById("start-story-button");
    const storyOutput = document.getElementById("story-output");

    let storyData = { idea: "", genre: "", characters: "", tone: "", length: "" };
    let step = -1;

    const questions = [
        "Great! What genre would you like? (Fantasy, sci-fi, romance, horror...)",
        "Nice! Who are the main characters?",
        "What tone should the story have? (dark, funny, epic, wholesome...)",
        "How long do you want the story to be? (short, medium, long)"
    ];

    startButton.addEventListener("click", () => {
        const idea = userInput.value.trim();
        if (!idea) return;

        storyData.idea = idea;
        updateChatBox(`You: ${idea}`, "user");
        userInput.value = "";

        step = 0;
        updateChatBox(`AI: ${questions[0]}`, "ai");
    });

    userInput.addEventListener("keydown", async (e) => {
        if (e.key !== "Enter") return;
        const answer = userInput.value.trim();
        if (!answer) return;

        updateChatBox(`You: ${answer}`, "user");
        userInput.value = "";
        saveAnswer(step, answer);
        step++;

        if (step < questions.length) {
            updateChatBox(`AI: ${questions[step]}`, "ai");
        } else {
            updateChatBox("AI: Generating your story...", "ai");
            const prompt = `
Idea: ${storyData.idea}
Genre: ${storyData.genre}
Characters: ${storyData.characters}
Tone: ${storyData.tone}
Length: ${storyData.length}

Write a detailed, engaging story based on this information.
`;
            const story = await fetchStoryFromAI(prompt);
            updateChatBox(`AI:\n${story}`, "ai");
            storyOutput.textContent = story;
        }
    });

    function saveAnswer(step, answer) {
        if (step === 0) storyData.genre = answer;
        else if (step === 1) storyData.characters = answer;
        else if (step === 2) storyData.tone = answer;
        else if (step === 3) storyData.length = answer;
    }
});
