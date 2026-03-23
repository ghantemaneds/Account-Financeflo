// Common services
var app = angular.module("cost-service", [])
// Data services
app.service('CostService', ['$http', '$rootScope', '$cookies', '$window', '$filter', function ($http, $rootScope, $cookies, $window, $filter) {


    //----------------------------------------Cost Center--------------------------------//

    //------------------------ getAllCostCenter ----------------------------//
    this.getAllCostCenterApi = function (data, config) {
        return $http.get($rootScope.gatewayRouter + '/finance/costCenter/getAll', data, config);
    };

    //------------------------- /finance/costCenter/create ----------------------//
    this.createCostApi = function (data, config) {
        return $http.post($rootScope.gatewayRouter + '/finance/costCenter/create', data, config);
    };

    //------------------------- /finance/costCenter/update ----------------------//
    this.updateCostApi = function (data, config) {
        return $http.post($rootScope.gatewayRouter + '/finance/costCenter/update', data, config);
    };

    //------------------------- /finance/costCenter/delete ----------------------//
    this.deleteCostApi = function (data, config) {
        return $http.delete($rootScope.gatewayRouter + '/finance/costCenter/delete?costCenterID=' + data.costCenterID, data, config);
    };





    //----------------------------------------Cost Center Report--------------------------------//


    //------------------------ getProjectDetailsTagWiseApi ----------------------------//
    this.getProjectDetailsTagWiseApi = function (data, config) {
        return $http.post($rootScope.gatewayRouter + '/finance/costCenter/incomeExpense', data, config);
    };

    //------------------------ getTagWiseAssetVsLiabilityApi ----------------------------//
    this.getTagWiseAssetVsLiabilityApi = function (data, config) {
        return $http.post($rootScope.gatewayRouter + '/finance/costCenter/assetLiability', data, config);
    };

    //------------------------ getViewReportTagWiseApi ----------------------------//
    this.getViewReportTagWiseApi = function (data, config) {
        return $http.post($rootScope.gatewayRouter + '/finance/costCenter/transactions', data, config);
    };

    //------------------------ getCashFlowCostCenterApi ----------------------------//
    this.getCashFlowCostCenterApi = function (data, config) {
        return $http.post($rootScope.gatewayRouter + '/finance/costCenter/cashflow', data, config);
    };


    //------------------------ getCashFlowCostCenterApi ----------------------------//
    this.getCashFlowCostCenterLedgerReportApi = function (data, config) {
        return $http.post($rootScope.gatewayRouter + '/finance/costCenter/cashBasedCostCenterLedgerReport', data, config);
    };




    //----------------------------------------Cost Center Category--------------------------------//

    //------------------------ getCostCategoryApi ----------------------------//
    this.getCostCategoryApi = function (data, config) {
        return $http.get($rootScope.gatewayRouter + '/finance/costCenter/category/getAll', data, config);
    };

    //------------------------- createCostCategoryApi ----------------------//
    this.createCostCategoryApi = function (data, config) {
        return $http.post($rootScope.gatewayRouter + '/finance/costCenter/category/create?groupName=' + data.groupName + '&description=' + data.description, data, config);
    };

    //------------------------- updateCostCategoryApi ----------------------//
    this.updateCostCategoryApi = function (data, config) {
        return $http.post($rootScope.gatewayRouter + '/finance/costCenter/category/update?groupID=' + data.groupID + '&groupName=' + data.groupName + '&description=' + data.description, data, config);
    };

    //------------------------- deleteCostCategoryApi ----------------------//
    this.deleteCostCategoryApi = function (data, config) {
        return $http.delete($rootScope.gatewayRouter + '/finance/costCenter/category/delete?groupID=' + data.groupID, data, config);
    };

    //----------------------View Category details-------------------//     
    this.getViewListbyCategoryApi = function (data, config) {
        return $http.get($rootScope.gatewayRouter + '/finance/costCenter/category/listCostCenters?costCenterCategoryID=' + data.costCenterCategoryID, data, config);
    };

    //----------------------LinkCostCategoryApi-------------------//     
    this.LinkCostCategoryApi = function (data, config) {
        return $http.post($rootScope.gatewayRouter + '/finance/costCenter/category/linkCostCenter?costCenterGroupID=' + data.costCenterGroupID + '&costCenterID=' + data.costCenterID, data, config);
        // /finance/projects/linkCostCenterToCategory?costCenterGroupID=10&costCenterID=3
    };

    //----------------------removeCCFromCategoryApi-------------------//     
    this.removeCCFromCategoryApi = function (data, config) {
        return $http.delete($rootScope.gatewayRouter + '/finance/costCenter/category/removeCostCenter?costCenterGroupID=' + data.costCenterGroupID + '&costCenterID=' + data.costCenterID, data, config);
    };





    //----------------------------------------Cost Center Category Report--------------------------------//

    //------------------------ getViewReportCategoryWiseApi ----------------------------//
    this.getViewReportCategoryWiseApi = function (data, config) {
        return $http.post($rootScope.gatewayRouter + '/finance/costCenter/category/transactions', data, config);
    };

    //------------------------ getProjectDetailsCategoryWiseApi ----------------------------//
    this.getProjectDetailsCategoryWiseApi = function (data, config) {
        return $http.post($rootScope.gatewayRouter + '/finance/costCenter/category/projectDetailsCategoryWise', data, config);
    };


 // /finance/costCenter/incomeExpenseByTag?tagsCsv=t&fromDate=t&toDate=t&rptType=t
   this.getCostCenterByReportTypeApi = function (data, config) {
    return $http.get($rootScope.gatewayRouter + '/finance/costCenter/incomeExpenseByTag?tagsCsv='+ data.tagsCsv + '&fromDate=' + data.fromDate + '&toDate=' + data.toDate + '&rptType=' + data.rptType , data, config);
};



//cost center summary report
///finance/costCenter/IncExpCostCenterWiseSummary?fromDate=2024-04-01&toDate=2025-03-31
this.getCostCenterIncExpSummaryReportApi = function (data, config) {
    return $http.get($rootScope.gatewayRouter + '/finance/costCenter/IncExpCostCenterWiseSummary?fromDate='+ data.fromDate + '&toDate=' + data.toDate , data, config);
};


//print services

//http://134.209.148.90:9095/finance/printService/printCostCentreAssetVsLiability?fromDate=tt&toDate=4&projectName=Project%20Management&type=PP

this.getCOstCenterPrintForAssetLiabilityApi = function (data, config) {
    return $http.get($rootScope.gatewayRouter + '/finance/printService/printCostCentreAssetVsLiability?fromDate='+ data.fromDate + '&toDate=' + data.toDate + '&projectName=' + data.projectName + '&type=' + data.type , data, config);
};

//http://134.209.148.90:9095/get /finance/printService/printCostCentreIncomeVsExpense


this.getCostCenterPrintForIncomeVsExpenseApi = function (data, config) {
    return $http.get($rootScope.gatewayRouter + '/finance/printService/printCostCentreIncomeVsExpense?fromDate='+ data.fromDate + '&toDate=' + data.toDate + '&projectName=' + data.projectName + '&type=' + data.type , data, config);
};


///finance/costCenter/summary?rootID=1&fromDate=2025-04-01&toDate=2026-03-31
///finance/costCenter/summary?rootID=1&ledgerID=103&acronyms=ServiceCharge&fromDate=2024-04-01&toDate=2025-03-31


this.getCostCenterCommonReportForAllTypeApi = function (data, config) {
    return $http.get($rootScope.gatewayRouter +'/finance/costCenter/summary?rootID='+ data.rootID + '&ledgerID=' + data.ledgerID + '&acronyms=' + data.acronyms + '&fromDate=' + data.fromDate + '&toDate=' + data.toDate , data, config);
};


///finance/costCenter/detailedSummary?rootID=1%2C2&fromDate=2025-04-01&toDate=2026-03-31
this.getCostCenterCommonReportForAllTypePrintApi = function (data, config) {
    return $http.get($rootScope.gatewayRouter +'/finance/costCenter/detailedSummary?rootID='+ data.rootID +  '&fromDate=' + data.fromDate + '&toDate=' + data.toDate , data, config);
};
}]);