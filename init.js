sap.ui.define([], function () {
  "use strict";
  // Bootstrap module loaded via data-sap-ui-oninit
  sap.ui.require(["sap/ui/core/ComponentContainer"], function (ComponentContainer) {
    new ComponentContainer({
      name: "antiGravity",
      settings: { id: "antiGravity" },
      async: true
    }).placeAt("content");
  });
});
