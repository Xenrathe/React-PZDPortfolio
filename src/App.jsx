import { useState } from "react";
import "./App.css";
import ImageOverlay from "./components/ImageOverlay";
import ProjectOverlay from "./components/ProjectOverlay";
import TopLeftTriangle from "./components/TopLeftTriangle";
import TopCenterHeader from "./components/CenterDisplay";
import TopRightTriangle from "./components/TopRightTriangle";
import CenterDisplay from "./components/CenterDisplay";

import tttScreen from "./assets/ol-ttt.jpg";

function App() {
  const sampleProjectData = {
    idname: "ttt",
    title: "Tabletop Tavern",
    screenshot: tttScreen,
    hostedUrl: "https://tabletop-tavern.fly.dev/",
    hostPlat: "fly.dev",
    gitUrl: "https://github.com/Xenrathe/Rails-event_planner",
    description:
      "is a toy app that would be used to help players & DMs of tabletop RPGs (D&D, Pathfinder, etc) find and host games. Users can create characters in different rulesets and then host or find adventures based on a variety of filters.",
    framework: "Rails",
    css: "Vanilla",
    js: "Stimulus",
    other:
      "ActionCable Channels for chatrooms (w/ Redis server for production)",
  };

  return (
    <div
      id="app"
      className="ctheme dark-mode slate-mode bg-slate-500 text-slate-50 max-h-screen"
    >
      <ImageOverlay />
      <ProjectOverlay projectData={sampleProjectData} />
      <div className="grid grid-cols-5 grid-rows-8 max-h-screen gap-4">
        <TopLeftTriangle />
        <TopCenterHeader />
        <TopRightTriangle />
        <CenterDisplay />
      </div>
    </div>
  );
}

export default App;
