// export const selectionSort = (array) => {
//     const animations = [];
//     const auxiliaryArray = array.slice();
//     for (let i = 0; i < auxiliaryArray.length; i++) {
//         let minIdx = i;
//         for (let j = i + 1; j < auxiliaryArray.length; j++) {
//             animations.push([i, j, false]);
//             if (auxiliaryArray[j] < auxiliaryArray[minIdx]) {
//                 minIdx = j;
//             }
//         }
//         if (minIdx !== i) {
//             animations.push([i, minIdx, true]);
//             swap(auxiliaryArray, i, minIdx);
//         }
//     }
//     return animations;
// };
// const swap = (array, idx1, idx2) => {
//     let temp = array[idx1];
//     array[idx1] = array[idx2];
//     array[idx2] = temp;
// };

export function selectionSort(arr) {

  const steps = [];
  const a = [...arr];
  const n = a.length;

  for (let i = 0; i < n; i++) {

    let min = i;

    for (let j = i + 1; j < n; j++) {

      steps.push({ type: "compare", i: min, j });

      if (a[j] < a[min]) {
        min = j;
      }
    }

    if (min !== i) {

      steps.push({ type: "swap", i, j: min });

      [a[i], a[min]] = [a[min], a[i]];
    }

    steps.push({ type: "sorted", i });
  }

  return steps;
}