// export const mergeSort = (array) => {
//     const animations = [];
//     if (array.length <= 1) return animations;
  
//     const auxiliaryArray = array.slice();
//     const sortedArray = array.slice();
    
//     mergeSortHelper(sortedArray, 0, sortedArray.length - 1, auxiliaryArray, animations);
//     return animations;
//   };
  
//   const mergeSortHelper = (sortedArray, startIdx, endIdx, auxiliaryArray, animations) => {
//     if (startIdx === endIdx) return;
  
//     const middleIdx = Math.floor((startIdx + endIdx) / 2);
//     mergeSortHelper(auxiliaryArray, startIdx, middleIdx, sortedArray, animations);
//     mergeSortHelper(auxiliaryArray, middleIdx + 1, endIdx, sortedArray, animations);
  
//     doMerge(sortedArray, startIdx, middleIdx, endIdx, auxiliaryArray, animations);
//   };
  
//   const doMerge = (sortedArray, startIdx, middleIdx, endIdx, auxiliaryArray, animations) => {
//     let k = startIdx;
//     let i = startIdx;
//     let j = middleIdx + 1;
  
//     while (i <= middleIdx && j <= endIdx) {
//       // Push two indices that are being compared
//       animations.push([i, j]);
//       // Push two indices again, to change their color back
//       animations.push([i, j]);
  
//       if (auxiliaryArray[i] <= auxiliaryArray[j]) {
//         // Push index and its new height
//         animations.push([k, auxiliaryArray[i]]);
//         sortedArray[k++] = auxiliaryArray[i++]; // Update the sortedArray copy
//       } else {
//         // Push index and its new height
//         animations.push([k, auxiliaryArray[j]]);
//         sortedArray[k++] = auxiliaryArray[j++]; // Update the sortedArray copy
//       }
//     }
  
//     while (i <= middleIdx) {
//       animations.push([i, i]);
//       animations.push([i, i]);
  
//       animations.push([k, auxiliaryArray[i]]);
//       sortedArray[k++] = auxiliaryArray[i++]; // Update the sortedArray copy
//     }
  
//     while (j <= endIdx) {
//       animations.push([j, j]);
//       animations.push([j, j]);
  
//       animations.push([k, auxiliaryArray[j]]);
//       sortedArray[k++] = auxiliaryArray[j++]; // Update the sortedArray copy
//     }
//   };
  
export function mergeSort(arr) {

  const steps = [];
  const a = [...arr];

  function merge(l, m, r) {

    const left = a.slice(l, m + 1);
    const right = a.slice(m + 1, r + 1);

    let i = 0;
    let j = 0;
    let k = l;

    while (i < left.length && j < right.length) {

      steps.push({
        type: "compare",
        i: l + i,
        j: m + 1 + j
      });

      if (left[i] <= right[j]) {

        steps.push({
          type: "overwrite",
          index: k,
          value: left[i]
        });

        a[k++] = left[i++];

      } else {

        steps.push({
          type: "overwrite",
          index: k,
          value: right[j]
        });

        a[k++] = right[j++];
      }
    }

    while (i < left.length) {

      steps.push({
        type: "overwrite",
        index: k,
        value: left[i]
      });

      a[k++] = left[i++];
    }

    while (j < right.length) {

      steps.push({
        type: "overwrite",
        index: k,
        value: right[j]
      });

      a[k++] = right[j++];
    }
  }

  function divide(l, r) {

    if (l >= r) return;

    const m = Math.floor((l + r) / 2);

    divide(l, m);
    divide(m + 1, r);

    merge(l, m, r);
  }

  divide(0, a.length - 1);

  for (let i = 0; i < a.length; i++) {
    steps.push({ type: "sorted", i });
  }

  return steps;
}