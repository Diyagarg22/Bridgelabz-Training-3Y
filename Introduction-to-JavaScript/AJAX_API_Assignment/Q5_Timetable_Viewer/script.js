const API_URL = "http://localhost:3005/timetable";
const daySelect = document.getElementById("daySelect");
const timetable = document.getElementById("timetable");
const message = document.getElementById("message");

async function loadTimetable() {
  const selectedDay = daySelect.value;
  message.textContent = "Loading timetable...";
  timetable.replaceChildren();

  try {
    const response = await fetch(`${API_URL}?day=${encodeURIComponent(selectedDay)}`);
    if (!response.ok) throw new Error("Request failed");

    const classes = await response.json();
    if (classes.length === 0) {
      message.textContent = "No classes today.";
      return;
    }

    message.textContent = "";
    classes.forEach(classItem => {
      const card = document.createElement("article");
      card.className = "class-card";
      const subject = document.createElement("h3");
      subject.textContent = classItem.subject;
      const faculty = document.createElement("p");
      faculty.textContent = "Faculty: " + classItem.faculty;
      const time = document.createElement("p");
      time.textContent = "Time: " + classItem.time;
      card.append(subject, faculty, time);
      timetable.append(card);
    });
  } catch (error) {
    message.textContent = "Unable to load timetable. Please check the server.";
  }
}

daySelect.addEventListener("change", loadTimetable);
loadTimetable();
