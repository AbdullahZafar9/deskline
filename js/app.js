(function () {
  var STORAGE_KEY = "deskline.tasks";
  var STATUSES = ["open", "doing", "done"];
  var STATUS_LABEL = { open: "Open", doing: "Doing", done: "Done" };
  var NEXT_STATUS = { open: "doing", doing: "done", done: "open" };

  var form = document.getElementById("task-form");
  var titleInput = document.getElementById("task-title");
  var detailsInput = document.getElementById("task-details");
  var formError = document.getElementById("form-error");
  var list = document.getElementById("task-list");
  var emptyState = document.getElementById("empty-state");
  var boardStatus = document.getElementById("board-status");
  var navToggle = document.querySelector(".nav-toggle");
  var siteNav = document.getElementById("site-nav");
  var filterButtons = document.querySelectorAll(".chip");

  var tasks = loadTasks();
  var filter = "all";

  function loadTasks() {
    try {
      var saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (Array.isArray(saved) && saved.length) return saved;
    } catch (error) {
      /* A bad saved value just starts the board fresh. */
    }
    return [
      {
        id: uid(),
        title: "Sketch the page in one column",
        details: "Phone first. The side rail can wait for a wider screen.",
        status: "done"
      },
      {
        id: uid(),
        title: "Write the week-one README",
        details: "Say how to open the page and what the form does.",
        status: "doing"
      },
      {
        id: uid(),
        title: "Check the board at 375, 768, and 1280",
        details: "Resize the window. The menu, form, and cards should stay usable.",
        status: "open"
      }
    ];
  }

  function uid() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  }

  function save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }

  function setError(message) {
    if (!message) {
      formError.hidden = true;
      formError.textContent = "";
      titleInput.removeAttribute("aria-invalid");
      return;
    }
    formError.hidden = false;
    formError.textContent = message;
    titleInput.setAttribute("aria-invalid", "true");
  }

  function render() {
    var visible = tasks.filter(function (task) {
      return filter === "all" || task.status === filter;
    });

    list.innerHTML = "";
    visible.forEach(function (task) {
      var item = document.createElement("li");
      item.className = "task-card";
      item.dataset.status = task.status;

      var header = document.createElement("header");
      var heading = document.createElement("h3");
      heading.textContent = task.title;
      var badge = document.createElement("span");
      badge.className = "status status-" + task.status;
      badge.textContent = STATUS_LABEL[task.status];
      header.append(heading, badge);

      var copy = document.createElement("p");
      copy.textContent = task.details || "No extra details.";

      var actions = document.createElement("div");
      actions.className = "card-actions";

      var advance = document.createElement("button");
      advance.type = "button";
      advance.textContent = "Move to " + STATUS_LABEL[NEXT_STATUS[task.status]];
      advance.addEventListener("click", function () {
        task.status = NEXT_STATUS[task.status];
        save();
        render();
        announce(task.title + " is now " + STATUS_LABEL[task.status] + ".");
      });

      var remove = document.createElement("button");
      remove.type = "button";
      remove.className = "danger";
      remove.textContent = "Remove";
      remove.addEventListener("click", function () {
        tasks = tasks.filter(function (entry) {
          return entry.id !== task.id;
        });
        save();
        render();
        announce("Removed " + task.title + ".");
      });

      actions.append(advance, remove);
      item.append(header, copy, actions);
      list.append(item);
    });

    emptyState.hidden = visible.length !== 0;
    count("open");
    count("doing");
    count("done");
  }

  function count(status) {
    var total = tasks.filter(function (task) {
      return task.status === status;
    }).length;
    document.getElementById("count-" + status).textContent = String(total);
  }

  function announce(message) {
    boardStatus.textContent = message;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var title = titleInput.value.trim();
    var details = detailsInput.value.trim();

    if (!title) {
      setError("Add a title before saving the task.");
      titleInput.focus();
      return;
    }
    if (title.length > 80) {
      setError("Keep the title under 80 characters.");
      titleInput.focus();
      return;
    }

    tasks.unshift({
      id: uid(),
      title: title,
      details: details,
      status: "open"
    });
    save();
    form.reset();
    setError("");
    if (filter === "done" || filter === "doing") {
      filter = "all";
      filterButtons.forEach(function (button) {
        button.classList.toggle("is-active", button.dataset.filter === "all");
      });
    }
    render();
    announce("Added " + title + ".");
    titleInput.focus();
  });

  titleInput.addEventListener("input", function () {
    if (titleInput.value.trim()) setError("");
  });

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      filter = button.dataset.filter;
      filterButtons.forEach(function (chip) {
        chip.classList.toggle("is-active", chip === button);
      });
      render();
    });
  });

  var themeToggle = document.getElementById("theme-toggle");

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("deskline.theme", theme);
    themeToggle.setAttribute(
      "aria-label",
      theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
    );
  }

  applyTheme(document.documentElement.getAttribute("data-theme") || "light");

  themeToggle.addEventListener("click", function () {
    var next =
      document.documentElement.getAttribute("data-theme") === "dark"
        ? "light"
        : "dark";
    applyTheme(next);
  });

  navToggle.addEventListener("click", function () {
    var open = siteNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
  });

  siteNav.addEventListener("click", function (event) {
    if (event.target.closest("a")) {
      siteNav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });

  render();
})();
