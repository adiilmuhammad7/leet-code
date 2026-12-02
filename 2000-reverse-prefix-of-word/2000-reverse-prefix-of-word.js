/**
 * @param {string} word
 * @param {character} ch
 * @return {string}
 */
var reversePrefix = function(word, ch) {
    let arr = word.split('')
    let first = arr.indexOf(ch)
    let result = arr.slice(0,first + 1).reverse().join("")
    let remaining = arr.slice(first + 1).join("")
    return result + remaining


    
};