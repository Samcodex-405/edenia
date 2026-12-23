// ----- Welcome message -----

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

// ----- Habits -----

// Find the input, button and list on the page
const habitInput = document.getElementById("habit-input");
const addButton = document.getElementById("add-habit");
const habitList = document.getElementById("habit-list");

// Name used to store habits in the browser
const STORAGE_KEY = "edenia-habits";

// Save habits to the browser
function saveHabits() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(habits));
}

// Load habits from the browser
function loadHabits() {
  const saved = localStorage.getItem(STORAGE_KEY);

  // First visit: nothing saved yet
  if (saved === null) {
    return [];
  }

  // Turn the saved text back into an array
  return JSON.parse(saved);
}

// All habits live here, loaded from the browser
const habits = loadHabits();

// Turn any date into text, like "2026-12-04"
function formatDate(date) {
  return date.toLocaleDateString("en-CA");
}

// Today's date as text
function getToday() {
  return formatDate(new Date());
}

// Count how many days in a row a habit has been done
function getStreak(habit) {
  let streak = 0;
  const day = new Date();

  // If today isn't ticked yet, start from yesterday
  if (!habit.doneDates.includes(formatDate(day))) {
    day.setDate(day.getDate() - 1);
  }

  // Keep going back while the day is in the done dates
  while (habit.doneDates.includes(formatDate(day))) {
    streak++;
    day.setDate(day.getDate() - 1);
  }

  return streak;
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

      // Save the change, then redraw
      saveHabits();
      renderHabits();
    });

    // Habit name
    const label = document.createElement("span");
    label.textContent = " " + habit.name;

    // Streak count (hidden when it is 0)
    const streakLabel = document.createElement("span");
    const streak = getStreak(habit);
    if (streak > 0) {
      streakLabel.textContent = "  🌱 " + streak + (streak === 1 ? " day" : " days");
    }

    // Put everything in the list item, then add it to the list
    item.appendChild(checkbox);
    item.appendChild(label);
    item.appendChild(streakLabel);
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

  // Save, clear the input, then redraw
  saveHabits();
  habitInput.value = "";
  renderHabits();
});

// Show saved habits when the page loads
renderHabits();