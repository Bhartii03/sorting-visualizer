
import { useState, useRef, useEffect } from "react";
import "./App.css";

import Visualizer from "./control/Visualizer";
import Control from "./control/Control";

import { bubbleSort } from "./algorithm/BubbleSort";
import { quickSort } from "./algorithm/QuickSort";
import { selectionSort } from "./algorithm/SelectionSort";
import { mergeSort } from "./algorithm/MergeSort";
import { heapSort } from "./algorithm/HeapSort";
import { insertionSort } from "./algorithm/InsertionSort";

function App() {

  const [array, setArray] = useState([]);
  const [activeBars, setActiveBars] = useState([]);
  const [sortedBars, setSortedBars] = useState([]);
  const [speed, setSpeed] = useState(100);
  const [selectedSorting, setSelectedSorting] = useState("");
  const [isSorting, setIsSorting] = useState(false);


 //new
  const stopSorting = useRef(false);
  //new
  const speedRef = useRef(speed);

  const complexity = {
    bubbleSort: "Time: O(n²) | Space: O(1)",
    insertionSort: "Time: O(n²) | Space: O(1)",
    selectionSort: "Time: O(n²) | Space: O(1)",
    mergeSort: "Time: O(n log n) | Space: O(n)",
    quickSort: "Time: O(n log n) avg | Space: O(log n)",
    heapSort: "Time: O(n log n) | Space: O(1)"
  };

  useEffect(() => {
    speedRef.current = speed;
  }, [speed]);

  const generateArray = () => {

    //new
    stopSorting.current = true;

    const newArr = Array.from(
      { length: 15 },
      () => Math.floor(Math.random() * 400) + 50
    );

    setArray(newArr);
    setActiveBars([]);
    setSortedBars([]);
    setSelectedSorting("select");

    //new
    setIsSorting(false);
  };

  const runAnimations = async (steps, speed) => {

    setIsSorting(true);
    //new
    stopSorting.current = false;

    for (let step of steps) {

      //new
      if(stopSorting.current) break ;

      if (step.type === "compare")
        setActiveBars([step.i, step.j]);

      if (step.type === "swap") {

        setArray(prev => {

          const arr = [...prev];

          [arr[step.i], arr[step.j]] =
          [arr[step.j], arr[step.i]];

          return arr;
        });
      }

      if (step.type === "overwrite") {

        setArray(prev => {

          const arr = [...prev];
          arr[step.index] = step.value;
          return arr;

        });
      }

      if (step.type === "sorted")
        setSortedBars(prev => [...prev, step.i]);

      await new Promise(r =>
        setTimeout(r, 101 - speedRef.current)
      );
    }

    setActiveBars([]);
    setIsSorting(false);
  };

  const handleSorting = () => {
  let steps = [];
  
  switch (selectedSorting) {

    case "bubbleSort":
      steps = bubbleSort(array);
      break;

    case "insertionSort":
      steps = insertionSort(array);
      break;  

    case "selectionSort":
      steps = selectionSort(array);
      break;

    case "mergeSort":
      steps = mergeSort(array);
      break;

    case "quickSort":
      steps = quickSort(array);
      break;

    case "heapSort":
      steps = heapSort(array);
      break;

    default:
      alert("Please select a sorting algorithm");
      return;
  }

    runAnimations(steps);
  };

  return (

    <div className="App">

      <h1>Sorting Visualizer</h1>

      <Control
        generateArray={generateArray}
        handleSorting={handleSorting}
        setSelectedSorting={setSelectedSorting}
        selectedSorting={selectedSorting}
        speed={speed}
        //
        // setSpeed={handleSpeedChange}
        setSpeed={setSpeed}
        isSorting={isSorting}
      />

      <Visualizer
        array={array}
        activeBars={activeBars}
        sortedBars={sortedBars}
      />
      {selectedSorting && (
        <div className="complexity">
          {complexity[selectedSorting]}
        </div>
      )}

    </div>
  );
}

export default App;