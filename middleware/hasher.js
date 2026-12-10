function hashPassword(body) {
  const { username, password } = body || {};
  /**
   * string reverser as temporary hashing function
   * https://stackoverflow.com/questions/958908/how-do-you-reverse-a-string-in-place
   * replace with a real hashing function someday?
   */
  return username, password.split("").reverse().join("");
}

// This function should never be used as
// 1. passwords should never be returned to the user and
// 2. any checks can call hashPassword instead 
// function unhashPassword(username, password) {
//   /**
//    * reversing a reversed string is equivalent to the original string
//    * replace with a real equivalent unhashing function someday?
//    */
//   return hashPassword({username, password});
// }

module.exports = { hashPassword };