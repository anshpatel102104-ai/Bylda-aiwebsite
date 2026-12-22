import { renderToString } from "react-dom/server";
import { App, routes } from "./App";
import { catalog, href, areas, legacy, questions } from "./catalog";
export { routes, questions };
export function render(path: string, article = "") {
  const key = areas.find((k) => href(k) === path + "/") || legacy[path];
  return {
    html: renderToString(<App path={path} article={article} />),
    title: key ? catalog[key][1] + " | Bylda" : undefined,
    description: key ? catalog[key][3] : undefined,
  };
}
