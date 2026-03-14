// export function heapSort(array) {
//   const animations = [];
//   const arr = array.slice();
//   const n = arr.length;

//   for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
//     heapify(arr, n, i, animations);
//   }

//   for (let i = n - 1; i > 0; i--) {
//     animations.push([0, i, true]);
//     [arr[0], arr[i]] = [arr[i], arr[0]];

//     heapify(arr, i, 0, animations);
//   }

//   return animations;
// }

// function heapify(arr, n, i, animations) {
//   let largest = i;
//   let left = 2 * i + 1;
//   let right = 2 * i + 2;

//   if (left < n && arr[left] > arr[largest]) largest = left;
//   if (right < n && arr[right] > arr[largest]) largest = right;

//   if (largest !== i) {
//     animations.push([i, largest, true]);
//     [arr[i], arr[largest]] = [arr[largest], arr[i]];

//     heapify(arr, n, largest, animations);
//   }
// }

export function heapSort(arr) {

  const steps = [];
  const a = [...arr];
  const n = a.length;

  function heapify(n, i) {

    let largest = i;
    let left = 2 * i + 1;
    let right = 2 * i + 2;

    if (left < n) {
      steps.push({ type: "compare", i: left, j: largest });

      if (a[left] > a[largest]) largest = left;
    }

    if (right < n) {
      steps.push({ type: "compare", i: right, j: largest });

      if (a[right] > a[largest]) largest = right;
    }

    if (largest !== i) {

      steps.push({ type: "swap", i, j: largest });

      [a[i], a[largest]] = [a[largest], a[i]];

      heapify(n, largest);
    }
  }

  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    heapify(n, i);
  }

  for (let i = n - 1; i > 0; i--) {

    steps.push({ type: "swap", i: 0, j: i });

    [a[0], a[i]] = [a[i], a[0]];

    steps.push({ type: "sorted", i });

    heapify(i, 0);
  }

  steps.push({ type: "sorted", i: 0 });

  return steps;
}