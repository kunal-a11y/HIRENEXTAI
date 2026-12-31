import { useEffect, useState } from "react";

const yearFormat = new Intl.DateTimeFormat("en-IN", {
  year: "numeric",
  timeZone: "Asia/Kolkata",
});

function currentYear() {
  return yearFormat.format(new Date());
}

export function CopyrightYear() {
  const [year, setYear] = useState(currentYear);

  useEffect(() => {
    const refresh = () => setYear(currentYear());
    refresh();
    const timer = window.setInterval(refresh, 60000);
    window.addEventListener("pageshow", refresh);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("pageshow", refresh);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);

  return <>{year}</>;
}
