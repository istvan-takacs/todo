import Project from "./project.js";
import ToDo from "./todo.js";

export default class ProjectManager {
    constructor() {
        this.projectArray = []
    }

    addProject(project) {
        this.projectArray.push(project)
    }

    removeProject(project) {
        this.projectArray = this.projectArray.filter(item => item != project)
    }

    getProjectByName(name) {
        return this.projectArray.find((item) => item.name === name)
    }

    static initDefault() {
        const manager = new ProjectManager();
        const generalProject = new Project("General");
        manager.addProject(generalProject);
        return manager; 
    }
}