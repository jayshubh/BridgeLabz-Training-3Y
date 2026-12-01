const apiUrl = "http://localhost:3003/tasks";

function loadTasks() {
  const filter = $("#filter").val();
  $.ajax({
    url: apiUrl,
    method: "GET",
    data: filter ? Object.fromEntries(new URLSearchParams(filter)) : {},
  }).done((tasks) => {
    $("#taskList").empty();

    if (tasks.length === 0) {
      $("#taskList").html("<p>No tasks found.</p>");
      return;
    }

    tasks.forEach((task) => {
      const item = $(`
        <div class="task">
          <input type="checkbox" ${task.completed ? "checked" : ""}>
          <strong>${task.title}</strong>
          <span> — ${task.priority} priority</span>
        </div>
      `);

      item.find("input").on("change", function () {
        const checkbox = this;
        const previousValue = task.completed;

        $.ajax({
          url: `${apiUrl}/${task.id}`,
          method: "PATCH",
          contentType: "application/json",
          data: JSON.stringify({ completed: !previousValue }),
        }).fail(() => {
          checkbox.checked = previousValue;
          alert("Unable to update task.");
        });
      });

      $("#taskList").append(item);
    });
  });
}

$("#filter").on("change", loadTasks);
loadTasks();
