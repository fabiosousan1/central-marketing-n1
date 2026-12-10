import React from "react";
import { createRoot } from "react-dom/client";
import { Route } from "../src/routes/index";
import "../src/styles.css";
const Page = Route.options.component;
if (!Page) throw new Error("Página inicial indisponível");
createRoot(document.getElementById("root")!).render(<Page />);
