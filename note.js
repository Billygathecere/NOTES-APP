// NOTES FUNCTIONALITY

// Gets the notes list container for saving/loading
const notescontainer = document.getElementById("notes-list");

// Gets the input sections
let notescontent = document.getElementById("notes-content");

// Gets the title section
let notestitle = document.getElementById("notes-title");

// Get the add button

let addbtn = document.querySelector(".add-btn");

const savedata = () => {
    localStorage.setItem("data", notescontainer.innerHTML);
}

addbtn.addEventListener("click", () => {
    // we use ".value" with input and textarea
    if (notestitle.value === "" || notescontent.value === "") {
        alert("Please input some text");
    } else {

        let noteInput = {
            id: Date.now(),
            title: notestitle.value,
            content: notescontent.value
        }
        let note = document.createElement("div");
        note.classList.add("notes"); // Use the same class as the input note for styling
        note.innerHTML = `
            <div class="notes-header">
                <h3>${notestitle.value}</h3>

            </div>
            <div class="notes-body">
                <p>${notescontent.value}</p>
                <button class="delete-btn">Delete</button>
            </div>

        `;
        notescontainer.appendChild(note);
        
        };

        
        // Clear input fields
        notestitle.value = "";
        notescontent.value = "";
        
        savedata();
});

notescontainer.addEventListener("click", (event) => {
    if (event.target.classList.contains("delete-btn")) {
        // Find the parent .notes div and remove it
        const noteElement = event.target.closest(".notes");
        if (noteElement) {
            noteElement.remove();
            savedata();
        }
    }
});


const loaddata = () => {
    const savedData = localStorage.getItem("data");
    if (savedData) {
        notescontainer.innerHTML = savedData;
    }
}

loaddata();