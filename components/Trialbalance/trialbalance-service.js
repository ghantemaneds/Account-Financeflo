var app = angular.module("trailBalance-service", [])
app.service('TrailBalanceService', ['$http', '$rootScope', '$cookies', '$window', '$filter', function($http, $rootScope, $cookies, $window, $filter) {



    //------------------------ GET /finance/report/trialBalance----------------------------//
    this.getTrialBalanceList = function(data, config) {
        return $http.get($rootScope.gatewayRouter + '/finance/report/trialBalance?fromDate=' + data.fromDate + '&toDate=' + data.toDate, data, config);
    };



    //------------------------ /finance/report/trialBalanceDetails----------------------------//
    this.getTrialBalanceDetail = function(data, config) {
        return $http.get($rootScope.gatewayRouter + '/finance/report/trialBalanceDetails?fromDate=' + data.fromDate + '&toDate=' + data.toDate + '&groupID=' + data.groupID, data, config);
    };



    //------------------------ /finance/report/trialBalanceDetails----------------------------//
    ///finance/report/getTrialBalanceByType?fromDate=2023-10-01&uptoDate=2023-10-31&rpType=G
    this.getTrialBalanceByTypeApi = function(data, config) {
        return $http.get($rootScope.gatewayRouter + '/finance/report/getTrialBalanceByType?fromDate=' + data.fromDate + '&uptoDate=' + data.uptoDate + '&rpType=' + data.rpType, data, config);
    };


    //------------------------ getStatementApi ----------------------------//
    this.getStatementApi = function(data, config) {
        return $http.get($rootScope.gatewayRouter + '/finance/ledgers/statement?ledgerID=' + data.ledgerID + '&fromDate=' + data.fromDate + '&toDate=' + data.toDate, data, config);
    };

    //------------------------ getSummaryApi ----------------------------//
    this.getSummaryApi = function(data, config) {
        return $http.get($rootScope.gatewayRouter + '/finance/transaction/monthlySummary?ledgerID=' + data.ledgerID + '&fromDate=' + data.fromDate + '&toDate=' + data.toDate, data, config);
    };


 // /finance/report/getIncomeExpenseStatement?rootID=1&fromDate=2023-10-01&toDate=2023-10-02&reportType=L
    this.getIncomeExpenseReportByTypeApi = function(data, config) {
        return $http.get($rootScope.gatewayRouter + '/finance/report/getIncomeExpenseStatement?rootID=' + data.rootID + '&fromDate=' + data.fromDate + '&toDate=' + data.toDate +'&reportType=' + data.reportType, data, config);
    };


    //----------------------GET /finance/printService/printTrailBalanceReport-----------------------------//

  this.getDownloadBalanceSheetReportApi = function (data, config) {
    return $http.get($rootScope.gatewayRouter + '/finance/printService/printTrailBalanceReport?fromDate=' + data.fromDate + '&uptoDate=' + data.uptoDate + '&rpType=' + data.rpType + '&subType=' +data.subType, data, config);
};

//-------------------GET /finance/printService/printExpensesReport--------------------------------//
this.getDownloadExpenseStatementReportApi = function (data, config) {
    return $http.get($rootScope.gatewayRouter + '/finance/printService/printExpensesReport?fromDate=' + data.fromDate + '&uptoDate=' + data.uptoDate + '&rpType=' + data.rpType + '&subType=' +data.subType+ '&rootID='+data.rootID, data, config);
};

//-------------------GET /finance/printService/printIncomeReport--------------------------------//
this.getDownloadIncomeStatementReportApi = function (data, config) {
    return $http.get($rootScope.gatewayRouter + '/finance/printService/printIncomeReport?fromDate=' + data.fromDate + '&uptoDate=' + data.uptoDate + '&rpType=' + data.rpType + '&subType=' +data.subType+ '&rootID='+data.rootID, data, config);
};


//AI generated Report

this.GetAIReport = function(data, config) {
    return $http.post($rootScope.gatewayRouter + '/finance/ai/analyze/incomeOrExpenseStatement?rootID=' + data.rootID + '&fromDate=' + data.fromDate + '&toDate=' + data.toDate + '&reportType=' + data.reportType + '&prompt=' + encodeURIComponent(data.prompt),
        {
            prompt: data.prompt,
            reportType: 'G' // Setting the reportType directly in the body
        },
        config
    );
};


this.GetAITrialBalanceSheetReport = function(data, config) {
    return $http.post($rootScope.gatewayRouter + '/finance/ai/analyze/trialBalance?fromDate=' + data.fromDate + '&toDate=' + data.toDate + '&reportType=' + data.reportType + '&prompt=' + encodeURIComponent(data.prompt),
        {
            prompt: data.prompt,
            reportType: 'G' // Setting the reportType directly in the body
        },
        config
    );
};
}]);