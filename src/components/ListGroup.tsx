//import {MouseEvent} from "react";


//{items : [], heading: string}

import { useState } from "react";
interface Props{
    items: string[];
    heading : string;
    // (item : string) => void
    onSelectItem: (item : string) => void;
}


function ListGroup({items, heading, onSelectItem}: Props) {
// let items = [
//     "New York",
//     "San Francisco",
//     "Tokyo",
//     "Nepal"
// ];
//let selectedIndex =0;

//Hook
const [selectedIndex, setSelectedIndex] = useState(-1);

heading ="   ";
//const [name, setName] = useState('');

//const [name,setName] = useState('');

//arr [0] //variable (selectedIndex)
//arr [1] //updater function
//Event handler
//const handleClick =(event : MouseEvent )=> console.log(event )
//items = [];

//const message = items.length === 0 ? <p>No item found</p> : null

// const getMessage = () => {
//     return ;;
// }
    return (
       <>
       <h1>{heading}</h1>              
         {items.length === 0 && <p> No item found </p>}
         <ul className="list-group">
            {items.map ((item,index) => (
            <li 
            className={selectedIndex === index ? 'list-group-item active' : 'list-group-item'}
             key={item}
              onClick={ ()=> {setSelectedIndex(index);
                onSelectItem(item);
              }}
             > 
             {item}
             </li>
         ))}
             </ul>
       </> 
    );
}
export default ListGroup;