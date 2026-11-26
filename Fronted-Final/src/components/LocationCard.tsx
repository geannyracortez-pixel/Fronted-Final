import {Link} from 'react-router-dom';
import type {Location} from '../api';

interface Props{
    location: Location;
    linktoDetail?: boolean;
} 
export default function LocationCard({location, linktoDetail= false)};
const content = (
    <>
    <h2 className= "text-lg font-bold">{location.name}</h2>
 <p>Edificio: {location.building} </p>
 <p>Piso: {location.floor} </p>
 <p> Reportes abiertos: {location.openReports}</p>
 </>
);