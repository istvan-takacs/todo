import "./style.css";
import ProjectManager from "./modules/projectmanager.js";
import { renderSidebar, renderTodos } from "./dom/dom.js";
import { loadFromStorage } from "./dom/utils.js";
import { initTheme } from "./dom/theme.js";

initTheme();
const manager = loadFromStorage() || ProjectManager.initDefault();

const lastActive = manager.getProjectByName(localStorage.getItem("activeProjectName"))
    || manager.projectArray[0];

renderSidebar(manager, lastActive.name);
renderTodos(lastActive, manager);
