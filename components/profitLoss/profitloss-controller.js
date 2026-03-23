var app = angular.module("profitLoss-controller", [])
app.controller('ProfitLossController', function ($rootScope, $scope, $q, $http, $timeout, $location, $routeParams, $cookies, uiGridConstants, $filter, $window, $uibModal, ProfitLossService, TrailBalanceService, uiGridValidateService, ArrayService) {


    $scope.cancel = function () {
	$('body').removeClass('modal-open').css('padding-right', '');
        $scope.modalInstance.close('cancelModal');
    };


    $scope.LedgerCancel = function () {
	$('body').removeClass('modal-open').css('padding-right', '');
        $scope.LedgerModalInstance.close('cancelModal');
    };

    $scope.getProfitLossScreen = function () {
        $location.path('components/profitLoss/views/profitloss');
    };

    $scope.getProfitLossTFormat = function () {
        $location.path('components/profitLoss/views/profitlossTformat');
    };


    $scope.AdvanceSearchList = [
        { id: 1, SearchBy: 'Ind AS Format' },
        { id: 3, SearchBy: 'Horizontal Format' },
        { id: 4, SearchBy: 'Vertical Format' },
    ]

    $scope.SearchBy = { selected: null }


// $scope.dateRange = moment().range(
//                        moment().startOf("year").add(0, "year").add(+3, "month").startOf("month"),
//                       moment().endOf("year").add(3, "month").endOf("month")
//                    )


$scope.dateRange = moment().range(
                            moment().startOf("year").add(-1, "year").add(+3, "month").startOf("month"),
                           moment().endOf("year").add(-9, "month").endOf("month"));    

//----------------------------------Grid Start--------------------------------------------//


    //Profit Loss report	
    $scope.profitLossList = {
        enableColumnMenu: false,
        enableColumnResizing: true,
        enableFiltering: false,
        enableGridMenu: true,
        enableSorting: false,
        showGridFooter: false,
        showColumnFooter: true,
        fastWatch: true,
        exporterMenuPdf: false,
        showTreeExpandNoChildren: false,
        rowTemplate: rowTreeTemplate(),
        onRegisterApi: function (gridApi) {
            $scope.gridApi = gridApi;
            /* $scope.gridApi.grid.registerDataChangeCallback(function() {
              //  $scope.gridApi.treeBase.expandAllRows();
              });*/

        },

        columnDefs: [
            { name: 'categoryID', field: 'categoryID', enableColumnMenu: false, visible: false, enableHiding: false },
            {
                name: 'Item',
                field: 'categoryName',
                enableColumnMenu: false,
                enableHiding: false,
                // cellTemplate: '<div class="ui-grid-cell-contents" style="font-weight: bold;" ><span ng-if="row.entity.categoryName == "Total" >{{row.entity.categoryName}}</span></div>',
            },
            { name: 'treeLevel', field: '$$treeLevel', enableColumnMenu: false, enableHiding: false, visible: false },
            { name: 'id', field: 'id', enableColumnMenu: false, visible: false, enableHiding: false },
            { name: 'groupID', field: 'groupID', enableColumnMenu: false, visible: false, enableHiding: false },
            { name: 'Current', field: 'totalAmount', width: '200', enableColumnMenu: false, headerCellClass: 'text-right', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><span ng-if="(row.entity.id>\'0\') &&(row.entity.$$treeLevel==\'0\')"><a type="button"  class="btn btn-xs " style="{{row.entity.color}}"  ng-click="grid.appScope.getprofitLossCategoryDetailsScreen(row,\'profitloss\')"  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }} </a> </span><span ng-if="(row.entity.id==\'0\') &&(row.entity.$$treeLevel==\'0\')" style="{{row.entity.color}}" >{{ row.entity[col.field] | numberOrBlank }}</span> <span uib-tooltip="{{row.entity.percent}} %" ><i  style="{{row.entity.color}}" class="{{row.entity.icon}}"></span></div>' },
            { name: 'Previous', field: 'prevTotalAmount', width: '200', enableColumnMenu: false, headerCellClass: 'text-right', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" > <span >{{ row.entity[col.field] | numberOrBlank }} </span></div>' },

        ]
    };


    $scope.profitLossCategoryList = {
        enableGridMenu: true,
        enableColumnResizing: true,
        enableFiltering: false,
        enableSorting: false,
        showGridFooter: false,
        showColumnFooter: false,
        fastWatch: true,
        multiSelect: false,
        showTreeExpandNoChildren: false,
        exporterMenuPdf: false,

        rowTemplate: rowTreeTemplate(),

        onRegisterApi: function (gridApi) {
            $scope.gridApi = gridApi;
            $scope.gridApi.grid.registerDataChangeCallback(function () {
                $scope.gridApi.treeBase.expandAllRows();
            });

        },


        columnDefs: [
            { name: 'Particulars', field: 'categoryName', enableColumnMenu: false },
            { name: 'groupID', field: 'groupID', enableColumnMenu: false, visible: false, enableHiding: false },
            { name: 'categoryID', field: 'categoryID', visible: false, enableColumnMenu: false, enableHiding: false },
            { name: 'ledgerID', field: 'ledgerID', visible: false, enableColumnMenu: false, enableHiding: false },
            { name: 'treeLevel', field: '$$treeLevel', enableColumnMenu: false, enableHiding: false, visible: false },
            { name: 'Current', field: 'totalAmount', width: '200', enableColumnMenu: false, headerCellClass: 'text-right', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs "  ng-if=" row.entity.ledgerID!=\'0\' "   ng-click="grid.appScope.getLedgerDetailsPLScreen(row) "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.ledgerID==\'0\' " >{{ row.entity[col.field] | numberOrBlank }} </span></div>' },
            { name: 'Previous', field: 'prevTotalAmount', width: '200', enableColumnMenu: false, headerCellClass: 'text-right', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><span >{{row.entity[col.field] | numberOrBlank }}</span></div>' },

        ]

    };


    //---------------------- ledgerList --------------------------//
    $scope.ledgerDetailList = {
        enableColumnResizing: true,
        enableFiltering: true,
        enableSorting: true,
        enableGridMenu: true,
        showGridFooter: true,
        showColumnFooter: true,
        enableColumnMenus: false,
        fastWatch: true,
        multiSelect: true,
        enableCellEditOnFocus: true,
        exporterMenuPdf: false,

        onRegisterApi: function (gridApi) {
            $scope.gridApi = gridApi;
        },

        exporterFieldCallback: function (grid, row, col, value) {
            return grid.getCellDisplayValue(row, col);
        },

        columnDefs: [
            { name: 'Id', field: 'transactionID', width: 80, visible: false },
            { name: 'Date', field: 'transactionDate', width: 100, cellFilter: "date:'dd-MMM-yy'" },
            {
                name: 'ledgerName',
                field: 'ledgerName',
            },
            { field: 'description', name: '', enableColumnMenus: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center"><button type="button"  class="btn btn-xs btn-default" uib-tooltip="Description : {{row.entity.description}}" tooltip-append-to-body="true" tooltip-placement="bottom"><i class="fa fa-info"></i></button></div>', width: 34, enableFiltering: false, enableSorting: false, enableColumnMenus: false, enableHiding: false },
            {
                name: 'debit (₹)',
                field: 'debitAmt',
                width: 110,
                cellTemplate: '<div class="ui-grid-cell-contents" ><span ng-if="row.entity.debitAmt == null ">0</span><span ng-if="row.entity.debitAmt !==\'0\'">{{row.entity.debitAmt}}</span></div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:left">{{grid.appScope.currencyValue}} {{col.getAggregationValue()| number:2}}</div>',
            },
            {
                name: 'credit (₹)',
                field: 'creditAmt',
                width: 110,
                cellTemplate: '<div class="ui-grid-cell-contents" ><span ng-if="row.entity.creditAmt == null ">0</span><span ng-if="row.entity.creditAmt !==\'0\'">{{row.entity.creditAmt}}</span></div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:left">{{grid.appScope.currencyValue}} {{col.getAggregationValue()| number:2}}</div>',
            },
            { name: 'balance (₹)', field: 'balance', width: 130, width: 80, visible: false },

        ]
    };





    //---------------------- summaryList --------------------------//


    $scope.monthSummaryList = {
        enableColumnResizing: true,
        enableFiltering: true,
        enableSorting: true,
        enableGridMenu: true,
        showGridFooter: true,
        showColumnFooter: true,
        enableColumnMenus: false,
        fastWatch: true,
        multiSelect: true,
        enableCellEditOnFocus: true,
        exporterMenuPdf: false,

        onRegisterApi: function (gridApi) {
            $scope.gridApi = gridApi;
        },

        exporterFieldCallback: function (grid, row, col, value) {
            return grid.getCellDisplayValue(row, col);
        },

        columnDefs: [
            { name: 'from_date', field: 'from_date', cellFilter: "date:'dd-MMM-yy'" },
            { name: 'to_date', field: 'to_date', cellFilter: "date:'dd-MMM-yy'" },
            { name: 'debit (₹)', field: 'debit_amount' },
            { name: 'credit (₹)', field: 'credit_amount' },
            { name: 'Transaction count', field: 'transaction_count' },


        ]
    };



     $scope.HorizontalIncomeReportList = {
        enableColumnResizing: true,
        enableFiltering: true,
        enableSorting: true,
        enableGridMenu: true,
        showGridFooter: true,
        showColumnFooter: true,
        enableColumnMenus: false,
        fastWatch: true,
        multiSelect: true,
        enableCellEditOnFocus: true,
        exporterMenuPdf: false,

        onRegisterApi: function (gridApi) {
            $scope.IncomeGridApi = gridApi;
        },

        exporterFieldCallback: function (grid, row, col, value) {
            return grid.getCellDisplayValue(row, col);
        },

        columnDefs: [
            { name: 'ID', field: 'ledgerID', visible: false, width: '80' },
 	    { name: 'Account Name', field: 'strAccountPrimaryHead', visible: false ,width: '200'},
            { name: 'Category Name', field: 'categoryName', visible: false ,width: '200'},
            {
                name: 'Income', field: 'rootGroupName',  width: '400' ,cellClass: function (grid, row, col, rowRenderIndex, colRenderIndex) {
                    return row.entity.ledgerID === 0 ? 'red-cell' : '';
                }
            },
            {
                name: 'Amount',
                field: 'amount',
                width: '140',
                cellFilter: 'numberOrNull',
                headerCellClass: 'text-right',
                cellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right"><a ng-click="grid.appScope.ViewGroupDetailWisePLReport(row)">{{row.entity[col.field] | numberOrNull}}</a></div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{grid.appScope.currencyValue}} {{col.getAggregationValue() | number:2}}</div>',
                cellClass: function (grid, row, col, rowRenderIndex, colRenderIndex) {
                    return row.entity.ledgerID === 0 ? 'red-cell' : '';
                }
            },
 	     {
                name: '%', field: 'percentage', width: '90', enableColumnMenu: false, headerCellClass: 'text-right', visible: true,
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">{{row.entity[col.field]}}%</div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">100 %</div>'
           }
        ]
    };

    $scope.HorizontalExpenseReportList = {
        enableColumnResizing: true,
        enableFiltering: true,
        enableSorting: true,
        enableGridMenu: true,
        showGridFooter: true,
        showColumnFooter: true,
        enableColumnMenus: false,
        fastWatch: true,
        multiSelect: true,
        enableCellEditOnFocus: true,
        exporterMenuPdf: false,

        onRegisterApi: function (gridApi) {
            $scope.ExpenseGridApi = gridApi;
        },

        exporterFieldCallback: function (grid, row, col, value) {
            return grid.getCellDisplayValue(row, col);
        },

        columnDefs: [
            { name: 'ID', field: 'ledgerID', visible: false, width: '80' },
 	    { name: 'Account Name', field: 'strAccountPrimaryHead', visible: false ,width: '200'},
            { name: 'Category Name', field: 'categoryName', visible: false ,width: '200'},
            {
                name: 'Expense ', field: 'rootGroupName',  width: '400'  ,
                cellClass: function (grid, row, col, rowRenderIndex, colRenderIndex) {
                    return row.entity.ledgerID === 0 ? 'green-cell' : '';
                }
            },
            {
                name: 'Amount',
                field: 'amount',
                width: '140',
                cellFilter: 'numberOrNull',
                headerCellClass: 'text-right',
                cellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right"><a ng-click="grid.appScope.ViewGroupDetailWisePLReport(row)">{{row.entity[col.field] | numberOrNull}}</a></div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{grid.appScope.currencyValue}} {{col.getAggregationValue() | number:2}}</div>',
                cellClass: function (grid, row, col, rowRenderIndex, colRenderIndex) {
                    return row.entity.ledgerID === 0 ? 'green-cell' : '';
                }
            },
{
                name: '%', field: 'percentage', width: '90', enableColumnMenu: false, headerCellClass: 'text-right',
		        visible: true,
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">{{row.entity[col.field]}}%</div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">100 %</div>'

           }

        ]
    };


    // Add the green-cell style dynamically using JavaScript
    var style = document.createElement('style');
    style.type = 'text/css';
    style.innerHTML = '.green-cell { background-color: green; color: green;font-weight: bold;}';
    document.getElementsByTagName('head')[0].appendChild(style);
    $scope.HorizontalDetailExpenseReportList = {
        enableColumnResizing: true,
        enableFiltering: false,
        enableSorting: true,
        enableGridMenu: true,
        showGridFooter: true,
        showColumnFooter: true,
        enableColumnMenus: false,
        fastWatch: true,
        multiSelect: true,
        enableCellEditOnFocus: true,
        exporterMenuPdf: false,

        onRegisterApi: function (gridApi) {
            $scope.ExpenseDetailGridApi = gridApi;
        },

        exporterFieldCallback: function (grid, row, col, value) {
            return grid.getCellDisplayValue(row, col);
        },

        columnDefs: [
            { name: 'ID', field: 'ledgerID', visible: false, width: '80' },
 	    { name: 'Account Name', field: 'strAccountPrimaryHead', visible: false ,width: '200'},
            { name: 'Group Name', field: 'rootGroupName', visible: false ,width: '200'},
            {
                name: 'Expense ', field: 'ledgerName',width: '400' ,
                cellClass: function (grid, row, col, rowRenderIndex, colRenderIndex) {
                    return row.entity.ledgerID === 0 ? 'green-cell' : '';
                }
            },
            {
                name: 'Amount',
                field: 'amount',
                width: '140',
                cellFilter: 'numberOrNull',
                headerCellClass: 'text-right',
                cellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right"><a ng-click="grid.appScope.getLedgerDetailsPLScreen(row)">{{row.entity[col.field] | numberOrNull}}</a></div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{grid.appScope.currencyValue}} {{col.getAggregationValue() | number:2}}</div>',
                cellClass: function (grid, row, col, rowRenderIndex, colRenderIndex) {
                    return row.entity.ledgerID === 0 ? 'green-cell' : '';
                }
            },
{
                name: '%', field: 'percentage', width: '90', enableColumnMenu: false, headerCellClass: 'text-right',
		        visible: true,
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">{{row.entity[col.field]}}%</div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">100 %</div>'

           }

        ]
    };


    // Add the green-cell style dynamically using JavaScript
    var style = document.createElement('style');
    style.type = 'text/css';
    style.innerHTML = '.red-cell { background-color: red; color: red;font-weight: bold; }';
    document.getElementsByTagName('head')[0].appendChild(style);

    // Define the HorizontalDetailIncomeReportList grid options
    $scope.HorizontalDetailIncomeReportList = {
        enableColumnResizing: true,
        enableFiltering: false,
        enableSorting: true,
        enableGridMenu: true,
        showGridFooter: true,
        showColumnFooter: true,
        enableColumnMenus: false,
        fastWatch: true,
        multiSelect: true,
        enableCellEditOnFocus: true,
        exporterMenuPdf: false,

        onRegisterApi: function (gridApi) {
            $scope.IncomeDetailGridApi = gridApi;
        },

        exporterFieldCallback: function (grid, row, col, value) {
            return grid.getCellDisplayValue(row, col);
        },

        columnDefs: [
            { name: 'ID', field: 'ledgerID', visible: false, width: '80' },
 	    { name: 'Account Name', field: 'strAccountPrimaryHead', visible: false ,width: '200'},
            { name: 'Group Name', field: 'rootGroupName', visible: false ,width: '200'},
            {
                name: 'Income', field: 'ledgerName',width: '400' ,
                cellClass: function (grid, row, col, rowRenderIndex, colRenderIndex) {
                    return row.entity.ledgerID === 0 ? 'red-cell' : '';
                }
            },
            {
                name: 'Amount',
                field: 'amount',
                width: '140',
                cellFilter: 'numberOrNull',
                headerCellClass: 'text-right',
                cellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right"><a ng-click="grid.appScope.getLedgerDetailsPLScreen(row)">{{row.entity[col.field] | numberOrNull}}</a></div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{grid.appScope.currencyValue}} {{col.getAggregationValue() | number:2}}</div>',
                cellClass: function (grid, row, col, rowRenderIndex, colRenderIndex) {
                    return row.entity.ledgerID === 0 ? 'red-cell' : '';
                }
            },
{
                name: '%', field: 'percentage', width: '90', enableColumnMenu: false, headerCellClass: 'text-right',
		        visible: true,
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">{{row.entity[col.field]}}%</div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">100 %</div>'

           }

        ]
    };




    //Profit Loss report	
    $scope.IncomeStandardLedgerList = {
        enableColumnMenu: false,
        enableColumnResizing: true,
        enableFiltering: false,
        enableGridMenu: true,
        enableSorting: false,
        showGridFooter: false,
        showColumnFooter: true,
        fastWatch: true,
        exporterMenuPdf: false,
        showTreeExpandNoChildren: false,
        rowTemplate: rowTreeTemplate(),
        onRegisterApi: function (gridApi) {
            $scope.gridApi = gridApi;
        },

        columnDefs: [
            { name: 'id', field: 'ledgerID', enableColumnMenu: false, visible: false, enableHiding: false },
 { name: 'Account Name', field: 'strAccountPrimaryHead', visible: false ,width: '200'},
            { name: 'Group Name', field: 'rootGroupName', visible: false ,width: '200'},
            {
                name: '',
                field: 'ledgerName',
                enableColumnMenu: false,
                enableHiding: false,
                
                cellTemplate: '<div class="ui-grid-cell-contents" ng-class="{\'bold\': row.entity.ledgerName === \'INCOME\' || row.entity.ledgerName === \'EXPENSE\' || row.entity.ledgerName === \'INCOME TOTAL\' || row.entity.ledgerName === \'EXPENSE TOTAL\'}">{{COL_FIELD CUSTOM_FILTERS}}</div>',
                cellClass: function (grid, row, col, rowRenderIndex, colRenderIndex) {
                    return row.entity.ledgerName === 'Excess of Expenditure over income' ? 'red-cell' : 
                           row.entity.ledgerName === 'Excess of Income over expenditure' ? 'green-cell' : '';

                }
            },
            {
                name: 'Total', field: 'amount', width: '200', enableColumnMenu: false, headerCellClass: 'text-right',
                cellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right"  ng-class="{\'bold\': row.entity.ledgerName === \'INCOME TOTAL\' || row.entity.ledgerName === \'EXPENSE TOTAL\'}"><a ng-click="grid.appScope.getLedgerDetailsPLScreen(row)">{{COL_FIELD CUSTOM_FILTERS | numberOrNull}}</a></div>',
                cellClass: function (grid, row, col, rowRenderIndex, colRenderIndex) {
                    return row.entity.ledgerName === 'Excess of Expenditure over income' ? 'red-cell' : 
                    row.entity.ledgerName === 'Excess of Income over expenditure' ? 'green-cell' : '';
                                }
            },
{
                name: '%', field: 'percentage', width: '100', enableColumnMenu: false, headerCellClass: 'text-right',
		        visible: true,
 		cellTemplate: `
                <div class="ui-grid-cell-contents" style="text-align:right" ng-if="row.entity[col.field] !== null && row.entity[col.field] !== undefined && row.entity[col.field] !== ''">
                    {{row.entity[col.field]}}%
                </div>
                <div class="ui-grid-cell-contents" style="text-align:right" ng-if="row.entity[col.field] === null || row.entity[col.field] === undefined || row.entity[col.field] === ''">
                    {{row.entity[col.field]}}
                </div>`, 
               	aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">100 %</div>'

           }

        ]
    };


 //Profit Loss report	
    $scope.IncomeStandardSummaryList = {
        enableColumnMenu: false,
        enableColumnResizing: true,
        enableFiltering: false,
        enableGridMenu: true,
        enableSorting: false,
        showGridFooter: false,
        showColumnFooter: true,
        fastWatch: true,
        exporterMenuPdf: false,
        showTreeExpandNoChildren: false,
        rowTemplate: rowTreeTemplate(),
        onRegisterApi: function (gridApi) {
            $scope.gridApi = gridApi;
        },

        columnDefs: [
            { name: 'id', field: 'ledgerID', enableColumnMenu: false, visible: false, enableHiding: false },
 	    { name: 'Account Name', field: 'strAccountPrimaryHead', visible: false ,width: '200'},
            { name: 'Group Name', field: 'categoryName', visible: false ,width: '200'},
            {
                name: '',
                field: 'rootGroupName',
                enableColumnMenu: false,
                enableHiding: false,
                
                cellTemplate: '<div class="ui-grid-cell-contents" ng-class="{\'bold\': row.entity.ledgerName === \'INCOME\' || row.entity.ledgerName === \'EXPENSE\' || row.entity.ledgerName === \'INCOME TOTAL\' || row.entity.ledgerName === \'EXPENSE TOTAL\'}">{{COL_FIELD CUSTOM_FILTERS}}</div>',
                cellClass: function (grid, row, col, rowRenderIndex, colRenderIndex) {
                    return row.entity.ledgerName === 'Excess of Expenditure over income' ? 'red-cell' : 
                           row.entity.ledgerName === 'Excess of Income over expenditure' ? 'green-cell' : '';

                }
            },
            {
                name: 'Total', field: 'amount', width: '200', enableColumnMenu: false, headerCellClass: 'text-right',
                cellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right"  ng-class="{\'bold\': row.entity.ledgerName === \'INCOME TOTAL\' || row.entity.ledgerName === \'EXPENSE TOTAL\'}"><a ng-click="grid.appScope.ViewGroupDetailWisePLReport(row)">{{COL_FIELD CUSTOM_FILTERS | numberOrNull}}</a></div>',
                cellClass: function (grid, row, col, rowRenderIndex, colRenderIndex) {
                    return row.entity.ledgerName === 'Excess of Expenditure over income' ? 'red-cell' : 
                    row.entity.ledgerName === 'Excess of Income over expenditure' ? 'green-cell' : '';
                                }
            },
{
                name: '%', field: 'percentage', width: '100', enableColumnMenu: false, headerCellClass: 'text-right',
		        visible: true,
 		cellTemplate: `
                <div class="ui-grid-cell-contents" style="text-align:right" ng-if="row.entity[col.field] !== null && row.entity[col.field] !== undefined && row.entity[col.field] !== ''">
                    {{row.entity[col.field]}}%
                </div>
                <div class="ui-grid-cell-contents" style="text-align:right" ng-if="row.entity[col.field] === null || row.entity[col.field] === undefined || row.entity[col.field] === ''">
                    {{row.entity[col.field]}}
                </div>`, 
               aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">100 %</div>'

           }

        ]
    };





    //Profit Loss report	
    $scope.SummaryStandardLedgerList = {
        enableColumnMenu: false,
        enableColumnResizing: true,
        enableFiltering: false,
        enableGridMenu: true,
        enableSorting: false,
        showGridFooter: false,
        showColumnFooter: true,
        fastWatch: true,
        exporterMenuPdf: false,
        showTreeExpandNoChildren: false,
        rowTemplate: rowTreeTemplate(),
        onRegisterApi: function (gridApi) {
            $scope.gridApi = gridApi;
        },

        columnDefs: [
            { name: 'id', field: 'ledgerID', enableColumnMenu: false, visible: false, enableHiding: false },
 { name: 'Account Name', field: 'strAccountPrimaryHead', visible: false ,width: '200'},
            { name: 'Group Name', field: 'rootGroupName', visible: false ,width: '200'},
            {
                name: '',
                field: 'ledgerName',
                enableColumnMenu: false,
                enableHiding: false,
                cellTemplate: '<div class="ui-grid-cell-contents" ng-class="{\'bold\': row.entity.ledgerName === \'Income\' || row.entity.ledgerName === \'Expense\' || row.entity.ledgerName === \'Income Total\' || row.entity.ledgerName === \'Expense Total\'}">{{COL_FIELD CUSTOM_FILTERS}}</div>'
            },
            { name: 'ledgerID', field: 'ledgerID', enableColumnMenu: false, visible: false, enableHiding: false },
            {
                name: 'Total', field: 'totalAmount', width: '200', enableColumnMenu: false, headerCellClass: 'text-right',
                cellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right"  ng-class="{\'bold\': row.entity.ledgerName === \'Income Total\' || row.entity.ledgerName === \'Expense Total\'}">{{COL_FIELD CUSTOM_FILTERS | numberOrNull}}</div>'
            }
        ]
    };


    // Add CSS to style the bold text
    var style = document.createElement('style');
    style.type = 'text/css';
    style.innerHTML = '.bold { font-weight: bold; }';
    document.getElementsByTagName('head')[0].appendChild(style);


    //------------------------------Function Start-----------------------------------------//
    function rowTreeTemplate() {

        return '<div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name"' +
            'class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }" ui-grid-cell>' +
            '</div>';
    };


    //----------------------------------Grid End--------------------------------------------//

    //----------------------------Modal Start---------------------------------------------//


    $scope.getprofitLossCategoryDetailsScreen = function (row, screen) {
        console.log(row);
        $scope.groupID = row.entity.id;
        $scope.categoryName = row.entity.categoryName;
        $scope.rptFromDate = $rootScope.plFromDate;
        $scope.rptToDate = $rootScope.plToDate;
        // $scope.screenType = screen;
        console.log(row);
	$('body').removeClass('modal-open').css('padding-right', '');
        $scope.modalInstance = $uibModal.open({
            size: 'lg',
            backdrop: 'static',
            templateUrl: 'components/profitLoss/views/modal-pl-category-details.html',
            scope: $scope
        });
    };

       $scope.getLedgerDetailsPLScreen = function (row, Tdata) {

        console.log(row);
        if (row !== undefined) {
            $scope.ledgerName = row.entity.ledgerName;
            // $scope.categoryName = row.entity.categoryName;
            $scope.fromDate = $scope.dateRange.start.format("YYYY-MM-DD");
            $scope.toDate = $scope.dateRange.end.format("YYYY-MM-DD");
            $scope.LedgerID = row.entity.ledgerID;
        } else {
            console.log(Tdata);
            $scope.ledgerName = Tdata.ledgerName;
            // $scope.categoryName = row.entity.categoryName;
            $scope.fromDate = $scope.dateRange.start.format("YYYY-MM-DD");
            $scope.toDate = $scope.dateRange.end.format("YYYY-MM-DD");
            $scope.LedgerID = Tdata.ledgerID;
        }
        if ($scope.LedgerID !== undefined && $scope.LedgerID !== null) {
	$('body').removeClass('modal-open').css('padding-right', '');
            $scope.LedgerModalInstance = $uibModal.open({
                size: 'lg',
                backdrop: 'static',
                templateUrl: 'components/profitLoss/views/modal-view-ledger.html',
                scope: $scope
            });
        } else {
            console.log('LedgerID is undefined. Modal will not open.');
        }
    };
    //----------------------------Modal End---------------------------------------------//




    //------------------------------Function Start-----------------------------------------//
    function rowTreeTemplate() {

        return '<div  ng-class="{ \'text-info\': grid.appScope.rowLevel( row )}">' +
            '<div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name"' +
            'class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }" ui-grid-cell>' +
            '</div>' +
            '</div>';
    };

    $scope.rowLevel = function (row) {
        var cls = '';
        if (row.treeLevel != void 0) {
            cls = 'rowLevel-' + row.treeLevel;
        }
        return row.entity.categoryName === 'INCOME' || row.entity.categoryName === 'EXPENSE' || row.entity.categoryName === 'LIABILITIES' || row.entity.categoryName === 'ASSETS';
    };



    $scope.initAllReport = function () {
        $scope.SearchBy = { selected: { id: 3, SearchBy: 'Horizontal Format' } }
    }


    $scope.getProfitLossTformat = function (fromDate, toDate) {

        var fromDate = fromDate.format("YYYY-MM-DD");
        var toDate = toDate.format("YYYY-MM-DD");
        console.log(fromDate);
        console.log(toDate);
        $scope.message = '';
        $scope.loaderMessage = 'Fetching report ....';
        $scope.promise = null;

        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var data = { fromDate: fromDate, toDate: toDate, reportID: 4 };

        $scope.promise = ProfitLossService.getProfitLossApi(data, config)
            .success(function (data, status, headers, config) {
                console.log(data);
                $scope.incomeList = data.incomeTxList;
                console.log($scope.incomeList);
                $scope.expenseList = data.expenseTxList;
                console.log($scope.expenseList);

                $scope.totalIncExpList = data;
                console.log($scope.totalIncExpList);

                $scope.currentInctotal = document.getElementById("total");
                $scope.currentInctotal = ($scope.totalIncExpList.incomeTotal + $scope.totalIncExpList.expOverInc);

                // $scope.previousInctotal = document.getElementById("prevtotal"); 
                // $scope.previousInctotal =  ($scope.totalIncExpList.prevIncTotal +  $scope.totalIncExpList.prevExpOverInc);

                $scope.currentExptotal = document.getElementById("total1");
                $scope.currentExptotal = ($scope.totalIncExpList.expenseTotal + $scope.totalIncExpList.incOverExp);


                $scope.HorizontalExpenseReportList.data = data.expenseTxList;

                $scope.HorizontalIncomeReportList.data = data.incomeTxList;

                // $scope.previousExptotal = document.getElementById("prevtotal1"); 
                // $scope.previousExptotal =  ($scope.totalIncExpList.prevExpTotal +  $scope.totalIncExpList.prevIncOverExp);

                $rootScope.loading = false;
            }).error(function (data, status) {
                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, data.statusCode, data.message);
            });
    };


    $scope.categoryDetailsList = {
        enableColumnResizing: true,
        enableFiltering: true,
        enableSorting: true,
        enableGridMenu: true,
        showGridFooter: true,
        showColumnFooter: true,
        enableColumnMenus: false,
        fastWatch: true,
        multiSelect: true,
        enableCellEditOnFocus: true,
        exporterMenuPdf: false,

        onRegisterApi: function (gridApi) {
            $scope.gridApi = gridApi;
        },

        exporterFieldCallback: function (grid, row, col, value) {
            return grid.getCellDisplayValue(row, col);
        },

        columnDefs: [
            { name: 'Group Name', field: 'strAccountPrimaryHead', enableFiltering: false },
            { name: 'Accounts', field: 'strAccountHeadName', enableFiltering: false },

            {
                name: 'Amounts', field: 'closingBalance', width: 95, enableFiltering: false, headerCellClass: 'text-right',
                cellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right"><a type="button"  class="btn btn-xs "  ng-if=" row.entity.ledgerID!=\'0\' "   ng-click="grid.appScope.getLedgerDetailsPLScreen(row) "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.ledgerID==\'0\' " >{{ row.entity[col.field] | numberOrBlank }} </span></div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{grid.appScope.currencyValue}} {{col.getAggregationValue()| number:2}}</div>',
            },
            { name: 'ledgerID', field: 'ledgerID', visible: false }
        ]
    };




      $scope.ViewCategoryDetailsTFormat = function (row) {
        console.log(row);
        $scope.categoryID = row.entity.categoryID;
        // $scope.type = txType;
        $scope.groupName = row.entity.rootGroupName;
        $scope.fromDate = $scope.dateRange.start.format("YYYY-MM-DD");
        $scope.toDate = $scope.dateRange.end.format("YYYY-MM-DD");


        if(row.entity.categoryID != null || row.entity.categoryID != undefined){
	$('body').removeClass('modal-open').css('padding-right', '');
            $scope.CategoryModalInstance = $uibModal.open({
                size: 'lg',
                backdrop: 'static',
                templateUrl: 'components/profitLoss/views/modal-t-format-view.html',
                scope: $scope
            });

        }else{

            console.log('Category ID is undefined')
        }
        
    };

    $scope.CategoryCancel = function () {
	$('body').removeClass('modal-open').css('padding-right', '');
        $scope.CategoryModalInstance.close('cancelModal');
    };


    $scope.getDetails = function () {
        $scope.message = '';
        $scope.loaderMessage = 'Fetching Details....';
        $scope.categoryDetailsList.data = [];
        $scope.promise = null;
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var data = {
            "fromDate": $scope.fromDate,
            "toDate": $scope.toDate,
            "categoryID": $scope.categoryID
        };

        $scope.promise = ProfitLossService.getTrialBalanceGroupDetail(data, config)
            .success(function (data, status, headers, config) {
                console.log(data.data);
                var trialbalanceCategory = data.data;
                var arr = []
                for (var i = 0; i < trialbalanceCategory.length; i++) {
                    console.log(trialbalanceCategory[i].closingBalance);
                    if (trialbalanceCategory[i].closingBalance != 0) {
                        arr.push(trialbalanceCategory[i])
                    }
                }
                console.log(arr);
                $scope.categoryDetailsList.data = arr;
                console.log($scope.categoryDetailsList.data);
                $rootScope.loading = false;
            }).error(function (data, status) {
                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, data.statusCode, data.message);
            });
    };





    //Get Trial Balance
    $scope.getProfitLossInd = function (start, end) {
        $scope.message = '';
        $scope.profitLossList.data = [];
        console.log(start, end);
        //$rootScope.clearFilters();		  
        $scope.loaderMessage = 'Fetching trial balance report ....';
        $scope.promise = null;

        var fromDate = start.format("YYYY-MM-DD");
        var toDate = end.format("YYYY-MM-DD");
        $rootScope.plFromDate = fromDate;
        $rootScope.plToDate = toDate;
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var data = { fromDate: fromDate, toDate: toDate, reportID: 2 };

        $scope.promise = ProfitLossService.getProfitLossIndAs(data, config)
            .success(function (data, status, headers, config) {
                $scope.fromDate = data.fromDate;
                $scope.toDate = data.uptoDate;
                console.log(data);
                if (data.incomeTxList.length != 0 || data.expenseTxList.length != 0) {
                    $scope.incExp = [];
                    var obj1 = [],
                        obj2 = [],
                        obj3 = [],
                        obj4 = [],
                        obj5 = [];
                    obj1.categoryName = 'INCOME';
                    obj1.groupID = '0';
                    obj1.totalAmount = null;
                    obj1.prevTotalAmount = null;
                    obj1.$$treeLevel = 0;
                    $scope.incExp.push(obj1);
                    var incList = $scope.incExp;

                    var childArray = data.incomeTxList;
                    var currentLevel = 0;
                    var dataArray = [];
                    // $scope.incomeExpenseList.data=$scope.incExp;
                    childArray.forEach(function (childNode) {
                        // console.log('CategoryID: '+childNode.categoryID);
                        childNode.$$treeLevel = currentLevel;
                        childNode.percent = $filter('percentAmtIndAs')(childNode.totalAmount, childNode.prevTotalAmount);
                        var obj = $filter('indAsAmountShowIcon')(childNode.totalAmount, childNode.prevTotalAmount, 'I');
                        childNode.icon = obj.icon;
                        childNode.color = obj.color;
                        dataArray.push(childNode);
                        /*if (childNode.objectList!=null  ){
                            //console.log('categoryName: '+childNode.categoryName)
                            angular.forEach(childNode.objectList, function( childNode ){
                                childNode.categoryName=childNode.categoryName;
                                dataArray.push( childNode );
                            });
                        }*/
                    });


                    var newList = incList.concat(dataArray);
                    $scope.incExp = newList;

                    obj2.categoryName = 'TOTAL';
                    obj2.categoryID = '0';
                    obj2.id = '0';
                    obj2.totalAmount = data.incomeTotal;
                    obj2.prevTotalAmount = data.prevIncTotal;
                    obj2.$$treeLevel = 0;
                    obj2.percent = $filter('percentAmtIndAs')(obj2.totalAmount, obj2.prevTotalAmount);
                    var obj = $filter('indAsAmountShowIcon')(obj2.totalAmount, obj2.prevTotalAmount, 'I');
                    obj2.icon = obj.icon;
                    obj2.color = obj.color;

                    $scope.incExp.push(obj2);

                    obj3.categoryName = 'EXPENSE';
                    obj3.totalAmount = null;
                    obj3.prevTotalAmount = null;
                    obj3.categoryID = '0';
                    obj3.$$treeLevel = 0;
                    $scope.incExp.push(obj3);
                    var expList = $scope.incExp;

                    var childArray = data.expenseTxList;
                    var currentLevel = 0;
                    var dataArray = [];
                    // $scope.incomeExpenseList.data=$scope.incExp;
                    childArray.forEach(function (childNode) {
                        // console.log('CategoryID: '+childNode.categoryID);
                        childNode.$$treeLevel = currentLevel;
                        childNode.percent = $filter('percentAmtIndAs')(childNode.totalAmount, childNode.prevTotalAmount);
                        var obj = $filter('indAsAmountShowIcon')(childNode.totalAmount, childNode.prevTotalAmount, 'E');
                        childNode.icon = obj.icon;
                        childNode.color = obj.color;
                        dataArray.push(childNode);
                        /*if (childNode.objectList!=null  ){						
                            //console.log('categoryName: '+childNode.categoryName)
                            angular.forEach(childNode.objectList, function( childNode ){
                               childNode.categoryName=childNode.categoryName;
                                dataArray.push( childNode );
                            });
                          
                        }*/
                    });

                    var newList = expList.concat(dataArray);
                    $scope.incExp = newList;

                    obj4.categoryName = 'TOTAL';
                    obj4.categoryID = '0';
                    obj4.id = '0';
                    obj4.totalAmount = data.expenseTotal;
                    obj4.prevTotalAmount = data.prevExpTotal;
                    obj4.$$treeLevel = 0;
                    obj4.percent = $filter('percentAmtIndAs')(obj4.totalAmount, obj4.prevTotalAmount);
                    var obj = $filter('indAsAmountShowIcon')(obj4.totalAmount, obj4.prevTotalAmount, 'E');
                    obj4.icon = obj.icon;
                    obj4.color = obj.color;
                    $scope.incExp.push(obj4);


                    obj5.categoryName = data.excessType;
                    obj5.categoryID = '0';
                    obj5.id = '0';
                    obj5.$$treeLevel = 0;
                    obj5.totalAmount = data.excessAmount;
                    obj5.prevTotalAmount = data.prevExcessAmount;
                    //obj5.percent=$filter('percentAmtIndAs')(obj5.totalAmount,obj5.prevTotalAmount);
                    var obj; //=$filter('indAsAmountShowIcon')(obj5.totalAmount,obj5.prevTotalAmount);
                    if (data.excessType == 'Net Profit after tax') {
                        //obj5.icon='fa fa-caret-up';
                        obj5.color = 'color:green;';
                    } else {
                        //  obj5.icon='fa fa-caret-down';
                        obj5.color = 'color:red;';
                    }
                    $scope.incExp.push(obj5);


                    $scope.profitLossList.data = $scope.incExp;
                    //console.log($scope.incExp);
                }

                $rootScope.loading = false;

            }).error(function (data, status) {
                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, data.statusCode, data.message);
            });

    };


    $scope.getProfitLossDetails = function (groupID, rptFromDate, rptToDate) {
        $scope.message = '';
        $scope.profitLossCategoryList.data = [];
        $scope.loaderMessage = 'Fetching profit loss report ....';
        $scope.promise = null;
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var data = { groupID: groupID, fromDate: rptFromDate, toDate: rptToDate };
        $scope.promise = ProfitLossService.getProfitLossDetail(data, config)
            .success(function (data, status, headers, config) {
                if (data.data.length != 0 || data.data != null) {
                    $scope.incExp = [];
                    var incList = $scope.incExp;
                    var childArray = data.data;
                    var currentLevel = 0;
                    var dataArray = [];
                    // $scope.incomeExpenseList.data=$scope.incExp;
                    childArray.forEach(function (childNode) {
                        // console.log('CategoryID: '+childNode.categoryID);
                        childNode.$$treeLevel = currentLevel;
                        dataArray.push(childNode);
                        if (childNode.objectList != null) {
                            //console.log('categoryName: '+childNode.categoryName)
                            angular.forEach(childNode.objectList, function (childNode) {
                                childNode.categoryName = childNode.groupName;
                                dataArray.push(childNode);
                                childNode.$$treeLevel = currentLevel + 1;
                                angular.forEach(childNode.objectList, function (childNode) {
                                    childNode.categoryName = childNode.ledgerName;
                                    dataArray.push(childNode);
                                });

                            });
                        }
                    });
                    var newList = incList.concat(dataArray);
                    $scope.incExp = newList;

                    $scope.profitLossCategoryList.data = $scope.incExp;
                }
            }).error(function (data, status) {
                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, data.statusCode, data.message);
            });

    };


    $scope.getStatement = function (ledgerID, fromDate, toDate) {
        console.log(fromDate);
        console.log(toDate);

        $scope.message = '';
        $scope.ledgerDetailList.data = [];
        $scope.loaderMessage = 'Fetching Details....';
        $scope.promise = null;
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var requestData = { ledgerID: ledgerID, fromDate: fromDate, toDate: toDate };
        console.log(requestData)
        $scope.promise = ProfitLossService.getStatementApi(requestData, config)
            .success(function (responseData, status, headers, config) {
                console.log(responseData);
                $scope.ledgerDetailList.data = responseData.data.transactionList;
                console.log($scope.ledgerDetailList.data);
                $scope.ledgerDetail = responseData.data;
                console.log($scope.ledgerDetail);
                $rootScope.loading = false;
            }).error(function (responseData, status) {
                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, responseData.statusCode, responseData.message);
            });
    };





    $scope.getSummary = function (ledgerID, fromDate, toDate) {
        console.log(fromDate);
        console.log(toDate);
        $scope.monthSummaryList.data = [];
        $scope.message = '';
        $scope.loaderMessage = 'Fetching Details....';
        $scope.promise = null;
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var requestData = { ledgerID: ledgerID, fromDate: fromDate, toDate: toDate };
        console.log(requestData)
        $scope.promise = ProfitLossService.getSummaryApi(requestData, config)
            .success(function (responseData, status, headers, config) {
                console.log(responseData);
                $scope.monthSummaryList.data = responseData.data;
                console.log($scope.monthSummaryList.data);
                $rootScope.loading = false;
            }).error(function (responseData, status) {
                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, responseData.statusCode, responseData.message);
            });
    };


    // print 
    $scope.printTable = function () {
        var originalContents, popupWin, printContents;
        originalContents = void 0;
        popupWin = void 0;
        printContents = void 0;
        printContents = document.getElementById("report").innerHTML;

        originalContents = document.body.innerHTML;
        popupWin = window.open();
        popupWin.document.open();

        popupWin.document.write("<html><head><div style=\" text-align: center;\"><h4><strong style=\"background-color:DodgerBlue;\">" + $rootScope.orgName + "</strong></h4>" +
            "<h5 ><strong style=\"background-color:DodgerBlue;\">  Profit Vs Loss Report </strong></h5></div>" +
            "<link rel=\"stylesheet\" type=\"text/css\" href=\"/commonlib/styles/main.css\" /><link rel=\"stylesheet\" type=\"text/css\" href=\"/commonlib/styles/bootstrap.css\" /></head> <hr >" +
            "<body  onload=\"window.print()\">" + printContents + "</html>");

        return popupWin.document.close();

    };




    function TotalResultAmount(data) {
        let value = 0;

        for (let i = 0; i < data.length; i++) {
            value = value + data[i].amount;
        }
        return value;
    }


    function TotalSummaryResultAmount(data) {
        console.log('<> : Data', data);
        let value = 0;

        for (let i = 0; i < data.length; i++) {
            value = value + data[i].totalAmount;
        }
        return value;
    }


    function handleExcessLedger(data){
        let FilteredArr = [];
        for(let i=0;i<data.length;i++){
            if(data[i].ledgerID !== 0 && data[i].accountGroupID !== 0){
                FilteredArr.push(data[i])
            }
        }
        return FilteredArr;
    }


    function handleGetExcessLedgerValue(data){
        console.log(data)
        let ExcessValue = [];
        for(let i=0;i<data.length;i++){
            if(data[i].ledgerID == 0 && data[i].accountGroupID == 0){
                ExcessValue.push(data[i])
            }
        }
        return  ExcessValue;

    }

    //getProfitLossByLedgerApi

    $scope.getProfitLossByLedger = function (fromDate, toDate, rptType) {

        var fromDate = fromDate.format("YYYY-MM-DD");
        var toDate = toDate.format("YYYY-MM-DD");
        console.log(fromDate);
        console.log(toDate);
        $scope.HorizontalDetailIncomeReportList.data = [];
        $scope.HorizontalDetailExpenseReportList.data = [];
	$scope.HorizontalExpenseReportList.data =[];
        $scope.HorizontalIncomeReportList.data = [];
        $scope.IncomeStandardLedgerList.data = [];
        $scope.IncomeStandardSummaryList.data = [];
        $scope.message = '';
        $scope.loaderMessage = 'Fetching report ....';
        $scope.promise = null;
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var data = { fromDate: fromDate, toDate: toDate, rptType: rptType };

        $scope.promise = ProfitLossService.getProfitLossByLedgerApi(data, config)
            .success(function (data, status, headers, config) {
                console.log('<>:PL By Ledger', data);
                $scope.incomeList = data?.data?.incomeTxList;
                console.log('<>:PL By IncomeList', $scope.incomeList);
                $scope.expenseList = data?.data?.expenseTxList;
                console.log('<>:PL By ExpenseList', $scope.expenseList);
                $scope.HorizontalDetailIncomeReportList.data = data?.data?.incomeTxList;
                $scope.HorizontalDetailExpenseReportList.data = data?.data?.expenseTxList;

		$scope.HorizontalExpenseReportList.data = data?.data?.expenseTxList ;
                $scope.HorizontalIncomeReportList.data  = data?.data?.incomeTxList;

                //var handleIncomeTotal = TotalResultAmount(data?.data?.incomeTxList);
                //var handleExpenseTotal = TotalResultAmount(data?.data?.expenseTxList);

  var handleIncomeTotal = data?.data?.totIncome;
                 var handleExpenseTotal = data?.data?.totExpense;




                //------------------//
                console.log('<> Income TOTAL', handleIncomeTotal);

                //-----------to Find Excess Filed in Income and Expense List------//

                var handleExcessIncome = handleExcessLedger(data?.data?.incomeTxList);
                let arr1 = [...handleExcessIncome];


                var handleExcessExpense = handleExcessLedger(data?.data?.expenseTxList);
                let arr2 = [...handleExcessExpense];


                var getExcessLedgerValue = handleGetExcessLedgerValue([...data?.data?.incomeTxList,...data?.data?.expenseTxList])
                console.log('getExcessLedgerValue', getExcessLedgerValue);

                let arr8 = [...getExcessLedgerValue];


                let arr5 = []
                let arr6 = []
                // Create the objects with the total amounts
                      // Create the objects with the total amounts
                let incomeObject = {
                    "ledgerName": "INCOME TOTAL",
                    "categoryName": "INCOME TOTAL",
                    "rootGroupName": "INCOME TOTAL",
                    "amount": handleIncomeTotal
                };

                let expenseObject = {
                    "ledgerName": "EXPENSE TOTAL",
                    "categoryName": "EXPENSE TOTAL",
                    "rootGroupName": "EXPENSE TOTAL",
                    "amount": handleExpenseTotal
                };

                // Push the objects into the respective arrays
                arr5.push(incomeObject);
                arr6.push(expenseObject);

                //total amount
                let arr3 = [{

                    "ledgerName": "INCOME",
                    "categoryName": "INCOME",  
                    "rootGroupName": "INCOME",
                    "amount": '-',

                }];
                let arr4 = [{

                    "ledgerName": "EXPENSE",
                    "categoryName": "EXPENSE",
                    "rootGroupName": "EXPENSE",
                    "amount": '-',

                }];

                $scope.IncomeStandardLedgerList.data = [...arr3, ...arr1, ...arr5, ...arr4, ...arr2, ...arr6,...arr8];
                $scope.IncomeStandardSummaryList.data = [...arr3, ...arr1, ...arr5, ...arr4, ...arr2, ...arr6,...arr8];



                console.log($scope.IncomeStandardLedgerList.data)

                $rootScope.loading = false;
            }).error(function (data, status) {
                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, data.statusCode, data.message);
            });
    };


    $scope.getProfitLossSummaryVerticalFormat = function (fromDate, toDate) {

        var fromDate = fromDate.format("YYYY-MM-DD");
        var toDate = toDate.format("YYYY-MM-DD");
        console.log(fromDate);
        console.log(toDate);
        $scope.message = '';
        $scope.loaderMessage = 'Fetching report ....';
        $scope.promise = null;

        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var data = { fromDate: fromDate, toDate: toDate, reportID: 4 };

        $scope.promise = ProfitLossService.getProfitLossApi(data, config)
            .success(function (data, status, headers, config) {
                console.log(data);
                $scope.incomeList = data.incomeTxList;
                console.log($scope.incomeList);
                $scope.expenseList = data.expenseTxList;
                let arr1 = data.incomeTxList;
                let arr2 = data.expenseTxList;


                var handleSummaryIncomeTotal = TotalSummaryResultAmount(data.incomeTxList);
                var handleSummaryExpenseTotal = TotalSummaryResultAmount(data.expenseTxList);

                console.log('<> Income TOTAL', handleSummaryIncomeTotal);
                console.log('<> Income TOTAL', handleSummaryExpenseTotal);


                let arr5 = []
                let arr6 = []
                // Create the objects with the total amounts
                let incomeObject = {
                    "ledgerName": "Income Total",
                    "totalAmount": handleSummaryIncomeTotal
                };

                let expenseObject = {
                    "ledgerName": "Expense Total",
                    "totalAmount": handleSummaryExpenseTotal
                };

                // Push the objects into the respective arrays
                arr5.push(incomeObject);
                arr6.push(expenseObject);

                //total amount
                let arr3 = [{

                    "ledgerName": "Income",
                    "amount": null

                }];
                let arr4 = [{

                    "ledgerName": "Expense",
                    "amount": null

                }];


                $scope.SummaryStandardLedgerList.data = [...arr3, ...arr1, ...arr5, ...arr4, ...arr2, ...arr6];


                console.log('Data is here', $scope.SummaryStandardLedgerList.data)

                $rootScope.loading = false;


                $rootScope.loading = false;
            }).error(function (data, status) {
                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, data.statusCode, data.message);
            });
    };




       //PrintProfitLossPDFReport    
    $scope.PrintProfitLossPDFReport = function (fromDate, uptoDate,rpType,formatType) {
        $scope.loaderMessage = 'Getting your Report....';
        $scope.promise = null;
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var data = { fromDate: fromDate.format("YYYY-MM-DD"), uptoDate: uptoDate.format("YYYY-MM-DD"), rpType:rpType , formatType:formatType };
        console.log(data);
        $scope.promise = ProfitLossService.getDownloadPDFProfitLossApi(data, config)
            .success(function (data, status, headers, config) {
                console.log(data);
                $scope.printToShareRegister(data.data);
            }).error(function (data, status) {
                $rootScope.errorResponseHandler(status, data.statusCode, data.message);
                $rootScope.loading = false;
            });
    }
    $scope.printToShareRegister = function (data) {
        console.log(data);
        var originalContents, popupWin, printContents;
        originalContents = void 0;
        popupWin = void 0;
        printContents = void 0;
        // printContents = document.getElementById("bill").innerHTML;
        // originalContents = document.body.innerHTML;
        popupWin = window.open();
        popupWin.document.open();
        popupWin.document.write(data);
        return popupWin.document.close();
    }


 $scope.GroupDetailsList = {
        enableColumnResizing: true,
        enableFiltering: true,
        enableSorting: true,
        enableGridMenu: true,
        showGridFooter: true,
        showColumnFooter: true,
        enableColumnMenus: false,
        fastWatch: true,
        multiSelect: true,
        enableCellEditOnFocus: true,
        exporterMenuPdf: false,

        onRegisterApi: function (gridApi) {
            $scope.gridApi = gridApi;
        },

        exporterFieldCallback: function (grid, row, col, value) {
            return grid.getCellDisplayValue(row, col);
        },

        columnDefs: [
            { name: 'Group Name', field: 'rootGroupName', enableFiltering: false },
            { name: 'Accounts', field: 'ledgerName', enableFiltering: false },

            {
                name: 'Amounts', field: 'closingBalance',enableFiltering: false, headerCellClass: 'text-right',
                cellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right"><a type="button"  class="btn btn-xs "  ng-if=" row.entity.ledgerID!=\'0\' "   ng-click="grid.appScope.getLedgerDetailsPLScreen(row) "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.ledgerID==\'0\' " >{{ row.entity[col.field] | numberOrBlank }} </span></div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{grid.appScope.currencyValue}} {{col.getAggregationValue()| number:2}}</div>',
            },
            { name: 'ledgerID', field: 'ledgerID', visible: false }
        ]
    };

  $scope.ViewGroupDetailWisePLReport = function (row) {
        console.log(row);
        $scope.categoryID = row.entity.categoryID;
        $scope.AccountGroupID = row.entity.accountGroupID;
        // $scope.type = txType;
        $scope.groupName = row.entity.rootGroupName;
        $scope.fromDate = $scope.dateRange.start.format("YYYY-MM-DD");
        $scope.toDate = $scope.dateRange.end.format("YYYY-MM-DD");

        $scope.getProfitLossReportByGroupID($scope.AccountGroupID, $scope.fromDate,$scope.toDate);
        if(row.entity.categoryID != null || row.entity.categoryID != undefined){
	    $('body').removeClass('modal-open').css('padding-right', '');
            $scope.CategoryModalInstance = $uibModal.open({
                size: 'lg',
                backdrop: 'static',
                templateUrl: 'components/profitLoss/views/modal-pl-groupwise.html',
                scope: $scope
            });

        }else{

            console.log('Category ID is undefined')
        }
        
    };

    $scope.getProfitLossReportByGroupID = function (groupID, fromDate, toDate) {
        console.log(fromDate);
        console.log(toDate);
        $scope.GroupDetailsList.data = [];
        $scope.message = '';
        $scope.loaderMessage = 'Fetching Details....';
        $scope.promise = null;
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var requestData = { groupID: groupID, fromDate: fromDate, toDate: toDate };
        console.log(requestData)
        $scope.promise = ProfitLossService.getProfitLossReportByGroupIDApi(requestData, config)
            .success(function (responseData, status, headers, config) {
                console.log(responseData);
                $scope.GroupDetailsList.data = responseData.data;
                console.log($scope.GroupDetailsList.data);
                $rootScope.loading = false;
            }).error(function (responseData, status) {
                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, responseData.statusCode, responseData.message);
            });
    };






