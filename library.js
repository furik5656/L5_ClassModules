export class Library {
    constructor(name, booksCount, isOpen) {
        this.name = name;
        this.booksCount = booksCount;
        this.isOpen = isOpen;
    }
    get name() { return this._name; }
    set name(value) { this._name = value; }

    get booksCount() { return this._booksCount; }
    set booksCount(value) { this._booksCount = value; }

    get isOpen() { return this._isOpen; }
    set isOpen(value) { this._isOpen = value; }
    #closeForRepair() {
        this.isOpen = false;
        console.log(`${this.name} закрыта на ремонт.`);
    }
    show() {
        console.log(`Библиотека: ${this.name}, книг: ${this.booksCount}, открыта: ${this.isOpen}`);
    }
    delete() {
        for (let key in this) {
            if (this.hasOwnProperty(key)) delete this[key];
        }
    }
    copy() {
        return this;
    }
    static clone(lib) {
        return new Library(lib.name, lib.booksCount, lib.isOpen);
    }
}