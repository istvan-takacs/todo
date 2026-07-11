import ToDo from "../modules/todo.js";
import Project from "../modules/project.js";
import { createElementToParent, saveToStorage } from "./utils.js";
import { format, isBefore, startOfDay } from "date-fns";
import { renderProjectDialog, renderEditDialog, renderToDoDialog } from "./dialogs.js";
import { applyTheme } from "./theme.js";


export function renderSidebar(projectManager, activeName) {
    const sidebar = document.getElementById("sidebar");
    sidebar.innerHTML = "";

    const appTitle = createElementToParent("h1", sidebar);
    appTitle.classList.add("app-title");
    appTitle.textContent = "TOP To-Do";

    projectManager.projectArray.forEach(project => {
        const row = createElementToParent("div", sidebar);
        row.classList.add("project-row");

        const btn = createElementToParent("button", row);
        btn.classList.add("project");
        btn.textContent = project.name;
        if (project.name === activeName) btn.classList.add("active");

        btn.addEventListener("click", () => {
            renderTodos(project, projectManager);
            localStorage.setItem("activeProjectName", project.name);
            sidebar.querySelectorAll(".project").forEach((projectbtn) => projectbtn.classList.remove("active"));
            btn.classList.add("active");
        })

        // the last remaining project cannot be deleted
        if (projectManager.projectArray.length > 1) {
            const deleteBtn = createElementToParent("button", row);
            deleteBtn.classList.add("delete-project");
            deleteBtn.textContent = "×";
            deleteBtn.addEventListener("click", () => {
                if (!confirm(`Delete "${project.name}" and all of its to-dos?`)) return;

                projectManager.removeProject(project);
                saveToStorage(projectManager);

                // render another project's todos if one gets deleted
                if (localStorage.getItem("activeProjectName") === project.name) {
                    const fallback = projectManager.projectArray[0];
                    localStorage.setItem("activeProjectName", fallback.name);
                    renderTodos(fallback, projectManager);
                }
                renderSidebar(projectManager, localStorage.getItem("activeProjectName"));
            });
        }
    });

    // Add new project button
    const newProject = createElementToParent("button", sidebar);
    newProject.classList.add("add-btn");
    newProject.textContent = "Add New Project";
    newProject.addEventListener("click", () => {
        renderProjectDialog(projectManager);
        const dialogWindow = document.getElementById("project-dialog");
        dialogWindow.showModal();
    });

    // Add Dark Mode button
    const themeSwitch = createElementToParent("button", sidebar);
    themeSwitch.classList.add("theme-switch");
    themeSwitch.textContent =
        document.documentElement.dataset.theme === "dark" ? "Light mode" : "Dark mode";
    themeSwitch.addEventListener("click", () => {
        const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
        applyTheme(next);
        localStorage.setItem("theme", next);
        themeSwitch.textContent = next === "dark" ? "Light mode" : "Dark mode";
    })
}

export function renderTodos(project, projectManager) {
    const content = document.getElementById("content");
    content.innerHTML = `
    <div class="content-header">
        <h2 id="project-title"></h2>
        <div class="sort-control">
            <span>Date</span>
            <label class="toggle">
                <input type="checkbox" id="sortToggle" name="sortToggle" />
                <span class="slider"></span>
            </label>
            <span>Priority</span>
        </div>
    </div>`;
    document.getElementById("project-title").textContent = project.name;

    let sortMode = localStorage.getItem("sortMode") || "dueDate";
    const sortToggle = document.getElementById("sortToggle");
    if (sortMode === "priority") {
        sortToggle.checked = true
    } else {
        sortToggle.checked = false
    };

    let todoDisplay = sortMode === "priority"
        ? project.sortToDosByPriority()
        : project.sortToDosByDate();

    sortToggle.addEventListener("change", (e) => {
        localStorage.setItem("sortMode", e.target.checked ? "priority" : "dueDate");
        renderTodos(project, projectManager);
    });
    const todoList = createElementToParent("ul", content);
    todoList.setAttribute("id", "todo-list");

    todoDisplay.forEach(todo => {
        const li = createElementToParent("li", todoList);
        li.classList.add("todo-item", todo.priority);
        if (todo.completed) li.classList.add("completed");

        const checkbox = createElementToParent("input", li);
        checkbox.type = "checkbox";
        checkbox.checked = todo.completed;
        checkbox.addEventListener("click", (e) => {
            e.stopPropagation();
            todo.toggleCompleted();
            li.classList.toggle("completed");
            saveToStorage(projectManager);
        });

        const title = createElementToParent("span", li);
        title.classList.add("todo-title");
        title.textContent = todo.title;

        const date = createElementToParent("span", li);
        date.classList.add("todo-date");
        date.textContent = format(new Date(todo.dueDate), "dd MMM yyyy");
        if (isBefore(new Date(todo.dueDate), startOfDay(new Date()))) {
            date.classList.add("overdue");
        }
        const details = createElementToParent("div", li);
        details.classList.add("todo-details", "hidden");
        const desc = createElementToParent("p", details);
        desc.classList.add("desc");
        desc.textContent = todo.desc;

        li.addEventListener("click", () => {
            details.classList.toggle("hidden");
        });

        const editBtn = createElementToParent("button", details);
        editBtn.textContent = "Edit";
        editBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            renderEditDialog(todo, project, projectManager);
        });

        const deleteBtn = createElementToParent("button", details);
        deleteBtn.textContent = "Delete";
        deleteBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            project.removeFromToDo(todo);
            saveToStorage(projectManager);
            renderTodos(project, projectManager);
        });
    });

    if (project.todoArray.length === 0) {
        const emptyState = createElementToParent("p", content);
        emptyState.classList.add("empty-state");
        emptyState.textContent = "Nothing here yet.";
    }

    // Add new todo button
    const newTodo = document.createElement("button");
    newTodo.classList.add("add-btn");
    newTodo.textContent = "Add To-Do";
    newTodo.addEventListener("click", () => {
        renderToDoDialog(project, projectManager);
        const dialogWindow = document.getElementById("todo-dialog");
        dialogWindow.showModal();
    });
    content.appendChild(newTodo);

    const clearTodo = document.createElement("button");
    clearTodo.classList.add("clear-btn");
    clearTodo.textContent = "Clear completed";
    clearTodo.addEventListener("click", () => {
        project.clearCompleted();
        saveToStorage(projectManager);
        renderTodos(project, projectManager);
    })
    content.appendChild(clearTodo);
}

