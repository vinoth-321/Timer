import React from "react";
import Value from "./value";
export default function Input(props){
          return(<>
          
             <Value Time={props.Hour} SetTime={props.SetHour}
             StillRunning={props.StillRunning} Name="Hour"></Value>
             
             <Value Time={props.Minute} SetTime={props.SetMinute}
             StillRunning={props.StillRunning} Name="Minute"></Value>
 
            <Value Time={props.Second} SetTime={props.SetSecond}
             StillRunning={props.StillRunning} Name="Second"></Value>
            
          </>);
}