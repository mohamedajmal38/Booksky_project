let addbtn = document.getElementById("add-btn");
let overlay = document.getElementById("overlay");
let addpop = document.querySelector(".popupbox");
addbtn.addEventListener("click",()=>{
    overlay.style.display = "block";
    addpop.style.display = "block";
});
let cancel = document.getElementById("cancel");
cancel.addEventListener("click",function(event){
    event.preventDefault();
    overlay.style.display = "none";
    addpop.style.display = "none";
});
let container = document.querySelector(".container");
let bookname = document.getElementById("bookname");
let bookauthor = document.getElementById("bookauthor");
let bookdescribe = document.getElementById("describe");
let addbook = document.getElementById("addbook");
addbook.addEventListener("click",function(event){
    event.preventDefault();
    let div = document.createElement("div");
    div.setAttribute("class","book-container");
    div.innerHTML = `<h2>${bookname.value}</h2>
    <h5>${bookauthor.value}</h5>
    <p>${bookdescribe.value}</p>
    <button id="delete" onclick="deleteOf(event)">Delete</button>`;
    container.append(div);
    overlay.style.display = "none";
    addpop.style.display = "none";
});
function deleteOf(event){
    event.target.parentElement.remove();
}