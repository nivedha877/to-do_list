// import { useState } from "react";
// import Button from './button';

// function Card() {
//   const [value, setValue] = useState('');
//   const [items, setItems] = useState([]);
//   const[index,setIndex]=useState("");

//   function handleSubmit() 
//   {
//     if (value.trim() !== "") 
//       {
//       setItems([...items, value]);
//       setValue("");
//     }
//   }
//    function remove(indexToRemove) {
//     const updatedItems = items.filter((_, i) => i !== indexToRemove);
//     setItems(updatedItems);
//   }

//   return (

//     <div class="bg-[#ffccee] text-black p-4">
//       <Button value={value} setValue={setValue} />

//       <button onClick={handleSubmit}>Submit</button>

//       <p >To-Do </p>
//       <ol>

//         {items.map((item, index) => (
//           <li key={index}>{item}
          
//             <button onClick={() => remove(index)}>
//              🗑️
//             </button>
     
//           </li>
//         ))}
//       </ol>
//     </div>
//   );
// }

// export default Card;

import { useState } from "react";
import Button from './button';

function Card() {
  const [value, setValue] = useState('');
  const [items, setItems] = useState([]);
  const [checked, setChecked] = useState({}); // ✅ to track checkbox state

  function handleSubmit()
   {
    if (value.trim() !== "")
       {
      setItems([...items, value]);
      setValue("");
    }
  }

  function remove(indexToRemove) {
    const updatedItems = items.filter((_, i) => i !== indexToRemove);
    setItems(updatedItems);


    const newChecked = { ...checked };
    delete newChecked[indexToRemove];
    setChecked(newChecked);
  }

  // const handleCheckboxChange = (index) => {
  //   setChecked((prev) => ({
  //     ...prev,
  //     [index]: !prev[index],
  //   }));
  // };

  return (
    <div className="justify-items-center pt-50 ">
    <div className="bg-[#ffccee] text-black p-4 w-50 justify-items-center">
      <Button value={value} setValue={setValue} />
      <button onClick={handleSubmit}>Submit</button>

      <p>To-Do </p>
      <ol>
        {items.map((item, index) => (
          <li key={index} className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={checked[index] || false}
              onChange={() => handleCheckboxChange(index)}
            />
            <span className={checked[index] ? "line-through" : ""}>{item}</span>
            <button onClick={() => remove(index)}>🗑️</button>
          </li>
        ))}
      </ol>
    </div>
    </div>
  );
}

export default Card;
