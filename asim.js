// CSS Playground
const htmlCode = document.getElementById('htmlCode');
const cssCode = document.getElementById('cssCode');
const preview = document.getElementById('preview');

function updatePreview() {
    const html = htmlCode.value;
    const css = cssCode.value;
    preview.innerHTML = `<style>${css}</style>${html}`;
}

htmlCode.addEventListener('input', updatePreview);
cssCode.addEventListener('input', updatePreview);
updatePreview();

// Calculator
let calcValue = '0';
const calcDisplay = document.getElementById('calcDisplay');

function appendToCalc(value) {
    if (calcValue === '0' && value !== '.' && !['+', '-', '*', '/'].includes(value)) {
        calcValue = value;
    } else {
        calcValue += value;
    }
    calcDisplay.textContent = calcValue.length > 20 ? calcValue.substring(0, 20) + '...' : calcValue;
}

function calculateResult() {
    try {
        const expression = calcValue.replace(/×/g, '*');
        calcValue = eval(expression).toString();
        calcDisplay.textContent = calcValue.length > 20 ? calcValue.substring(0, 20) + '...' : calcValue;
    } catch (e) {
        calcDisplay.textContent = 'Error';
        calcValue = '0';
    }
}

function clearCalc() {
    calcValue = '0';
    calcDisplay.textContent = calcValue;
}


let counter = 0;
const counterDisplay = document.getElementById('counterDisplay');

function incrementCounter() {
    counter++;
    counterDisplay.textContent = counter;
}

function decrementCounter() {
    counter--;
    counterDisplay.textContent = counter;
}

function resetCounter() {
    counter = 0;
    counterDisplay.textContent = counter;
}


const themeToggle = document.getElementById('themeToggle');
const themeStatus = document.getElementById('themeStatus');
let isDarkMode = true;

function toggleTheme() {
    isDarkMode = !isDarkMode;
    themeToggle.classList.toggle('active');
    
    if (isDarkMode) {
        themeStatus.textContent = 'Dark Mode';
        document.documentElement.style.setProperty('--primary-bg', '#0a0e27');
        document.documentElement.style.setProperty('--secondary-bg', '#151932');
        document.documentElement.style.setProperty('--text-primary', '#e0e0e0');
        document.documentElement.style.setProperty('--text-secondary', '#a0a0a0');
    } else {
        themeStatus.textContent = 'Light Mode';
        document.documentElement.style.setProperty('--primary-bg', '#f0f0f0');
        document.documentElement.style.setProperty('--secondary-bg', '#ffffff');
        document.documentElement.style.setProperty('--text-primary', '#333333');
        document.documentElement.style.setProperty('--text-secondary', '#666666');
    }
    
   
    if (!isDarkMode) {
        document.documentElement.style.setProperty('--card-bg', 'rgba(255, 255, 255, 0.9)');
    } else {
        document.documentElement.style.setProperty('--card-bg', 'rgba(21, 25, 50, 0.7)');
    }
}


let notes = JSON.parse(localStorage.getItem('codeNovaNotes')) || [];

function renderNotes() {
    const notesList = document.getElementById('notesList');
    if (notes.length === 0) {
        notesList.innerHTML = '<p style="color: var(--text-secondary); text-align: center;">No notes yet. Add your first note!</p>';
        return;
    }
    
    notesList.innerHTML = notes.map((note, index) => `
        <div class="note-item">
            <span>${note}</span>
            <button class="delete-note" onclick="deleteNote(${index})">Delete</button>
        </div>
    `).join('');
}

function addNote() {
    const noteInput = document.getElementById('noteInput');
    const noteText = noteInput.value.trim();
    
    if (noteText) {
        notes.push(noteText);
        localStorage.setItem('codeNovaNotes', JSON.stringify(notes));
        noteInput.value = '';
        renderNotes();
    }
}

function deleteNote(index) {
    if (confirm('Are you sure you want to delete this note?')) {
        notes.splice(index, 1);
        localStorage.setItem('codeNovaNotes', JSON.stringify(notes));
        renderNotes();
    }
}


function handleNoteKeyPress(e) {
    if (e.key === 'Enter') {
        addNote();
    }
}


function scrollToSection(sectionId) {
    document.getElementById(sectionId).scrollIntoView({ behavior: 'smooth' });
}


document.addEventListener('DOMContentLoaded', function() {
    renderNotes();
    
  
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationDelay = '0.2s';
                entry.target.classList.add('fade-in');
            }
        });
    }, {
        threshold: 0.1
    });

    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });
});