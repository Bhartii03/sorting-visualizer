// export function bubbleSort(array) {
//     let animation = []
//     let tempArray = [...array];
//     for (let i = 0; i < tempArray.length - 1; i++) {
//         for (let j = 0; j < tempArray.length - 1; j++) {
//             if (tempArray[j] > tempArray[j + 1]) {
//                 animation.push([j, j + 1, true]);
//                 let temp = tempArray[j];
//                 tempArray[j] = tempArray[j + 1];
//                 tempArray[j + 1] = temp;
//             } else {
//                 animation.push([j, j + 1, false])
//             }
//         }
//     }
//     return animation;
// }
export function bubbleSort(arr) {

  const steps = [];
  const a = [...arr];

  for (let i = 0; i < a.length; i++) {

    for (let j = 0; j < a.length - i - 1; j++) {

      steps.push({ type: "compare", i: j, j: j + 1 });

      if (a[j] > a[j + 1]) {

        steps.push({ type: "swap", i: j, j: j + 1 });

        [a[j], a[j + 1]] =
        [a[j + 1], a[j]];
      }
    }

    steps.push({ type: "sorted", i: a.length - i - 1 });
  }

  return steps;
}