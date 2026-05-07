sap.ui.define([
    "sap/m/library",
    "sap/ui/model/type/Currency"
], function (mobileLibrary, Currency) {
    "use strict";

    return {
        formatMail: function (sEid) {
            if (!sEid) { return ""; }
            
            var oBundle = this.getOwnerComponent().getModel("i18n").getResourceBundle();
            
            return mobileLibrary.URLHelper.normalizeEmail(
                sEid + oBundle.getText("domain"),
                oBundle.getText("mailSubject", [sEid]),
                oBundle.getText("mailBody")
            );
        },

        formatStockValue: function (fUnitPrice, iStockLevel, sCurrCode) {
            var fPrice = fUnitPrice || 0;
            var iStock = iStockLevel || 0;
            var sCurrency = sCurrCode || "USD";

            var oCurrency = new Currency();
            return oCurrency.formatValue([fPrice * iStock, sCurrency], "string");
        }
    };
});