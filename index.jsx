const reactDom = require("react-dom/client");
import React from "react";

const rootnode = document.getElementById("app");


const root = reactDom.createRoot(rootnode);

function MachineItem(props)
{
    return <ul key={props.machine.id} className="machinesList">
        <li key="1"><dir className="machineContainer">{props.machine.id}</dir></li>
        <li key="2"><dir className="machineContainer">{props.machine.model}</dir></li>
        <li key="3"><dir className="machineContainer">{props.machine.total_money}</dir></li>
        <li key="4"><dir className="dateContainer">{props.machine.creation_date}</dir></li>
        <li key="5"><dir className="dateContainer">{props.machine.adding_date}</dir></li>
        <li key="6"><dir className="machineContainer">{props.machine.serial_number}</dir></li>
    </ul>
}

fetch("http://localhost:8080/api/machines")
.then((Response) => {
    return Response.json()
})
.then((data) => {
    let items = Object.values(data);
    root.render(
        <ul className="mainMachinesList">
            {items.map((item) => (<li key={item["id"]}><MachineItem machine={item}></MachineItem></li>))}
        </ul>
        
    )
})

