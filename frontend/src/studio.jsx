import React from "react";
import { createRoot } from "react-dom/client";
import Ribbon from "./components/Ribbon.jsx";
import Home from "./components/Home.jsx";
import Doctors from "./components/Doctors.jsx";
import Visits from "./components/Visits.jsx";

const roots = {};
for (const name of ["home", "directory", "visits", "sculpture"])
  roots[name] = createRoot(document.getElementById(name));
window.paintPortal = (route, data, active, activity) => {
  const props = { data, active, activity };
  roots.home.render(!route ? <Home {...props} /> : null);
  roots.sculpture.render(
    route === "call" ? <Ribbon voice activity={activity} /> : null,
  );
  if (route === "doctors") roots.directory.render(<Doctors data={data} />);
  roots.visits.render(route === "visits" ? <Visits data={data} /> : null);
};