$scope.ExportSummaryToExcel = async function (data, start, end) {

    if (!data || !data.length) {
        alert("No data available!");
        return;
    }

    const columns = [
        { header: "Account Name", key: "strAccountPrimaryHead" },
        { header: "Category", key: "categoryName" },
        { header: "Group Name", key: "rootGroupName" },
        { header: "Name of the Ledger", key: "ledgerName" },
        { header: "Amount", key: "amount" }
    ];

    const incomeList = data.filter(d =>
        (d.strAccountPrimaryHead || "").toUpperCase() === "INCOME"
    );

    const expenseList = data.filter(d =>
        (d.strAccountPrimaryHead || "").toUpperCase() === "EXPENSE"
    );

    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet("Profit & Loss");

    sheet.columns = columns.map(c => ({
      //  header: c.header,
        key: c.key,
        width: 25
    }));

    const ExportedExcelName =
        `ProfitLoss_${start.format("YYYY")} - ${end.format("YYYY")}`;

    /* ================= COMMON FUNCTIONS ================= */

    function addSectionTitle(title) {
        const row = sheet.addRow([title]);
        sheet.mergeCells(`A${row.number}:E${row.number}`);
        row.font = { bold: true, size: 14 };
        row.alignment = { horizontal: "center" };
        row.fill = {
            type: "pattern",
            pattern: "solid",
            fgColor: { argb: "BDD7EE" }
        };
    }

    function addHeader() {
        const headerRow = sheet.addRow(columns.map(c => c.header));
        headerRow.eachCell(cell => {
            cell.font = { bold: true, color: { argb: "FFFFFFFF" } };
            cell.fill = {
                type: "pattern",
                pattern: "solid",
                fgColor: { argb: "0078FF" }
            };
            cell.alignment = { horizontal: "center" };
            cell.border = {
                top: { style: "thin" },
                left: { style: "thin" },
                bottom: { style: "thin" },
                right: { style: "thin" }
            };
        });
    }

    function addData(list) {
        list.forEach(r => {
            const row = sheet.addRow(columns.map(c => r[c.key] ?? ""));
            row.getCell(5).numFmt = "#,##0.00";
            row.getCell(5).alignment = { horizontal: "right" };
        });
    }

    function addTotalRow(label, list) {
        const total = list.reduce((sum, r) => {
            const n = parseFloat(r.amount);
            return sum + (isNaN(n) ? 0 : n);
        }, 0);

        const row = sheet.addRow(["", "", "", label, total]);
        row.font = { bold: true };
        row.getCell(5).numFmt = "#,##0.00";
        row.getCell(5).alignment = { horizontal: "right" };

        return total;
    }

    /* ================= INCOME SECTION ================= */

    if (incomeList.length) {
        addSectionTitle("INCOME");
        addHeader();
        addData(incomeList);
    }

    const incomeTotal = addTotalRow("INCOME TOTAL", incomeList);
    sheet.addRow([]);

    /* ================= EXPENSE SECTION ================= */

    if (expenseList.length) {
        addSectionTitle("EXPENSE");
        addHeader();
        addData(expenseList);
    }

    const expenseTotal = addTotalRow("EXPENSE TOTAL", expenseList);
    sheet.addRow([]);

    /* ================= NET PROFIT / LOSS ================= */

    const netResult = incomeTotal - expenseTotal;
    const netRow = sheet.addRow(["", "", "", "NET PROFIT / (LOSS)", netResult]);

    netRow.font = { bold: true };
    netRow.getCell(5).numFmt = "#,##0.00";
    netRow.getCell(5).alignment = { horizontal: "right" };
    netRow.fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: "E2EFDA" }
    };

    /* ================= DOWNLOAD ================= */

    const buffer = await workbook.xlsx.writeBuffer();
    const blob = new Blob([buffer], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    });

    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `${ExportedExcelName}.xlsx`;
    link.click();
};

