sap.ui.define([
  "sap/ui/core/UIComponent",
  "sap/ui/model/json/JSONModel"
], function (UIComponent, JSONModel) {
  "use strict";

  return UIComponent.extend("antiGravity.Component", {
    metadata: {
      manifest: "json"
    },

    init: function () {
      UIComponent.prototype.init.apply(this, arguments);

      // Apply saved theme
      var savedTheme = localStorage.getItem("ag_theme") || "sap_fiori_3_dark";
      sap.ui.getCore().applyTheme(savedTheme);

      var simModel = this.getModel("sim");
      simModel.setProperty("/theme", savedTheme.includes("dark") ? "dark" : "light");

      // Initialize router
      this.getRouter().initialize();
    }
  });
});
