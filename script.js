// Grab the elements we need from the DOM
const promptInput = document.getElementById("promptInput");
const submitBtn = document.getElementById("submitBtn");
const errorMsg = document.getElementById("errorMsg");
const outputSection = document.getElementById("outputSection");
const outputText = document.getElementById("outputText");

// Function to handle the submit action
function handleSubmit() {
  const promptValue = promptInput.value.trim(); // trim removes extra spaces

  // Basic input validation: don't allow empty prompts
  if (promptValue === "") {
    errorMsg.textContent = "Please enter a prompt before submitting.";
    outputSection.classList.add("hidden");
    return;
  }

  // Clear any previous error
  errorMsg.textContent = "";

  // Display the entered prompt
  outputText.textContent = promptValue;
  outputSection.classList.remove("hidden");
}

// Listen for button click
submitBtn.addEventListener("click", handleSubmit);

// Bonus: allow pressing Enter (without Shift) to submit
promptInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    handleSubmit();
  }
});
