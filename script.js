// ==========================
// QR SMART NOTES
// MAIN SCRIPT
// ==========================

// ---------- DARK MODE ----------

const darkButton = document.getElementById("darkMode");

if(darkButton){

    if(localStorage.getItem("theme") === "dark"){

        document.body.classList.add("dark");

    }

    darkButton.onclick = function(){

        document.body.classList.toggle("dark");

        if(document.body.classList.contains("dark")){

            localStorage.setItem("theme","dark");

        }else{

            localStorage.setItem("theme","light");

        }

    }

}

// ---------- USER ----------

function getCurrentUser(){

    return JSON.parse(localStorage.getItem("currentUser"));

}

function logout(){

    localStorage.removeItem("currentUser");

    window.location="login.html";

}

// ---------- NOTES ----------

function getNotes(){

    return JSON.parse(localStorage.getItem("notes")) || [];

}

function saveNotes(notes){

    localStorage.setItem("notes",JSON.stringify(notes));

}

// ---------- CREATE NOTE ----------

function addNote(title,subject,content){

    let notes=getNotes();

    notes.push({

        id:Date.now(),

        title:title,

        subject:subject,

        content:content,

        favourite:false,

        created:new Date().toLocaleDateString()

    });

    saveNotes(notes);

}

// ---------- DELETE ----------

function deleteNote(id){

    let notes=getNotes();

    notes=notes.filter(note=>note.id!=id);

    saveNotes(notes);

    location.reload();

}

// ---------- FAVOURITE ----------

function favouriteNote(id){

    let notes=getNotes();

    notes.forEach(note=>{

        if(note.id==id){

            note.favourite=!note.favourite;

        }

    });

    saveNotes(notes);

    location.reload();

}

// ---------- SEARCH ----------

function searchNotes(keyword){

    let notes=getNotes();

    keyword=keyword.toLowerCase();

    return notes.filter(note=>

        note.title.toLowerCase().includes(keyword)

        ||

        note.subject.toLowerCase().includes(keyword)

        ||

        note.content.toLowerCase().includes(keyword)

    );

}

// ---------- STATISTICS ----------

function totalNotes(){

    return getNotes().length;

}

function totalFavourite(){

    let notes=getNotes();

    return notes.filter(n=>n.favourite).length;

}

// ---------- DASHBOARD ----------

function dashboardStats(){

    let noteBox=document.getElementById("totalNotes");

    let favBox=document.getElementById("totalFavourite");

    if(noteBox){

        noteBox.innerHTML=totalNotes();

    }

    if(favBox){

        favBox.innerHTML=totalFavourite();

    }

}

dashboardStats();

// ---------- WELCOME ----------

let welcome=document.getElementById("welcomeUser");

if(welcome){

    let user=getCurrentUser();

    if(user){

        welcome.innerHTML="Welcome, "+user.name+" 👋";

    }

}