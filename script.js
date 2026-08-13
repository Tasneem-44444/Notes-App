const notesContainer = document.querySelector(".notes-container");
const createBtn = document.querySelector(".btn");


function showNotes(){
    notesContainer.innerHTML = localStorage.getItem("notes") || "";
}
showNotes();
function updateStorage(){
    localStorage.setItem("notes", notesContainer.innerHTML);
}
createBtn.addEventListener("click", ()=>{
    const inputBox = document.createElement("p");
    inputBox.className= "input-box";
    inputBox.setAttribute("contenteditable", "true");

    const img = document.createElement("img");
    img.src = "images/delete.png";

    inputBox.appendChild(img);
    notesContainer.appendChild(inputBox);

    inputBox.focus();
    updateStorage();
});


notesContainer.addEventListener("click", (e) =>{
    if(e.target && e.target.tagName === "IMG") {
        const note = e.target.closest(".input-box");
        if(note) {
            note.remove();
             updateStorage();
        }
    }
    });
    
notesContainer.addEventListener("input", (e)=> {
   if (e.target.classList?.contains("input-box")) updateStorage();
});
