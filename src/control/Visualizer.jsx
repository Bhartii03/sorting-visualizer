
// import "./Visualizer.css";

// function Visualizer({ array, activeBars = [], sortedBars = [] }) {

//   return (
//     <div className="array-container">

//       {array.map((value, idx) => {

//         let color = "blue";

//         if (sortedBars.includes(idx)) color = "green";
//         else if (activeBars.includes(idx)) color = "red";

//         return (
//           <div
//             key={idx}
//             className="bar"
//             style={{
//               height: `${value}px`,
//               backgroundColor: color
//             }}
//           >
//             {value}
//           </div>
//         );
//       })}

//     </div>
//   );
// }

// export default Visualizer;

import "./Visualizer.css";

function Visualizer({ array, activeBars=[], sortedBars=[] }) {

  return (

    <div className="array-container">

      {array.map((value,idx)=>{

        let className="bar blue";

        if(sortedBars.includes(idx))
          className="bar green";

        else if(activeBars.includes(idx))
          className="bar red";

        return(
          <div
            key={idx}
            className={className}
            style={{height:`${value}px`}}
          >
            {value}
          </div>
        )

      })}

    </div>
  )
}

export default Visualizer