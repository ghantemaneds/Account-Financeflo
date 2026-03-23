var app = angular.module("balance-controller", [])
app.controller('BalanceController', function ($rootScope, $scope, $q, $http, $timeout, $location, $routeParams, $cookies, uiGridConstants, $filter, $window, $uibModal, BalanceService, TrailBalanceService, uiGridValidateService, ArrayService,$sce) {

    $scope.closeModal = function () {
        $scope.modalInstance.close('cancelModal');
    };

    $scope.LedgerCancel = function () {
        $scope.LedgerModalInstance.close('cancelModal');
    };

    $scope.getBalanceSheetScreen = function () {
        $location.path('components/BalanceSheet/views/balancesheet');
    };

    $scope.getBalanceSheetTformatScreen = function () {
        $location.path('components/BalanceSheet/views/Tformat');
    };


    $scope.AdvanceSearchList = [
        { id: 1, SearchBy: 'Ind AS Format' },
        { id: 3, SearchBy: 'Horizontal Format' },
        { id: 4, SearchBy: 'Vertical Format' },
    ]

    $scope.SearchBy = { selected: null }




//  $scope.dateRange = moment().range(
//                        moment().startOf("year").add(0, "year").add(+3, "month").startOf("month"),
//                       moment().endOf("year").add(3, "month").endOf("month")
//                    )

$scope.dateRange = moment().range(
                            moment().startOf("year").add(-1, "year").add(+3, "month").startOf("month"),
                           moment().endOf("year").add(-9, "month").endOf("month"));   

    //-----------------------------------Grid Start----------------------------------------------//

    /***************Balance sheet ****************/
    $scope.balanceSheetList = {
        enableColumnResizing: true,
        enableFiltering: false,
        enableSorting: false,
        enableGridMenu: true,
        showGridFooter: false,
        showColumnFooter: false,
        fastWatch: true,
        multiSelect: false,
        showTreeExpandNoChildren: false,
        exporterMenuPdf: false,

        rowTemplate: rowTreeTemplate(), //rowTemplate: rowTemplate(),

        onRegisterApi: function (gridApi) {
            $scope.gridApi = gridApi;
            $scope.gridApi.grid.registerDataChangeCallback(function () {
                $scope.gridApi.treeBase.expandAllRows();
            });
        },
        columnDefs: [
            { name: 'Particulars', field: 'categoryName', enableColumnMenu: false },
            { name: 'id', field: 'id', enableColumnMenu: false, visible: false, enableHiding: false },
            { name: 'parentID', field: 'parentID', visible: false, enableColumnMenu: false, enableHiding: false },
            { name: 'rptGrpType', field: 'rptGrpType', visible: false, enableColumnMenu: false, enableHiding: false },
            { name: 'treeLevel', field: '$$treeLevel', enableColumnMenu: false, enableHiding: false, visible: false },
            { name: 'Current', field: 'closingBalance', width: '200', enableColumnMenu: false, headerCellClass: 'text-right', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs "  ng-if=" row.entity.rptGrpType==\'C\' "   ng-click="grid.appScope.getBalanceSheetCategoryDetailsScreen(row,\'balancesheet\')" "  uib-tooltip="View details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.rptGrpType==\'L\'  && row.entity.closingBalance!=\'0\' " >{{ row.entity[col.field] | numberOrBlank }} </span></div>' },
            { name: 'Previous', field: 'openingBalance', width: '200', enableColumnMenu: false, headerCellClass: 'text-right', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><span ng-if="row.entity.parentID!=\'0\' && row.entity.rptGrpType==\'C\'">{{row.entity[col.field] | numberOrBlank }}</span> <span ng-if="row.entity.rptGrpType==\'L\' && row.entity.closingBalance!=\'0\'">{{ row.entity[col.field] | numberOrBlank }} </span></div>' },
        ]
    };


    $scope.balanceSheetCategoryList = {
        enableColumnResizing: true,
        enableFiltering: false,
        enableSorting: false,
        enableGridMenu: true,
        showGridFooter: false,
        showColumnFooter: false,
        fastWatch: true,
        multiSelect: false,
        showTreeExpandNoChildren: false,
        exporterMenuPdf: false,

        rowTemplate: rowTreeTemplate(), //rowTemplate: rowTemplate(),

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
            { name: 'Current', field: 'closingBalance', width: '200', enableColumnMenu: false, headerCellClass: 'text-right', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs "  ng-if=" row.entity.ledgerID!=\'0\' "   ng-click="grid.appScope.getLedgerDetailsBSScreen(row) "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.ledgerID==\'0\' " >{{ row.entity[col.field] | numberOrBlank }} </span></div>' },
            { name: 'Previous', field: 'openingBalance', width: '200', enableColumnMenu: false, headerCellClass: 'text-right', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><span >{{row.entity[col.field] | numberOrBlank }}</span></div>' },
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
                name: 'debit (?)',
                field: 'debitAmt',
                width: 110,
                cellTemplate: '<div class="ui-grid-cell-contents" ><span ng-if="row.entity.debitAmt == null ">0</span><span ng-if="row.entity.debitAmt !==\'0\'">{{row.entity.debitAmt}}</span></div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:left">{{grid.appScope.currencyValue}} {{col.getAggregationValue()| number:2}}</div>',
            },
            {
                name: 'credit (?)',
                field: 'creditAmt',
                width: 110,
                cellTemplate: '<div class="ui-grid-cell-contents" ><span ng-if="row.entity.creditAmt == null ">0</span><span ng-if="row.entity.creditAmt !==\'0\'">{{row.entity.creditAmt}}</span></div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:left">{{grid.appScope.currencyValue}} {{col.getAggregationValue()| number:2}}</div>',
            },
            { name: 'balance (?)', field: 'balance', width: 130, width: 80, visible: false },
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
            { name: 'debit (?)', field: 'debit_amount' },
            { name: 'credit (?)', field: 'credit_amount' },
            { name: 'Transaction count', field: 'transaction_count' },
        ]
    };


    //Grid header color
    function headerColor(grid, row, col, rowRenderIndex, colRenderIndex) {
        if (grid.getCellValue(row, col) === 'LIABILITIES' || grid.getCellValue(row, col) === 'ASSETS') {
            return 'text-primary';
        }
        if (grid.getCellValue(row, col) === 'TOTAL') {
            return 'text-success';
        }
    }

    //Grid row template 	
    function rowTreeTemplate() {
        return '<div ng-class="{ \'text-info text-bold\': grid.appScope.rowFormatter(row),\'text-success text-bold\': grid.appScope.rowFormatter1( row ), }">' +
            '  <div ng-if="row.entity.merge">{{row.entity.title}}</div>' +
            '  <div ng-if="!row.entity.merge" ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div>' +
            '</div>';
    };

    // Access outside scope functions from row template
    $scope.rowFormatter = function (row) {
        return row.entity.categoryName === 'LIABILITIES' || row.entity.categoryName === 'ASSETS';
    };
    $scope.rowFormatter1 = function (row) {
        return row.entity.categoryName === 'TOTAL ';
    };




    //--------------------------------NEW REPORT GRID----------------------------------------------//


    $scope.HorizontalAssetReportList = {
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
            { name: 'ID', field: 'ledgerID', visible: false, width: '80' },
            { name: 'Account Name', field: 'strAccountPrimaryHead', visible: false, width: '200' },
            { name: 'Category Name', field: 'categoryName', visible: false, width: '200' },
            {
                name: 'Asset', field: 'rootGroupName', width: '500',
                cellClass: function (grid, row, col, rowRenderIndex, colRenderIndex) {
                    return row.entity.ledgerID === 0 ? 'red-cell' : '';
                }
            },
            {
                name: 'Amount',
                field: 'amount',
                width: '170',
                cellFilter: 'numberOrNull',
                headerCellClass: 'text-right',
                cellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right"><a ng-click="grid.appScope.ViewCategoryDetailsTFormat(row)">{{row.entity[col.field] | numberOrNull}}</a></div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{grid.appScope.currencyValue}} {{col.getAggregationValue() | number:2}}</div>',
                cellClass: function (grid, row, col, rowRenderIndex, colRenderIndex) {
                    return row.entity.ledgerID === 0 ? 'red-cell' : '';
                }
            },{
                name: '%', field: 'percentage', width: '90', enableColumnMenu: false, headerCellClass: 'text-right',
		        visible: true,
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">{{row.entity[col.field]}}%</div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">100 %</div>'

           }

        ]
    };

    $scope.HorizontalLiabilityReportList = {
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
            $scope.gridApi = gridApi;
        },

        exporterFieldCallback: function (grid, row, col, value) {
            return grid.getCellDisplayValue(row, col);
        },

        columnDefs: [
            { name: 'ID', field: 'ledgerID', visible: false, width: '80' },
            { name: 'Account Name', field: 'strAccountPrimaryHead', visible: false, width: '200' },
            { name: 'Category Name', field: 'categoryName', visible: false, width: '200' },
            {
                name: 'Liability', field: 'rootGroupName', width: '500',
                cellTemplate: '<div class="ui-grid-cell-contents" ng-class="{\'bold\': row.entity.categoryID === 16 }">{{COL_FIELD CUSTOM_FILTERS}}</div>',
                cellClass: function (grid, row, col, rowRenderIndex, colRenderIndex) {
                    return row.entity.ledgerID === 0 ? 'red-cell' : '';
                }
            },
            {
                name: 'Amount',
                field: 'amount',
                width: '170',
                cellFilter: 'numberOrNull',
                headerCellClass: 'text-right',
                cellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right"><a ng-click="grid.appScope.ViewCategoryDetailsTFormat(row)">{{row.entity[col.field] | numberOrNull}}</a></div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{grid.appScope.currencyValue}} {{col.getAggregationValue() | number:2}}</div>',
                cellClass: function (grid, row, col, rowRenderIndex, colRenderIndex) {
                    return row.entity.ledgerID === 0 ? 'red-cell' : '';
                }
            },{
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




    $scope.HorizontalDetailLiabilityReportList = {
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
            $scope.gridApi = gridApi;
        },

        exporterFieldCallback: function (grid, row, col, value) {
            return grid.getCellDisplayValue(row, col);
        },

        columnDefs: [
            { name: 'ID', field: 'ledgerID', visible: false, width: '80' },
            { name: 'Account Name', field: 'strAccountPrimaryHead', visible: false, width: '200' },
            { name: 'Group Name', field: 'rootGroupName', visible: false, width: '200' },
            {
                name: 'Liability ', field: 'ledgerName', width: '500',
                cellClass: function (grid, row, col, rowRenderIndex, colRenderIndex) {
                    return row.entity.ledgerID === 0 ? 'red-cell' : '';
                }
            },
            {
                name: 'Amount',
                field: 'amount',
                width: '170',
                cellFilter: 'numberOrNull',
                headerCellClass: 'text-right',
                cellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right"><a ng-click="grid.appScope.getLedgerDetailsBSScreen(row)">{{row.entity[col.field] | numberOrNull}}</a></div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{grid.appScope.currencyValue}} {{col.getAggregationValue() | number:2}}</div>',
                cellClass: function (grid, row, col, rowRenderIndex, colRenderIndex) {
                    return row.entity.ledgerID === 0 ? 'red-cell' : '';
                }
            },{
                name: '%', field: 'percentage', width: '90', enableColumnMenu: false, headerCellClass: 'text-right',
		        visible: true,
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">{{row.entity[col.field]}}%</div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right"> 100 %</div>'

           }

        ]
    };


    // Add the green-cell style dynamically using JavaScript
    var style = document.createElement('style');
    style.type = 'text/css';
    style.innerHTML = '.red-cell { background-color: red; color: red;font-weight: bold; }';
    document.getElementsByTagName('head')[0].appendChild(style);

    // Define the HorizontalDetailIncomeReportList grid options
    $scope.HorizontalDetailAssetReportList = {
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
            $scope.gridApi = gridApi;
        },

        exporterFieldCallback: function (grid, row, col, value) {
            return grid.getCellDisplayValue(row, col);
        },

        columnDefs: [
            { name: 'ID', field: 'ledgerID', visible: false, width: '80' },
            { name: 'Account Name', field: 'strAccountPrimaryHead', visible: false, width: '200' },
            { name: 'Group Name', field: 'rootGroupName', visible: false, width: '200' },
            {
                name: 'Asset', field: 'ledgerName', width: '500',
                cellClass: function (grid, row, col, rowRenderIndex, colRenderIndex) {
                    return row.entity.ledgerID === 0 ? 'red-cell' : '';
                }
            },
            {
                name: 'Amount',
                field: 'amount',
                width: '170',
                cellFilter: 'numberOrNull',
                headerCellClass: 'text-right',
                cellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right"><a ng-click="grid.appScope.getLedgerDetailsBSScreen(row)">{{row.entity[col.field] | numberOrNull}}</a></div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{grid.appScope.currencyValue}} {{col.getAggregationValue() | number:2}}</div>',
                cellClass: function (grid, row, col, rowRenderIndex, colRenderIndex) {
                    return row.entity.ledgerID === 0 ? 'red-cell' : '';
                }
            },{
                name: '%', field: 'percentage', width: '90', enableColumnMenu: false, headerCellClass: 'text-right',
		        visible: true,
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">{{row.entity[col.field]}}%</div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">100 %</div>'

           }

        ]
    };




    
    //Profit Loss report	
    $scope.BalanceSheetSummaryList = {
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
            { name: 'Category Name', field: 'categoryName', visible: false ,width: '200'},
            {
                name: '',
                field: 'rootGroupName',
                enableColumnMenu: false,
                enableHiding: false,
                cellTemplate: '<div class="ui-grid-cell-contents" ng-class="{\'bold\': row.entity.rootGroupName === \'LIABILITY\' || row.entity.rootGroupName === \'ASSET\' || row.entity.rootGroupName === \'LIABILITY TOTAL\' || row.entity.rootGroupName === \'ASSET TOTAL\'}">{{COL_FIELD CUSTOM_FILTERS}}</div>',
                cellClass: function (grid, row, col, rowRenderIndex, colRenderIndex) {
                    return row.entity.rootGroupName=== 'DIFF IN OPENING BALANCE' ? 'red-cell' : 
                           row.entity.rootGroupName=== 'Excess of Income over expenditure' ? 'green-cell' : '';

                }
            },
            {
                name: 'Total', field: 'amount', width: '200', enableColumnMenu: false, headerCellClass: 'text-right',
                cellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right"  ng-class="{\'bold\': row.entity.rootGroupName=== \'DIFF IN OPENING BALANCE\' || row.entity.rootGroupName=== \'Excess of Income over expenditure\'}"><a ng-click="grid.appScope.ViewCategoryDetailsTFormat(row)">{{COL_FIELD CUSTOM_FILTERS | numberOrNull}}</a></div>',
                cellClass: function (grid, row, col, rowRenderIndex, colRenderIndex) {
                    return row.entity.rootGroupName=== 'DIFF IN OPENING BALANCE' ? 'red-cell' : 
                    row.entity.rootGroupName=== 'Excess of Income over expenditure' ? 'green-cell' : '';
                                }
            },{
                name: '%', field: 'percentage', width: '90', enableColumnMenu: false, headerCellClass: 'text-right',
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
    $scope.BalanceSheetStandardDetailList = {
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
                field: 'ledgerName',
                enableColumnMenu: false,
                enableHiding: false,
                
                cellTemplate: '<div class="ui-grid-cell-contents" ng-class="{\'bold\': row.entity.ledgerName === \'LIABILITY\' || row.entity.ledgerName === \'ASSET\' || row.entity.ledgerName === \'LIABILITY TOTAL\' || row.entity.ledgerName === \'ASSET TOTAL\'}">{{COL_FIELD CUSTOM_FILTERS}}</div>',
                cellClass: function (grid, row, col, rowRenderIndex, colRenderIndex) {
                    return row.entity.ledgerName === 'DIFF IN OPENING BALANCE' ? 'red-cell' : 
                           row.entity.ledgerName === 'Excess of Income over expenditure' ? 'green-cell' : '';

                }
            },
            {
                name: 'Total', field: 'amount', width: '200', enableColumnMenu: false, headerCellClass: 'text-right',
                cellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right"  ng-class="{\'bold\': row.entity.ledgerName === \'INCOME TOTAL\' || row.entity.ledgerName === \'EXPENSE TOTAL\'}"><a ng-click="grid.appScope.getLedgerDetailsBSScreen(row)">{{COL_FIELD CUSTOM_FILTERS | numberOrNull}}</a></div>',
                cellClass: function (grid, row, col, rowRenderIndex, colRenderIndex) {
                    return row.entity.ledgerName === 'DIFF IN OPENING BALANCE' ? 'red-cell' : 
                    row.entity.ledgerName === 'Excess of Income over expenditure' ? 'green-cell' : '';
                                }
            },{
                name: '%', field: 'percentage', width: '90', enableColumnMenu: false, headerCellClass: 'text-right',
		        visible: true,
   		cellTemplate: `
                <div class="ui-grid-cell-contents" style="text-align:right" ng-if="row.entity[col.field] !== null && row.entity[col.field] !== undefined && row.entity[col.field] !== ''">
                    {{row.entity[col.field]}}%
                </div>
                <div class="ui-grid-cell-contents" style="text-align:right" ng-if="row.entity[col.field] === null || row.entity[col.field] === undefined || row.entity[col.field] === ''">
                    {{row.entity[col.field]}}
                </div>`, 
               	aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right"> 100 %</div>'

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


    //--------------------------------------Grid End----------------------------------------------//


    //-----------------------------------Modal Start------------------------------------------//
    $scope.getBalanceSheetCategoryDetailsScreen = function (row, screen) {
        console.log(row);
        $scope.labelID = row.entity.id;
        $scope.categoryName = row.entity.categoryName;
        $scope.fromDate = $scope.dateRange.start.format("YYYY-MM-DD");
        $scope.toDate = $scope.dateRange.end.format("YYYY-MM-DD");
        $scope.screenType = screen;

        $scope.modalInstance = $uibModal.open({
            size: 'lg',
            backdrop: 'static',
            templateUrl: 'components/BalanceSheet/views/modal-bs-category-details.html',
            scope: $scope

        });
    };

    // $scope.getViewDetailsTformat = function (id, categoryName) {
    //     console.log(id, categoryName);
    //     $scope.labelID = id;
    //     $scope.categoryName = categoryName;
    //     $scope.fromDate = $scope.dateRange.start.format("YYYY-MM-DD");
    //     $scope.toDate = $scope.dateRange.end.format("YYYY-MM-DD");
    //     $scope.modalInstance = $uibModal.open({
    //         size: 'lg',
    //         backdrop: 'static',
    //         templateUrl: 'components/BalanceSheet/views/modal-bs-category-details.html',
    //         scope: $scope
    //     });
    // };

   
    $scope.getLedgerDetailsBSScreen = function (row, TData) {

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
            $scope.LedgerModalInstance = $uibModal.open({
                size: 'lg',
                backdrop: 'static',
                templateUrl: 'components/BalanceSheet/views/modal-view-ledger.html',
                scope: $scope
            });
        } else {
            console.log('LedgerID is undefined. Modal will not open.');
        }
    };


    //-----------------------------------Modal End------------------------------------------//
        //------------------------getBalanceSheetInd----------------------------//
    $scope.getBalanceSheetInd = function (start, end) {
        $scope.message = '';
        $scope.balanceSheetList.data = [];
        //$rootScope.clearFilters();		  
        $scope.loaderMessage = 'Fetching report ....';
        $scope.promise = null;

        var fromDate = start.format("YYYY-MM-DD");
        var toDate = end.format("YYYY-MM-DD");
        $rootScope.tbFromDate = fromDate;
        $rootScope.tbToDate = toDate;

        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var data = { fromDate: fromDate, toDate: toDate, reportID: 3 };

        $scope.promise = BalanceService.getBalanceSheet(data, config)
            .success(function (data, status, headers, config) {
                $scope.fromDate = data.fromDate;
                $scope.toDate = data.uptoDate;
                console.log(data);
                if (data.balanceSheetList.length != 0 || data.balanceSheetList != null) {
                    $scope.incExp = [];
                    var obj1 = [],
                        obj2 = [],
                        obj3 = [],
                        obj4 = [],
                        obj5 = [];

                    var incList = $scope.incExp;

                    var childArray = data.liabilityList;
                    var currentLevel = 0;
                    var dataArray = [];
                    // $scope.incomeExpenseList.data=$scope.incExp;
                    childArray.forEach(function (childNode) {
                        console.log('CategoryID: ' + childNode.categoryID);
                        childNode.$$treeLevel = currentLevel;
                        dataArray.push(childNode);
                        if (childNode.objectList != null) {
                            console.log('categoryName: ' + childNode.categoryName)
                            angular.forEach(childNode.objectList, function (childNode) {
                                childNode.categoryName = childNode.categoryName;
                                dataArray.push(childNode);
                            });
                        }
                    });

                    var newList = incList.concat(dataArray);
                    $scope.incExp = newList;
                    var expList = $scope.incExp;
                    console.log(expList);
                    var childArray = data.assetsList;
                    var currentLevel = 0;
                    var dataArray = [];

                    childArray.forEach(function (childNode) {
                        //console.log('CategoryID: '+childNode.categoryName+childNode.categoryID);
                        childNode.$$treeLevel = currentLevel;
                        dataArray.push(childNode);
                        if (childNode.objectList != null) {
                            //console.log('categoryName: '+childNode.categoryName)
                            angular.forEach(childNode.objectList, function (childNode) {
                                childNode.categoryName = childNode.categoryName;
                                dataArray.push(childNode);
                            });
                        }
                    });

                    var newList = expList.concat(dataArray);
                    $scope.incExp = newList;
                    $scope.incExp.push(obj5);
                    console.log($scope.incExp);
                    $scope.balanceSheetList.data = $scope.incExp;
                }
                $rootScope.loading = false;
            }).error(function (data, status) {
                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, data.statusCode, data.message);
            });
    };


    //----------------------------getBalanceSheetTformat--------------------------//
    // $scope.getBalanceSheetTformat = function (fromDate, toDate) {
    //     var fromDate = fromDate.format("YYYY-MM-DD");
    //     var toDate = toDate.format("YYYY-MM-DD");
    //     console.log(fromDate);
    //     console.log(toDate);

    //     $scope.message = '';
    //     $scope.loaderMessage = 'Fetching trial balance report ....';
    //     $scope.promise = null;

    //     var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
    //     var data = { fromDate: fromDate, toDate: toDate, reportID: 3 };

    //     $scope.promise = BalanceService.getBalanceSheet(data, config)
    //         .success(function (data, status, headers, config) {
    //             console.log(data);

    //             $scope.assetList = data.assetsList;
    //             console.log($scope.assetList);

    //             $scope.asset1 = $scope.assetList[0].objectList;
    //             console.log($scope.asset1);

    //             $scope.CurrentAsset = $scope.assetList[1].objectList;
    //             console.log($scope.CurrentAsset);

    //             $scope.NonCurrentAsset = $scope.assetList[2].objectList;
    //             console.log($scope.NonCurrentAsset);

    //             $scope.DiffAsset = $scope.assetList[3].objectList;
    //             console.log($scope.DiffAsset);

    //             $scope.LiaList = data.liabilityList;
    //             console.log($scope.LiaList[0].objectList);

    //             $scope.equity = $scope.LiaList[0].objectList;
    //             console.log($scope.equity);

    //             $scope.liabilityList = $scope.LiaList[1].objectList;
    //             console.log( $scope.liabilityList);

    //             $scope.NonCurrentliability = $scope.LiaList[2].objectList;
    //             console.log( $scope.NonCurrentliability);

    //             $scope.Currentliability = $scope.LiaList[3].objectList;
    //             console.log( $scope.Currentliability);

    //             $scope.IncExpendetureliability = $scope.LiaList[4].objectList;
    //             console.log( $scope.IncExpendetureliability);                     
    //             $rootScope.loading = false;
    //         }).error(function (data, status) {
    //             $rootScope.loading = false;
    //             $rootScope.errorResponseHandler(status, data.statusCode, data.message);
    //         });
    // };


    //----------------------------getBalanceSheetTformat--------------------------//
    $scope.getBalanceSheetTformat = function (fromDate, toDate) {
        // window.location.reload();
        var fromDate = fromDate.format("YYYY-MM-DD");
        var toDate = toDate.format("YYYY-MM-DD");
        console.log(fromDate);
        console.log(toDate);

        $scope.message = '';
        $scope.loaderMessage = 'Fetching report ....';
        $scope.promise = null;

        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var data = { fromDate: fromDate, toDate: toDate, reportID: 3 };

        $scope.promise = BalanceService.getFinanceBalanceSheet(data, config)
            .success(function (data, status, headers, config) {
                console.log(data);

                $scope.assetList = data.assetsList;
                console.log($scope.assetList);

                $scope.LiaList = data.liabilityList;
                console.log($scope.LiaList);

                $scope.totalList = data;
                console.log($scope.totalList);

                $rootScope.loading = false;

            }).error(function (data, status) {
                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, data.statusCode, data.message);
            });
    };


    /***************Balance sheet ****************/
    $scope.balanceSheetForSummaryList = {
        enableColumnResizing: true,
        enableFiltering: false,
        enableSorting: false,
        enableGridMenu: true,
        showGridFooter: false,
        showColumnFooter: false,
        fastWatch: true,
        multiSelect: false,
        showTreeExpandNoChildren: false,
        exporterMenuPdf: false,

        rowTemplate: rowTreeTemplate(), //rowTemplate: rowTemplate(),

        onRegisterApi: function (gridApi) {
            $scope.gridApi = gridApi;
            $scope.gridApi.grid.registerDataChangeCallback(function () {
                $scope.gridApi.treeBase.expandAllRows();
            });
        },
        columnDefs: [
            { name: 'Particulars', field: 'categoryName', enableColumnMenu: false },
            { name: 'id', field: 'id', enableColumnMenu: false, visible: false, enableHiding: false },
            { name: 'parentID', field: 'parentID', visible: false, enableColumnMenu: false, enableHiding: false },
            { name: 'rptGrpType', field: 'rptGrpType', visible: false, enableColumnMenu: false, enableHiding: false },
            { name: 'treeLevel', field: '$$treeLevel', enableColumnMenu: false, enableHiding: false, visible: false },
            { name: 'Current', field: 'closingBalance', width: '200', enableColumnMenu: false, headerCellClass: 'text-right', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs "  ng-if=" row.entity.rptGrpType==\'C\' "   ng-click="grid.appScope.getBalanceSheetCategoryDetailsScreen(row,\'balancesheet\')" "  uib-tooltip="View details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.rptGrpType==\'L\'  && row.entity.closingBalance!=\'0\' " >{{ row.entity[col.field] | numberOrBlank }} </span></div>' },
            { name: 'Previous', field: 'openingBalance', width: '200', enableColumnMenu: false, headerCellClass: 'text-right', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><span ng-if="row.entity.parentID!=\'0\' && row.entity.rptGrpType==\'C\'">{{row.entity[col.field] | numberOrBlank }}</span> <span ng-if="row.entity.rptGrpType==\'L\' && row.entity.closingBalance!=\'0\'">{{ row.entity[col.field] | numberOrBlank }} </span></div>' },
        ]
    };
    $scope.balanceSheetForDetailList = {
        enableColumnResizing: true,
        enableFiltering: false,
        enableSorting: false,
        enableGridMenu: true,
        showGridFooter: false,
        showColumnFooter: false,
        fastWatch: true,
        multiSelect: false,
        showTreeExpandNoChildren: false,
        exporterMenuPdf: false,

        rowTemplate: rowTreeTemplate(), //rowTemplate: rowTemplate(),

        onRegisterApi: function (gridApi) {
            $scope.gridApi = gridApi;
            $scope.gridApi.grid.registerDataChangeCallback(function () {
                $scope.gridApi.treeBase.expandAllRows();
            });
        },
        columnDefs: [
            { name: 'Particulars', field: 'categoryName', enableColumnMenu: false },
            { name: 'id', field: 'id', enableColumnMenu: false, visible: false, enableHiding: false },
            { name: 'parentID', field: 'parentID', visible: false, enableColumnMenu: false, enableHiding: false },
            { name: 'rptGrpType', field: 'rptGrpType', visible: false, enableColumnMenu: false, enableHiding: false },
            { name: 'treeLevel', field: '$$treeLevel', enableColumnMenu: false, enableHiding: false, visible: false },
            { name: 'Current', field: 'closingBalance', width: '200', enableColumnMenu: false, headerCellClass: 'text-right', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs "  ng-if=" row.entity.rptGrpType==\'C\' "   ng-click="grid.appScope.getBalanceSheetCategoryDetailsScreen(row,\'balancesheet\')" "  uib-tooltip="View details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.rptGrpType==\'L\'  && row.entity.closingBalance!=\'0\' " >{{ row.entity[col.field] | numberOrBlank }} </span></div>' },
            { name: 'Previous', field: 'openingBalance', width: '200', enableColumnMenu: false, headerCellClass: 'text-right', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><span ng-if="row.entity.parentID!=\'0\' && row.entity.rptGrpType==\'C\'">{{row.entity[col.field] | numberOrBlank }}</span> <span ng-if="row.entity.rptGrpType==\'L\' && row.entity.closingBalance!=\'0\'">{{ row.entity[col.field] | numberOrBlank }} </span></div>' },
        ]
    };
    //----------------------------getBalanceSheetTformat--------------------------//


$scope.SearchBy = {selected : null}
    $scope.SearchByFunction = function(id) {


        console.log(id);
        if (id == 1) {
            $scope.getBalanceSheetInd($scope.dateRange.start, $scope.dateRange.end);
        } else if (id == 3) {
            $scope.getBalanceSheetByReportType($scope.dateRange.start, $scope.dateRange.end, 'G');
        } else if (id == 4) {
            $scope.getBalanceSheetByReportType($scope.dateRange.start, $scope.dateRange.end, 'G');
        }
    };



    function TotalSummaryResultAmount(data) {
        console.log('<> : Data', data);
        let value = 0;

        for (let i = 0; i < data.length; i++) {
            value = value + data[i].totalAmount;
        }
        return value;
    }

    
    function TotalResultAmount(data) {
        let value = 0;

        for (let i = 0; i < data.length; i++) {
            value = value + data[i].amount;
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
    $scope.getBalanceSheetByReportType = function (fromDate, toDate, reportType) {
        // window.location.reload();
        var fromDate = fromDate.format("YYYY-MM-DD");
        var toDate = toDate.format("YYYY-MM-DD");
        console.log(fromDate);
        console.log(toDate);
        $scope.HorizontalAssetReportList.data  = [];
        $scope.HorizontalLiabilityReportList.data  = [];
        $scope.HorizontalDetailLiabilityReportList.data  = [];
        $scope.HorizontalDetailAssetReportList.data   = [];
        $scope.BalanceSheetStandardDetailList.data = [];
        $scope.BalanceSheetSummaryList.data = [];
        $scope.assetList = [];
        $scope.LiaList = [];
        $scope.totalList = 0;
        $scope.message = '';
        $scope.loaderMessage = 'Fetching report ....';
        $scope.promise = null;

        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var data = { fromDate: fromDate, toDate: toDate, rptType: reportType };

        $scope.promise = BalanceService.getBalanceSheetReportByLedgerApi(data, config)
            .success(function (data, status, headers, config) {
                console.log(data.data.assetsTxList);

                //Summary Tab
                $scope.HorizontalAssetReportList.data = data.data.assetsTxList;
                $scope.HorizontalLiabilityReportList.data = data.data.liabilityTxList;

                //Details tab
                $scope.HorizontalDetailLiabilityReportList.data = data.data.liabilityTxList;
                $scope.HorizontalDetailAssetReportList.data = data.data.assetsTxList;

                $scope.assetList = data.data.assetsTxList;
                console.log($scope.assetList);


                $scope.LiaList = data.data.liabilityTxList;
                console.log($scope.LiaList);

                // $scope.totalList = data.data;
                // console.log($scope.totalList);

                // if (data.data.length != 0 || data.data != null) {
                //     $scope.incExp = [];
                //     var obj1 = [],
                //         obj2 = [],
                //         obj3 = [],
                //         obj4 = [],
                //         obj5 = [];

                //     var incList = $scope.incExp;

                //     var childArray = data.data.liabilityTxList;
                //     console.log(data.data.liabilityTxList)
                //     var currentLevel = 0;
                //     var dataArray = [];
                //     // $scope.incomeExpenseList.data=$scope.incExp;
                //     childArray.forEach(function (childNode) {
                //         console.log('CategoryID: ' + childNode.categoryID);
                //         childNode.$$treeLevel = currentLevel;
                //         dataArray.push(childNode);
                //         if (childNode.objectList != null) {
                //             console.log('categoryName: ' + childNode.categoryName)
                //             angular.forEach(childNode.objectList, function (childNode) {
                //                 childNode.categoryName = childNode.categoryName;
                //                 dataArray.push(childNode);
                //             });
                //         }
                //     });

                //     var newList = incList.concat(dataArray);
                //     $scope.incExp = newList;
                //     var expList = $scope.incExp;
                //     console.log(expList);
                //     var childArray = data.data.assetsTxList;
                //     var currentLevel = 0;
                //     var dataArray = [];

                //     childArray.forEach(function (childNode) {
                //         //console.log('CategoryID: '+childNode.categoryName+childNode.categoryID);
                //         childNode.$$treeLevel = currentLevel;
                //         dataArray.push(childNode);
                //         if (childNode.objectList != null) {
                //             //console.log('categoryName: '+childNode.categoryName)
                //             angular.forEach(childNode.objectList, function (childNode) {
                //                 childNode.categoryName = childNode.categoryName;
                //                 dataArray.push(childNode);
                //             });
                //         }
                //     });

                //     var newList = expList.concat(dataArray);
                //     $scope.incExp = newList;
                //     $scope.incExp.push(obj5);
                //     console.log($scope.incExp);
                //     $scope.balanceSheetForSummaryList.data = $scope.incExp;
                // }


                   //-----------to Find Excess Filed in Income and Expense List------//


                //    var handleSummaryIncomeTotal = TotalSummaryResultAmount(data?.data?.assetsTxList);
                //    var handleSummaryExpenseTotal = TotalSummaryResultAmount(data?.data?.liabilityTxList);

                   console.log('Value here')
                   var handleIncomeTotal = TotalResultAmount(data?.data?.assetsTxList);
                   console.log('Value here', handleIncomeTotal) 

                   var handleExpenseTotal = TotalResultAmount(data?.data?.liabilityTxList);
                   console.log('Value here',handleExpenseTotal)

                   var handleExcessLiability = handleExcessLedger(data?.data?.liabilityTxList);
                   console.log('Value here',handleExcessLiability)
                   let arr1 = [...handleExcessLiability];

                   var handleExcessAsset = handleExcessLedger(data?.data?.assetsTxList);
                   console.log('Value here',handleExcessAsset)
                   let arr2 = [...handleExcessAsset];

                   var getExcessLedgerValue = handleGetExcessLedgerValue([...data?.data?.assetsTxList,...data?.data?.liabilityTxList])
                   console.log('getExcessLedgerValue', getExcessLedgerValue);
   
                   let arr8 = [...getExcessLedgerValue];

                   let arr5 = []
                   let arr6 = []

                   // Create the objects with the total amounts
                   let incomeObject = {
                       "ledgerName": "LIABILITY TOTAL",
                       "categoryName": "LIABILITY TOTAL",
                       "rootGroupName": "LIABILITY TOTAL",
                       "amount": handleIncomeTotal
                   };
   
                   let expenseObject = {
                       "ledgerName": "ASSET TOTAL",
                       "categoryName": "ASSET TOTAL",
                       "rootGroupName": "ASSET TOTAL",
                       "amount": handleExpenseTotal
                   };
   
                   // Push the objects into the respective arrays
                   arr5.push(incomeObject);
                   arr6.push(expenseObject);
   
                   //total amount
                   let arr3 = [{
   
                       "ledgerName": "LIABILITY" ,
                       "categoryName": "LIABILITY",  
                       "rootGroupName": "LIABILITY",
                       "amount": '-',
   
                   }];
                   let arr4 = [{
   
                       "ledgerName": "ASSET",
                       "categoryName": "ASSET",
                       "rootGroupName": "ASSET",
                       "amount": '-',
   
                   }];



                   $scope.BalanceSheetSummaryList.data = [...arr3, ...arr1, ...arr5, ...arr4, ...arr2, ...arr6,...arr8];
                   console.log($scope.BalanceSheetSummaryList.data);
   
                   $scope.BalanceSheetStandardDetailList.data = [...arr3, ...arr1, ...arr5, ...arr4, ...arr2, ...arr6,...arr8];
                   console.log($scope.BalanceSheetStandardDetailList.data);


                 

   

                $rootScope.loading = false;

            }).error(function (data, status) {
                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, data.statusCode, data.message);
            });
    };

    $scope.getBalanceSheetDetails = function () {
        $scope.message = '';
        $scope.balanceSheetCategoryList.data = [];
        $scope.loaderMessage = 'Fetching balance sheet report ....';
        $scope.promise = null;
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var data = { fromDate: $scope.fromDate, toDate: $scope.toDate, labelID: $scope.labelID };
        $scope.promise = BalanceService.getBalanceSheetDetail(data, config)
            .success(function (data, status, headers, config) {
                console.log(data);
                if (data.data.length != 0 || data.data != null) {
                    $scope.incExp = [];
                    var obj1 = [],
                        obj2 = [],
                        obj3 = [],
                        obj4 = [],
                        obj5 = [];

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
                    $scope.balanceSheetCategoryList.data = $scope.incExp;
                }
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
                name: 'Amounts', field: 'closingBalance', width: 120, enableFiltering: false, headerCellClass: 'text-center',
                cellTemplate: '<div class="ui-grid-cell-contents" style="text-align:center"><a type="button"  class="btn btn-xs "  ng-if=" row.entity.ledgerID!=\'0\' "   ng-click="grid.appScope.getLedgerDetailsBSScreen(row) "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.ledgerID==\'0\' " >{{ row.entity[col.field] | numberOrBlank }} </span></div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:center">{{grid.appScope.currencyValue}} {{col.getAggregationValue()| number:2}}</div>',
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
            $scope.CategoryModalInstance = $uibModal.open({
                size: 'lg',
                backdrop: 'static',
                templateUrl: 'components/BalanceSheet/views/ViewTformat.html',
                scope: $scope
            });

        }else{

            console.log('Category ID is undefined')
        }
    };
    $scope.CategoryCancel = function () {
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
            "categoryID": $scope.categoryID,
        };

        $scope.promise = BalanceService.gettrialBalanceDetailsFromCategory(data, config)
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

    // $scope.getCashBasedLedgerDetails = function () {
    //     $scope.message = '';
    //     $scope.loaderMessage = 'Fetching Details....';
    //     $scope.promise = null;
    //     var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
    //     var requestData = {
    //         "fromDate": $scope.fromDate,
    //         "toDate": $scope.toDate,
    //         "groupID": $scope.groupID,
    //         "type": $scope.type,
    //         "orgID": $rootScope.orgID
    //     };
    //     console.log(requestData)
    //     $scope.promise = reportService.getCashBasedLedgerReportApi(requestData, config)
    //         .success(function (responseData, status, headers, config) {
    //             console.log(responseData);
    //             $scope.categoryDetailsList.data = responseData.data;
    //             console.log($scope.categoryDetailsList.data);
    //             $rootScope.loading = false;
    //         }).error(function (responseData, status) {
    //             $rootScope.loading = false;
    //             $rootScope.errorResponseHandler(status, responseData.statusCode, responseData.message);
    //         });
    // };


    $scope.getStatement = function (ledgerID, fromDate, toDate) {
        console.log(fromDate);
        console.log(toDate);

        $scope.message = '';
        $scope.loaderMessage = 'Fetching Details....';
        $scope.promise = null;
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var requestData = { ledgerID: ledgerID, fromDate: fromDate, toDate: toDate };
        console.log(requestData)
        $scope.promise = BalanceService.getStatementApi(requestData, config)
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
        $scope.promise = BalanceService.getSummaryApi(requestData, config)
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


    $scope.organizationName = $rootScope.orgName;
    console.log($scope.organizationName);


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
            "<h5 ><strong style=\"background-color:DodgerBlue;\"> Balance Sheet Report </strong></h5></div>" +
            "<link rel=\"stylesheet\" type=\"text/css\" href=\"/commonlib/styles/main.css\" /><link rel=\"stylesheet\" type=\"text/css\" href=\"/commonlib/styles/bootstrap.css\" /></head> <hr >" +
            "<body  onload=\"window.print()\">" + printContents + "</html>");

        return popupWin.document.close();

    };

    // //------------------------ create Html for Register ----------------------------------//   
    // $scope.printShareRegister = function () {

    //     // console.log(row.entity.invoiceID);
    //     // $rootScope.invoiceID = row.entity.invoiceID;
    //     // console.log($rootScope.invoiceID);

    //     $scope.loaderMessage = 'Fetching Html....';
    //     $scope.promise = null;

    //     var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
    //     var data = {};
    //     console.log(data);

    //     $scope.promise = BalanceService.printShareRegister(data, $rootScope.requestHeaders)
    //         .success(function (data, status, headers, config) {

    //             console.log(data);
    //             $rootScope.shareinvoiceHtml = data.data;
    //             $scope.printToShareRegister(data.data);
    //         }).error(function (data, status) {
    //             $rootScope.errorResponseHandler(status, data.statusCode, data.message);
    //             $rootScope.loading = false;
    //         });
    // };

    // //--------------------------- Print Share Register ----------------------//
    // $scope.printToShareRegister = function (data) {
    //     console.log(data);
    //     var originalContents, popupWin, printContents;
    //     originalContents = void 0;
    //     popupWin = void 0;
    //     printContents = void 0;
    //     // printContents = document.getElementById("bill").innerHTML;
    //     // originalContents = document.body.innerHTML;
    //     popupWin = window.open();
    //     popupWin.document.open();
    //     popupWin.document.write(data);
    //     return popupWin.document.close();
    // }


    $scope.initAllReport = function () {
        // getCashFlow(fyName.selected)  id: 3, SearchBy:'T Format Report'
        $scope.SearchBy = { selected: { id: 3, SearchBy: 'Horizontal Format' } }
    }

    $scope.initAllReport = function () {
        // getCashFlow(fyName.selected)  id: 3, SearchBy:'T Format Report'
        $scope.SearchBy = { selected: { id: 3, SearchBy: 'Horizontal Format' } }
    }





    $scope.initAllBalanceReport = function () {
        $scope.SearchBy = { selected: { id: 3, SearchBy: 'Horizontal Format' } }
        $scope.BalanceSheetSummaryTab = { selectedIndex: 1 };
        $scope.getBalanceSheetByReportType($scope.dateRange.start, $scope.dateRange.end, 'G')
    }


    $scope.PrintBalanceSheetReport = function (fromDate, uptoDate, rpType) {
        $scope.loaderMessage = 'Getting your Report....';
        $scope.promise = null;
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var data = { fromDate: fromDate.format("YYYY-MM-DD"), uptoDate: uptoDate.format("YYYY-MM-DD"), rpType: rpType };
        console.log(data);
        $scope.promise = BalanceService.getDownloadBalanceSheetReportApi(data, config)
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





    //----------------------------getBalanceSheetTformat--------------------------//
    $scope.getBalanceSheetByLedger = function (fromDate, toDate, reportType) {
        // window.location.reload();
        var fromDate = fromDate.format("YYYY-MM-DD");
        var toDate = toDate.format("YYYY-MM-DD");
        console.log(fromDate);
        console.log(toDate);
        $scope.assetList = [];
        $scope.LiaList = [];
        $scope.totalList = 0;
        $scope.message = '';
        $scope.loaderMessage = 'Fetching report ....';
        $scope.promise = null;

        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var data = { fromDate: fromDate, toDate: toDate, rptType: reportType };

        $scope.promise = BalanceService.getBalanceSheetReportByLedgerApi(data, config)
            .success(function (data, status, headers, config) {
                console.log(data.data.assetsTxList);

                $scope.assetList = data.data.assetsTxList;
                console.log($scope.assetList);

                $scope.LiaList = data.data.liabilityTxList;
                console.log($scope.LiaList);

                $scope.totalList = data.data;
                console.log($scope.totalList);

                if (data.data.length != 0 || data.data != null) {
                    $scope.incExp = [];
                    var obj1 = [],
                        obj2 = [],
                        obj3 = [],
                        obj4 = [],
                        obj5 = [];

                    var incList = $scope.incExp;

                    var childArray = data.data.liabilityTxList;
                    console.log(data.data.liabilityTxList)
                    var currentLevel = 0;
                    var dataArray = [];
                    // $scope.incomeExpenseList.data=$scope.incExp;
                    childArray.forEach(function (childNode) {
                        console.log('CategoryID: ' + childNode.categoryID);
                        childNode.$$treeLevel = currentLevel;
                        dataArray.push(childNode);
                        if (childNode.objectList != null) {
                            console.log('categoryName: ' + childNode.categoryName)
                            angular.forEach(childNode.objectList, function (childNode) {
                                childNode.categoryName = childNode.categoryName;
                                dataArray.push(childNode);
                            });
                        }
                    });

                    var newList = incList.concat(dataArray);
                    $scope.incExp = newList;
                    var expList = $scope.incExp;
                    console.log(expList);
                    var childArray = data.data.assetsTxList;
                    var currentLevel = 0;
                    var dataArray = [];

                    childArray.forEach(function (childNode) {
                        //console.log('CategoryID: '+childNode.categoryName+childNode.categoryID);
                        childNode.$$treeLevel = currentLevel;
                        dataArray.push(childNode);
                        if (childNode.objectList != null) {
                            //console.log('categoryName: '+childNode.categoryName)
                            angular.forEach(childNode.objectList, function (childNode) {
                                childNode.categoryName = childNode.categoryName;
                                dataArray.push(childNode);
                            });
                        }
                    });

                    var newList = expList.concat(dataArray);
                    $scope.incExp = newList;
                    $scope.incExp.push(obj5);
                    console.log($scope.incExp);
                    $scope.balanceSheetForSummaryList.data = $scope.incExp;
                }
                $rootScope.loading = false;

            }).error(function (data, status) {
                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, data.statusCode, data.message);
            });
    };


// AI Analysis Report

    $scope.getAIScreen = function(fromDate,toDate,screenType) {

        console.log(fromDate,toDate);
        $scope.screenType = screenType;
        $scope.ReportFromDate = fromDate.format("YYYY-MM-DD") ;
        $scope.ReportToDate = toDate.format("YYYY-MM-DD") ;
       // $scope.prompt = 'Analyze the provided  balance sheet and provide me key insights and recommendations And issues seen if any in the balance sheet. Give response in HTML Format';
        //analysis the given income statement provide insight and areas of improvement give the response in HTML format
    $scope.prompt = "Analyze the Balance Sheet Statement, provide key insights and recommendations for further growth.";

       $scope.GetAIGeneratedReport(fromDate,toDate,$scope.prompt);
    
        $scope.AIDetailsModal = $uibModal.open({
            size:'m', 
            backdrop: 'static', 
            templateUrl: 'components/BalanceSheet/views/AI-Modal.html',
            scope:$scope
            });
      }
    
      $scope.cancelAIDetailsModal = function(){
        $scope.AIDetailsModal.close('cancelModal');
       };  
    
    
       $scope.isLoading = false;
       $scope.AIGeneratedReport = '';

       $scope.GetAIGeneratedReport = function (fromDate,toDate,prompt) {
       // $scope.loaderMessage = 'Generating Statement Analysis';
       $scope.isLoading = true;  // Show loader when the report is being generated
       $scope.AIGeneratedReport = '';
        $scope.promise = null;
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var data = {fromDate:fromDate.format("YYYY-MM-DD") ,toDate:toDate.format("YYYY-MM-DD"),reportType:'G',prompt: prompt + "Amount Provided is in INR.Response should be in professional HTML Layout that can be easily understood by non-accounting person. Highlight potential issues in Red. Do not wrap the response inside ```html or other markdown formats."};
        console.log(data);
        $scope.promise = BalanceService.GetAIBalanceSheetReport(data, config)
            .success(function (response, status, headers, config) {
                console.log('Balance Sheet Inside Success api call');
                 $scope.AIGeneratedReport =  $sce.trustAsHtml(response.data);
               // $scope.AIGeneratedReport =  response.data;
                console.log('here is data',$scope.AIGeneratedReport);
                $scope.isLoading = false;
            }).error(function (data, status) {
                $rootScope.errorResponseHandler(status, data.status, data.message);
                $rootScope.loading = false;
            });
    }

$scope.isEditing = false;




    $scope.ExportSummaryToExcel = async function (data, start, end) {

        console.log("Date", start.format("YYYY"), end.format("YYYY"), $rootScope.orgName);
        console.log("Data", data);


        try {
            const columns = [
                // { header: "ID", key: "ledgerID" },
                { header: "Account Name", key: "strAccountPrimaryHead" },
                { header: "Category", key: "categoryName" },
                { header: "Group Name", key: "rootGroupName" },
                { header: "Name of the Ledger", key: "ledgerName" },
                { header: "Amount", key: "amount" }
            ];

            // Validate
            if (!data || !data.length) {
                alert("No data available!");
                return;
            }
            const ExportedExcelName = `BalanceSheet Summary ${start.format("YYYY")} - ${end.format("YYYY")}`;

            // ?? CREATE WORKBOOK
            const workbook = new ExcelJS.Workbook();
            const sheet = workbook.addWorksheet(ExportedExcelName);

            // Define columns
            sheet.columns = columns.map(c => ({
                header: c.header,
                key: c.key,
                width: 25
            }));

            // Insert data rows
            data.forEach(r => {
                sheet.addRow(
                    columns.map(c => r[c.key] ?? "")
                );
            });

            // Add totals row
            // const totalRow = sheet.addRow(
            //     columns.map((c, i) => {
            //         if (i === 0) return "Total";
            //         const sum = data.reduce((acc, r) => {
            //             const n = parseFloat(r[c.key]);
            //             return acc + (isNaN(n) ? 0 : n);
            //         }, 0);
            //         return sum ? sum.toFixed(2) : "";
            //     })
            // );

            // Header styling
            sheet.getRow(1).eachCell(cell => {
                cell.font = { bold: true, color: { argb: "FFFFFFFF" } };
                cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "0078FF" } };
                cell.alignment = { horizontal: "center" };
            });

            // Total row style
            // totalRow.eachCell(cell => {
            //     cell.font = { bold: true };
            //     cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "DCE6F1" } };
            // });

       sheet.eachRow((row, rowNum) => {

    if (rowNum === 1) return; // Skip header

    const category = (row.getCell(2).value || "").toString().toUpperCase();

    let fillColor = null;
    let isBold = false;

    // LIABILITY / ASSET SECTION ROW
    if (category === "LIABILITY" || category === "ASSET") {
        fillColor = "E6F0FF";   // Light blue
        isBold = true;
    }

    // TOTAL ROWS
    if (category.includes("TOTAL")) {
        fillColor = "D9EAF7";   // Stronger blue
        isBold = true;
    }

    // DIFF IN OPENING BALANCE
    if (category === "DIFF IN OPENING BALANCE") {
        fillColor = "FFF2CC";   // Light yellow
        isBold = true;
    }

    row.eachCell((cell, colNum) => {

        if (fillColor) {
            cell.fill = {
                type: "pattern",
                pattern: "solid",
                fgColor: { argb: fillColor }
            };
        }

        if (isBold) {
            cell.font = { bold: true };
        }

        // Number formatting
        if (colNum === 5 && !isNaN(parseFloat(cell.value))) {
            cell.numFmt = "#,##0.00";
            cell.alignment = { horizontal: "right" };
        }

        // Borders
        cell.border = {
            top: { style: "thin" },
            left: { style: "thin" },
            bottom: { style: "thin" },
            right: { style: "thin" }
        };
    });
});


            // DOWNLOAD WE FILE
            const buffer = await workbook.xlsx.writeBuffer();
            const blob = new Blob([buffer], {
                type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
            });

            const link = document.createElement("a");
            link.href = URL.createObjectURL(blob);
            // link.download = "ledger_report.xlsx";
            link.download = `${ExportedExcelName}.xlsx`;
            link.click();

        } catch (err) {
            console.error("Excel Export Error:", err);
            alert("Failed to export Excel!");
        }
    };


    $scope.ExportToDetailExcel = async function (data, start, end) {

        console.log("Date", start.format("YYYY"), end.format("YYYY"), $rootScope.orgName);
        console.log("Data", data);


        try {
            const columns = [
                // { header: "ID", key: "ledgerID" },
                { header: "Account Name", key: "strAccountPrimaryHead" },
                { header: "Category", key: "categoryName" },
                { header: "Group Name", key: "rootGroupName" },
                { header: "Name of the Ledger", key: "ledgerName" },
                { header: "Amount", key: "amount" }
            ];

            // Validate
            if (!data || !data.length) {
                alert("No data available!");
                return;
            }
            const ExportedExcelName = `BalanceSheet Detail ${start.format("YYYY")} - ${end.format("YYYY")}`;

            // ?? CREATE WORKBOOK
            const workbook = new ExcelJS.Workbook();
            const sheet = workbook.addWorksheet(ExportedExcelName);

            // Define columns
            sheet.columns = columns.map(c => ({
                header: c.header,
                key: c.key,
                width: 25
            }));

            // Insert data rows
            data.forEach(r => {
                sheet.addRow(
                    columns.map(c => r[c.key] ?? "")
                );
            });

            // Add totals row
            // const totalRow = sheet.addRow(
            //     columns.map((c, i) => {
            //         if (i === 0) return "Total";
            //         const sum = data.reduce((acc, r) => {
            //             const n = parseFloat(r[c.key]);
            //             return acc + (isNaN(n) ? 0 : n);
            //         }, 0);
            //         return sum ? sum.toFixed(2) : "";
            //     })
            // );

            // Header styling
            sheet.getRow(1).eachCell(cell => {
                cell.font = { bold: true, color: { argb: "FFFFFFFF" } };
                cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "0078FF" } };
                cell.alignment = { horizontal: "center" };
            });

            // Total row style
            // totalRow.eachCell(cell => {
            //     cell.font = { bold: true };
            //     cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "DCE6F1" } };
            // });
sheet.eachRow((row, rowNum) => {

    if (rowNum === 1) return; // Skip header

    const category = (row.getCell(2).value || "").toString().toUpperCase();

    let fillColor = null;
    let isBold = false;

    // LIABILITY / ASSET SECTION ROW
    if (category === "LIABILITY" || category === "ASSET") {
        fillColor = "E6F0FF";   // Light blue
        isBold = true;
    }

    // TOTAL ROWS
    if (category.includes("TOTAL")) {
        fillColor = "D9EAF7";   // Stronger blue
        isBold = true;
    }

    // DIFF IN OPENING BALANCE
    if (category === "DIFF IN OPENING BALANCE") {
        fillColor = "FFF2CC";   // Light yellow
        isBold = true;
    }

    row.eachCell((cell, colNum) => {

        if (fillColor) {
            cell.fill = {
                type: "pattern",
                pattern: "solid",
                fgColor: { argb: fillColor }
            };
        }

        if (isBold) {
            cell.font = { bold: true };
        }

        // Number formatting
        if (colNum === 5 && !isNaN(parseFloat(cell.value))) {
            cell.numFmt = "#,##0.00";
            cell.alignment = { horizontal: "right" };
        }

        // Borders
        cell.border = {
            top: { style: "thin" },
            left: { style: "thin" },
            bottom: { style: "thin" },
            right: { style: "thin" }
        };
    });
});


            // DOWNLOAD WE FILE
            const buffer = await workbook.xlsx.writeBuffer();
            const blob = new Blob([buffer], {
                type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
            });

            const link = document.createElement("a");
            link.href = URL.createObjectURL(blob);
            // link.download = "ledger_report.xlsx";
            link.download = `${ExportedExcelName}.xlsx`;
            link.click();

        } catch (err) {
            console.error("Excel Export Error:", err);
            alert("Failed to export Excel!");
        }
    };

});