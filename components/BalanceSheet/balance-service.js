var app = angular.module("balance-service", [])
app.service('BalanceService', ['$http', '$rootScope', '$cookies', '$window', '$filter', function ($http, $rootScope, $cookies, $window, $filter) {



    //------------------------ GET /finance/report/balanceSheetIndAS----------------------------//
    this.getBalanceSheet = function (data, config) {
        return $http.get($rootScope.gatewayRouter + '/finance/report/balanceSheetIndAS?fromDate=' + data.fromDate + '&toDate=' + data.toDate + '&reportID=' + data.reportID, data, config);
    };


    //----------------------GET /finance/report/balanceSheet--------------------------------//
    this.getFinanceBalanceSheet = function (data, config) {
        return $http.get($rootScope.gatewayRouter + '/finance/report/balanceSheet?fromDate=' + data.fromDate + '&toDate=' + data.toDate, data, config);
    };


     //----------------------GET /finance/report/BalanceSheetByLedger--------------------------------//
    this.getBalanceSheetReportByLedgerApi = function (data, config) {
        return $http.get($rootScope.gatewayRouter + '/finance/report/BalanceSheetByLedger?fromDate=' + data.fromDate + '&toDate=' + data.toDate + '&rptType=' + data.rptType, data, config);
    };
 //------------Get PDF ProfitLossReport ----------------------------//
    this.getDownloadBalanceSheetReportApi = function (data, config) {
        return $http.get($rootScope.gatewayRouter + '/finance/printService/printBalanceSheetReport?fromDate=' + data.fromDate + '&uptoDate=' + data.uptoDate + '&rpType=' + data.rpType , data, config);
    };
 //----------------------GET /finance/printService/printTrailBalanceReport-----------------------------//

  this.getDownloadTrailBalanceReportApi = function (data, config) {
    return $http.get($rootScope.gatewayRouter + '/finance/printService/printTrailBalanceReport?fromDate=' + data.fromDate + '&uptoDate=' + data.uptoDate + '&rpType=' + data.rpType + '&subType=' +data.subType, data, config);
};

     //------------------------ trialBalanceDetailsFromCategory----------------------------//
     this.gettrialBalanceDetailsFromCategory = function (data, config) {
        return $http.get($rootScope.gatewayRouter + '/finance/report/trialBalanceDetailsFromCategory?fromDate=' + data.fromDate + '&toDate=' + data.toDate + '&categoryID=' + data.categoryID, data, config);
    };

    //--------------------------- Invoice Html ------------------------------//
	this.printShareRegister = function (data, config) {
		return $http.get($rootScope.gatewayRouter + '/compliance/member/print/shareRegister', data, config);
	};

    //-----------------------------/finance/report/balanceSheetDetailsForLabel----------------------------//
    this.getBalanceSheetDetail = function (data, config) {
        return $http.get($rootScope.gatewayRouter + '/finance/report/balanceSheetDetailsForLabel?fromDate=' + data.fromDate + '&toDate=' + data.toDate + '&labelID=' + data.labelID, data, config);
    };

    //------------------------ getStatementApi ----------------------------//
    this.getStatementApi = function (data, config) {
        return $http.get($rootScope.gatewayRouter + '/finance/ledgers/statement?ledgerID=' + data.ledgerID + '&fromDate=' + data.fromDate + '&toDate=' + data.toDate, data, config);
    };

    //------------------------ getSummaryApi ----------------------------//
    this.getSummaryApi = function (data, config) {
        return $http.get($rootScope.gatewayRouter + '/finance/transaction/monthlySummary?ledgerID=' + data.ledgerID + '&fromDate=' + data.fromDate + '&toDate=' + data.toDate, data, config);
    };


    //AI generated Report

this.GetAIBalanceSheetReport = function(data, config) {
    return $http.post($rootScope.gatewayRouter + '/finance/ai/analyze/balanceSheet?fromDate=' + data.fromDate + '&toDate=' + data.toDate + '&reportType=' + data.reportType + '&prompt=' + encodeURIComponent(data.prompt),
        {
            prompt: data.prompt,
            reportType: 'G' // Setting the reportType directly in the body
        },
        config
    );
};



}]);