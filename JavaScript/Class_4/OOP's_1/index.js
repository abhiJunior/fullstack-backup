
console.log(this)

const obj1 = {
    "name": "Abhishek",
    "age": 22,
    "profession": "software Engineer",
    getName : function(){
            console.log(this.name)
    }
}

console.log(obj.getName())

function test() {
    console.log(this)
}
test()


let obj = {
    name:"Abhishek",
    city: "Delhi",
    getthis : function() {
        
        console.log(this.name)
        
        
    }
}


let obj2 = {
    name : "vinay",
    city : "Patna",


}

obj2.getName = obj.getthis
obj2.getName()

// in what context we are talking about 

// constructor in oops 

function Car (name,color){
    this.name = name,
    this.color = color
}

let BMW = new Car("A1","Red")
let Audi = new Car("z2","White")
let volkswagen = Car("A3","blue")
console.log(volkswagen)
console.log(Audi)
console.log(BMW)

// class based approach in js 

class Person{
    constructor(name,age,city){
        this.name = name,
        this.age = age,
        this.city = city
        this.getcity = function() {
            console.log(this.city)
        }
    }
}

const swati = new Person("Swati","age","city")

const Abhishek = new Person("Abhishek",22,"Bangalore")
console.log(Abhishek)

const Jatin = new Person("Jatin",22,"Vinaya")
console.log(Jatin)



