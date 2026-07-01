import { useEffect, useState } from "react";
import { fetchNotifications } from "../api/notifications";

export default function useNotifications() {

    const [notifications,setNotifications]=useState(null);

    useEffect(() => {

        async function loadNotifications() {

            const data = await fetchNotifications();
            setNotifications(data);

        }

        loadNotifications();

    }, []);

    return notifications;

}