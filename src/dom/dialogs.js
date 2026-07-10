import ToDo from "../modules/todo.js";
import Project from "../modules/project.js";
import { renderSidebar, renderTodos } from "./dom.js";
import { createElementToParent, saveToStorage } from "./utils.js";
import { isBefore, startOfDay } from "date-fns";

export function renderToDoDialog(project, projectManager) {
    let dialogWindow = document.getElementById("todo-dialog");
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

        <select name="priority" id="priority" required>
            <option value="">--Please choose the priority--</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
        </select>

        <p class="form-error hidden" id="date-error"></p>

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

            if (isBefore(new Date(dueDate), startOfDay(new Date()))) {
                const error = document.getElementById("date-error");
                error.textContent = "The Due Date should be in the future.";
                error.classList.remove("hidden");
                return;
            };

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

export function renderEditDialog(todo, project, projectManager) {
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

export function renderProjectDialog(projectManager) {
    let dialogWindow = document.getElementById("project-dialog");
    if (!dialogWindow) {
        const body = document.querySelector("body");
        dialogWindow = createElementToParent("dialog", body);
        dialogWindow.setAttribute("id", "project-dialog");
        dialogWindow.addEventListener("close", () => {
            dialogWindow.remove();
        });

        const formInDialog = createElementToParent("form", dialogWindow);
        formInDialog.setAttribute("method", "dialog");
        formInDialog.innerHTML = `
        <h2>Add a new Project</h2>

        <label for="name">Name your new Project...</label>
        <input type="text" id="name" name="name" required>

        <p class="form-error hidden" id="project-error"></p>

        <div class="form-buttons">
            <button type="submit" id="project-submit-btn">Add Project</button>
            <button type="button" id="project-cancel-btn">Cancel</button>
        </div>`;

        const submitBtn = document.getElementById("project-submit-btn");
        submitBtn.addEventListener("click", () => {
            const name = document.getElementById("name").value.trim();
            if (!name) return;

            const error = document.getElementById("project-error");
            if (projectManager.projectArray.some(p => p.name.toLowerCase() === name.toLowerCase())) {
                error.textContent = `A project called "${name}" already exists.`;
                error.classList.remove("hidden");
                return;
            }

            const newProject = new Project(name);
            projectManager.addProject(newProject);
            saveToStorage(projectManager);
            renderSidebar(projectManager, localStorage.getItem("activeProjectName"));
            dialogWindow.close();
        })
        const cancelBtn = document.getElementById("project-cancel-btn");
        cancelBtn.addEventListener("click", () => {
            dialogWindow.close();
        })
    };
}

