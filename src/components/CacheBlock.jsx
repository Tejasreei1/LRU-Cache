export default function CacheBlock({item}){
  return <div className="block"><b>{item.key}</b><div>{item.value}</div></div>;
}
