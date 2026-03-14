function Control({
  generateArray,
  handleSorting,
  setSelectedSorting,
  selectedSorting,
  speed,
  setSpeed,
  isSorting
}) {

  return (

    <div className="controls-container">

      <button onClick={generateArray}>
        Generate Array
      </button>

      <select
        value={selectedSorting}
        onChange={(e) =>
          setSelectedSorting(e.target.value)
        }
      >

        <option value="select">Select Algorithm</option>
        <option value="bubbleSort">Bubble Sort</option>
        <option value="insertionSort">Insertion Sort</option>
        <option value="selectionSort">Selection Sort</option>
        <option value="mergeSort">Merge Sort</option>
        <option value="quickSort">Quick Sort</option>
        <option value="heapSort">Heap Sort</option>

      </select>

      <button
        onClick={handleSorting}
        disabled={isSorting}
      >
        Start Sorting
      </button>

      <div className="speedControl">
        Speed
        <input
          type="range"
          min="1"
          max="100"
          value={speed}
          onChange={(e) =>
            setSpeed(Number(e.target.value))
          }
        />
      </div>

    </div>
  );
}

export default Control;