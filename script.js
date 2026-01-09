const DIM_HEIGHT = 16;
const DIM_WIDTH = 16;

const container = document.querySelector("#container");

for(let i = 0; i < DIM_HEIGHT; i++){
    let rowDiv = document.createElement("div");
    rowDiv.classList.add("flex-row-container");

    for(let j = 0; j < DIM_WIDTH; j++){
        let squareDiv = document.createElement("div");
        squareDiv.classList.add("square");
        rowDiv.appendChild(squareDiv);
    }

    container.appendChild(rowDiv);
}

const squareDivList = document.querySelectorAll(".square");

if(squareDivList.length){
    squareDivList.forEach((squareDiv) => {
        squareDiv.addEventListener("mouseenter", (e) => {
            squareDiv.setAttribute("style", "background-color: aquamarine;");
        })
    })
}