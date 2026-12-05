import { renderToString } from "react-dom/server";
import App from "./App";
import { seoForPath } from "./lib/route-seo";

export function render(path: string) {
  return renderToString(<App initialPath={path} />);
}

export { seoForPath };
