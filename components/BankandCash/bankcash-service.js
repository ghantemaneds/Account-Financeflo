var app = angular.module("bankandcash-service", [])
app.service('BankAndCashService', ['$http', '$rootScope', '$cookies', '$window', '$filter', function ($http, $rootScope, $cookies, $window, $filter) {


app.service("BankAndCashService", function () {

    this.readExcel = function (file, callback) {

        var reader = new FileReader();

        reader.onload = function (e) {

            var data = new Uint8Array(e.target.result);

            var workbook = XLSX.read(data, { type: 'array' });

            var sheetName = workbook.SheetNames[0];

            var sheet = workbook.Sheets[sheetName];

            var jsonData = XLSX.utils.sheet_to_json(sheet);

            callback(jsonData);

        };

        reader.readAsArrayBuffer(file);

    };

});

















    //GET /finance/banks/statement
    ///finance/banks/statement?ledgerID=1&fromDate=2018-04-01&toDate=2019-03-31

    this.getBankStatementList = function (data, config) {
        return $http.get($rootScope.gatewayRouter + '/finance/banks/statement?ledgerID=' + data.ledgerID + '&fromDate=' + data.fromDate + '&toDate=' + data.toDate, data, config);
    };

    //Unreconciliation List /finance/banks/getUnReconciledList?bankLedgerID=41&fromDate=2018-04-01&toDate=2019-03-31
    this.getUnReconciledList = function (data, config) {
        return $http.post($rootScope.gatewayRouter + '/finance/banks/getUnReconciledList?bankLedgerID=' + data.bankLedgerID + '&fromDate=' + data.fromDate + '&toDate=' + data.toDate, data, config);
    };


    //reconiliation List  /finance/banks/reconciledStatement?bankLedgerID=41&fromDate=2018-04-01&toDate=2019-03-31
    this.getReconciledStatementList = function (data, config) {
        return $http.get($rootScope.gatewayRouter + '/finance/banks/reconciledStatement?bankLedgerID=' + data.bankLedgerID + '&fromDate=' + data.fromDate + '&toDate=' + data.toDate, data, config);
    };


    ///finance/ledgers/balance?ledgerID=1&fromDate=2018-04-01&toDate=2019-03-31
    this.getLedgerBalance = function (data, config) {
        return $http.get($rootScope.gatewayRouter + '/finance/ledgers/balance?ledgerID=' + data.ledgerID + '&fromDate=' + data.fromDate + '&toDate=' + data.toDate, data, config);
    };

    // POST /finance/banks/statement/insertSingleTransaction

    //------------------------- Single Transaction ----------------------//
    this.InsertSingleTransaction = function (data, config) {
        return $http.post($rootScope.gatewayRouter + '/finance/banks/statement/insertSingleTransaction', data, config);
    };


    ///finance/banks/transaction/reconcile?transactionID=5&bankDate=2019-03-31

    this.transactionReconcile = function (data, config) {
        return $http.post($rootScope.gatewayRouter + '/finance/banks/transaction/reconcile?transactionID=' + data.transactionID + '&bankDate=' + data.bankDate, data, config);
    };

    ///finance/banks/transaction/unReconcile?transactionID=4

    this.transactionUnReconcile = function (data, config) {
        return $http.post($rootScope.gatewayRouter + '/finance/banks/transaction/unReconcile?transactionID=' + data.transactionID, data, config);
    };

    //http://134.209.148.90:9095/finance/banks/upload?bankLedgerID=41&templateID=1&dateFormat=yyyy-MM-dd
    // this.upload = function(data, config) {
    //     return $http.post($rootScope.gatewayRouter + '/finance/banks/upload?bankLedgerID=' + data.ledgerID + '&templateID=' + data.templateID + '&dateFormat=' + data.dateFormat, fd, {
    //         transformRequest: angular.indentity,
    //         headers: { 'Content-Type': undefined }
    //     });
    // };

    // this.Upload = function(data) {
    //         var fd = new FormData();
    //         for (var key in data)
    //             fd.append(key, data[key]);
    //         $http.post($rootScope.gatewayRouter + '/finance/banks/upload', fd, {
    //             transformRequest: angular.indentity,
    //             headers: { 'Content-Type': undefined }
    //         });
    //     }

    // this.Upload = function(data, config) {
    //     $http.post($rootScope.gatewayRouter + '/finance/banks/upload', data, config);
    //     // .then(function successCallback(response) {
    //     //     console.log(response);
    //     // });
    // }


    //------------------------- Single Transaction ----------------------//
    // POST /finance/banks/confirmUpload

    this.ConfirmUpload = function (data, config) {
        return $http.post($rootScope.gatewayRouter + '/finance/banks/confirmUpload', data, config);
    };


    //----------------------------- Pay Statement Transaction --------------------------// 
    this.getPayUStatementList = function (data, config) {
        return $http.get($rootScope.gatewayRouter + '/finance/paymentgateway/statement?fromDate=' + data.fromDate + '&toDate=' + data.toDate, data, config);
    };

    //---------------------------------printChequeApi------------------------------------//
    this.printChequeApi = function (data, config) {
        return $http.get($rootScope.gatewayRouter + '/finance/printService/chequePrint?transactionID=' + data.transactionID, data, config);
    };

    //Unreconciliation 
    this.printReconsilationApi = function (data, config) {
        return $http.get($rootScope.gatewayRouter + '/finance/printService/printUnReconciledTransaction?ledgerID=' + data.ledgerID + '&fromDate=' + data.fromDate + '&uptoDate=' + data.uptoDate, data, config);
    };

    //------------------------ Print Receipt---------------------//
this.printPayment = function (data,config){
	return $http.get($rootScope.gatewayRouter+'/finance/printService/printPayment?transactionID='+data.transactionID+'&ledgerID='+data.ledgerID,data,config);
};

//------------------------ Print Receipt---------------------//
this.printReceipt = function (data,config){
	return $http.get($rootScope.gatewayRouter+'/finance/printService/printTransactionReceipt?transactionID='+data.transactionID+'&ledgerID='+data.ledgerID,data,config);
};


//----------------------- mail Receipt ------------------//
this.sendReceiptEmail = function (data,config) {
	return $http.get($rootScope.gatewayRouter+'/finance/transaction/emailMemberReceipt?transactionID='+data.transactionID+'&ledgerID='+data.ledgerID,data,config);
};

//---------------------------printReconciledStatementApi------------------------------//
this.printReconciledStatementApi = function (data, config) {
    return $http.get($rootScope.gatewayRouter + '/finance/printService/printReconciledAndUnReconciledTransaction?fromDate=' + data.fromDate + '&toDate=' + data.toDate + '&ledgerID=' + data.ledgerID + '&rpType=' +data.rpType , data, config);
};



///finance/banks/statement/reconcile?ledgerID=14&statementID=142

this.getBankStatementReconciled = function(data, config) {
        return $http.get($rootScope.gatewayRouter + '/finance/banks/statement/reconcile?bankLedgerID=' + data.bankLedgerID + '&statementID=' + data.statementID, data, config);
    };

///finance/banks/statement/reconcile?ledgerID=14&statementID=142

this.getBankStatementUnReconciled = function(data, config) {
        return $http.post($rootScope.gatewayRouter + '/finance/banks/transaction/unReconcile?transactionID=' + data.transactionID, data, config);
    };



    //http://134.209.148.90:9095/finance/banks/statement/updateAccount?statementID=12&matchedLedgerID=12
this.changeMatchedAccountApi = function(data, config) {
        return $http.put($rootScope.gatewayRouter + '/finance/banks/statement/updateAccount?statementID=' + data.statementID + '&matchedLedgerID=' + data.matchedLedgerID + '&reconciledTxID=' + data.reconciledTxID, data, config);
    };

  ///finance/banks/statement/getExistingTransactions

      this.GetExistingTransactionListApi = function (data, config) {
        return $http.post($rootScope.gatewayRouter + '/finance/banks/statement/getExistingTransactions', data, config);
    };

   
    this.submitExcel= function (data, config) {
        return $http.post($rootScope.gatewayRouter + '/finance/banks/addCashBookEntry', data, config);
    };


}]);