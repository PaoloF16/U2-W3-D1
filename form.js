class User {
  constructor(_firstName, _lastName, _age, _location) {
    this.firstName = _firstName;
    this.lastName = _lastName;
    this.age = _age;
    this.location = _location;
  }

  comparatore(myUser1, myUser2) {
    if (myUser1.age > myUser2.age) {
      return `${myUser1.firstName} e piu vecchio di ${myUser2.firstName}`;
    } else if (myUser1.age < myUser2.age) {
      return `${myUser1.firstName} e piu giovane di ${myUser2.firstName}`;
    } else {
      return `${myUser1.firstName} e ${myUser2.firstName} hanno la stessa età`;
    }
  }
}

const myUser1 = new User("Paolo", "Rossi", 30, "Milano");
const myUser2 = new User("Francesco", "Lasso", 25, "Roma");

console.log(myUser1.comparatore(myUser1, myUser2));

/* Esercizio 2 */
const animaleNameInput = document.getElementById("animaleName");
const ownerNameInput = document.getElementById("ownerName");
const speciesInput = document.getElementById("animaleSpecie");
const breedInput = document.getElementById("animaleBreed");
const form = document.getElementById("form");
const petList = document.getElementById("petList");

const pets = [];

class RegisteredAnimal {
  constructor(animaleName, ownerName, species, breed) {
    this.animaleName = animaleName;
    this.ownerName = ownerName;
    this.species = species;
    this.breed = breed;
  }

  comparatore2(otherAnimal) {
    return this.ownerName === otherAnimal.ownerName;
  }
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const animaleName = animaleNameInput.value;
  const ownerName = ownerNameInput.value;
  const species = speciesInput.value;
  const breed = breedInput.value;

  const newRegister = new RegisteredAnimal(
    animaleName,
    ownerName,
    species,
    breed
  );

  pets.push(newRegister);

  const li = document.createElement("li");
  li.className = "list-group-item";
  li.textContent = `Nome: ${newRegister.animaleName} | Proprietario: ${newRegister.ownerName} | Specie: ${newRegister.species} | Razza: ${newRegister.breed}`;
  petList.appendChild(li);

  console.log("Animale registrato:", newRegister);
  console.log("Tutti gli animali:", pets);

  if (pets.length > 1) {
    const previousPet = pets[pets.length - 2];
    console.log(
      "Stesso proprietario del precedente?",
      newRegister.comparatore2(previousPet)
    );
  }

  form.reset();
});