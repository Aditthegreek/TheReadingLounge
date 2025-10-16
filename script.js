    // NOTE: For a real-world application, NEVER expose your API key
// in client-side (front-end) JavaScript. This is for demonstration.
// You should use a simple server (e.g., Node.js/Express) to handle the API call securely.
const GEMINI_API_KEY = "YOUR_GEMINI_API_KEY_HERE"; 

document.getElementById('corruptButton').addEventListener('click', async () => {
    const story = document.getElementById('story').value;
    const charA = document.getElementById('charA').value;
    const charB = document.getElementById('charB').value;
    const setting = document.getElementById('setting').value;
    const outputElement = document.getElementById('storyOutput');

    // Basic input validation
    if (!charA || !charB || !setting) {
        outputElement.textContent = "Error: Please fill in all the corruption variables.";
        return;
    }

    outputElement.textContent = "-- Corrupting classic literature... (Please wait) --";

    // --- 1. Construct the Creative Prompt ---
    const prompt = `You are a satirical storyteller specializing in technology and literature mashups. 
    Rewrite a 200-word dramatic summary of the famous ${story} scene. 
    In this version, the main protagonist A is now ${charA}, and protagonist B is now ${charB}. 
    The setting is ${setting}. The rewritten story must be hilarious and blend both modern tech and classic themes.`;

    // --- 2. Call the Gemini API ---
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`;

    try {
        const response = await fetch(apiUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                contents: [{ role: "user", parts: [{ text: prompt }] }],
                config: {
                    // Adjust temperature for more creative/random results
                    temperature: 0.9 
                }
            })
        });

        const data = await response.json();
        
        // --- 3. Extract and Display the Result ---
        const rewrittenStory = data.candidates[0].content.parts[0].text;
        outputElement.textContent = rewrittenStory;

    } catch (error) {
        console.error("API Call Failed:", error);
        outputElement.textContent = `Error: Could not connect to the Rewrite Engine. Check your console for details.`;
    }
});