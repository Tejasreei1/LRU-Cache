import {useState} from "react";
import {putKey,getKey,resetCache} from "../api";

export default function ControlPanel({setCache,setLogs}){
  const [key,setKey]=useState("");
  const [value,setValue]=useState("");
  const [cap,setCap]=useState(5);

  return(
    <div className="controls">
      <input placeholder="Key" onChange={e=>setKey(e.target.value)}/>
      <input placeholder="Value" onChange={e=>setValue(e.target.value)}/>
      <button onClick={async()=>{
        const r=await putKey(key,value);
        setCache(r.state); setLogs(l=>[...l,"PUT "+key]);
      }}>PUT</button>

      <button onClick={async()=>{
        const r=await getKey(key);
        setCache(r.state); setLogs(l=>[...l,"GET "+key+(r.hit?" HIT":" MISS")]);
      }}>GET</button>

      <input type="number" value={cap} onChange={e=>setCap(e.target.value)}/>
      <button onClick={async()=>{await resetCache(cap); setCache([]);}}>RESET</button>
    </div>
  );
}
