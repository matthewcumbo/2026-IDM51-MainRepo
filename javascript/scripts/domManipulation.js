function changeTitleColor(){
    document.getElementById("pageTitle").classList.add("blue");
    document.getElementById("pageTitle").classList.remove("red");
}

function changeToBold(){
    document.getElementById("paragraph2").classList.add("bold");
}

function changeContent(){
    document.getElementById("paragraph1").innerHTML = "This content has been changed!";
}