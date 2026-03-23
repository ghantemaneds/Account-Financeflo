var app = angular.module("daybook-service", [])
app.service('DaybookService', ['$http', '$rootScope', '$cookies', '$window', '$filter', function($http, $rootScope, $cookies, $window, $filter) {



    //------------------------  // /finance/transaction/daybook?fromDate=2018-04-01&toDate=2019-03-31&transactionType=all----------------------------//
    this.getAllTransactionReport = function(data, config) {
        return $http.get($rootScope.gatewayRouter + '/finance/transaction/daybook?fromDate=' + data.fromDate + '&toDate=' + data.toDate + '&transactionType=' + data.transactionType, data, config);
    };






    // GET /finance/chartOfAccounts/group/getByRoot    //http://134.209.148.90:9095/finance/chartOfAccounts/group/getByRoot?rootID=1

    this.getChartOfAccountGroupList = function(data, config) {
        return $http.get($rootScope.gatewayRouter + '/finance/chartOfAccounts/group/getByRoot?rootID=' + data.rootID, data, config);
    };



}]);