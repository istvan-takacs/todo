import ToDo from "./modules/todo.js";
import Project from "./modules/project.js";
import { createElementToParent, saveToStorage } from "./utils.js";
import { format } from "date-fns";


export function renderSidebar(projectManager, activeName) {
    const sidebar = document.getElementById("sidebar");
    sidebar.innerHTML = "";

    projectManager.projectArray.forEach(project => {
        const btn = document.createElement("button");
        btn.classList.add("project");
        btn.textContent = project.name;
        if (project.name === activeName) btn.classList.add("active");
        sidebar.appendChild(btn);

        btn.addEventListener("click", () => {
            renderTodos(project, projectManager);
            localStorage.setItem("activeProjectName", project.name);
            sidebar.querySelectorAll(".project").forEach((projectbtn) => projectbtn.classList.remove("active"));
            btn.classList.add("active");
        })
    });

    // Add new project button
    const newProject = document.createElement("button");
    newProject.classList.add("add-btn");
    newProject.textContent = "Add New Project";
    newProject.addEventListener("click", () => {
        renderDialogProject(projectManager);
        const dialogWindow = document.getElementById("project-dialog");
        dialogWindow.showModal();
    });
    sidebar.appendChild(newProject);
}

export function renderTodos(project, projectManager) {
    const content = document.getElementById("content");
    content.innerHTML = `
    <label class="toggle">
        <input type="checkbox" id="sortToggle" name="sortToggle" />
        <span class="slider"></span>
        </label>`;

    let sortMode = localStorage.getItem("sortMode") || "dueDate";
    const sortToggle = document.getElementById("sortToggle");
    if (sortMode === "priority") {
        sortToggle.checked = true
    } else {
        sortToggle.checked = false};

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

    // Add new todo button
    const newTodo = document.createElement("button");
    newTodo.classList.add("add-btn");
    newTodo.textContent = "Add To-Do";
    newTodo.addEventListener("click", () => {
        renderDialogModal(project, projectManager);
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

function renderDialogModal(project, projectManager) {
    let dialogWindow  = document.getElementById("todo-dialog");
    if (!dialogWindow) {
        const body = document.querySelector("body");
        dialogWindow = createElementToParent("dialog", body);
        dialogWindow.setAttribute("id", "todo-dialog");
        dialogWindow.addEventListener("close", () => {
                dialogWindow.remove();  // clean up after itself
            });

        const formInDialog = createElementToParent("form", dialogWindow);
        formInDialog.setAttribute("method", "dialog");
        formInDialog.innerHTML = `
        <h2>Add a To-Do</h2>

        <label for="title">Title</label>
        <input type="text" id="title" name="title" required>

        <label for="desc">Description</label>
        <input type="text" id="desc" name="desc">

        <label for="due-date">Due Date</label>
        <input type="date" id="due-date" name="due-date" required>

        <select name="priority" id="priority">
            <option value="">--Please choose the priority--</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
        </select>

        <div class="form-buttons">
            <button type="submit" id="todo-submit-btn">Add To-Do</button>
            <button type="button" id="todo-cancel-btn">Cancel</button>
        </div>`;

        const submitBtn = document.getElementById("todo-submit-btn");
        submitBtn.addEventListener("click", () => {
            const title = document.getElementById("title").value.trim();
            const desc = document.getElementById("desc").value.trim();
            const dueDate = document.getElementById("due-date").value;
            const priority = document.getElementById("priority").value;

            if (!title || !dueDate || !priority) return;

            const newToDo = new ToDo(title, desc, dueDate, priority);
            project.addToDo(newToDo);
            saveToStorage(projectManager);
            renderTodos(project, projectManager);
            dialogWindow.close();
            })
        const cancelBtn = document.getElementById("todo-cancel-btn");
        cancelBtn.addEventListener("click", () => {
            dialogWindow.close();
        })
    };
}

function renderEditDialog(todo, project, projectManager) {
    const body = document.querySelector("body");
    const dialogWindow = createElementToParent("dialog", body);
    dialogWindow.addEventListener("close", () => dialogWindow.remove());

    const formInDialog = createElementToParent("form", dialogWindow);
    formInDialog.setAttribute("method", "dialog");
    formInDialog.innerHTML = `
    <h2>Edit To-Do</h2>

    <label for="edit-title">Title</label>
    <input type="text" id="edit-title" name="title" required>

    <label for="edit-desc">Description</label>
    <input type="text" id="edit-desc" name="desc">

    <label for="edit-due-date">Due Date</label>
    <input type="date" id="edit-due-date" name="due-date" required>

    <select name="priority" id="edit-priority">
        <option value="high">High</option>
        <option value="medium">Medium</option>
        <option value="low">Low</option>
    </select>

    <div class="form-buttons">
        <button type="submit" id="edit-submit-btn">Save</button>
        <button type="button" id="edit-cancel-btn">Cancel</button>
    </div>`;

    document.getElementById("edit-title").value = todo.title;
    document.getElementById("edit-desc").value = todo.desc;
    document.getElementById("edit-due-date").value = todo.dueDate;
    document.getElementById("edit-priority").value = todo.priority;

    document.getElementById("edit-submit-btn").addEventListener("click", () => {
        const title = document.getElementById("edit-title").value.trim();
        const desc = document.getElementById("edit-desc").value.trim();
        const dueDate = document.getElementById("edit-due-date").value;
        const priority = document.getElementById("edit-priority").value;

        if (!title || !dueDate || !priority) return;

        todo.title = title;
        todo.desc = desc;
        todo.dueDate = dueDate;
        todo.priority = priority;

        saveToStorage(projectManager);
        renderTodos(project, projectManager);
        dialogWindow.close();
    });

    document.getElementById("edit-cancel-btn").addEventListener("click", () => {
        dialogWindow.close();
    });

    dialogWindow.showModal();
}

function renderDialogProject(projectManager) {
    let dialogWindow  = document.getElementById("project-dialog");
    if (!dialogWindow) {
        const body = document.querySelector("body");
        dialogWindow = createElementToParent("dialog", body);
        dialogWindow.setAttribute("id", "project-dialog");
        dialogWindow.addEventListener("close", () => {
                dialogWindow.remove();  // clean up after itself
            });

        const formInDialog = createElementToParent("form", dialogWindow);
        formInDialog.setAttribute("method", "dialog");
        formInDialog.innerHTML = `
        <h2>Add a new Project</h2>

        <label for="name">Name your new Project...</label>
        <input type="text" id="name" name="name" required>

        <div class="form-buttons">
            <button type="submit" id="project-submit-btn">Add Project</button>
            <button type="button" id="project-cancel-btn">Cancel</button>
        </div>`;

        const submitBtn = document.getElementById("project-submit-btn");
        submitBtn.addEventListener("click", () => {
            const name = document.getElementById("name").value.trim();
            if (!name) return;

            const newProject = new Project(name);
            projectManager.addProject(newProject);
            saveToStorage(projectManager);
            renderSidebar(projectManager);
            dialogWindow.close();
            })
        const cancelBtn = document.getElementById("project-cancel-btn");
        cancelBtn.addEventListener("click", () => {
            dialogWindow.close();
        })
    };
}

