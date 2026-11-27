const API_URL = "http://localhost:3003/tasks";

function loadTasks() {
  const filter = $("#filter").val();
  let query = {};

  // Build query parameters according to the selected dropdown option.
  if (filter === "completed") {
    query.completed = true;
  } else if (filter !== "all") {
    query.priority = filter;
  }

  $("#message").text("Loading tasks...");
  $("#taskList").empty();

  $.ajax({
    url: API_URL,
    method: "GET",
    data: query,
    dataType: "json"
  })
  .done(function (tasks) {
    $("#taskList").empty();

    if (tasks.length === 0) {
      $("#message").text("No tasks found.");
      return;
    }

    $("#message").text("");
    tasks.forEach(function (task) {
      const item = $("<li>");
      const checkbox = $("<input>", {
        type: "checkbox",
        checked: task.completed,
        "aria-label": "Mark " + task.title + " as completed"
      });
      const title = $("<span>").addClass("task-title").text(task.title);
      if (task.completed) title.addClass("done");
      const priority = $("<span>").addClass("priority").text(task.priority + " priority");

      checkbox.on("change", function () {
        updateTask(task, checkbox, title);
      });

      item.append(checkbox, title, priority);
      $("#taskList").append(item);
    });
  })
  .fail(function () {
    $("#message").text("Unable to load tasks. Check that JSON Server is running.");
  });
}

function updateTask(task, checkbox, title) {
  const previousValue = task.completed;
  const newValue = checkbox.is(":checked");

  // Update the visible task immediately.
  task.completed = newValue;
  title.toggleClass("done", newValue);
  checkbox.prop("disabled", true);

  $.ajax({
    url: API_URL + "/" + task.id,
    method: "PATCH",
    contentType: "application/json",
    data: JSON.stringify({ completed: newValue })
  })
  .fail(function () {
    task.completed = previousValue;
    checkbox.prop("checked", previousValue);
    title.toggleClass("done", previousValue);
    $("#message").text("Could not update task. Please try again.");
  })
  .always(function () {
    checkbox.prop("disabled", false);
  });
}

$("#filter").on("change", loadTasks);
loadTasks();
