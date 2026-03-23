var app = angular.module("transactions-service", [])
app.service('TransactionsService', ['$http', '$rootScope', '$cookies', '$window', '$filter', function($http, $rootScope, $cookies, $window, $filter) {


    // GET /finance/chartOfAccounts/group/getByRoot    //http://134.209.148.90:9095/finance/chartOfAccounts/group/getByRoot?rootID=1

    this.getChartOfAccountGroupList = function(data, config) {
        return $http.get($rootScope.gatewayRouter + '/finance/chartOfAccounts/group/getByRoot?rootID=' + data.rootID, data, config);
    };


///finance/transaction/memo?fromDate=2018-04-01&toDate=2019-03-31&statusCode=1
    this.getAllMemoTransaction = function(data, config) {
        return $http.get($rootScope.gatewayRouter + '/finance/transaction/memo?fromDate=' + data.fromDate + '&toDate=' + data.toDate + '&statusCode=' + data.statusCode, data, config);
    };


    ///finance/transaction/updateStatus

    this.TransactionStatus = function(data, config) {
        return $http.post($rootScope.gatewayRouter + '/finance/transaction/updateStatus', data, config);
    };


    this.pendingApprovalTransactionListApi = function(data, config) {
        return $http.get($rootScope.gatewayRouter + '/finance/transaction/pendingApprovalTransactionList', data, config);
    };

}]);