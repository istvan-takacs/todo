export function createElementToParent(name, parentElement) {
    let newElement = document.createElement(name);
    parentElement.appendChild(newElement);
    return newElement
}