let DIM_HEIGHT = 16;
let DIM_WIDTH = 16;

const container = document.querySelector("#container");

const gridDimButton = document.querySelector("#grid-dimensions-button");
gridDimButton.addEventListener("click", () => {
    let newHeight = prompt("Enter new height (Max: 100)");
    let newWidth = prompt("Enter new width (Max: 100)");

    if((newHeight > 0 && newHeight <= 100)
         && (newWidth > 0 && newWidth <= 100)){
        createNewGrid(newHeight, newWidth);
    }
});

function createNewGrid(height, width){

    container.textContent = "";

    for(let i = 0; i < height; i++){
        let rowDiv = document.createElement("div");
        rowDiv.classList.add("flex-row-container");

        for(let j = 0; j < width; j++){
            let squareDiv = document.createElement("div");
            squareDiv.classList.add("square");
            rowDiv.appendChild(squareDiv);
        }

        container.appendChild(rowDiv);
    }
    
    addHoveringEffect();
}

function addHoveringEffect(){
    const squareDivList = document.querySelectorAll(".square");

    if(squareDivList.length){
        squareDivList.forEach((squareDiv) => {
            squareDiv.addEventListener("mouseenter", () => {
                const r = Math.floor(Math.random() * 255) + 1;
                const g = Math.floor(Math.random() * 255) + 1;
                const b = Math.floor(Math.random() * 255) + 1;

                squareDiv.setAttribute("style", `background-color: rgb(${r}, ${g}, ${b});`);
            });
        });
    }
}

createNewGrid(DIM_HEIGHT, DIM_WIDTH);

