import {

Card,

CardContent,

Typography

} from "@mui/material";

export default function NotificationCard({

notification

}){

return(

<Card

sx={{

marginBottom:2

}}

>

<CardContent>

<Typography

variant="h6"

fontWeight="bold"

>

{notification.Type}

</Typography>

<Typography

sx={{

marginTop:1

}}

>

{notification.Message}

</Typography>

<Typography

variant="body2"

color="gray"

sx={{

marginTop:1

}}

>

{notification.Timestamp}

</Typography>

</CardContent>

</Card>

);

}