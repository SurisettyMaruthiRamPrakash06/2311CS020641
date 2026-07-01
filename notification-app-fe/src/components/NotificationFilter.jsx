import {

FormControl,

InputLabel,

Select,

MenuItem

} from "@mui/material";

export default function NotificationFilter({

value,

onChange

}){

return(

<FormControl

size="small"

sx={{

width:220

}}

>

<InputLabel>

Type

</InputLabel>

<Select

value={value}

label="Type"

onChange={(e)=>onChange(e.target.value)}

>

<MenuItem value="All">

All

</MenuItem>

<MenuItem value="Placement">

Placement

</MenuItem>

<MenuItem value="Result">

Result

</MenuItem>

<MenuItem value="Event">

Event

</MenuItem>

</Select>

</FormControl>

);

}