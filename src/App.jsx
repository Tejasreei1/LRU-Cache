import {useState} from "react";
import {putKey,getKey,resetCache} from "./api";
import "./index.css";

export default function App(){
  const [cache,setCache]=useState([]);
  const [capacity,setCapacity]=useState(5);
  const [key,setKey]=useState("");
  const [value,setValue]=useState("");
  const [logs,setLogs]=useState("Set capacity to start.");
  const [hits,setHits]=useState(0);
  const [miss,setMiss]=useState(0);
  const [dark,setDark]=useState(false);

  const setCap=async()=>{
    await resetCache(capacity);
    setCache([]); setHits(0); setMiss(0);
    setLogs("Cache initialized.");
  };

  const put=async()=>{
    const r=await putKey(key,value);
    setCache(r.state);
    setLogs(r.evicted?`Inserted ${key}. Evicted ${r.evicted}`:`Inserted ${key}`);
  };

  const get=async()=>{
    const r=await getKey(key);
    setCache(r.state);
    if(r.hit){ setHits(hits+1); setLogs(`Cache HIT for ${key}`);}
    else { setMiss(miss+1); setLogs(`Cache MISS for ${key}`);}
  };

  return(
    <div className={dark?"dark container":"container"}>
      <div className="top">
        <h1>🧠 LRU Cache Visualizer</h1>
        <button onClick={()=>setDark(!dark)}>Toggle Theme</button>
      </div>

      <div className="grid">
        <div className="card">
          <h3>Cache Settings</h3>
          <input type="range" min="1" max="10" value={capacity} onChange={e=>setCapacity(e.target.value)}/>
          <p>Capacity: {capacity}</p>
          <button onClick={setCap}>Set Capacity</button>

          <h3>Operations</h3>
          <input placeholder="Key" onChange={e=>setKey(e.target.value)}/>
          <input placeholder="Value" onChange={e=>setValue(e.target.value)}/>
          <div className="btns">
            <button onClick={put}>PUT</button>
            <button onClick={get}>GET</button>
          </div>
        </div>

        <div className="card">
          <h3>Cache (MRU → LRU)</h3>
          <div className="row">
            {cache.map((c,i)=><div key={i} className="block">{c.key}<div>{c.value}</div></div>)}
          </div>

          <h3>Statistics</h3>
          <p>Hits: {hits}</p>
          <p>Misses: {miss}</p>

          <h3>What's happening?</h3>
          <div className="log">{logs}</div>
          <p>Time Complexity: O(1)</p>
        </div>
      </div>
    </div>
  );
}