$scope.ExportToDetailExcel = async function (data, start, end) {

    if (!data || !data.length) {
        alert("No data available!");
        return;
    }

    const columns = [
        { header: "Account Name", key: "strAccountPrimaryHead" },
        { header: "Category", key: "categoryName" },
        { header: "Group Name", key: "rootGroupName" },
        { header: "Name of the Ledger", key: "ledgerName" },
        { header: "Amount", key: "amount" }
    ];

    // Split data
    const incomeList = data.filter(d =>
        (d.strAccountPrimaryHead || "").toUpperCase() === "INCOME"
    );

    const expenseList = data.filter(d =>
        (d.strAccountPrimaryHead || "").toUpperCase() === "EXPENSE"
    );

    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet("Profit & Loss Detail");

    sheet.columns = columns.map(c => ({
       // header: c.header,
        key: c.key,
        width: 25
    }));

    const ExportedExcelName =
        `ProfitLossDetail ${start.format("YYYY")} - ${end.format("YYYY")}`;

    /* ================= COMMON HELPERS ================= */

    function addSectionTitle(title) {
        const row = sheet.addRow([title]);
        sheet.mergeCells(`A${row.number}:E${row.number}`);
        row.font = { bold: true, size: 14 };
        row.alignment = { horizontal: "center" };
        row.fill = {
            type: "pattern",
            pattern: "solid",
            fgColor: { argb: "BDD7EE" }
        };
    }

    function addHeader() {
        const headerRow = sheet.addRow(columns.map(c => c.header));
        headerRow.eachCell(cell => {
            cell.font = { bold: true, color: { argb: "FFFFFFFF" } };
            cell.fill = {
                type: "pattern",
                pattern: "solid",
                fgColor: { argb: "0078FF" }
            };
            cell.alignment = { horizontal: "center" };
            cell.border = {
                top: { style: "thin" },
                left: { style: "thin" },
                bottom: { style: "thin" },
                right: { style: "thin" }
            };
        });
    }

    function addData(list) {
        list.forEach(r => {
            const row = sheet.addRow(columns.map(c => r[c.key] ?? ""));
            row.getCell(5).numFmt = "#,##0.00";
            row.getCell(5).alignment = { horizontal: "right" };
        });
    }

    function addTotalRow(label, list) {
        const total = list.reduce((sum, r) => {
            const n = parseFloat(r.amount);
            return sum + (isNaN(n) ? 0 : n);
        }, 0);

        const row = sheet.addRow(["", "", "", label, total]);
        row.font = { bold: true };
        row.getCell(5).numFmt = "#,##0.00";
        row.getCell(5).alignment = { horizontal: "right" };
        row.fill = {
            type: "pattern",
            pattern: "solid",
            fgColor: { argb: "E2EFDA" }
        };

        return total;
    }

    /* ================= INCOME ================= */

    if (incomeList.length) {
        addSectionTitle("INCOME (DETAIL)");
        addHeader();
        addData(incomeList);
    }

    const incomeTotal = addTotalRow("INCOME TOTAL", incomeList);
    sheet.addRow([]);

    /* ================= EXPENSE ================= */

    if (expenseList.length) {
        addSectionTitle("EXPENSE (DETAIL)");
        addHeader();
        addData(expenseList);
    }

    const expenseTotal = addTotalRow("EXPENSE TOTAL", expenseList);
    sheet.addRow([]);

    /* ================= NET RESULT ================= */

    const netResult = incomeTotal - expenseTotal;

    const netRow = sheet.addRow(["", "", "", "NET PROFIT / (LOSS)", netResult]);
    netRow.font = { bold: true };
    netRow.getCell(5).numFmt = "#,##0.00";
    netRow.getCell(5).alignment = { horizontal: "right" };
    netRow.fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: netResult >= 0 ? "C6EFCE" : "FFC7CE" }
    };

    /* ================= DOWNLOAD ================= */

    const buffer = await workbook.xlsx.writeBuffer();
    const blob = new Blob([buffer], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    });

    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `${ExportedExcelName}.xlsx`;
    link.click();
};
});