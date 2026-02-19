let ad = prompt("Adınızı yazınız.");
let sehir = prompt("Yaşadığınız şehri yazınız.")
let ilce = prompt("Yaşadığınız ilçeyi yazınız.");

let user = {
  name: ad,
  address: {
    city: sehir,
    district: ilce
  }
};

console.log(user);
console.log(user.name);
console.log(user.address.city);
console.log(user.address.district);
