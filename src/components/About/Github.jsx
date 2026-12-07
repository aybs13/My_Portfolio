import React from "react";
import GitHubCalendar from "react-github-calendar";
import { Row } from "react-bootstrap";
import { useModeGelap } from "../useMode";

function Github() {
  const gelap = useModeGelap();
  return (
    <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
      <h1 className="project-heading" style={{ paddingBottom: "20px" }}>
        Days I <strong className="purple">Code</strong>
      </h1>
      <GitHubCalendar
        username="aybs13"
        blockSize={15}
        blockMargin={5}
        theme={{
          light: ["#f1ebff", "#d6c8ff", "#b39bff", "#8f6fff", "#6a48e6"],
          dark: ["#1d1740", "#3b2c80", "#5b44b8", "#8466f0", "#b39dff"],
        }}
        colorScheme={gelap ? "dark" : "light"}
        fontSize={16}
      />
    </Row>
  );
}

export default Github;
