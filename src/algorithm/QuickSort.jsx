// export function quickSort(array) {
//   const animations = [];
//   const arr = array.slice();

//   quickSortHelper(arr, 0, arr.length - 1, animations);
//   return animations;
// }

// function quickSortHelper(arr, low, high, animations) {
//   if (low < high) {
//     const pivotIndex = partition(arr, low, high, animations);
//     quickSortHelper(arr, low, pivotIndex - 1, animations);
//     quickSortHelper(arr, pivotIndex + 1, high, animations);
//   }
// }

// function partition(arr, low, high, animations) {
//   const pivot = arr[high];
//   let i = low - 1;

//   for (let j = low; j < high; j++) {
//     animations.push([j, high, false]); // compare

//     if (arr[j] < pivot) {
//       i++;
//       animations.push([i, j, true]); // swap
//       [arr[i], arr[j]] = [arr[j], arr[i]];
//     }
//   }

//   animations.push([i + 1, high, true]);
//   [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];

//   return i + 1;
// }



export function quickSort(arr) {

  const steps = [];
  const a = [...arr];

  function partition(low, high) {

    let pivot = a[high];
    let i = low - 1;

    for (let j = low; j < high; j++) {

      steps.push({ type: "compare", i: j, j: high });

      if (a[j] < pivot) {

        i++;

        steps.push({ type: "swap", i, j });

        [a[i], a[j]] = [a[j], a[i]];
      }
    }

    steps.push({ type: "swap", i: i + 1, j: high });

    [a[i + 1], a[high]] = [a[high], a[i + 1]];

    return i + 1;
  }

  function quick(low, high) {

    if (low < high) {

      const pi = partition(low, high);

      quick(low, pi - 1);
      quick(pi + 1, high);
    }
  }

  quick(0, a.length - 1);

  // mark all sorted at end
  for (let i = 0; i < a.length; i++) {
    steps.push({ type: "sorted", i });
  }

  return steps;
}