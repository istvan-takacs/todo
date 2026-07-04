import "./style.css";
import ToDo from "./modules/todo.js";
import Project from "./modules/project.js";
import ProjectManager from "./modules/projectmanager.js";
import { renderSidebar, renderTodos } from "./dom.js";


const manager = ProjectManager.initDefault();
const someProject = new Project("Health");
manager.addProject(someProject);
const todo = new ToDo("Buy groceries", "Milk and eggs", "2026-07-05", "high");
manager.getProjectByName("General").addToDo(todo);
const anotherToDo = new ToDo("Go to the gym", "Do some bouldering of V3s when you get there", "2026-07-02", "medium");
manager.getProjectByName("Health").addToDo(anotherToDo);



renderSidebar(manager);
renderTodos(manager.getProjectByName("Health"));



