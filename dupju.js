
//PROBLEM 1 — Contains Duplicate  (LeetCode 217 — Easy)
// The Question:
// Read This First Before Looking At Code
// Given an integer array nums, return TRUE if any value appears at least twice.
// Return FALSE if every element is distinct (unique).

// Example 1:  Input = [1,2,3,1]         Output = true   → because 1 appears twice
// Example 2:  Input = [1,2,3,4]         Output = false  → all unique
// Example 3:  Input = [1,1,1,3,3,4,3,2] Output = true   → multiple duplicates


// function containduplicate(nums) {


//     const seen = new Set()// create register

//     for (let num of nums) { // visting each element

//         console.log('visting:', nums, '| register constines:', [...seen]) // debug


//         if (seen.has(num)) {// checking register


//             console.log('duplicatcate found:', num)


//             return true
//         }

//         seen.add(num)//record in register

//     }

//     return false// no dulpicate present

// }
// console.log(containduplicate([1, 2, 3, 1]))



// // PROBLEM 2 — Contains Duplicate II  (LeetCode 219 — Easy)
// // The Question:
// // Read This First — Notice What Changed From Problem 1
// // Given an integer array nums and an integer k,
// // return TRUE if there are two indices i and j such that:
// //   Condition 1:  nums[i] == nums[j]     → same value = duplicate
// //   Condition 2:  abs(i - j) <= k         → within k positions of each other

// // Example 1:  Input=[1,2,3,1]  k=3   Output=true   → 1 at index 0 and 3, distance=3=k → valid
// // Example 2:  Input=[1,0,1,1]  k=1   Output=true   → 1 at index 2 and 3, distance=1=k → valid
// // Example 3:  Input=[1,2,3,1,2,3]  k=2  Output=false  → all duplicates exist but all distance > 2


// // function nearbyduplicate(nums, k) {
// //     let map = new Map() //stores pairs like {1 → 0} meaning: value 1 was last seen at index 0

// //     for (let i = 0; i < nums.lenght; i++) {// i=0: check nums[0]=1  i=1: check nums[1]=2  ... i=3: check nums[3]=1


// //         console.log('i:', i, 'value:', nums[i], 'map:', JSON.stringify([...map]))//degub the loop


// //         if (map.has(nums[i])) {
// //             console.log(nums[i],map.get(nums[i]),i-map.get(num[i]))
// //              if (i - map.get(nums[i]) <= k) {
// //                 return true
// //             }

// //         }
// //         map.set(nums[i], i) // store and update
// //     }
// //     return false
// // }

// // console.log(nearbyduplicate([1, 2, 3, 1], 3))

function containsNearbyDuplicate(nums, k) {

  // Step 1: Create register with index tracking
  const map = new Map()  // stores: { value -> last seen index }

  // Step 2: Visit each element with index
  for (let i = 0; i < nums.length; i++) {

    // DEBUG — remove before submitting
    console.log('i:', i, '| val:', nums[i], '| map:', JSON.stringify([...map]))

    // Step 3: Check value seen AND within k distance
    if (map.has(nums[i])) {
      const distance = i - map.get(nums[i])
      console.log('Distance:', distance, '| k:', k)  // DEBUG
      if (distance <= k) return true
    }

    // Step 4: Store/update index for this value
    map.set(nums[i], i)
  }

  return false
}
