// // components/GridToggleButton.tsx
// "use client";

// import { useUiStore } from "@/store/useUiStore";
// import { FiGrid, FiEye, FiEyeOff } from "react-icons/fi";

// export default function GridToggleButton() {
//   const { isGridVisible, toggleGrid } = useUiStore();

//   return (
//     <div className="fixed left-1/2 top-24 -translate-x-1/2 z-50">
//       <button
//         onClick={toggleGrid}
//         className="flex ml-10 gap-3 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3 text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl active:scale-95"
//       >
//         <div className="flex items-center gap-2">
//           {isGridVisible ? (
//             <>
//               <FiEyeOff size={20} />
//               <span className="font-semibold">Hide To Cp</span>
//             </>
//           ) : (
//             <>
//               <FiGrid size={20} />
//               <span className="font-semibold">Export To Cp</span>
//             </>
//           )}
//         </div>
        
//         {/* Status indicator */}
//         <div className={`h-2 w-2 rounded-full ${isGridVisible ? 'bg-green-400 animate-pulse' : 'bg-gray-300'}`} />
//       </button>
      
//       {/* Optional tooltip */}
//       <div className="mt-2 text-center text-xs text-gray-600 opacity-70">
//         {isGridVisible ? 'hide' : 'show'} 
//       </div>
//     </div>
//   );
// }


// components/GridToggleButton.tsx
"use client";

import { useUiStore } from "@/store/useUiStore";
import { FiGrid, FiEyeOff } from "react-icons/fi";

export default function GridToggleButton() {
  const { isGridVisible, toggleGrid } = useUiStore();

  return (
    <div className="fixed top-6 right-6 z-50">
      <button
        onClick={toggleGrid}
        className="flex items-center  mt-20 gap-3 rounded-full bg-linear-to-r from-blue-600 to-purple-600 px-6 py-3 text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl active:scale-95"
      >
        {isGridVisible ? (
          <>
            <FiEyeOff size={20} />
            <span className="font-semibold">Hide To Cp</span>
          </>
        ) : (
          <>
            <FiGrid size={20} />
            <span className="font-semibold">Export To Cp</span>
          </>
        )}

        {/* Status indicator */}
        <span
          className={`ml-2 h-2 w-2 rounded-full ${
            isGridVisible ? "bg-green-400 animate-pulse" : "bg-gray-300"
          }`}
        />
      </button>

      {/* Optional tooltip */}
      <div className="mt-1 text-right text-xs text-gray-600 opacity-70">
        {isGridVisible ? "hide" : "show"}
      </div>
    </div>
  );
}
