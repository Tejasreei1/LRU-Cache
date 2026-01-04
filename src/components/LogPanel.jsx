export default function LogPanel({logs}){
  return <div className="log">{logs.map((l,i)=><div key={i}>{l}</div>)}</div>;
}
