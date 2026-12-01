const apiUrl = "http://localhost:3005/timetable";
const daySelect = document.getElementById("day");
const timetableContainer = document.getElementById("timetable");

async function loadTimetable() {
  timetableContainer.textContent = "Loading...";

  try {
    const response = await fetch(`${apiUrl}?day=${daySelect.value}`);
    if (!response.ok) throw new Error("Request failed");

    const classes = await response.json();
    timetableContainer.innerHTML = "";

    if (classes.length === 0) {
      timetableContainer.textContent = "No classes today.";
      return;
    }

    classes.forEach((item) => {
      const row = document.createElement("div");
      row.className = "class-row";
      row.innerHTML = `
        <strong>${item.subject}</strong><br>
        Faculty: ${item.faculty}<br>
        Time: ${item.time}
      `;
      timetableContainer.appendChild(row);
    });
  } catch (error) {
    timetableContainer.textContent = "Unable to load timetable.";
  }
}

daySelect.addEventListener("change", loadTimetable);
loadTimetable();
