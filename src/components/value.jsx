import React from "react";

export default function Value(props){
      return(
        <>
    
              <input type="text" readOnly={props.StillRunning} value={props.Time} onChange={(e)=>props.SetTime(Number(e.target.value))}/>
              <label htmlFor="">{props.Name}</label>
        
           
        </>
      );
}