import { useEffect, useState } from "react";
import { fetchData } from "../utils/datafetching";

function User() {
  const [message, setMessage] = useState(null);

  useEffect(() => {
    fetchData().then((res) => setMessage(res.message));
  },[]);

  return <p data-testid="message">{message}</p>;
}

export default User;
