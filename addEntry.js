import { renderEntry } from './renderEntry.js';
import { saveToStorage } from './saveToStorage.js';

export function addEntry() {
    const nameInput = document.getElementById('nameInput');
    const learnInput = document.getElementById('learnInput');
    const name = nameInput.value;
    const learn = learnInput.value;

    if (name === '' || learn === '') {
        alert('Please fill in both fields!');
        return;
    }

    renderEntry(name, learn);
    saveToStorage(name, learn);

    nameInput.value = '';
    learnInput.value = '';
}
