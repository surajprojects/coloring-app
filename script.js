function circleSvg(color = "#fff", border = "#000") {
    const SVG_NS = "http://www.w3.org/2000/svg";

    const circleSvg = document.createElementNS(SVG_NS, "svg");
    circleSvg.setAttribute("width", "100%");
    circleSvg.setAttribute("height", "100%");
    circleSvg.setAttribute("viewBox", "0 0 24 24");
    circleSvg.setAttribute("fill", "none");
    circleSvg.setAttribute("xmlns", SVG_NS);

    const circle = document.createElementNS(SVG_NS, "circle");
    circle.setAttribute("cx", "12");
    circle.setAttribute("cy", "12");
    circle.setAttribute("r", "4");
    circle.setAttribute("stroke", border);
    circle.setAttribute("stroke-width", "0.02");
    circle.setAttribute("fill", color);

    circleSvg.appendChild(circle);

    return circleSvg;
};

const customColor = document.querySelector("#customColor");
const drawingImageWrapper = document.querySelector("#drawingImageWrapper");

let currentColor = "#fff";
let currentDrawing = circleSvg();

drawingImageWrapper.append(currentDrawing);

currentDrawing.addEventListener("click", (evt) => {
    currentColor = customColor.value;

    if (evt.target.tagName === "circle") {
        evt.target.attributes.fill.value = currentColor;
    }
})

