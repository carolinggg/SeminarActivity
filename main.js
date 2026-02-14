// Module entry: wires up UI and renders saved entries
import { addEntry } from './addEntry.js';
import { renderEntry } from './renderEntry.js';

document.addEventListener('DOMContentLoaded', () => {
    const savedData = localStorage.getItem('guestbook_entries');
    if (savedData) {
        const entries = JSON.parse(savedData);
        entries.forEach(entry => renderEntry(entry.name, entry.learn));
    }

    const signBtn = document.getElementById('signBtn');
    if (signBtn) {
        signBtn.addEventListener('click', addEntry);
    }
});
