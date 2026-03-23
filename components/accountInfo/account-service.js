var app = angular.module("account-service", [])
app.service('AccountService', ['$http', '$rootScope', '$cookies', '$window', '$filter', function ($http, $rootScope, $cookies, $window, $filter) {



	//------------------------ getStatementApi ----------------------------//
	//this.getStatementApi = function (data, config) {
	//	return $http.get($rootScope.gatewayRouter + '/finance/ledgers/statement?ledgerID=' + data.ledgerID + '&fromDate=' + data.fromDate + '&toDate=' + data.toDate, data, config);
	//};

	this.getStatementApi = function (data, config) {
		return $http.get($rootScope.gatewayRouter + '/finance/ledgers/statement?ledgerID=' + data.ledgerID + '&fromDate=' + data.fromDate + '&toDate=' + data.toDate + '&Type='+data.Type, data, config);
	};

	//------------------------ getSummaryApi ----------------------------//
	this.getSummaryApi = function (data, config) {
		return $http.get($rootScope.gatewayRouter + '/finance/transaction/monthlySummary?ledgerID=' + data.ledgerID + '&fromDate=' + data.fromDate + '&toDate=' + data.toDate, data, config);
	};

	//------------------------ getDaySummaryApi ----------------------------//
	this.getDaySummaryApi = function (data, config) {
		return $http.get($rootScope.gatewayRouter + '/finance/transaction/dailySummary?ledgerID=' + data.ledgerID + '&fromDate=' + data.fromDate + '&toDate=' + data.toDate, data, config);
	};


	//---------------------------printLedgerStatementApi------------------------------//
	this.printLedgerStatementApi = function (data, config) {
		return $http.get($rootScope.gatewayRouter + '/finance/printService/generateAccountLedgerPrint?ledgerID=' + data.ledgerID + '&fromDate=' + data.fromDate + '&toDate=' + data.toDate, data, config);
	};

	//------------------------- Sync Ledger Balance----------------------//
	this.SynceLedgerBalanceApi = function(data, config) {
		return $http.get($rootScope.gatewayRouter + '/finance/transaction/updateLedgersClosingBalance', data, config);
	};

	//------------------------- Add Ledger ----------------------//
	this.addLedgerDetailsApi = function (data, config) {
		return $http.post($rootScope.gatewayRouter + '/finance/ledgers/insert', data, config);
	};

	//------------------------ get ledger Details ----------------------------//
	this.getLedgerDetails = function (data, config) {
		return $http.get($rootScope.gatewayRouter + '/finance/ledgers/getDetailsByID?ledgerID=' + data.ledgerID, data, config);
	};

	//------------------------- Update Ledger ----------------------//
	this.updateLedgerDetailApi = function (data, config) {
		return $http.post($rootScope.gatewayRouter + '/finance/ledgers/update', data, config);
	};

	//------------------------- delete Ledger -----------------------------//
	this.deleteLedgerApi = function (data, config) {
		return $http.delete($rootScope.gatewayRouter + '/finance/ledgers/delete?ledgerID=' + data.ledgerID, data, config);
	};



	//------------------------- Add Transaction ----------------------//
	this.addTransactionApi = function (data, config) {
		return $http.post($rootScope.gatewayRouter + '/finance/transaction/insert', data, config);
	};

	//----------------------View transaction details-------------------//     
	this.getViewTransactionApi = function (data, config) {
		return $http.get($rootScope.gatewayRouter + '/finance/transaction/getTransaction?transactionID=' + data.transactionID, data, config);
	};

	//------------------------- Update Transaction ----------------------//
	this.updateReportGroupTxLineItemApi = function (data, config) {
		return $http.post($rootScope.gatewayRouter + '/finance/transaction/update/ReportGroupTransactionLineItem', data, config);
	};

	//------------------------- Update Transaction ----------------------//
	this.updateTransactionApi = function (data, config) {
		return $http.post($rootScope.gatewayRouter + '/finance/transaction/update', data, config);
	};

	//------------------------- delete Transaction -----------------------------//
	this.deleteTransactionApi = function (data, config) {
		return $http.delete($rootScope.gatewayRouter + '/finance/transaction/delete?transactionID=' + data.transactionID + '&statusCode=' + data.statusCode, data, config);
	};





	//------------------------- Add Group ----------------------//
	this.createGroupApi = function (data, config) {
		return $http.post($rootScope.gatewayRouter + '/finance/chartOfAccounts/group/insert?rootID=' + data.rootID + '&categoryID=' + data.categoryID + '&groupName=' + data.groupName, data, config);
	};

	//-------------------------  Update Group ----------------------//
	this.updateGroupApi = function (data, config) {
		return $http.post($rootScope.gatewayRouter + '/finance/chartOfAccounts/group/update?categoryID=' + data.categoryID + '&groupID=' + data.groupID + '&groupName=' + data.groupName, data, config);
	};

	//------------------------- delete Group -----------------------------//
	this.deleteGroupApi = function (data, config) {
		return $http.delete($rootScope.gatewayRouter + '/finance/chartOfAccounts/group/delete?groupID=' + data.groupID, data, config);
	};


	//--------------Day book Services---------------------------//
	//------------------------  // /finance/transaction/daybook?fromDate=2018-04-01&toDate=2019-03-31&transactionType=all----------------------------//
	this.getAllTransactionReport = function (data, config) {
		return $http.get($rootScope.gatewayRouter + '/finance/transaction/daybook?fromDate=' + data.fromDate + '&toDate=' + data.toDate + '&transactionType=' + data.transactionType, data, config);
	};


	//------------------------  // /finance/transaction/daybook?fromDate=2018-04-01&toDate=2019-03-31&transactionType=all----------------------------//
	this.getAllVoucherTypeTXApi = function (data, config) {
		return $http.get($rootScope.gatewayRouter + '/finance/transaction/getVouchers?fromDate=' + data.fromDate + '&toDate=' + data.toDate + '&voucherName=' + data.voucherName, data, config);
	};

	//------------------------ Print Receipt---------------------//
	this.printReceipt = function (data, config) {
		return $http.get($rootScope.gatewayRouter + '/finance/printService/printTransactionReceipt?transactionID=' + data.transactionID + '&ledgerID=' + data.ledgerID, data, config);
	};

	//------------------------ Print Receipt---------------------//
	this.printPayment = function (data, config) {
		return $http.get($rootScope.gatewayRouter + '/finance/printService/printPayment?transactionID=' + data.transactionID + '&ledgerID=' + data.ledgerID, data, config);
	};

//------------------------ Print Receipt---------------------//
	this.printContraApi = function (data, config) {
		return $http.get($rootScope.gatewayRouter + '/finance/printService/printContra?ledgerID=' + data.ledgerID + '&transactionID=' + data.transactionID, data, config);
	};


	//----------------------------- getSynchReceipts --------------------------// 
	this.getSynchReceipts = function (data, config) {
		return $http.post($rootScope.gatewayRouter + '/finance/transaction/readADReceipts?fromDate=' + data.fromDate + '&toDate=' + data.toDate, data, config);
	};

	// GET /finance/chartOfAccounts/group/getByRoot    //http://134.209.148.90:9095/finance/chartOfAccounts/group/getByRoot?rootID=1

	this.getChartOfAccountGroupList = function (data, config) {
		return $http.get($rootScope.gatewayRouter + '/finance/chartOfAccounts/group/getByRoot?rootID=' + data.rootID, data, config);
	};


	// GET /finance/transaction/recentTransactions

	this.getRecentTransactionsList = function (data, config) {
		return $http.get($rootScope.gatewayRouter + '/finance/transaction/recentTransactions?transactionType=' + data.transactionType, data, config);
	};


	//-------------------------Voucher Type ----------------------//
	this.getVoucherTypeListApi = function (data, config) {
		return $http.get($rootScope.gatewayRouter + '/finance/transaction/getVoucherList?VoucherType=' + data.VoucherType + '&txDate=' + data.txDate , data, config);
	};

//GET /finance/transaction/getCustomVouchersForOrg
	this.GetAllVoucherDetailsApi = function (data, config) {
		return $http.get($rootScope.gatewayRouter + '/finance/transaction/getCustomVouchersForOrg', data, config);
	};


//------------------------  /finance/report/emailFinancialSummaryReport?fromDate=tt&toDate=tt&emailTo=tt&emailCc=tt----------------------------//
this.getSummaryReportViaEmail = function (data, config) {
	return $http.get($rootScope.gatewayRouter + '/finance/report/emailFinancialSummaryReport?fromDate=' + data.fromDate + '&toDate=' + data.toDate + '&emailTo=' + data.emailTo + '&emailCc=' + data.emailCc, data, config);
};



this.getDayBookPrintStatementApi = function (data, config) {
	return $http.get($rootScope.gatewayRouter + '/finance/printService/printDayBook?transactionType=' + data.transactionType + '&fromDate=' + data.fromDate + '&toDate=' + data.toDate + '&rpType='+data.rpType, data, config);
};

///finance/transaction/getDailyCollectionSummary?fromDate=tt&toDate=4&txType=all
this.getDailyCollectionApi = function (data, config) {
	return $http.get($rootScope.gatewayRouter + '/finance/transaction/getDailyCollectionSummary?fromDate=' + data.fromDate + '&toDate=' + data.toDate + '&txType=' + data.txType , data, config);
};


///finance/printService/printCollectionReport?fromDate=2024-04-01&toDate=2025-03-31&txType=Receipt
this.getPrintDailyCollectionApi = function (data, config) {
	return $http.get($rootScope.gatewayRouter + '/finance/printService/printCollectionReport?fromDate=' + data.fromDate + '&toDate=' + data.toDate + '&txType=' + data.txType , data, config);
};



///finance/transaction/reports/getInterCompanyTransactions?fromDate=tt&toDate=4
this.getInterCompanyTransactionListReportApi = function (data, config) {
  return $http.get($rootScope.gatewayRouter + '/finance/transaction/reports/getInterCompanyTransactions?fromDate=' + data.fromDate + '&toDate=' + data.toDate, data, config);
};


//---------------------------printLedgerStatementApi------------------------------//
this.DownloadVoucherXMLApi = function (data, config) {
	return $http.get($rootScope.gatewayRouter + '/finance/printService/downlaodVouchersXML?ledgerID=' + data.ledgerID + '&fromDate=' + data.fromDate + '&toDate=' + data.toDate +'&txType=' + data.txType , data, config);
};



//----------------------View transaction details-------------------//     
	this.getViewTransactionLogDetailApi = function (data, config) {
		return $http.get($rootScope.gatewayRouter + '/finance/transaction/getAuditLogsByTxID?txID=' + data.txID, data, config);
	};

this.getDayBookTransactionListBySearchTextApi = function (data, config) {
  return $http.get($rootScope.gatewayRouter + '/finance/transaction/allTransactionsByNote?fromDate=' + data.fromDate + '&toDate=' + data.toDate + '&transactionType=' + data.transactionType + '&perticulars=' + data.perticulars, data, config);
};

}]);
