const DIM_HEIGHT = 16;
const DIM_WIDTH = 16;
const MAX_HEIGHT = 100;
const MAX_WIDTH = 100;
const MIN_HEIGHT = 0;
const MIN_WIDTH = 0;

const container = document.querySelector("#container");

const gridDimButton = document.querySelector("#grid-dimensions-button");
gridDimButton.addEventListener("click", () => {
    let newHeight = prompt("Enter new height (Max: 100)");
    let newWidth = prompt("Enter new width (Max: 100)");

    if((newHeight > MIN_HEIGHT && newHeight <= MAX_HEIGHT)
         && (newWidth > MIN_WIDTH && newWidth <= MAX_WIDTH)){
        createNewGrid(newHeight, newWidth);
    }
});

function createNewGrid(height, width){

    container.textContent = "";

    for(let i = 0; i < height; i++){
        let rowDiv = document.createElement("div");
        rowDiv.classList.add("flex-row-container");
        rowDiv.style.height = `${960 / height}px`;

        for(let j = 0; j < width; j++){
            let squareDiv = document.createElement("div");
            squareDiv.classList.add("square");
            squareDiv.style.height = `${960 / height}px`;
            squareDiv.style.width = `${960 / width}px`;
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

                const bgColorExists = squareDiv.style.backgroundColor === "";
                squareDiv.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;

                if(bgColorExists){
                    squareDiv.style.opacity = 0.1;
                }else{
                    const curOpacity = +squareDiv.style.opacity;
                    if(curOpacity < 1){
                        squareDiv.style.opacity = curOpacity + 0.1;
                    }
                }
            });
        });
    }
}

createNewGrid(DIM_HEIGHT, DIM_WIDTH);

