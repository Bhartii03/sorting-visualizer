# Sorting Visualizer

An interactive web application that visualizes how different sorting algorithms work.
Built with **React (Vite)**, the project animates sorting operations step-by-step so users can understand algorithm behavior and time complexity.

## Live Demo

View the project online:
https://Bhartii03.github.io/sorting-visualizer

## Features

* Visualizes multiple sorting algorithms
* Adjustable animation speed
* Generate a new random array
* Highlights comparisons and swaps
* Displays algorithm time and space complexity

## Algorithms Implemented

* Bubble Sort
* Selection Sort
* Insertion Sort
* Merge Sort
* Quick Sort
* Heap Sort

## Tech Stack

* React
* JavaScript (ES6+)
* Vite
* CSS

## How It Works

The application generates a random array and represents each value as a vertical bar.
When a sorting algorithm is selected and started, the algorithm produces a sequence of steps (compare, swap, overwrite).
These steps are animated in the UI to show how the algorithm transforms the array into sorted order.

## Installation and Setup

Clone the repository:

git clone https://Bhartii03.github.io/sorting-visualizer.git

Navigate to the project directory:

cd sorting-visualizer

Install dependencies:

npm install

Run the development server:

npm run dev

Build for production:

npm run build

## Project Structure

src/

* algorithm/        → Sorting algorithm implementations
* control/          → UI controls and visualizer components
* App.jsx           → Main application logic

## Future Improvements

* Add array size control
* Add pause/resume functionality
* Add comparison and swap counters
* Add more algorithms (Shell Sort, Radix Sort)
