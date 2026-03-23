var app = angular.module("report-services", [])
app.service('reportService', ['$http', '$rootScope', '$cookies', '$window', '$filter', function ($http, $rootScope, $cookies, $window, $filter) {

  //POST /finance/transaction/reports/report/monthWiseReceiptPaymentBreakUpReport
  //------------------------- Single Transaction ----------------------//
  this.getmonthWiseReceiptPaymentBreakUpReport = function (data, config) {
    return $http.post($rootScope.gatewayRouter + '/finance/transaction/reports/report/monthWiseReceiptPaymentBreakUpReport', data, config);
  };

  //POST /finance/transaction/reports/report/monthWiseCashFlowtBreakUpReport
  this.getmonthWiseCashFlowtBreakUpReport = function (data, config) {
    return $http.post($rootScope.gatewayRouter + '/finance/transaction/reports/report/monthWiseCashFlowtBreakUpReport', data, config);
  };

  //------------------------ getCashBasedLedgerReportApi ----------------------------//
  this.getCashBasedLedgerReportApi = function (data, config) {
    return $http.get($rootScope.gatewayRouter + '/finance/report/cashBasedLedgerReport?fromDate=' + data.fromDate + '&toDate=' + data.toDate + '&groupID=' + data.groupID + '&type=' + data.type, data, config);
  };


 //------------------------ getCashBasedLedgerReportApi /finance/report/getCashFlowLedgers?fromDate=tt&toDate=4&reportType=D&groupID=23----------------------------//
  this.getCashFlowGroupDetailApi = function (data, config) {
    return $http.get($rootScope.gatewayRouter + '/finance/report/getCashFlowLedgers?fromDate=' + data.fromDate + '&toDate=' + data.toDate + '&reportType=' + data.reportType + '&groupID=' + data.groupID, data, config);
  };



  //----------------------------------------------Consolidated Reports Services-------------------------------------------//

  //------------------------ getConsolidatedProftLossReportApi ----------------------------//
  this.getConsolidatedProftLossReportApi = function (data, config) {
    return $http.get($rootScope.gatewayRouter + '/finance/consolidated/report/consolidatedProfitLoss?fromDate=' + data.fromDate + '&toDate=' + data.toDate, data, config);
  };

//------------------------ NEW getConsolidatedProftLossReportApi ----------------------------//
  this.getConsolidatedProfitLossReportByTypeApi = function (data, config) {
    return $http.get($rootScope.gatewayRouter + '/finance/consolidated/report/profitLoss?fromDate=' + data.fromDate + '&toDate=' + data.toDate + '&type=' + data.type , data, config);
  };

  //------------------------ getConsolidatedBalanceSheetReportApi ----------------------------//
  this.getConsolidatedBalanceSheetReportApi = function (data, config) {
    return $http.get($rootScope.gatewayRouter + '/finance/consolidated/report/consolidatedBalanceSheet?fromDate=' + data.fromDate + '&toDate=' + data.toDate, data, config);
  };

  //------------------------ getConsolidatedTrialBalanceReportApi ----------------------------//
  this.getConsolidatedTrialBalanceReportApi = function (data, config) {
    return $http.get($rootScope.gatewayRouter + '/finance/consolidated/report/consolidatedTrialBalance?fromDate=' + data.fromDate + '&toDate=' + data.toDate, data, config);
  };

  //------------------------ getViewTrialBalanceDetailsApi ----------------------------//
  this.getViewTrialBalanceDetailsApi = function (data, config) {
    return $http.get($rootScope.gatewayRouter + '/finance/consolidated/report/consolidatedTrialBalanceDetails?fromDate=' + data.fromDate + '&toDate=' + data.toDate + '&groupID=' + data.groupID, data, config);
  };

  //------------------------ getConsolidatedCashFlowReportApi ----------------------------//
  this.getConsolidatedCashFlowReportApi = function (data, config) {
    return $http.get($rootScope.gatewayRouter + '/finance/consolidated/report/consolidatedMonthWiseCashFlowtBreakUpReport?fromDate=' + data.fromDate + '&toDate=' + data.toDate, data, config);
  };
//------------------------ NEW API getConsolidatedCashFlowReportApi ----------------------------//
  this.getConsolidatedCashFlowGroupReportApi = function (data, config) {
    return $http.get($rootScope.gatewayRouter + '/finance/consolidated/report/cashFlowReports?fromDate=' + data.fromDate + '&toDate=' + data.toDate, data, config);
  };

//------------------------ NEW get /finance/consolidated/report/cashFlowReportByGroup ----------------------------//
  this.getConsolidatedCashFlowReportByGroupIDApi = function (data, config) {
    return $http.get($rootScope.gatewayRouter + '/finance/consolidated/report/cashFlowReportByGroup?fromDate=' + data.fromDate + '&toDate=' + data.toDate + '&type=' + data.type + '&groupName=' + data.groupName, data, config);
  };

//http://134.209.148.90:9095/finance/consolidated/report/getCashFlowLedgers?orgID=14&fromDate=tt&toDate=4&type=PP&groupName=5

  this.getConsolidatedCashFlowReportForLedgerByOrgIDApi = function (data, config) {
    return $http.get($rootScope.gatewayRouter + '/finance/consolidated/report/getCashFlowLedgers?orgID=' + data.orgID + '&fromDate=' + data.fromDate + '&toDate=' + data.toDate + '&type=' + data.type + '&groupName=' + data.groupName, data, config);
  };

//------------------------ NEW get /finance/consolidated/report/ProfitLossGroups----------------------------//
  this.getConsolidatedProfitLossReportByGroupNameApi = function (data, config) {
    return $http.get($rootScope.gatewayRouter + '/finance/consolidated/report/ProfitLossGroups?fromDate=' + data.fromDate + '&toDate=' + data.toDate + '&groupName=' + data.groupName, data, config);
  };

  //------------------------ getConsolidatedCashBasedLedgerReportApi ----------------------------//
  this.getConsolidatedCashBasedLedgerReportApi = function (data, config) {
    return $http.get($rootScope.gatewayRouter + '/finance/consolidated/report/consolidatedCashBasedLedgerReport?fromDate=' + data.fromDate + '&toDate=' + data.toDate + '&groupID=' + data.groupID + '&type=' + data.type, data, config);
  };

	 ///finance/printService/printFixedAssetReport?fromDate=tt&uptoDate=t&rpType=t&subType=t&categoryCSV=n

//----------------------printFixedAssetReport----------------------------------------//
  this.getDownloadFixedAssetReportApi = function (data, config) {
    return $http.get($rootScope.gatewayRouter + '/finance/printService/printFixedAssetReport?fromDate=' + data.fromDate + '&uptoDate=' + data.uptoDate + '&rpType=' + data.rpType + '&subType=' + data.subType + '&categoryCSV=' + data.categoryCSV, data, config);
  };


  //GET /finance/printService/printInvestmentAssetReport

  this.getDownloadInvestmentAssetReportApi = function (data, config) {
    return $http.get($rootScope.gatewayRouter + '/finance/printService/printInvestmentAssetReport?fromDate=' + data.fromDate + '&uptoDate=' + data.uptoDate + '&rpType=' + data.rpType + '&subType=' + data.subType + '&categoryCSV=' + data.categoryCSV, data, config);
  };


  //------------------------ Receivable Report  /finance/report/trialBalanceDetailsFromCategory ------------------------//
this.getReceivable = function (data,config) {
	return $http.get($rootScope.gatewayRouter+'/finance/report/trialBalanceDetailsFromCategory?fromDate='+data.fromDate+'&toDate='+data.toDate+'&categoryID='+data.categoryID,data,config);
};


//------------------------ Receivable Report  /finance/report/trialBalanceDetailsFromCategory ------------------------//
this.getPayableReports = function (data,config) {
	return $http.get($rootScope.gatewayRouter+'/finance/report/trialBalanceDetailsFromCategory?fromDate='+data.fromDate+'&toDate='+data.toDate+'&categoryID='+data.categoryID,data,config);
};



//------------------------ getFixedAssetReport  /finance/report/trialBalanceDetailsFromCategory ------------------------//
this.getFixedAssetReport = function (data,config) {
	return $http.get($rootScope.gatewayRouter+'/finance/report/getAssetCategorySummary?fromDate='+data.fromDate+'&toDate='+data.toDate+'&categoryCSV='+data.categoryCSV +'&reportType=' + data.reportType,data,config);
};



  //GET /finance/printService/printPayableAndReceivableReport
  this.getDownloadPayableAndReceivableReportApi = function (data, config) {
    return $http.get($rootScope.gatewayRouter + '/finance/printService/printPayableAndReceivableReport?fromDate=' + data.fromDate + '&toDate=' + data.toDate + '&categoryID=' + data.categoryID +'&rptType=' + data.rptType, data, config);
};


 //----------------------/finance/consolidated/report/trialBalance--------------------------------//
  this.getConsolidatedTrailBalanceReportByTypeApi = function (data, config) {
    return $http.get($rootScope.gatewayRouter + '/finance/consolidated/report/trialBalance?fromDate=' + data.fromDate + '&toDate=' + data.toDate + '&type=' + data.type, data, config);
};

//Consolidated Trial Balance Report for Summary For modal  http://134.209.148.90:9095/finance/consolidated/report/trialBalanceLedgers?fromDate=tt&toDate=tt&groupID=tt

  this.getConsolidatedTrailBalanceReportForSummaryModalApi = function (data, config) {
    return $http.get($rootScope.gatewayRouter + '/finance/consolidated/report/trialBalanceGroups?fromDate=' + data.fromDate + '&toDate=' + data.toDate + '&groupName=' + data.groupName, data, config);
};


  //----------------------GET /finance/consolidated/report/balanceSheet--------------------------------//
  this.getConsolidatedBalanceSheetReportByTypeApi = function (data, config) {
    return $http.get($rootScope.gatewayRouter + '/finance/consolidated/report/balanceSheet?fromDate=' + data.fromDate + '&toDate=' + data.toDate + '&type=' + data.type, data, config);
};



//get /finance/consolidated/report/balanceSheetLedgers
this.getConsolidatedBalanceSheetReportForSummaryModalApi = function (data, config) {
  return $http.get($rootScope.gatewayRouter + '/finance/consolidated/report/balanceSheetLedgers?fromDate=' + data.fromDate + '&toDate=' + data.toDate + '&groupID=' + data.groupID, data, config);
};


//http://134.209.148.90:9095/finance/consolidated/report/trialBalanceLedgers?orgID=4&fromDate=4&toDate=4&groupName=5

this.getConsolidatedTrialBalanceLedgersByOrgIDModalApi = function (data, config) {
  return $http.get($rootScope.gatewayRouter + '/finance/consolidated/report/trialBalanceLedgers?orgID=' + data.orgID + '&fromDate=' + data.fromDate + '&toDate=' + data.toDate+ '&groupName='+ data.groupName, data, config);
};




///finance/consolidated/report/balanceSheetGroups  /finance/consolidated/report/balanceSheetGroups?fromDate=tt&toDate=4&groupName=5

this.getConsolidatedBalanceSheetReportForByGroupNameModalApi = function (data, config) {
  return $http.get($rootScope.gatewayRouter + '/finance/consolidated/report/balanceSheetGroups?fromDate=' + data.fromDate + '&toDate=' + data.toDate + '&groupName=' + data.groupName, data, config);
};



//http://134.209.148.90:9095/finance/consolidated/report/balanceSheetLedgers?orgID=4&fromDate=tt&toDate=4&groupName=5

this.getConsolidatedBalanceSheetLedgersByOrgIDModalApi = function (data, config) {
  return $http.get($rootScope.gatewayRouter + '/finance/consolidated/report/balanceSheetLedgers?orgID=' + data.orgID + '&fromDate=' + data.fromDate + '&toDate=' + data.toDate+ '&groupName='+ data.groupName, data, config);
};


//get /finance/report/cashFlowReport

this.getIncomeExpenseCashFlowReportApi = function (data, config) {
  return $http.get($rootScope.gatewayRouter + '/finance/report/getCashFlowReport?fromDate=' + data.fromDate + '&toDate=' + data.toDate + '&reportType=' + data.reportType, data, config);

};



//Print StandAlone Cashflow report

//http://134.209.148.90:9095/finance/printService/printStandaloneCashFloReport?fromDate=2024-01-01&toDate=2026-03-31&type=G

this.getStandAloneCashFlowPrintReportApi = function(data , config){
 return $http.get($rootScope.gatewayRouter + '/finance/printService/printStandaloneCashFloReport?fromDate=' +data.fromDate +'&toDate=' + data.toDate + '&type=' + data.type ,data , config);
}


}]);