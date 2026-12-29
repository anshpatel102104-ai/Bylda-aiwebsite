import { createRoot, hydrateRoot } from "react-dom/client";
import { App } from "./App";
import { installByldaPickers } from "./ui/bylda-picker";
import "./ui/bylda-picker.css";

installByldaPickers();
const root = document.getElementById("root")!;
const path =
  window.location.pathname.replace(/\/index\.html$|\.html$|\/$/, "") || "/";
const article = document.getElementById("article")?.innerHTML;
const app = <App path={path} article={article} />;
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
