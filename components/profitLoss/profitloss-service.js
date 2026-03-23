var app = angular.module("profitLoss-service", [])
app.service('ProfitLossService', ['$http', '$rootScope', '$cookies', '$window', '$filter', function ($http, $rootScope, $cookies, $window, $filter) {



    //------------------------ GET /finance/report/profitLossIndAS----------------------------//
    this.getProfitLossIndAs = function (data, config) {
        return $http.get($rootScope.gatewayRouter + '/finance/report/profitLossIndAS?fromDate=' + data.fromDate + '&toDate=' + data.toDate + '&reportID=' + data.reportID, data, config);
    };


    //------------------------ GET /finance/report/profitLossIndAS----------------------------//
    this.getProfitLossApi = function (data, config) {
        return $http.get($rootScope.gatewayRouter + '/finance/report/profitLoss?fromDate=' + data.fromDate + '&toDate=' + data.toDate, data, config);
    };

    //------------------------ GET /finance/report/ProfitLossByLedger----------------------------//
    this.getProfitLossByLedgerApi = function (data, config) {
        return $http.get($rootScope.gatewayRouter + '/finance/report/ProfitLossByLedger?fromDate=' + data.fromDate + '&toDate=' + data.toDate + '&rptType=' + data.rptType, data, config);
    };



    //-------------------------GET /finance/report/profitLossDetailsForLabel ----------------------//

    //finance/report/profitLossDetailsForLabel?groupID=0&fromDate=2018-04-01&toDate=2019-03-31
    this.getProfitLossDetail = function (data, config) {
        return $http.get($rootScope.gatewayRouter + '/finance/report/profitLossDetailsForLabel?groupID=' + data.groupID + '&fromDate=' + data.fromDate + '&toDate=' + data.toDate, data, config);
    };


    // //------------------------ getTrialBalanceGroupDetail----------------------------//
    // this.getTrialBalanceGroupDetail = function (data, config) {
    //     return $http.get($rootScope.gatewayRouter + '/finance/report/trialBalanceGroupDetails?fromDate=' + data.fromDate + '&toDate=' + data.toDate + '&categoryID=' + data.categoryID, data, config);
    // };


    //trialBalanceDetailsFromCategory
    //------------------------ getTrialBalanceGroupDetail----------------------------//
    this.getTrialBalanceGroupDetail = function (data, config) {
        return $http.get($rootScope.gatewayRouter + '/finance/report/trialBalanceDetailsFromCategory?fromDate=' + data.fromDate + '&toDate=' + data.toDate + '&categoryID=' + data.categoryID, data, config);
    };

    //------------------------ getStatementApi ----------------------------//
    this.getStatementApi = function (data, config) {
        return $http.get($rootScope.gatewayRouter + '/finance/ledgers/statement?ledgerID=' + data.ledgerID + '&fromDate=' + data.fromDate + '&toDate=' + data.toDate, data, config);
    };

    //------------------------ getSummaryApi ----------------------------//
    this.getSummaryApi = function (data, config) {
        return $http.get($rootScope.gatewayRouter + '/finance/transaction/monthlySummary?ledgerID=' + data.ledgerID + '&fromDate=' + data.fromDate + '&toDate=' + data.toDate, data, config);
    };

 //------------Get PDF ProfitLossReport ----------------------------//
    this.getDownloadPDFProfitLossApi = function (data, config) {
        return $http.get($rootScope.gatewayRouter + '/finance/printService/printProfitLossReport?fromDate=' + data.fromDate + '&uptoDate=' + data.uptoDate + '&rpType=' + data.rpType + '&formatType=' + data.formatType, data, config);
    };

  // http://134.209.148.90:9095/finance/report/ProfitLossLedgersForGroup?groupID=1&fromDate=2024-01-01&toDate=2025-01-01
//------------------------ getSummaryApi ----------------------------//
    this.getProfitLossReportByGroupIDApi = function (data, config) {
        return $http.get($rootScope.gatewayRouter + '/finance/report/ProfitLossLedgersForGroup?groupID=' + data.groupID + '&fromDate=' + data.fromDate + '&toDate=' + data.toDate, data, config);
    };

}]);