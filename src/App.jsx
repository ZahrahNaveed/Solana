import React from "react";
import {
  NavBar,
  Hero,
  Courses,
  CTA,
  Footer,
  GetStarted,
  Resources,
} from "./components";
import styles from "./style";

const App = () => {
  return (
    <div>
      <div className={`${styles.paddingX} ${styles.flexCenter}`}>
        <div className={`${styles.boxWidth}`}>
          <NavBar />
        </div>
      </div>
      <Hero />
    </div>
  );
};

export default App;
