// List of welcome messages
const messages = [
  "Welcome back. Your garden waited for you.",
  "Nothing here yet. Plant your first thought.",
  "Your thoughts are the seeds of your future.",
  "Karibu nyumbani."
];

// Pick a random message position
const randomIndex = Math.floor(Math.random() * messages.length);

// Find the welcome paragraph on the page
const welcomeParagraph = document.getElementById("welcome");

// Show the chosen message
welcomeParagraph.textContent = messages[randomIndex];

// --- Add a habit ---
// Find the input, button and list on the page
const habitInput = document.getElementById("habit-input");
const addButton = document.getElementById("add-habit");
const habitList = document.getElementById("habit-list");

// All habits live here
const habits = [];

// Today's date as text, like "2026-12-04"
function getToday() {
  return new Date().toLocaleDateString("en-CA");
}

// Draw all habits on the page
function renderHabits() {
  // Clear the list first
  habitList.innerHTML = "";

  // Go through each habit
  habits.forEach(function (habit) {
    const item = document.createElement("li");

    // Checkbox
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    // Tick it if today is already in the done dates
    checkbox.checked = habit.doneDates.includes(getToday());

    // When the checkbox changes
    checkbox.addEventListener("change", function () {
      const today = getToday();

      if (!habit.doneDates.includes(today)) {
        // Not done yet, so add today
        habit.doneDates.push(today);
      } else {
        // Already done, so remove today
        habit.doneDates = habit.doneDates.filter(function (date) {
          return date !== today;
        });
      }

      // Redraw so the page matches the data
      renderHabits();
    });

    // Habit name
    const label = document.createElement("span");
    label.textContent = " " + habit.name;

    // Put checkbox and name in the list item, then add it to the list
    item.appendChild(checkbox);
    item.appendChild(label);
    habitList.appendChild(item);
  });
}

// When the Add button is clicked
addButton.addEventListener("click", function () {
  const habitName = habitInput.value.trim();

  // Stop if nothing was typed
  if (habitName === "") {
    return;
  }

  // Create the habit and store it
  habits.push({ id: Date.now(), name: habitName, doneDates: [] });

  habitInput.value = "";

  // Draw the updated list
  renderHabits();
});
