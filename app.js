function diffArray(arr1, arr2) {

  // Get items that exist in arr1 but NOT in arr2
  // filter() loops through each item in arr1
  // includes() checks if the item exists in arr2
  // ! means "not"
  const uniqueToArr1 = arr1.filter(item => !arr2.includes(item));

  // Get items that exist in arr2 but NOT in arr1
  const uniqueToArr2 = arr2.filter(item => !arr1.includes(item));

  // Combine both unique arrays into one array
  return uniqueToArr1.concat(uniqueToArr2);
}


// Example arrays
const arrayA = ["diamond", "stick", "apple"];
const arrayB = ["stick", "emerald", "bread"];

// Call the function and store the result
const result = diffArray(arrayA, arrayB);

// Display the symmetric difference
console.log(result);

// Output:
// ["diamond", "apple", "emerald", "bread"]