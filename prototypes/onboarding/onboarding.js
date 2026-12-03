import React from "https://esm.sh/react@19.2.0";
import { createRoot } from "https://esm.sh/react-dom@19.2.0/client";
function Onboarding(){return React.createElement(React.Fragment,null,
React.createElement("a",{className:"back",href:"/prototypes/"},"Back to prototypes"),
React.createElement("main",{className:"stage","aria-label":"Onboarding prototype"},
React.createElement("section",{className:"canvas","aria-label":"Blank onboarding canvas, 1920 by 1080"})));}
createRoot(document.getElementById("root")).render(React.createElement(Onboarding));
