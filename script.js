
// Get HTML elements
const roleInput = document.getElementById("role");
const taskInput = document.getElementById("task");
const contextInput = document.getElementById("context");
const constraintsInput = document.getElementById("constraints");
const formatInput = document.getElementById("format");

const output = document.getElementById("output");
const message = document.getElementById("message");

const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");
const clearBtn = document.getElementById("clearBtn");


// Generate Prompt Function
generateBtn.addEventListener("click", function () {

    // Get user input
    const role = roleInput.value.trim();
    const task = taskInput.value.trim();
    const context = contextInput.value.trim();
    const constraints = constraintsInput.value.trim();
    const format = formatInput.value;

    // Validate task
    if (!task) {
        message.textContent = "Please enter a task to generate a prompt.";
        taskInput.focus();
        return;
    }

    // Build the prompt
    let prompt = "";

    if (role) {
        prompt += "ROLE:\n" + role + "\n\n";
    }

    prompt += "TASK:\n" + task + "\n\n";

    if (context) {
        prompt += "CONTEXT:\n" + context + "\n\n";
    }

    if (constraints) {
        prompt += "CONSTRAINTS:\n" + constraints + "\n\n";
    }

    if (format) {
        prompt += "OUTPUT FORMAT:\n" + format + "\n\n";
    }

    prompt += "Please provide a clear, accurate, and helpful response.";

    // Display generated prompt
    output.textContent = prompt;

    message.textContent = "Prompt generated successfully!";
});


// Copy Prompt Function
copyBtn.addEventListener("click", async function () {

    const prompt = output.textContent;

    if (
        !prompt ||
        prompt === "Your generated prompt will appear here..."
    ) {
        message.textContent = "Please generate a prompt first.";
        return;
    }

    try {
        await navigator.clipboard.writeText(prompt);
        message.textContent = "Prompt copied successfully!";
    } catch (error) {
        message.textContent =
            "Copy failed. Please use a secure browser connection.";
    }
});


// Clear All Fields Function
clearBtn.addEventListener("click", function () {

    roleInput.value = "";
    taskInput.value = "";
    contextInput.value = "";
    constraintsInput.value = "";
    formatInput.value = "";

    output.textContent =
        "Your generated prompt will appear here...";

    message.textContent = "";

});
