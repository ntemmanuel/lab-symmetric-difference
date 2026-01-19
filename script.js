function diffArray(arr1, arr2) {
  return arr1
    .concat(arr2)
    .filter(item => !arr1.includes(item) || !arr2.includes(item));
}

let arr1 = ["diamond", "stick", "apple"]
let arr2 = ["stick", "emerald", "bread"]


console.log(diffArray(arr1, arr2))