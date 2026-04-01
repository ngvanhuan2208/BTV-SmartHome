import { useEffect } from "react";
import { socket } from "../services/socket";
import toast from "react-hot-toast";

export function useSocketNotification() {
  useEffect(() => {
    socket.connect();
    socket.on("notification", (payload) => {
      toast.success(payload?.message || "New notification");
    });
    return () => {
      socket.off("notification");
      socket.disconnect();
    };
  }, []);
}
