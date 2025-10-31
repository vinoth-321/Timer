
import React , {useState,useEffect} from "react";
import Header from "./components/Header";
import Button from "./components/Button";
import Input from "./components/input";
import "./App.css";

function App(){
    const [Hour,SetHour]=useState(0);
    const [Minute,SetMinute]=useState(0);
    const [Second,SetSecond]=useState(0);
    const [time, setTime] = useState(0)
    const [StillRunning,SetRunner]=useState(false);
    
    const Restart = () => {
  setTime(0);
  SetRunner(false);
};
   
    useEffect(() => { setTime(Hour*3600 +Minute * 60 + Second); }, [Hour,Minute, Second]);
    
    
    useEffect(() => { let interval = null; 
    if (StillRunning && time > 0)
    { interval = setInterval(() => { 
      setTime((prevTime) => prevTime - 1); 
    }, 1000); } 
    else if (time === 0) { SetRunner(false); } 
    return () => clearInterval(interval); 
  }  , [StillRunning, time]);

  
  useEffect(() => {
    const h = Math.floor(time / 3600);
    const m = Math.floor((time % 3600) / 60);
    const s = time % 60;

    SetHour(h);
    SetMinute(m);
    SetSecond(s);
  }, [time]);
    
    return(
      <>
        
        <div className="container">
          <Header Name="Timer"></Header>
          <div className="input">
                <Input Hour={Hour} SetHour={SetHour} Minute={Minute} SetMinute={SetMinute}
           Second={Second} SetSecond={SetSecond} 
           StillRunning={StillRunning}></Input>
          </div>
           <div className="Btn">
                  <Button StillRunning={StillRunning} SetRunner={SetRunner} Restart={Restart}>
                  </Button>
           </div>
           
        </div>
       
        
      </>
    );
}


export default App;