sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/ui/model/json/JSONModel"
], (BaseController, JSONModel) => {
  "use strict";

  return BaseController.extend("sapips.training.jsonbinding.controller.App", {
      onInit() {
        var sPath = sap.ui.require.toUrl("sapips/training/jsonbinding/model/Products.json");
        var oModel = new JSONModel(sPath);
        this.getView().setModel(oModel, "ProductCollection");
      },
      onListItemPress: function(oEvent){
        var oContext = oEvent.getSource().getBindingContext("ProductCollection");
        var oForm = this.byId("idForm4");
        oForm.setBindingContext(oContext, "ProductCollection");
      }
  });
});