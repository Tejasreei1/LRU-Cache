import CacheBlock from "./CacheBlock";
export default function CacheRow({data}){
  return <div className="row">{data.map((i,k)=><CacheBlock key={k} item={i}/>)}</div>;
}
