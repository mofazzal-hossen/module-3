class Student {

    id: number;
    name: string;


    constructor(id: number, name: string) {
        this.id = id;
        this.name = name;
    }


    displayInfo(): void {
        console.log(`Student ID: ${this.id}, Name: ${this.name}`);
    }
}