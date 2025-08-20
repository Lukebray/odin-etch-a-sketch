function addGrid(num) {
    var r = document.querySelector(':root');
    r.style.setProperty('--grid-num', num)
    var rs = getComputedStyle(r);

    let divContainer = document.getElementById("container");
    if (divContainer.hasChildNodes()) {
        while (divContainer.hasChildNodes()) {
            divContainer.removeChild(divContainer.firstChild);
        }
    }
    for (let i = 0; i < num * num; i++) {
        // create a new div element
        const newDiv = document.createElement("div");
        newDiv.className = "grid-square";
        newDiv.id = "square-" + i
        newDiv.style.backgroundColor = "white";
        newDiv.onmouseenter = handleMouseover;

        // add the newly created element and its content into the DOM
        const containerDiv = document.getElementById("container");
        // document.body.insertBefore(newDiv, currentDiv);
        containerDiv.append(newDiv);
    }
}

function handleMouseover(e) {
    e.target.style.backgroundColor = "red";
}

function handleClick() {
    let num = prompt("Enter the grid size: ");
    while (num > 100) {
        num = prompt("Number too big. Enter the grid size: ");
    }
    addGrid(num);
}


