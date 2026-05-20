"use client";

import Image from "next/image";
import styles from "./page.module.css";
import { CanvasProvider } from "./components/CanvasProvider";
import TextString from "./components/TextString";
import { MouseProvider } from "./components/MouseProvider";
import {
  useEffect, useRef, useState, createContext,
  useContext,
} from "react";
import { useMouse } from "./components/MouseProvider";



export default function Home() {

  const [wikiData, setWikiData] = useState(null);

  let summary;

  useEffect(() => {
    const url = "https://en.wikipedia.org/api/rest_v1/page/summary/Girls_Band_Cry";
    fetch("/api/wiki?url=" + encodeURIComponent(url))
      .then(r => r.json())
      .then(setWikiData);
    summary = wikiData?.extract;
    console.log("Summary: ", summary);
  }, [])



  return (
    <div className={styles.page}>
      <MouseProvider>
        <CanvasProvider>
          <TextString x={100} y={100} text=".selkcip 72 evah I" />
        </CanvasProvider>
      </MouseProvider>
      <div>]
      </div>
    </div >
  );
}
