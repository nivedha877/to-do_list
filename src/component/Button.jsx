
function Button({value,setValue}){
    
return (
    <div className="justify-items-center">
      <p>Add task</p>
      <label>
        <input
          type="text"
          placeholder="Enter the task"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
      </label>
     
      </div>
      );
 }
 export default Button;