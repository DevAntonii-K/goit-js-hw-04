function slugify(title) {
    const titleLowerCase = title.toLowerCase();
    // console.log(titleLowerCase);
    const array = titleLowerCase.split(' ');
    // console.log(array);
    const slugString = array.join('-');
    // console.log(newString);
    return slugString;
}

console.log(slugify("Arrays for beginners")); // "arrays-for-beginners"
console.log(slugify("English for developer")); // "english-for-developer"
console.log(slugify("Ten secrets of JavaScript")); // "ten-secrets-of-javascript"
console.log(slugify("How to become a JUNIOR developer in TWO WEEKS")); // "how-to-become-a-junior-developer-in-two-weeks"
