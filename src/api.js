const BASE = "http://localhost:5000";
export const putKey = (key,value)=>fetch(BASE+"/put",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({key,value})}).then(r=>r.json());
export const getKey = key=>fetch(BASE+"/get",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({key})}).then(r=>r.json());
export const resetCache = cap=>fetch(BASE+"/reset",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({capacity:cap})}).then(r=>r.json());
