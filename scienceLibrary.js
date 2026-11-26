import { Library } from './library.js';
export class ScienceLibrary extends Library {
    constructor(name, booksCount, isOpen, scienceField) {
        super(name, booksCount, isOpen);
        this.scienceField = scienceField;
    }
    get scienceField() { return this._scienceField; }
    set scienceField(value) { this._scienceField = value; }
    show() {
        console.log(`Научная библиотека: ${this.name}, книг: ${this.booksCount}, открыта: ${this.isOpen}, направление: ${this.scienceField}`);
    }
    static clone(lib) {
        return new ScienceLibrary(lib.name, lib.booksCount, lib.isOpen, lib.scienceField);
    }
}