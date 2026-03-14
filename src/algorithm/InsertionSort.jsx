export function insertionSort(arr) {

  const steps = [];
  const a = [...arr];

  steps.push({ type: "sorted", i: 0 });

  for (let i = 1; i < a.length; i++) {

    let key = a[i];
    let j = i - 1;

    while (j >= 0 && a[j] > key) {

      steps.push({ type: "compare", i: j, j: j + 1 });

      steps.push({
        type: "overwrite",
        index: j + 1,
        value: a[j]
      });

      a[j + 1] = a[j];
      j--;
    }

    steps.push({
      type: "overwrite",
      index: j + 1,
      value: key
    });

    a[j + 1] = key;

    steps.push({ type: "sorted", i: i });
  }

  return steps;
}