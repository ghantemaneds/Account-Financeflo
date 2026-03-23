"use strict";
//main application with name:e.g - demoapp is name of app 
angular.module("demoapp", [
    'angular-loading-bar',
    'cgBusy',
    'ngTable',
    'ngRoute',
    'ngAnimate',


    'ngSanitize',
    'ui.bootstrap',
    'textAngular',
    'ngTagsInput',
    'slick',
    'ui.select',
    'ui.bootstrap.contextMenu',
    'FullscreenApp',
    'app.directives',
    'app.localization',
    'app.nav',
    'app.services',
    'app.filters',
    'base64',
    'ngCookies',
    'ui.grid',
    'ui.grid.cellNav',
    'ui.grid.edit',
    'ui.grid.rowEdit',
    'ui.grid.resizeColumns',
    'ui.grid.selection',
    'ui.grid.pinning',
    'ui.grid.autoResize',
    'ui.grid.pagination',
    'ui.grid.validate',
    'ui.grid.exporter',
    'ui.grid.treeView',
    'ui.grid.custom.rowSelection',


    'tawani.utils',
    'ui.tab.scroll',
    'angular-animate',
    'xeditable',
    'dashboard-controller',
    'account-controller',
    'account-service',
    'org-controller',

    'profitLoss-controller',
    'profitLoss-service',

    'balance-controller',
    'balance-service',

    'trailBalance-controller',
    'trailBalance-service',

    'report-controller',
    'report-services',


    'bankandcash-controller',
    'bankandcash-service',


    'cost-controller',
    'cost-service',

    'transactions-controller',
    'transactions-service',

 'Ai-services',
    'Ai-controller'

])

    //Route paths for application pages
    .config(['cfpLoadingBarProvider', '$routeProvider', 'scrollableTabsetConfigProvider', function (cfpLoadingBarProvider, $routeProvider, scrollableTabsetConfigProvider) {
        cfpLoadingBarProvider.includeSpinner = false;
        var routes, setRoutes;
        routes = [

            'components/dashboard/views/dashboard-v1',
            'components/dashboard/views/summarized-Dashboard',
            'components/dashboard/views/Main-dashboard',
            'components/dashboard/views/Account-subDashboard',
            'components/dashboard/views/AccountOverView',
            'components/dashboard/views/Bank-subDashboard',
            'components/dashboard/views/CostCenter-subDashboard',
            'components/dashboard/views/Daybook-subDashboard',
            'components/dashboard/views/Report-subDashboard',
            'components/dashboard/views/memo-subDashboard',
            'components/common/views/organization-list',
            'components/common/views/app-Initilizing-loader',

            'components/accountInfo/views/ledger',
            'components/accountInfo/views/ledgerAcc',
            'components/accountInfo/views/chartOfAcc',
            'components/accountInfo/views/Ledger-Monthly-Statement',
            'components/accountInfo/views/dailyCollectionReport',
            'components/accountInfo/views/InterCompanyTransaction',



            'components/profitLoss/views/profitloss',
            'components/profitLoss/views/profitlossTformat',
            'components/profitLoss/views/ProfitlossV2',
            'components/BalanceSheet/views/balancesheet',
            'components/BalanceSheet/views/balanceSheetReportV2',
	    'components/BalanceSheet/views/balanceSheetReportV3',


            'components/BalanceSheet/views/Tformat',
            'components/Trialbalance/views/trialbalance',
            'components/Trialbalance/views/tridalbalanceV1',
 	    'components/Trialbalance/views/IncomeReport',
            'components/Trialbalance/views/ExpenseReport',

            'components/accountInfo/views/daybook',
            'components/BankandCash/views/bankandCash',
            'components/BankandCash/views/cashBook',
            'components/BankandCash/views/bankBooks',
            'components/BankandCash/views/Reconciliation',
            'components/BankandCash/views/Reconciled-bank-book',
            'components/BankandCash/views/combinedScreen-Unrencoilled-bankStatement',
            'components/BankandCash/views/bankStatements',
            'components/BankandCash/views/paymentGateway',
            'components/BankandCash/views/ImportCashBookStatement',
            

            'components/Transactions/views/memoTransactions',
            'components/Transactions/views/transactionApproval',
            'components/Transactions/views/suspenseTransaction',

            'components/costCenter/views/costCenter',
            'components/costCenter/views/costCategory',
            'components/costCenter/views/CostCenterReportDashboard',
            'components/costCenter/views/costCenterReport',
	    'components/costCenter/views/costCenterReportV2',
            'components/costCenter/views/costCenterAssetVsLiability',
            'components/costCenter/views/CCCashFlowReport',
            'components/costCenter/views/CCCategoryReport',
            'components/costCenter/views/CCCategoryAssetVsLiability',
            'components/costCenter/views/CostCenterSummaryReport',
            'components/costCenter/views/CostCenterIncomeExpenseSummaryReport',
            'components/costCenter/views/CostCenterAssetLiabilitySummaryReport',
            'components/costCenter/views/CostCenterTransactionLevelReport',




            'components/report/views/dashboard-report',
            'components/report/views/recieptVspayment',
            'components/report/views/RecieptVsPaymentTformat',
            'components/report/views/cashFlow-statement',
            'components/report/views/cashFlowTformat',
            'components/report/views/InvestmentAssetReport',
            'components/report/views/fixedAssetReport',

            'components/report/views/Consolidated-Report-dashboard',
            'components/report/views/ConsolidatedProfitLoss',
            'components/report/views/ConProfitLossTFormat',
            'components/report/views/ConsolidatedBalanceSheet',
            'components/report/views/ConBalanceSheetTFormat',
            'components/report/views/ConsolidatedTrialBalance',
            'components/report/views/ConsolidatedCashFlow',
            'components/report/views/ConsCashFlowTFormat',
	    'components/report/views/receivableReport',
            'components/report/views/payableReport',


	     'components/report/views/consolidated-Financial-BalanceSheet',
            'components/report/views/consolidated-financial-TrialBalance',
            'components/report/views/cashflowReport-Income-Expense',


 	     //ai assistant 

            'components/AiAssistant/view/paperDocument',
            'components/AiAssistant/view/AI-Report',
            'components/dashboard/views/common-report'



        ];
        setRoutes = function (route) {
            var config, url;
            url = '/' + route;
            config = {
                templateUrl: '' + route + '.html'
            };
            $routeProvider.when(url, config);
            return $routeProvider;
        };
        routes.forEach(function (route) {
            return setRoutes(route);
        });

        return $routeProvider.when('/', {
            redirectTo: 'components/dashboard/views/common-report'
        }).when('/404', {
            templateUrl: 'components/common/views/404.html'
        }).otherwise({
            redirectTo: '/404'
        });


        scrollableTabsetConfigProvider.setShowTooltips(true);
        scrollableTabsetConfigProvider.setTooltipLeftPlacement('bottom');
        scrollableTabsetConfigProvider.setTooltipRightPlacement('left');

    }])

    // loading bar default
    .value('cgBusyDefaults', {
        message: 'Please Wait..',
        backdrop: false,
        templateUrl: 'components/common/views/loading-template.html',
        delay: 100,
        minDuration: 300,

    })
    //main Controller 
    .controller("AppCtrl", ['$rootScope', '$scope', '$http', '$cookies', '$timeout', '$interval', '$location', '$window', '$uibModal', 'AuthService',
        function ($rootScope, $scope, $http, $cookies, $timeout, $interval, $location, $window, $uibModal, AuthService) {

            //app configuration
            $rootScope.currencyValue = "Rs";
            $rootScope.appID = '28';
            $rootScope.gatewayRouter = '/api';
            $rootScope.appName = 'Account';

            //theme configuartion

            $scope.admin = {
                layout: false,
                menu: false,
                fixedHeader: true,
                fixedSidebar: true,
                themeID: "33",
                // navbarHeaderColor: 'bg-success ',
                //navbarlogo: 'bg-success',

                asideColor: 'bg-dark'
            };
            $scope.color = {
                primary: "#248AAF",
                success: "#3CBC8D",
                info: "#29B7D3",
                purple: "#7266ba",
                warning: "#FAC552",
                danger: "#E9422E",
                white: "#FFFFFF",
            };

            //set headers
            $rootScope.requestHeaders = { headers: { 'Accept': '*/*', 'Content-Type': 'application/json', 'X-orgID': $rootScope.orgID, 'X-UserID': $rootScope.userID } };



            //Check page access 
           // $rootScope.initApp = function () {
           //     console.log('Verifying checking token availibility');
           //     if ($window.localStorage.getItem("loginToken") == undefined) {
          //          console.log('Token not Available in local storage');
          //           $rootScope.logout();
         //       } else {
          //          if ($window.sessionStorage.getItem('authToken') == undefined) {
          //              console.log('No session token found in session taking local session to run app');
          //              $scope.appSwitch($window.localStorage.getItem("loginToken"), $rootScope.appID);
                      //  $scope.appSwitch($window.localStorage.getItem("authToken"), $rootScope.appID);
                        //$window.location.href = "/login/#/";
               //     } else {
               //         console.log('Token Available in session storage and app running on session now')
               //         //app session token validate    
              //          $scope.appSwitch($window.sessionStorage.getItem("authToken"), $rootScope.appID);
              //      }
              //  }
          //  }

 //Check page access 
            $rootScope.initApp = function () {
                console.log('Verifying checking token availibility');
                if ($window.localStorage.getItem("loginToken") == undefined) {
                    console.log('Token not Available in local storage');
                     $rootScope.logout();
                } else {
                    if ($window.sessionStorage.getItem('authToken') == undefined) {
                        console.log('No session token found in session taking local session to run app and storing local token in session',$window.localStorage.getItem("loginToken"));
                        $scope.appSwitch($window.localStorage.getItem("loginToken"), $rootScope.appID);
                        //Setting session token 
                       // $window.sessionStorage.setItem("authToken",$window.localStorage.getItem("loginToken"));
                       //$scope.appSwitch($window.localStorage.getItem("authToken"), $rootScope.appID);
                      // $window.location.href = "/login/#/";
                    } else {
                        console.log('Token Available in session storage and app running on session now')
                        //app session token validate    
                        $scope.appSwitch($window.sessionStorage.getItem("authToken"), $rootScope.appID);
                    }
                }
            }

            //App Switch
            $scope.appSwitch = function (token, appID) {
                console.log("In app switch");
                $scope.loaderMessage = 'Processing....';
                $scope.promise = null;
                $http.defaults.headers.common['X-AuthToken'] = token;
                var config = {
                    headers: {
                        'Accept': 'application/json;',
                        'Content-Type': 'application/json;',
                        'X-AuthToken': token
                    }
                };
                var data = { appID: appID };
                $scope.promise = AuthService.appSwitch(data, config)
                    .success(function (data, status, headers, config) {
                        $rootScope.loading = false;
                        //console.log(data);
                        $rootScope.storeSessionData(data.data);
                        $rootScope.initAppData();
                        //$rootScope.InitializingApp();
                    }).error(function (data, status) {
                        $rootScope.errorResponseHandler(status, data.statusCode, data.message);
                        $rootScope.loading = false;
                        //$rootScope.logout();
                    });
            }

            $scope.redirectingToPage = function () {
                $location.path("components/accountInfo/views/ledger");
            }

            $rootScope.InitializingApp = function () {
                $rootScope.initAppData();

                if (!sessionStorage.getItem('isPageLoaded')) {
                    sessionStorage.setItem('isPageLoaded', 'true');

                    // Redirect after a timeout
                    $timeout($scope.redirectingToPage, 5000);
                }
                // $rootScope.initAppData();
                //  $timeout($scope.redirectingToPage,5000);
            }

            //----------------------- Financial Year Dates -----------------------//
            $rootScope.getFinancialYearList = function () {
                $scope.loaderMessage = 'Fetching Year List....';
                $scope.promise = null;
                var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
                var data = {};
                $scope.promise = AuthService.getFinancialYearListApi(data, config)
                    .success(function (data, status, headers, config) {
                        console.log(data);
                      if(data.status == 206){
                          $rootScope.resultModal('3','Information',data.message+'Please contact Service Admin.','',true,false);
                         }
                                 console.log("Financial Year List",data);
                        
                                 if( data.data.length != 0 || data.data != null){
                                  $rootScope.financialYear = data.data;
                                  console.log($rootScope.financialYear);
                            
                                  $window.sessionStorage.setItem('financialYearData',JSON.stringify(data.data));
                        
                                  $rootScope.year = data.data[0].fyName;
                                  console.log($rootScope.year);
                                
                                  $rootScope.currentStartDate = data.data[0].startDate;
                                  console.log($rootScope.currentStartDate);
                            
                                  $rootScope.currentendDate = data.data[0].endDate;
                                  $rootScope.loading = false;
                                 }
                    }).error(function (data, status) {
                        $rootScope.errorResponseHandler(status, data.status, data.message);
                        $rootScope.loading = false;

                    });
            }


            //-----------------------------getLedgerMasterList---------------------------//

            $rootScope.getLedgerMasterList = function () {
                $scope.message = '';
                $scope.loaderMessage = 'Fetching Details....';
                $scope.promise = null;
                var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
                var requestData = {};
                $scope.promise = AuthService.getLedgerMasterApi(requestData, config)
                    .success(function (responseData, status, headers, config) {
                        //console.log(responseData);
                        $rootScope.masterList = responseData.data;
                        console.log($rootScope.masterList);
                        $rootScope.ledgersAccountList.data = responseData?.data;
                        $rootScope.loading = false;
                    }).error(function (responseData, status) {
                        $rootScope.loading = false;
                        $rootScope.errorResponseHandler(status, responseData.status, responseData.message);
                    });
            };


            //--------------------------- chart of account groups ----------------------------//
            $rootScope.getGroupList = function () {
                $scope.message = '';
                $scope.loaderMessage = 'Fetching Group list ....';
                $scope.promise = null;
                var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
                var data = {};
                $scope.promise = AuthService.getGroupList(data, config)
                    .success(function (data, status, headers, config) {
                        console.log("Group List", data);
                        $rootScope.groupList = data?.data;
                        $rootScope.incomeList.data = data?.data;
                        $rootScope.expenseList.data = data?.data;
                        $rootScope.assetList.data = data?.data;
                        $rootScope.liabilityList.data = data?.data;
                        $rootScope.loading = false;
                    }).error(function (data, status) {
                        $rootScope.loading = false;
                        $rootScope.errorResponseHandler(status, data.status, data.message);
                    });
            };


            //-----------------------------getCategoryList---------------------------//

            $rootScope.getCategoryList = function () {
                $scope.message = '';
                $scope.loaderMessage = 'Fetching Details....';
                $scope.promise = null;
                var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
                var requestData = {};
                $scope.promise = AuthService.getCategoryListApi(requestData, config)
                    .success(function (responseData, status, headers, config) {
                        console.log(responseData);
                        $rootScope.categoryList = responseData.data;
                        console.log($rootScope.categoryList);
                        $rootScope.loading = false;
                    }).error(function (responseData, status) {
                        $rootScope.loading = false;
                        $rootScope.errorResponseHandler(status, responseData.status, responseData.message);
                    });
            };


            //------------------------------ project tag list --------------------------//
            $rootScope.getProjectTagList = function () {
                // $scope.projectTags = [];
                $scope.loaderMessage = 'Fetching tags ....';
                $scope.promise = null;
                var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
                var data = {};
                $scope.promise = AuthService.getProjectTagList(data, config)
                    .success(function (data, status, headers, config) {
                        console.log("Project Tag List", data);
                        $rootScope.projectTags = data.data;
                        $rootScope.tags = data.data;
                        //$rootScope.costCenterList.data = data.data;
                        // $rootScope.locationList.data = data.data;
                        // $rootScope.projectList.data = data.data;
                        $rootScope.loading = false;
                    }).error(function (data, status) {
                        $rootScope.loading = false;
                        $rootScope.errorResponseHandler(status, data.status, data.message);
                    });
            };

 //------------------------------ project tag list --------------------------//
            $rootScope.getAllCurrencyList = function () {
                $scope.loaderMessage = 'Fetching Data';
                $scope.promise = null;
                var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
                var data = {};
                $scope.promise = AuthService.getAllCurrencyListApi(data, config)
                    .success(function (data, status, headers, config) {
                        $rootScope.currencyList = data.data;
                        console.log("Currency", data.data);
                        $rootScope.loading = false;
                    }).error(function (data, status) {
                        $rootScope.loading = false;
                        $rootScope.errorResponseHandler(status, data.status, data.message);
                    });
            };


            $rootScope.initAppData = function () {
                $rootScope.getFinancialYearList();
                $rootScope.getLedgerMasterList();
                $rootScope.getGroupList();
                $rootScope.getCategoryList();
                $rootScope.getProjectTagList();
		$rootScope.getAllCurrencyList();
            };

            // //store local data in browser
            // $rootScope.storeSessionData = function (data) {
            //     console.log("set browser session storage", data);
            //     // $window.sessionStorage.setItem('orgName',data.orgVO.orgName);
            //     $window.sessionStorage.setItem('orgID', data.orgVO.orgID);
            //     $window.sessionStorage.setItem('orgFullName', data.orgVO.orgFullName);
            //     $window.sessionStorage.setItem('orgRegNo', data.orgVO.orgRegNo);
            //     $window.sessionStorage.setItem('authToken', data.authToken);
            //     //rootScope storage
            //     //$rootScope.token=$window.sessionStorage.getItem('sessionToken');
            //     $rootScope.orgName = $window.sessionStorage.getItem('orgName');
            //     $rootScope.orgFullName = $window.sessionStorage.getItem('orgFullName');
            //     $rootScope.orgRegNo = $window.sessionStorage.getItem('orgRegNo');
            //     $rootScope.orgID = $window.sessionStorage.getItem('orgID');
            //     $rootScope.userName = $window.localStorage.getItem('userName');
            //     $rootScope.useremail = $window.localStorage.getItem('useremail');
            //     $http.defaults.headers.common['X-AuthToken'] = $window.sessionStorage.getItem('authToken');
            // }

  
            //store local data in browser
            $rootScope.storeSessionData = function (data) {
                console.log("set browser session storage");
                 $window.sessionStorage.setItem('orgName',data?.orgVO?.orgName);
                $window.sessionStorage.setItem('orgID',data.orgVO.orgID);
               // $window.sessionStorage.setItem('authToken', data.authToken);
                $window.sessionStorage.setItem('roleName', data.role.roleName);
              //  $window.localStorage.setItem('roleName', data.role.roleName);
                //rootScope storage
                //$rootScope.token=$window.sessionStorage.getItem('sessionToken');
                $rootScope.orgName = $window.sessionStorage.getItem('orgName');
                $rootScope.orgID = $window.sessionStorage.getItem('orgID');
                $rootScope.userName = $window.localStorage.getItem('userName');
                $rootScope.useremail = $window.localStorage.getItem('useremail');
                $rootScope.roleName = $window.sessionStorage.getItem('roleName');
                $http.defaults.headers.common['X-AuthToken'] = $window.sessionStorage.getItem('authToken');
            }


 $scope.getUserAppList = function(){
    		$scope.userAccessList = $window.sessionStorage.getItem('UserAccessAppList')? JSON.parse($window.sessionStorage.getItem('UserAccessAppList')): $window.localStorage.getItem('UserAccessAppList')? JSON.parse($window.localStorage.getItem('UserAccessAppList')) : '';
        	console.log($scope.userAccessList);
    }

            //Check page access 
            $rootScope.checkTokenAvailable = function () {


                var isTokenAvailable = false;

                if (($window.localStorage.getItem('loginToken') == undefined)) {
                    console.log('loginToken not Available');
                    isTokenAvailable = false;
                    //$rootScope.logout();

                } else if (($window.sessionStorage.getItem('authToken') == undefined)) {
                    console.log('sessionToken not Available');
                    isTokenAvailable = false;
                    $window.location.href = "/login/#/components/dashboard/views/dashboard-v1";

                } else {
                    isTokenAvailable = true;
                    console.log('Token Available');
                }
                return isTokenAvailable;

            }

          

$rootScope.isResultModalShown = false;

/* Global Result Modal / Toast */
$rootScope.resultModal = function (
    resultType,
    resultTitle,
    resultMessage,
    resultMethod,
    showYesBtn,
    showNoBtn,
    showLoginBtn
) {
    if ($rootScope.isResultModalShown) {
        return; // Prevent multiple popups
    }

   // $('body').removeClass('modal-open').css('padding-right', '');

    $rootScope.result = {
        type: resultType,
        title: resultTitle || '',
        message: resultMessage || '',
        method: resultMethod || null,
        showYesBtn: showYesBtn || false,
        showNoBtn: showNoBtn || false,
        showLoginBtn: showLoginBtn || false
    };

    // ?? Map to toast classes (match CSS)
    if (resultType == '1') {          // Success
        $rootScope.resultIcon = 'fa-check-circle';
        $rootScope.resultCss = 'success';
        $rootScope.resultMsgCss = 'text-success';
    } else if (resultType == '2') {   // Error
        $rootScope.result.message = resultMessage || "Service Unavailable";
        $rootScope.resultIcon = 'fa-exclamation-triangle';
        $rootScope.resultCss = 'error';   // ? use "error" (not danger)
        $rootScope.resultMsgCss = 'text-danger';
    } else if (resultType == '3') {   // Info
        $rootScope.resultIcon = 'fa-info-circle';
        $rootScope.resultCss = 'info';
        $rootScope.resultMsgCss = 'text-info';
    } else if (resultType == '4') {   // Access Denied
        $rootScope.resultIcon = 'fa-ban';
        $rootScope.resultCss = 'error';
        $rootScope.resultMsgCss = 'text-danger';
    } else if (resultType == '5') {   // Auth Expired
        $rootScope.resultIcon = 'fa-ban';
        $rootScope.resultCss = 'error';
        $rootScope.resultMsgCss = 'text-danger';
    }

    // ?? Auto hide after 4s
    setTimeout(() => {
        $rootScope.result.message = '';
        $rootScope.$applyAsync();
        $rootScope.isResultModalShown = false;
    }, 4000);

    $rootScope.isResultModalShown = true;
};


$rootScope.closeToast = function () {
    $rootScope.result.message = '';
    $rootScope.isResultModalShown = false;
};


//               $rootScope.resultModal = function (type, title, message) {
//     $rootScope.result = {
//         title: title,
//         message: message
//     };

//     if (type === '1') {
//         $rootScope.resultCss = 'success';
//         $rootScope.resultIcon = 'fa-check-circle';
//     } else if (type === '2') {
//         $rootScope.resultCss = 'error';
//         $rootScope.resultIcon = 'fa-exclamation-triangle';
//     } else {
//         $rootScope.resultCss = 'info';
//         $rootScope.resultIcon = 'fa-info-circle';
//     }

//     // Auto hide after 4s
//     setTimeout(() => {
//         $rootScope.result.message = '';
//         $rootScope.$applyAsync();
//     }, 4000);
// };
            // modal cancel	
            $rootScope.cancel = function () {
                $('body').removeClass('modal-open').css('padding-right', '');
                $rootScope.modalInstance.close('cancel');
            };



            //Backend Error Response handler
            $rootScope.errorResponseHandler = function (backEndStatusCode, userStatusCode, userErrorMessage) {
                console.log(backEndStatusCode, userStatusCode, userErrorMessage)

                if (backEndStatusCode == 503 || backEndStatusCode == 404 || backEndStatusCode == 400 || userStatusCode == 534) {
                    console.log("First IF result");
                    $rootScope.resultModal('2', 'Error', userErrorMessage, '', true, false);

                } else if (userStatusCode == 535 || backEndStatusCode == 500 || userStatusCode == 532 || backEndStatusCode == 403 || userStatusCode == 536) {
                    console.log("Second elseIF result");
                    $rootScope.resultModal('5', 'Error', userErrorMessage, '', true, false, true);
                }
                else if ((backEndStatusCode == 401) && (userStatusCode == 525 || userStatusCode == 526 || userStatusCode == 527 || userStatusCode == 528)) {
                    console.log("third IF result");
                    var frontEndmessage = userErrorMessage;
                    if (frontEndmessage != undefined) {
                        console.log("fourth IF result");
                        $rootScope.resultModal('4', 'Error', frontEndmessage, 'logout', true, false);
                    } else if (userErrorMessage != undefined || userErrorMessage != null) {
                        $rootScope.resultModal('4', 'Error', userErrorMessage, 'logout', true, false);
                    } else {
                        $rootScope.resultModal('4', 'Error', userErrorMessage, 'logout', true, false);
                    }

                } else if (backEndStatusCode == 401) {
                    var frontEndmessage = userErrorMessage;
                    if (frontEndmessage != undefined || frontEndmessage != null) {
                        $rootScope.resultModal('4', 'Access', frontEndmessage, 'logout', true, false);
                    } else if (userErrorMessage != undefined || userErrorMessage != null) {
                        $rootScope.resultModal('4', 'Access', userErrorMessage, 'logout', true, false);
                    } else { //default
                        $rootScope.resultModal('4', 'Access', userErrorMessage, 'logout', true, false);
                    }

                } else if (backEndStatusCode == 403) {
                    $rootScope.resultModal('4', 'Error', frontEndmessage, '', true, false);
                    //$rootScope.logout();

                } else if (backEndStatusCode == 536) {
                    $rootScope.resultModal('5', 'Error', userErrorMessage, '', false, false, true);
                    // $rootScope.logout();

                } else {
                    var frontEndmessage = userErrorMessage;
                    if (frontEndmessage != undefined || frontEndmessage != null) {
                        $rootScope.resultModal('4', 'Error', frontEndmessage, '', true, false);
                    } else if (userErrorMessage != undefined || userErrorMessage != null) {
                        $rootScope.resultModal('4', 'Error', userErrorMessage, '', true, false);

                    } else { //default
                        $rootScope.resultModal('4', 'Error', userErrorMessage, '', true, false);
                    }
                }
            }



            //Logout function
       //     $rootScope.logout = function () {
       //         //goto login page	 
       //         $window.location.href = "/login/#/";
       //         //local storage clear
       //         $window.localStorage.removeItem('loginToken');
       //         $window.localStorage.removeItem('userName');
       //        // $window.localStorage.removeItem('useremail');
       //         //session storage clear
       //         $window.sessionStorage.clear();
       //        // $window.sessionStorage.removeItem('orgID');
       //        // $window.sessionStorage.removeItem('orgName');
       //        // $window.sessionStorage.removeItem("authToken");
       //         //rootScope storage clear
       //         $rootScope.userName = "";
       //         $rootScope.orgName = "";
       //         $rootScope.useremail = "";
       //         $rootScope.orgID = "";
       //         $scope.email = "";
       //         $scope.password = "";
       //         //$http.defaults.headers.common.Authorization = '';   
       //         //$http.defaults.headers.common['X-AuthToken'] = undefined; 
       //         // socialSignOut();
       //     }


$scope.getBusinessWorkspaceUrl = function () {
               // alert('Here is Dashboard ')
                var loginFullUrl = localStorage.getItem("loginFullUrl");
		console.log('Login URL',loginFullUrl );
                if (!loginFullUrl) {
                    console.error("loginFullUrl not found in localStorage");
                    return;
                }

                // Extract base URL (before /#/�)
                var baseUrl = loginFullUrl.split("/#/")[0];

                // Build your target link
                var finalUrl = baseUrl + "/#/components/dashboard/views/dashboard-v1";

                // ?? Navigate
                window.location.href = finalUrl;
            };
         
 //Logout function
            $rootScope.logout = function () {

                // //goto login page	 
                // $window.location.href = "/login/#/";
                 // Retrieve stored login URL
               var loginFullUrl = $window.localStorage.getItem('loginFullUrl');

                //local storage clear
                $window.localStorage.removeItem('loginToken');
                $window.localStorage.removeItem('userName');
               // $window.localStorage.removeItem('useremail');

                //session storage clear
                $window.sessionStorage.clear();

               // $window.sessionStorage.removeItem('orgID');
               // $window.sessionStorage.removeItem('orgName');
               // $window.sessionStorage.removeItem("authToken");


                //rootScope storage clear
                $rootScope.userName = "";
                $rootScope.orgName = "";
                $rootScope.useremail = "";
                $rootScope.orgID = "";

                $scope.email = "";
                $scope.password = "";

                $rootScope.manuallyLogout = true;
		$window.localStorage.setItem('manuallyLogout', 'true');

                $window.sessionStorage.clear();

                // Determine redirect URL
    		    var redirectUrl = loginFullUrl ? loginFullUrl : ($window.location.origin + '/login/#/');

    		    // Redirect to stored or default login page
    		    $window.location.href = redirectUrl;

                //$http.defaults.headers.common.Authorization = '';   
                //$http.defaults.headers.common['X-AuthToken'] = undefined; 
                // socialSignOut();
            }


            //socialSignOut
            function socialSignOut() {
                var auth2 = gapi.auth2.getAuthInstance();
                auth2.signOut().then(function () {
                    console.log('User signed out.');
                    auth2.disconnect();
                });
                auth2.disconnect();
                $window.localStorage.setItem('socialLoginStatus', 'false');
            }


            $scope.closeModal = function () {
                $scope.modalInstance.close('cancelModal');
            };
        

            $scope.SendEmailScreen = function () {
                console.log('SendEmailScreen',)
                $scope.modalInstance = $uibModal.open({
                    size: 'm',
                    backdrop: 'static',
                    templateUrl: 'components/accountInfo/views/modal-send-email.html',
                    scope: $scope
                });
            }
  





            //getSummaryReportViaEmail
     //------------------------ printLedgerStatement ----------------------------------//   
     $scope.SendEmailLedgerStatement = function (fromDate, toDate,email) {
        console.log(fromDate, toDate,email);
        var fromDate = fromDate.format("YYYY-MM-DD");
        var toDate = toDate.format("YYYY-MM-DD");
        console.log(fromDate);
        console.log(toDate);
        console.log(email);
        $scope.loaderMessage = 'Sending Report....';
        $scope.promise = null;
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var data = {fromDate: fromDate, toDate: toDate ,emailTo:email.To , emailCc: email.Cc};
        console.log(data);
        $scope.promise = AuthService.getSummaryReportViaEmail(data, config)
            .success(function (data, status, headers, config) {
                $rootScope.resultModal('1', 'Success', data.message, '', true, false);
                $scope.closeModal();
            }).error(function (data, status) {
                $rootScope.errorResponseHandler(status, data.status, data.message);
                $rootScope.loading = false;
            });
};


           
            //------------------------ Date range Format ---------------------------------------//


function DynamicGetFinancialYear(date) {
    var d = moment(date);
    var year = d.year();

    // If current month is Jan�Mar, we are still in previous FY
    if (d.month() < 3) {
        year = year - 1;
    }

    var start = moment([year, 3, 1]);      // 1st April
    var end = moment([year + 1, 2, 31]);   // 31st March

    return { start, end };
}

function MonthRangeLabel(start) {
    return start.format("MMM YYYY") ;
}



function rangeLabel(start, end) {
    return start.format("MMM YYYY") + " - " + end.format("MMM YYYY");
}

// Current FY
var fy = DynamicGetFinancialYear(moment());
var lastFy = DynamicGetFinancialYear(moment().subtract(1, "year"));

var thisMonthStart = moment().startOf("month");
var thisMonthEnd = moment().endOf("month");

var lastMonthStart = moment().subtract(1, "month").startOf("month");
var lastMonthEnd = moment().subtract(1, "month").endOf("month");

// Quarters based on FY
function getQuarterRanges(fyStart) {
    return [
        { start: fyStart.clone(), end: fyStart.clone().add(2, "month").endOf("month") }, // Q1 (Apr-Jun)
        { start: fyStart.clone().add(3, "month"), end: fyStart.clone().add(5, "month").endOf("month") }, // Q2 (Jul-Sep)
        { start: fyStart.clone().add(6, "month"), end: fyStart.clone().add(8, "month").endOf("month") }, // Q3 (Oct-Dec)
        { start: fyStart.clone().add(9, "month"), end: fyStart.clone().add(11, "month").endOf("month") } // Q4 (Jan-Mar)
    ];
}

var thisFyQuarters = getQuarterRanges(fy.start);

// Get current and previous quarter from SAME FY
function getCurrentAndPreviousQuarter(qs) {
    var now = moment();
    var idx = qs.findIndex(q =>
        now.isBetween(q.start, q.end, "day", "[]")
    );

    var current = qs[idx];
    var previous = idx > 0 ? qs[idx - 1] : null;

    return { current, previous };
}

var qInfo = getCurrentAndPreviousQuarter(thisFyQuarters);
var thisQuarter = qInfo.current;
var lastQuarter = qInfo.previous;

function fyLabel(start, end) {
    return "FY " + start.format("YY") + "-" + end.format("YY");
}

$rootScope.customRanges = [
    {
        label: MonthRangeLabel(thisMonthStart),
        range: moment().range(thisMonthStart, thisMonthEnd)
    },
    {
        label: MonthRangeLabel(lastMonthStart),
        range: moment().range(lastMonthStart, lastMonthEnd)
    },
    {
        label: rangeLabel(thisQuarter.start, thisQuarter.end),
        range: moment().range(thisQuarter.start, thisQuarter.end)
    },
    {
        label: rangeLabel(lastQuarter.start, lastQuarter.end),
        range: moment().range(lastQuarter.start, lastQuarter.end)
    },
    {
        label: fyLabel(fy.start, fy.end),        // e.g. FY 25-26
        range: moment().range(fy.start, fy.end)
    },
    {
        label: fyLabel(lastFy.start, lastFy.end), // e.g. FY 24-25
        range: moment().range(lastFy.start, lastFy.end)
    }
];

            // $rootScope.customRanges = [  

            //    {
            //         label: "This month",
            //         range: moment().range(
            //                moment().startOf("month").startOf("day"),
            //                moment().endOf("month").startOf("day")
            //         )
            //     },
            //     {
            //         label: "Last month",
            //         range: moment().range(
            //                moment().add(-1, "month").startOf("month").startOf("day"),
            //                moment().add(-1, "month").endOf("month").startOf("day")
            //         )
            //     },
            //     {
            //         label: "This Quarter",
            //         range: moment().range(
            //                 moment().startOf("year").add( "year").add(0, "month").startOf("month"),
            //                moment().endOf("year").add(-8, "month").endOf("month")
            //         )
            //    },

            //   {
            //         label: "Last Quarter",
            //         range: moment().range(
            //                 moment().startOf("year").add(-1,"year").add(8, "month").startOf("month"),
            //                moment().endOf("year").add(-12,"month").endOf("month")
            //         )
            //     },
            //     {
            //         label: "This year",
            //         range: moment().range(
            //                 moment().startOf("year").add(-1, "year").add(+3, "month").startOf("month"),
            //                moment().endOf("year").add(-9, "month").endOf("month")
            //         )
            //    },
            //    {
            //        label: "Last year",
            //       range: moment().range(
            //             moment().startOf("year").add(-1, "year").add(-9, "month").startOf("month"),
            //             moment().endOf("year").add(-21, "month").endOf("month")
            //        )
            //     }
            //  ];

            // $rootScope.customRanges = [
            //                 // Other predefined ranges...

            //                 {
            //                     label: "This month",
            //                     range: moment().range(
            //                         moment().startOf("month").startOf("day"),
            //                         moment().endOf("month").startOf("day")
            //                     )
            //                 },
            //                 {
            //                     label: "Last month",
            //                     range: moment().range(
            //                         moment().subtract(1, "month").startOf("month").startOf("day"),
            //                         moment().subtract(1, "month").endOf("month").startOf("day")
            //                     )
            //                 },
            //                 {
            //                     label: "This Quarter",
            //                     range: moment().range(
            //                         moment().startOf("quarter").startOf("day"),
            //                         moment().endOf("quarter").startOf("day")
            //                     )
            //                 },
            //                 {
            //                     label: "Last Quarter",
            //                     range: moment().range(
            //                         moment().subtract(1, "quarter").startOf("quarter").startOf("day"),
            //                         moment().subtract(1, "quarter").endOf("quarter").startOf("day")
            //                     )
            //                 },
            //                 {
            //                    label: "This year",
            //                    range: moment().range(
            //                        moment().startOf("year").add(0, "year").add(+3, "month").startOf("month"),
            //                       moment().endOf("year").add(3, "month").endOf("month")
            //                    )
            //                },
            //                 {
            //                     label: "Last year",
            //                     range: moment().range(
            //                         moment().startOf("year").add(-1, "year").add(+3, "month").startOf("month"),
            //                         moment().endOf("year").add(-9, "month").endOf("month")
            //                     )
            //                 },

            //                 //  {
            //                 //      label: "Last year",
            //                 //      range: moment().range(
            //                 //          moment().startOf("year").add(-1, "year").add(-9, "month").startOf("month"),
            //                 //          moment().endOf("year").add(-21, "month").endOf("month")

            //                 //      )

            //                 //  }
            //             ];


        }


    ])

    .controller("HeaderCtrl", ["$scope", function ($scope) { }])
    .controller("NavContainerCtrl", ["$scope", function ($scope) { }])
    .controller("NavCtrl", [
        "$scope",
        function ($scope, filterFilter) { }
    ])