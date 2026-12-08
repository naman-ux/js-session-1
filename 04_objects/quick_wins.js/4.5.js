const dog = {
    name: "Momo",
    sound: "woof",

    speak() {
        return this.name + " says " + this.sound;
    }
};
console.log(dog.speak());
dog.name = "Tommy";
console.log(dog.speak());

// output:
// Momo says woof
// Tommy says woof