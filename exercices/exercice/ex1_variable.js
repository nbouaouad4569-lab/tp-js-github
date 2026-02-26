function infoEtudiant(nom, note) {
  if (note >= 10) {
    return nom + " : Admis";
  } else {
    return nom + " : Ajourné";
  }
}

// Test
console.log(infoEtudiant("Nora", 14));
console.log(infoEtudiant("Sara", 8));function fizzBuzz(n) {
  for (let i = 1; i <= n; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      console.log("FizzBuzz");
    } else if (i % 3 === 0) {
      console.log("Fizz");
    } else if (i % 5 === 0) {
      console.log("Buzz");
    } else {
      console.log(i);
    }
  }
}

// Test
fizzBuzz(20);