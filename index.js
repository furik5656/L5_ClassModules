import { ScienceLibrary } from './scienceLibrary.js';
const lib1 = new ScienceLibrary('Центральная', 5000, true, 'Физика');
const lib2 = new ScienceLibrary('Техническая', 3000, false, 'Инженерия');
const libraries = [lib1, lib2];
libraries.forEach(lib => lib.show());