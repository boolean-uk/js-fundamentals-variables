let a = 8
let b = 10

// TODO: Swap the values of a and b without changing lines 1 and 2; extra points if you can do it without using a temporary variable
console.log(a, b)
;[a, b] = [b, a]
console.log(a, b)
module.exports = { a, b }
