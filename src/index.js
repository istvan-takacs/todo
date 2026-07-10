import "./style.css";
import ProjectManager from "./modules/projectmanager.js";
import { renderSidebar, renderTodos } from "./dom.js";
import { loadFromStorage } from "./utils.js";


const manager = loadFromStorage() || ProjectManager.initDefault();

const lastActive = manager.getProjectByName(localStorage.getItem("activeProjectName"))
    || manager.projectArray[0];

renderSidebar(manager, lastActive.name);
renderTodos(lastActive, manager);

//add delete completed todos button
// Toggle to sort by priority or date of todos