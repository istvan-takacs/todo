import ToDo from "../modules/todo.js";
import Project from "../modules/project.js";
import ProjectManager from "../modules/projectmanager.js";


export function createElementToParent(name, parentElement) {
    let newElement = document.createElement(name);
    parentElement.appendChild(newElement);
    return newElement
}

export function saveToStorage(manager) {
    localStorage.setItem("todoManager", JSON.stringify(manager));
}

export function loadFromStorage() {
    const data = localStorage.getItem("todoManager");
    if (!data) return null; 

    const parsed = JSON.parse(data);
    const manager = new ProjectManager();

    parsed.projectArray.forEach(projectObject => {
        const project = new Project(projectObject.name);

        projectObject.todoArray.forEach(todoData => {
            const todo = new ToDo(
                todoData.title,
                todoData.desc,
                todoData.dueDate,
                todoData.priority
            );
            todo.completed = todoData.completed;
            project.addToDo(todo);
        });

        manager.addProject(project);
    });

    return manager;
}