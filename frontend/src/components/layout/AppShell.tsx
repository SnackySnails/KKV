import {Card} from '../ui/card' 

export default function AppShell({className = ""}) {
  return (
    <>
        <div className={`{className}, grid grid-cols-3  gap-5 p-15`}>
            <Card className=""/>
            <Card className=""/>
            <Card className=""/>
            <Card className="col-span-3"/>
        </div>
    </>
  );
}
