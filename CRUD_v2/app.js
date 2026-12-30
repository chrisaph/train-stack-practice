/* ALGORITHM:
Initialize and declare values

Make function for reading
  Get the stored items
  Put all items in a list

Make function for adding
addEventListener "click"
  get UserInput
  add user input to list
  
Make function for deleting
addEventListener "click"
  find item to Delete
  delete when pressing button

Make function for updating
addEventListener "click"
  Once edit is clicked, open prompt pop up 
  Show note and edit note
  Press OK to edit or cancel

*/

const notes = [
    { id: 1, name: "Here is my sample note" },
    { id: 2, name: "Here is my other sample note" },
  ];
let nextNoteID = 3;

//READING

function showNotes() {
      const list = document.querySelector("#note-list");
      list.innerHTML = "";
      for (const note of notes) {
        const item = document.createElement("li");
        item.textContent = note.name;
        list.append(item);
        
//DELETE: Pattern: a button for each 
// item that finds its position, then removes it.
      
      const button = document.createElement("button");
        button.textContent = "Delete";
        button.addEventListener("click", () => {
        const position = notes.findIndex((n) => n.id
        === note.id);
        notes.splice(position, 1);
        document.querySelector("#note-status").textContent = "Note deleted";
        showNotes();
        });
      item.append(button);

  /* UPDATE/EDIT: Pattern: 
  a button that asks for a new value, 
  checks it, then changes the object.*/
    const editBtn = document.createElement("button");
      editBtn.textContent = "Edit";
      editBtn.addEventListener("click", () => {
    
    const answer = prompt("Edit Note:", note.name);
      if (answer === null || answer.trim() === "") return;
      note.name = answer.trim();
      document.querySelector("#note-status").textContent = "Note edited";
      showNotes();
      });
      item.append(editBtn);
      }
  }
showNotes();
console.log(notes.length);
console.log(notes[0].name);

//ADD: Pattern: on click, read a text box, push a new object,
//then reset the box
const noteBox = document.querySelector("#note-title");

document.querySelector("#save-note").addEventListener("click", () => {
const note = noteBox.value.trim();
  if (note === "") {
    document.querySelector("#note-status").textContent = "Please enter a note.";
    return;
    }
  else
    notes.push({ id: nextNoteID, name: note });
    nextNoteID++;
    noteBox.value = "";
    document.querySelector("#note-status").textContent = "Note saved";
  showNotes();
  });

