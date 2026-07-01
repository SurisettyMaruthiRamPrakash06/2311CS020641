import { useState } from "react";

import {
  Container,
  Typography,
  Box,
  CircularProgress
} from "@mui/material";

import useNotifications from "../hooks/useNotifications";
import NotificationFilter from "../components/NotificationFilter";
import NotificationCard from "../components/NotificationCard";

export default function NotificationsPage() {

  const notifications = useNotifications();

  const [type, setType] = useState("All");

  // Loading
  if (notifications === null) {
    return (
      <Container>
        <Box style={{ textAlign: "center" }}>
          <CircularProgress />
          <Typography mt={2}>
            Loading Notifications...
          </Typography>
        </Box>
      </Container>
    );
  }

  // Priority
  const priority = {

    Placement: 3,

    Result: 2,

    Event: 1

  };

  // Sorting
  const sortedNotifications = [...notifications].sort((a, b) => {

    if (priority[b.Type] !== priority[a.Type]) {

      return priority[b.Type] - priority[a.Type];

    }

    return new Date(b.Timestamp) - new Date(a.Timestamp);

  });

  // Filter
  const filteredNotifications =

    type === "All"

      ? sortedNotifications

      : sortedNotifications.filter(

          (notification) => notification.Type === type

        );

  return (

    <Container maxWidth="md">

      <Box mt={5}>

        <Typography

          variant="h3"

          fontWeight="bold"

          gutterBottom

        >

          Campus Notifications

        </Typography>

        <NotificationFilter

          value={type}

          onChange={setType}

        />

        <br />
        <br />

        {

          filteredNotifications.length === 0 ?

          (

            <Typography>

              No Notifications Found

            </Typography>

          )

          :

          (

            filteredNotifications.map((notification) => (

              <NotificationCard

                key={notification.ID}

                notification={notification}

              />

            ))

          )

        }

      </Box>

    </Container>

  );

}