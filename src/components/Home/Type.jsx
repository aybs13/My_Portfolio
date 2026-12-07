import React from "react";
import Typewriter from "typewriter-effect";
import { useLang } from "../../i18n";

function Type() {
  const { t } = useLang();
  return (
    <Typewriter
      options={{
        strings: t("type"),
        autoStart: true,
        loop: true,
        delay: 45,
        deleteSpeed: 25,
      }}
    />
  );
}

export default Type;
