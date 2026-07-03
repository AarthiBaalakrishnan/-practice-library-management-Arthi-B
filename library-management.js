/* 1. Step 1: Create a Base Class 
○ Define a class LibraryItem to represent shared properties 
(title, id, isAvailable) and methods (e.g., checkOut() and 
returnItem()). 
2. Step 2: Extend the Base Class 
○ Create child classes Book, DVD, and Magazine that inherit from 
LibraryItem. 
○ Add unique properties and methods for each child class: 
■ Book: Add properties like author and genre. 
■ DVD: Add properties like director and duration. 
■ Magazine: Add properties like issueNumber and publisher. 
3. Step 3: Instantiate Objects 
○ Create instances of each class and test the shared and unique 
methods. 
1 
4. Step 4: Test the Inheritance 
○ Use inherited methods like checkOut() and returnItem() to 
manage the availability of items. 
○ Test accessing and displaying unique properties of each child 
class. 
*/

// step 1:
class LibraryItem{
    constructor(title,id,isAvailable = true)
    {
        this.title = title;
        this.id = id;
        this.isAvailable = isAvailable;
    }
    checkOut()
    {
        if(this.isAvailable){
            console.log(`${this.title} is available`);
        }
        else {
            console.log(`${this.title} is not available for checkout`);
        }
    }
    returnItem()
    {
        console.log(`Thank you for returning ${this.title}`);
    }
}

// step 2:

class Book extends LibraryItem{
    constructor(title,id,isAvailable,author,genre)
    {
        super(title,id,isAvailable);
        this.author = author;
        this.genre = genre;
    }
    displayBookInformation()
    {
        console.log(`Title:${this.title} by Author:${this.author} genre:${this.genre}`);
    }
}
class DVD extends LibraryItem{
    constructor(title,id,isAvailable,director,duration)
    {
        super(title,id,isAvailable);
        this.director = director;
        this.duration = duration;
    }
    displayDVDInformation()
    {
        return `Title:${this.title} by Director:${this.director} Duration:${this.duration}`;
    }
}
class Magazine extends LibraryItem{
    constructor(title,id,isAvailable,issueNumber,publisher)
    {
        super(title,id,isAvailable);
        this.issueNumber = issueNumber;
        this.publisher = publisher;
    }
    displayMagazineInformation()
    {
        console.log(`Title:${this.title} IssueNumber:${this.issueNumber} Publisher:${this.publisher}`);
    }
}

// create objects

let book1 = new Book("Diary of a Wimpy kid",100,true,"Jeff Kinney","Fiction");
let dvd1 = new DVD("Harry Potter",200,true,"chris columbus",150);
let Magazine1 = new Magazine("The week juniors", 300,true,45,"future plc");


//Test inheritance

book1.displayBookInformation();
console.log(dvd1.displayDVDInformation());
Magazine1.displayMagazineInformation();

book1.checkOut();
book1.returnItem();