import ToDo from "./modules/todo.js";
import Project from "./modules/project.js";
import ProjectManager from "./modules/projectmanager.js";

export function renderSidebar(projectManager) {
    const sidebar = document.getElementById("sidebar");

    projectManager.projectArray.forEach(project => {
        const btn = document.createElement("button");
        btn.classList.add("project");
        btn.textContent = project.name;
        sidebar.appendChild(btn);
    });
}

export function renderTodos(project) {
    const content = document.getElementById("content");
    const todoList = document.getElementById("todo-list");
    let todoContent;

    project.todoArray.forEach(todo => {
        todoContent += `<li class="todo-item ${todo.priority}">
                <input type="checkbox">
                <span class="todo-title">${todo.title}</span>
                <span class="todo-date">${todo.dueDate}</span>
                <span class="todo-desc">${todo.desc}</span>
            </li>`;
        
    })
    todoList.innerHTML = todoContent;
}