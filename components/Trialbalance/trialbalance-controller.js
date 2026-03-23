var app = angular.module("trailBalance-controller", [])
app.controller('TrialBalanceController', function($rootScope, $scope, $q, $http, $timeout, $location, $routeParams, $cookies, uiGridConstants, $filter, $window, $uibModal, TrailBalanceService, uiGridValidateService, ArrayService,$sce) {




    $scope.closeModal = function() {
        $scope.modalInstance.close('cancelModal');
    };
    $scope.LedgerCancel = function() {
        $scope.LedgerModalInstance.close('cancelModal');
    };




// $scope.dateRange = moment().range(
//                        moment().startOf("year").add(0, "year").add(+3, "month").startOf("month"),
//                       moment().endOf("year").add(3, "month").endOf("month")
//                    )


$scope.dateRange = moment().range(
                            moment().startOf("year").add(-1, "year").add(+3, "month").startOf("month"),
                           moment().endOf("year").add(-9, "month").endOf("month"));    


    /***************Trial Balance ****************/

    $scope.trialBalanceList = {
        enableColumnResizing: true,
        enableFiltering: true,
        enableSorting: true,
        enableGridMenu: true,
        showGridFooter: true,
        showColumnFooter: true,
        fastWatch: true,
        multiSelect: true,
        exporterMenuPdf: false,


        headerTemplate: 'components/Trialbalance/views/header-template.html',
        category: [{ name: 'Root', visible: false }, { name: 'Group Name', visible: true }, { name: 'Opening Balance', visible: true }, { name: 'Closing Balance', visible: true }, { name: 'details', visible: false }],
        // , { name: 'details', visible: false }


        onRegisterApi: function(gridApi) {
            $scope.gridApi = gridApi;

        },
        //	 gridFooterTemplate:'<div class="ui-grid-cell-contents" style="text-align:right">Total: $scope.gridApi.grid.options.totalItems Closing Balance: {{currencyValue}} {{drClsBal|number:2}}  | {{currencyValue}} {{drOpnBal|number:2}} </div>',
        columnDefs: [
            { name: ' ', category: 'Root', field: 'rootGroupName', enableColumnMenu: false, width: '70', enableHiding: false, visible: false },
            { name: 'accountGroupID', field: 'accountGroupID', enableColumnMenu: false, visible: false, enableHiding: false },
            { name: '  ', category: 'Group Name', field: 'strAccountPrimaryHead', enableColumnMenu: false, enableHiding: false },

            //Opening balance CR DR
            {
                name: 'Debit ',
                category: 'Opening Balance',
                field: 'drOpnBal',
                enableHiding: false,
                enableFiltering: false,
                cellFilter: 'numberOrNull',
                width: '200',
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">  {{row.entity[col.field] | numberOrNull}}</div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">   {{col.getAggregationValue()| number:2}}</div>',
                enableColumnMenu: false
            },
            {
                name: 'Credit ',
                category: 'Opening Balance',
                field: 'crOpnBal',
                enableHiding: false,
                enableFiltering: false,
                cellFilter: 'numberOrNull',
                width: '200',
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">  {{row.entity[col.field] | numberOrNull}}</div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">   {{col.getAggregationValue()| number:2}}</div>',
                enableColumnMenu: false
            },
            //Closing balance CR DR

            {
                name: 'Debit',
                category: 'Closing Balance',
                field: 'drClsBal',
                enableHiding: false,
                enableFiltering: false,
                cellFilter: 'numberOrNull',
                width: '200',
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">  {{row.entity[col.field] | numberOrNull}}</div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">  {{col.getAggregationValue()| number:2}}</div>',
                enableColumnMenu: false
            },
            {
                name: 'Credit',
                category: 'Closing Balance',
                field: 'crClsBal',
                enableHiding: false,
                enableFiltering: false,
                cellFilter: 'numberOrNull',
                width: '200',
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">  {{row.entity[col.field] | numberOrNull}}</div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">   {{col.getAggregationValue()| number:2}}</div>',
                enableColumnMenu: false
            },
            {
                field: '   ',
                name: '   ',
                category: 'details',
                enableColumnMenu: false,
                enableHiding: false,
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center"><button type="button"  class="btn btn-xs btn-default"  ng-click="grid.appScope.showTrialBalanceDetailsScreen(row,\'trialbalance\',\'IE\')" uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom" ><i class="fa fa-info-circle"></i></button></div>',
                width: 34,
                enableHiding: false
            }
        ]

    };
    $scope.trialBalanceListForGroup = {
        enableColumnResizing: true,
        enableFiltering: true,
        enableSorting: true,
        enableGridMenu: true,
        showGridFooter: true,
        showColumnFooter: true,
        fastWatch: true,
        multiSelect: true,
        exporterMenuPdf: false,


        headerTemplate: 'components/Trialbalance/views/header-template.html',
        category: [{ name: 'ID', visible: true },{ name: 'Root', visible: true }, { name: 'Group Name', visible: true }, { name: 'Opening Balance', visible: true }, { name: 'Transaction', visible: true }, { name: 'Closing Balance', visible: true },],
        // , { name: 'details', visible: false }


        onRegisterApi: function(gridApi) {
            $scope.gridApi = gridApi;

        },
        //	 gridFooterTemplate:'<div class="ui-grid-cell-contents" style="text-align:right">Total: $scope.gridApi.grid.options.totalItems Closing Balance: {{currencyValue}} {{drClsBal|number:2}}  | {{currencyValue}} {{drOpnBal|number:2}} </div>',
        columnDefs: [
            { name: '', category: 'ID', field: 'rootID', enableColumnMenu: false, visible: true, enableHiding: false, width: '40', },
            { name: ' ', category: 'Root', field: 'strAccountPrimaryHead', enableColumnMenu: false, width: '70', enableHiding: false, visible: true },
            { name: '  ', category: 'Group Name', field: 'rootGroupName', enableColumnMenu: false, enableHiding: false,headerCellClass:'text-right'},
            //Opening balance CR DR
            {
                name: 'Debit ',
                category: 'Opening Balance',
                field: 'drOpnBal',
                enableHiding: false,
                enableFiltering: false,
                cellFilter: 'numberOrNull',
                width: '200',
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">  {{row.entity[col.field] | numberOrNull}}</div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">   {{col.getAggregationValue()| number:2}}</div>',
                enableColumnMenu: false
            },
            {
                name: 'Credit ',
                category: 'Opening Balance',
                field: 'crOpnBal',
                enableHiding: false,
                enableFiltering: false,
                cellFilter: 'numberOrNull',
                width: '200',
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">  {{row.entity[col.field] | numberOrNull}}</div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">   {{col.getAggregationValue()| number:2}}</div>',
                enableColumnMenu: false
            },
            ,
            {
                name: 'Tx Debit',
                category: 'Transaction',
                field: 'drTxBal',
                enableHiding: false,
                enableFiltering: false,
                cellFilter: 'numberOrNull',
                width: '200',
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">  {{row.entity[col.field] | numberOrNull}}</div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">   {{col.getAggregationValue()| number:2}}</div>',
                enableColumnMenu: false
            },
            {
                name: 'Tx Credit',
                category: 'Transaction',
                field: 'crTxBal',
                enableHiding: false,
                enableFiltering: false,
                cellFilter: 'numberOrNull',
                width: '200',
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">  {{row.entity[col.field] | numberOrNull}}</div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">   {{col.getAggregationValue()| number:2}}</div>',
                enableColumnMenu: false
            },
            
            //Closing balance CR DR

            {
                name: 'Debit',
                category: 'Closing Balance',
                field: 'drClsBal',
                enableHiding: false,
                enableFiltering: false,
                cellFilter: 'numberOrNull',
                width: '200',
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">  {{row.entity[col.field] | numberOrNull}}</div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">  {{col.getAggregationValue()| number:2}}</div>',
                enableColumnMenu: false
            },
            {
                name: 'Credit',
                category: 'Closing Balance',
                field: 'crClsBal',
                enableHiding: false,
                enableFiltering: false,
                cellFilter: 'numberOrNull',
                width: '200',
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">  {{row.entity[col.field] | numberOrNull}}</div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">   {{col.getAggregationValue()| number:2}}</div>',
                enableColumnMenu: false
            }
            // {
            //     field: '   ',
            //     name: '   ',
            //     category: 'details',
            //     enableColumnMenu: false,
            //     enableHiding: false,
            //     cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center"><button type="button"  class="btn btn-xs btn-default"  ng-click="grid.appScope.showTrialBalanceDetailsScreen(row,\'trialbalance\',\'IE\')" uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom" ><i class="fa fa-info-circle"></i></button></div>',
            //     width: 34,
            //     visible:false
            // }
        ]

    };
    $scope.trialBalanceListForLedger = {
        enableColumnResizing: true,
        enableFiltering: true,
        enableSorting: true,
        enableGridMenu: true,
        showGridFooter: true,
        showColumnFooter: true,
        fastWatch: true,
        multiSelect: true,
        exporterMenuPdf: false,

        headerTemplate: 'components/Trialbalance/views/header-template.html',
        category: [{ name: 'ID', visible: true },{ name: 'Root', visible: true }, {name: 'Group Name', visible: true }, { name: 'Ledger Name', visible: true }, { name: 'Opening Balance', visible: true }, { name: 'Transaction', visible: true }, { name: 'Closing Balance', visible: true }, { name: 'details', visible: false }],
        //, { name: 'details', visible: false }


        onRegisterApi: function(gridApi) {
            $scope.gridApi = gridApi;

        },
        //	 gridFooterTemplate:'<div class="ui-grid-cell-contents" style="text-align:right">Total: $scope.gridApi.grid.options.totalItems Closing Balance: {{currencyValue}} {{drClsBal|number:2}}  | {{currencyValue}} {{drOpnBal|number:2}} </div>',
        columnDefs: [
             { name: '', category: 'ID', field: 'rootID', enableColumnMenu: false, visible: true, enableHiding: false, width: '40', },
            { name: ' ', category: 'Root', field: 'strAccountPrimaryHead', enableColumnMenu: false, width: '70', enableHiding: false, visible: true },
            { name: '(GN)', category: 'Group Name', field: 'rootGroupName', enableColumnMenu: false, enableHiding: false,width: '250'},
            { name: '  ', category: 'Ledger Name', field: 'ledgerName', enableColumnMenu: false, enableHiding: false,headerCellClass:'center'},
            //Opening balance CR DR
            {
                name: 'Debit ',
                category: 'Opening Balance',
                field: 'drOpnBal',
                enableHiding: false,
                enableFiltering: false,
                cellFilter: 'numberOrNull',
                width: '120',
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">  {{row.entity[col.field] | numberOrNull}}</div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">   {{col.getAggregationValue()| number:2}}</div>',
                enableColumnMenu: false
            },
            {
                name: 'Credit ',
                category: 'Opening Balance',
                field: 'crOpnBal',
                enableHiding: false,
                enableFiltering: false,
                cellFilter: 'numberOrNull',
                width: '120',
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">  {{row.entity[col.field] | numberOrNull}}</div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">   {{col.getAggregationValue()| number:2}}</div>',
                enableColumnMenu: false
            },
            ,
            {
                name: 'Tx Debit',
                category: 'Transaction',
                field: 'drTxBal',
                enableHiding: false,
                enableFiltering: false,
                cellFilter: 'numberOrNull',
                width: '120',
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">  {{row.entity[col.field] | numberOrNull}}</div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">   {{col.getAggregationValue()| number:2}}</div>',
                enableColumnMenu: false
            },
            {
                name: 'Tx Credit',
                category: 'Transaction',
                field: 'crTxBal',
                enableHiding: false,
                enableFiltering: false,
                cellFilter: 'numberOrNull',
                width: '120',
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">  {{row.entity[col.field] | numberOrNull}}</div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">   {{col.getAggregationValue()| number:2}}</div>',
                enableColumnMenu: false
            },
            
            //Closing balance CR DR

            {
                name: 'Debit',
                category: 'Closing Balance',
                field: 'drClsBal',
                enableHiding: false,
                enableFiltering: false,
                cellFilter: 'numberOrNull',
                width: '120',
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">  {{row.entity[col.field] | numberOrNull}}</div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">  {{col.getAggregationValue()| number:2}}</div>',
                enableColumnMenu: false
            },
            {
                name: 'Credit',
                category: 'Closing Balance',
                field: 'crClsBal',
                enableHiding: false,
                enableFiltering: false,
                cellFilter: 'numberOrNull',
                width: '120',
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">  {{row.entity[col.field] | numberOrNull}}</div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">   {{col.getAggregationValue()| number:2}}</div>',
                enableColumnMenu: false
            }
            ,
            // {
            //     field: '   ',
            //     name: '   ',
            //     category: 'details',
            //     enableColumnMenu: false,
            //     enableHiding: false,
            //     cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center"><button type="button"  class="btn btn-xs btn-default"  ng-click="grid.appScope.showTrialBalanceDetailsScreen(row,\'trialbalance\',\'IE\')" uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom" ><i class="fa fa-info-circle"></i></button></div>',
            //     width: 34,
            //     enableHiding: false
            // }
            {
                field: '   ',
                name: '   ',
                category: 'details',
                enableColumnMenu: false,
                enableHiding: false,
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center"><button type="button"  class="btn btn-xs btn-default"  ng-click="grid.appScope.getLedgerDetailsTbScreen(row,\'trialbalance\',\'IE\')" uib-tooltip="View Ledger details" tooltip-append-to-body="true" tooltip-placement="bottom" ><i class="fa fa-info-circle"></i></button></div>',
                width: 34,
                enableHiding: false
            }
        ]

    };


    $scope.trialBalanceDetailsList = {
        enableColumnResizing: true,
        enableFiltering: false,
        enableSorting: false,
        enableGridMenu: true,
        showGridFooter: true,
        showColumnFooter: true,
        fastWatch: true,
        multiSelect: true,
        exporterMenuPdf: false,
        headerTemplate: 'components/Trialbalance/views/header-template.html',
        category: [{ name: 'Ledger Name', visible: true, width: '180' }, { name: 'Opening Balance', visible: true, width: '200' }, { name: 'Closing Balance', visible: true, width: '200' }],


        onRegisterApi: function(gridApi) {
            $scope.gridApi = gridApi;

        },

        columnDefs: [
            { name: '  ', category: 'Ledger Name', field: 'strAccountHeadName', enableColumnMenu: false, enableHiding: false },
            {
                name: 'Debit ',
                category: 'Opening Balance',
                field: 'drOpnBal',
                enableHiding: false,
                enableFiltering: false,
                cellFilter: 'numberOrNull',
                width: '150',
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right"> {{row.entity[col.field] | numberOrNull}}</div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">   {{col.getAggregationValue()| number:2}}</div>',
                enableColumnMenu: false
            },
            {
                name: 'Credit ',
                category: 'Opening Balance',
                field: 'crOpnBal',
                enableFiltering: false,
                enableHiding: false,
                cellFilter: 'numberOrNull',
                width: '150',
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right"> {{row.entity[col.field] | numberOrNull}}</div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">    {{col.getAggregationValue()| number:2}}</div>',
                enableColumnMenu: false
            },
            {
                name: 'Debit',
                category: 'Closing Balance',
                field: 'drClsBal',
                enableHiding: false,
                enableColumnMenu: false,
                enableHiding: false,
                cellFilter: 'numberOrNull',
                width: '150',
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs "   ng-click="grid.appScope.getLedgerDetailsTbScreen(row)" "  uib-tooltip="View details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a></div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">   {{col.getAggregationValue()| number:2}}</div>'
            },
            {
                name: 'Credit',
                category: 'Closing Balance',
                field: 'crClsBal',
                enableHiding: false,
                enableColumnMenu: false,
                enableHiding: false,
                cellFilter: 'numberOrNull',
                width: '150',
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs "   ng-click="grid.appScope.getLedgerDetailsTbScreen(row)" "  uib-tooltip="View details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a></div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">   {{col.getAggregationValue()| number:2}}</div>'
            },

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

        onRegisterApi: function(gridApi) {
            $scope.gridApi = gridApi;
        },

        exporterFieldCallback: function(grid, row, col, value) {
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
            { name: 'Note', field: 'description', visible:false},
            {
                name: 'debit (â‚¹)',
                field: 'debitAmt',
                width: 110,
                cellTemplate: '<div class="ui-grid-cell-contents" ><span ng-if="row.entity.debitAmt == null ">0</span><span ng-if="row.entity.debitAmt !==\'0\'">{{row.entity.debitAmt}}</span></div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:left">  {{col.getAggregationValue()| number:2}}</div>',
            },
            {
                name: 'credit (â‚¹)',
                field: 'creditAmt',
                width: 110,
                cellTemplate: '<div class="ui-grid-cell-contents" ><span ng-if="row.entity.creditAmt == null ">0</span><span ng-if="row.entity.creditAmt !==\'0\'">{{row.entity.creditAmt}}</span></div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:left">  {{col.getAggregationValue()| number:2}}</div>',
            },
            { name: 'balance (â‚¹)', field: 'balance', width: 130, width: 80, visible: false },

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

        onRegisterApi: function(gridApi) {
            $scope.gridApi = gridApi;
        },

        exporterFieldCallback: function(grid, row, col, value) {
            return grid.getCellDisplayValue(row, col);
        },


        columnDefs: [
            { name: 'from_date', field: 'from_date', cellFilter: "date:'dd-MMM-yy'" },
            { name: 'to_date', field: 'to_date', cellFilter: "date:'dd-MMM-yy'" },
            // { name: 'debit (â‚¹)', field: 'debit_amount' },
            // { name: 'credit (â‚¹)', field: 'credit_amount' },
            {
                name: 'debit (â‚¹)',
                field: 'debit_amount',
                width: 110,
                cellTemplate: '<div class="ui-grid-cell-contents" ><span ng-if="row.entity.debit_amount == null ">0</span><span ng-if="row.entity.debit_amount !==\'0\'">{{row.entity.debit_amount}}</span></div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:left">  {{col.getAggregationValue()| number:2}}</div>',
            },
            {
                name: 'credit (â‚¹)',
                field: 'credit_amount',
                width: 110,
                cellTemplate: '<div class="ui-grid-cell-contents" ><span ng-if="row.entity.credit_amount == null ">0</span><span ng-if="row.entity.credit_amount !==\'0\'">{{row.entity.credit_amount}}</span></div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:left">  {{col.getAggregationValue()| number:2}}</div>',
            },
            { name: 'Transaction count', field: 'transaction_count' },


        ]
    };


    //Profit Loss report	
    $scope.IncomeStandardList = {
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
                name: 'Account name',
                field: 'groupName',
                enableColumnMenu: false,
                enableHiding: false,
            },
            { name: 'id', field: 'id', enableColumnMenu: false, visible: false, enableHiding: false },
            { name: 'groupID', field: 'groupID', enableColumnMenu: false, visible: false, enableHiding: false },
             {
                name: 'Debit', field: 'debitBalance', width: '200', enableColumnMenu: false, headerCellClass: 'text-right',
                cellTemplate: '<div class="ui-grid-cell-contents "  style="text-align:right"><a ng-click="grid.appScope.showSummaryGroupByScreen(row)">{{row.entity[col.field] | numberOrNull}}</a></div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                 visible: false,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{grid.appScope.currencyValue}} {{col.getAggregationValue()| number:2}}</div>'
            },
            {
                name: 'Credit', field: 'creditBalance', width: '200', enableColumnMenu: false, headerCellClass: 'text-right',
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right"><a ng-click="grid.appScope.showSummaryGroupByScreen(row)">{{row.entity[col.field] | numberOrNull}}</a></div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                visible: false,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{grid.appScope.currencyValue}} {{col.getAggregationValue()| number:2}}</div>'
            },
            {
                name: 'Total', field: 'totalAmount', width: '200', enableColumnMenu: false, headerCellClass: 'text-right',
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right"><a ng-click="grid.appScope.showSummaryGroupByScreen(row)">{{row.entity[col.field] | numberOrNull}}</a></div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{grid.appScope.currencyValue}} {{col.getAggregationValue()| number:2}}</div>'
            }
		,
            {
                name: 'Percentage', field: 'budgetPercent', width: '400', enableColumnMenu: false, headerCellClass: 'text-right',
		        visible: true,
                //cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">{{row.entity[col.field]}}%</div>',
 		cellTemplate: `
                        <div class="ui-grid-cell-contents" style="text-align:center">
                            <div class="progress" style="height: 20px;">
                                <div class="progress-bar progress-bar-striped" 
                                     role="progressbar" 
                                     aria-valuenow="{{row.entity.budgetPercent}}" 
                                     aria-valuemin="0" 
                                     aria-valuemax="100" 
                                     ng-class="bg-primary"
                                     style="width: {{row.entity.budgetPercent}}%;color: black;">
                                    {{row.entity.budgetPercent}}%
                                </div>
                            </div>
                        </div>`,
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">Total- 100 %</div>'

           }
        ]
    };

 //Profit Loss report	
    $scope.ModalIncomeStandardList = {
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
                name: 'Group Name',
                field: 'strAccountPrimaryHead',
                enableColumnMenu: false,
                enableHiding: false,
            },

            {
                name: 'Ledger name',
                field: 'ledgerName',
                enableColumnMenu: false,
                enableHiding: false,
            },
            { name: 'id', field: 'id', enableColumnMenu: false, visible: false, enableHiding: false },
            { name: 'groupID', field: 'groupID', enableColumnMenu: false, visible: false, enableHiding: false },
             {
                name: 'Debit', field: 'drClsBal', width: '200', enableColumnMenu: false, headerCellClass: 'text-right',
                cellTemplate: '<div class="ui-grid-cell-contents "  style="text-align:right"><a ng-click="grid.appScope.getLedgerDetailsTbScreen (row)">{{row.entity[col.field] | numberOrNull}}</a></div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                 visible: false,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{grid.appScope.currencyValue}} {{col.getAggregationValue()| number:2}}</div>'
            },
            {
                name: 'Credit', field: 'crClsBal', width: '200', enableColumnMenu: false, headerCellClass: 'text-right',
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right"><a ng-click="grid.appScope.getLedgerDetailsTbScreen (row)">{{row.entity[col.field] | numberOrNull}}</a></div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                visible: false,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{grid.appScope.currencyValue}} {{col.getAggregationValue()| number:2}}</div>'
            },
            {
                name: 'Total', field: 'closingBalance', width: '200', enableColumnMenu: false, headerCellClass: 'text-right',
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right"><a ng-click="grid.appScope.getLedgerDetailsTbScreen (row)">{{row.entity[col.field] | numberOrNull}}</a></div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{grid.appScope.currencyValue}} {{col.getAggregationValue()| number:2}}</div>'
            },
            {
                name: 'Percentage', field: 'percentage', width: '200', enableColumnMenu: false, headerCellClass: 'text-right',
		        visible: true,
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">{{row.entity[col.field]}}%</div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">Total- 100 %</div>'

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
 {
                name: 'Group Name', field: 'categoryName',width: '300', enableColumnMenu: false,
                visible: false,
            },            {
                name: 'Ledger name',
                field: 'ledgerName',
                enableColumnMenu: false,
                enableHiding: false,
                // cellTemplate: '<div class="ui-grid-cell-contents" style="font-weight: bold;" ><span ng-if="row.entity.categoryName == "Total" >{{row.entity.categoryName}}</span></div>',
            },
            { name: 'id', field: 'id', enableColumnMenu: false, visible: false, enableHiding: false },
            { name: 'ledgerID', field: 'ledgerID', enableColumnMenu: false, visible: false, enableHiding: false },
              {
                name: 'Debit', field: 'debitBalance', width: '200', enableColumnMenu: false, headerCellClass: 'text-right',
                cellTemplate: '<div class="ui-grid-cell-contents "  style="text-align:right"><a ng-click="grid.appScope.getLedgerDetailsTbScreen(row)">{{row.entity[col.field] | numberOrNull}}</a></div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                 visible: false,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{grid.appScope.currencyValue}} {{col.getAggregationValue()| number:2}}</div>'
            },
            {
                name: 'Credit', field: 'creditBalance', width: '200', enableColumnMenu: false, headerCellClass: 'text-right',
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right"><a ng-click="grid.appScope.getLedgerDetailsTbScreen(row)">{{row.entity[col.field] | numberOrNull}}</a></div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                visible: false,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{grid.appScope.currencyValue}} {{col.getAggregationValue()| number:2}}</div>'
            },
            {
                name: 'Total', field: 'totalAmount', width: '200', enableColumnMenu: false, headerCellClass: 'text-right',
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right"><a ng-click="grid.appScope.getLedgerDetailsTbScreen(row)">{{row.entity[col.field] | numberOrNull}}</a></div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{grid.appScope.currencyValue}} {{col.getAggregationValue()| number:2}}</div>'
            },
           {
                name: 'Percentage', field: 'budgetPercent', width: '400', enableColumnMenu: false, headerCellClass: 'text-right',
		        visible: true,
                //cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">{{row.entity[col.field]}}%</div>',
		cellTemplate: `
                        <div class="ui-grid-cell-contents" style="text-align:center">
                            <div class="progress" style="height: 20px;">
                                <div class="progress-bar progress-bar-striped" 
                                     role="progressbar" 
                                     aria-valuenow="{{row.entity.budgetPercent}}" 
                                     aria-valuemin="0" 
                                     aria-valuemax="100" 
                                     ng-class="bg-primary"
                                     style="width: {{row.entity.budgetPercent}}%;color: black;">
                                    {{row.entity.budgetPercent}}%
                                </div>
                            </div>
                        </div>`,

                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">Total- 100 %</div>'

           }
        ]
    };
    //Profit Loss report	
    $scope.ExpenseLedgerReportList = {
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
             {
                name: 'Group Name', field: 'categoryName',width: '300', enableColumnMenu: false,
                visible: false,
            },
            {
                name: 'Group Account',
                field: 'groupName',
                enableColumnMenu: false,
                enableHiding: false,
                 width: '300'
                // cellTemplate: '<div class="ui-grid-cell-contents" style="font-weight: bold;" ><span ng-if="row.entity.categoryName == "Total" >{{row.entity.categoryName}}</span></div>',
            },
            {
                name: 'Account',
                field: 'ledgerName',
                enableColumnMenu: false,
                enableHiding: false,
                // cellTemplate: '<div class="ui-grid-cell-contents" style="font-weight: bold;" ><span ng-if="row.entity.categoryName == "Total" >{{row.entity.categoryName}}</span></div>',
            },
            // { name: 'id', field: 'id', enableColumnMenu: false, visible: false, enableHiding: false },
            // { name: 'ledgerID', field: 'ledgerID', enableColumnMenu: false, visible: false, enableHiding: false },
              {
                name: 'Debit', field: 'debitBalance', width: '200', enableColumnMenu: false, headerCellClass: 'text-right',
                cellTemplate: '<div class="ui-grid-cell-contents "  style="text-align:right"><a ng-click="grid.appScope.getLedgerDetailsTbScreen(row)">{{row.entity[col.field] | numberOrNull}}</a></div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                 visible: false,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{grid.appScope.currencyValue}} {{col.getAggregationValue()| number:2}}</div>'
            },
            {
                name: 'Credit', field: 'creditBalance', width: '200', enableColumnMenu: false, headerCellClass: 'text-right',
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right"><a ng-click="grid.appScope.getLedgerDetailsTbScreen(row)">{{row.entity[col.field] | numberOrNull}}</a></div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                visible: false,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{grid.appScope.currencyValue}} {{col.getAggregationValue()| number:2}}</div>'
            },
            {
                name: 'Amount', field: 'totalAmount', width: '200', enableColumnMenu: false, headerCellClass: 'text-right',
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right"><a ng-click="grid.appScope.getLedgerDetailsTbScreen(row)">{{row.entity[col.field] | numberOrNull}}</a></div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{grid.appScope.currencyValue}} {{col.getAggregationValue()| number:2}}</div>'
            },
 {
                name: 'Percentage', field: 'budgetPercent', width: '200', enableColumnMenu: false, headerCellClass: 'text-right',
		        visible: true,
                //cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">{{row.entity[col.field]}}%</div>',
		cellTemplate: `
                        <div class="ui-grid-cell-contents" style="text-align:center">
                            <div class="progress" style="height: 20px;">
                                <div class="progress-bar progress-bar-striped" 
                                     role="progressbar" 
                                     aria-valuenow="{{row.entity.budgetPercent}}" 
                                     aria-valuemin="0" 
                                     aria-valuemax="100" 
                                     ng-class="{
                                         'bg-success': row.entity.budgetPercent >= 70, 
                                         'bg-warning': row.entity.budgetPercent > 40 && row.entity.budgetPercent < 70, 
                                         'bg-danger': row.entity.project_completion >= 10 && row.entity.budgetPercent <= 40
                                     }"
                                     style="width: {{row.entity.budgetPercent}}%;color: black;">
                                    {{row.entity.budgetPercent}}%
                                </div>
                            </div>
                        </div>`,
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">Total- 100 %</div>'

           }

        ]
    };

     //------------------------------Function Start-----------------------------------------//
    function rowTreeTemplate() {

        return '<div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name"' +
            'class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }" ui-grid-cell>' +
            '</div>' ;
    };






    //--------------------------Modal Start------------------------------------//


    //Show category details
    $scope.showTrialBalanceDetailsScreen = function(row, screenType) {
        console.log(row);
        $scope.categoryName = row.entity.categoryName;
        $scope.rptFromDate = $rootScope.tbFromDate;
        $scope.rptToDate = $rootScope.tbToDate;
        $scope.groupID = row.entity.accountGroupID == undefined ? row.entity.groupID : row.entity.accountGroupID;
        $scope.modalInstance = $uibModal.open({
            size: 'lg',
            backdrop: 'static',
            templateUrl: 'components/Trialbalance/views/modal-tb-category-details.html',
            scope: $scope

        });

    }


 //Show Summary Modal
    $scope.showSummaryGroupByScreen = function(row) {
        console.log(row);
        $scope.categoryName = row.entity.categoryName;
        $scope.rptFromDate = $rootScope.tbFromDate;
        $scope.rptToDate = $rootScope.tbToDate;
        $scope.groupID = row.entity.accountGroupID == undefined ? row.entity.groupID : row.entity.accountGroupID;
        $scope.modalInstance = $uibModal.open({
            size: 'lg',
            backdrop: 'static',
            templateUrl: 'components/Trialbalance/views/modal-GroupSummary.html',
            scope: $scope

        });

    }

    $scope.getLedgerDetailsTbScreen = function(row, screen) {
            console.log(row);
            $scope.groupName = row.entity.groupName;
            $scope.rptFromDate = $rootScope.tbFromDate;
            $scope.rptToDate = $rootScope.tbToDate;
            $scope.categoryName = row.entity.categoryName;
            $scope.CaLedgerName = row.entity.ledgerName;
            $scope.LedgerID = row.entity.ledgerID;
            $scope.LedgerModalInstance = $uibModal.open({
                size: 'lg',
                backdrop: 'static',
                templateUrl: 'components/Trialbalance/views/modal-view-ledger.html',
                scope: $scope

            });

        }
        //--------------------------Modal End------------------------------------//
        //Get Trial Balance
    $scope.getTrialBalance = function(start, end) {
        $scope.message = '';
        $scope.trialBalanceList.data = [];
        $scope.loaderMessage = 'Fetching trial balance report ....';
        $scope.promise = null;
        var fromDate = start.format("YYYY-MM-DD");
        var toDate = end.format("YYYY-MM-DD");
        $rootScope.tbFromDate = fromDate;
        $rootScope.tbToDate = toDate;
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var data = { fromDate: fromDate, toDate: toDate };
        $scope.promise = TrailBalanceService.getTrialBalanceList(data, config)
            .success(function(data, status, headers, config) {
                console.log(data.data);
                $scope.trialBalanceList.data = data.data;
                $rootScope.loading = false;
            }).error(function(data, status) {
                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, data.statusCode, data.message);
            });
    };


    $scope.InitTrialBalanceByType = function(start, end) {

        // $scope.getTrialBalanceByLedger(start, end);
        $scope.TrailBalanceTab = { selectedIndex: 1 };
        $scope.getTrialBalanceByGroup(start, end);
    }


        //Get Trial Balance By Ledger
    $scope.getTrialBalanceByLedger = function(start, end) {
        $scope.message = '';
        $scope.trialBalanceList.data = [];
        $scope.loaderMessage = 'Fetching trial balance report ....';
        $scope.promise = null;
        var fromDate = start.format("YYYY-MM-DD");
        var toDate = end.format("YYYY-MM-DD");
        $rootScope.tbFromDate = fromDate;
        $rootScope.tbToDate = toDate;
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var data = { fromDate: fromDate, uptoDate: toDate,rpType: 'L'};
        $scope.promise = TrailBalanceService.getTrialBalanceByTypeApi(data, config)
            .success(function(data, status, headers, config) {
                console.log('<>:Ledger',data.data.accountHeadVO);
                $scope.trialBalanceListForLedger.data = data.data.accountHeadVO;
                $rootScope.loading = false;
            }).error(function(data, status) {
                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, data.statusCode, data.message);
            });
    };

    //Get Trial Balance By Group
    $scope.getTrialBalanceByGroup = function(start, end) {
        $scope.message = '';
        $scope.trialBalanceList.data = [];
        $scope.loaderMessage = 'Fetching trial balance report ....';
        $scope.promise = null;
        var fromDate = start.format("YYYY-MM-DD");
        var toDate = end.format("YYYY-MM-DD");
        $rootScope.tbFromDate = fromDate;
        $rootScope.tbToDate = toDate;
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var data = { fromDate: fromDate, uptoDate: toDate,rpType: 'G' };
        $scope.promise = TrailBalanceService.getTrialBalanceByTypeApi(data, config)
            .success(function(data, status, headers, config) {
                console.log('<>:Group',data.data.accountHeadVO);
                $scope.trialBalanceListForGroup.data = data.data.accountHeadVO;
                $rootScope.loading = false;
            }).error(function(data, status) {
                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, data.statusCode, data.message);
            });
    };

    
    $scope.getTrialBalanceDetails = function(start, end, groupID) {
        console.log(start, end, groupID);
        $scope.message = '';
        $scope.trialBalanceDetailsList.data = [];
        $scope.loaderMessage = 'Fetching trial balance report ....';
        $scope.promise = null;
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var data = { fromDate: start, toDate: end, groupID: groupID };

        $scope.promise = TrailBalanceService.getTrialBalanceDetail(data, config)
            .success(function(data, status, headers, config) {
                console.log(data.data);
                $scope.trialBalanceDetailsList.data = data.data;
                $scope.ModalIncomeStandardList.data = data.data;

                $rootScope.loading = false;

            }).error(function(data, status) {
                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, data.statusCode, data.message);
            });

    };

    $scope.getStatement = function(ledgerID, fromDate, toDate) {
        console.log(fromDate);
        console.log(toDate);

        $scope.message = '';
        $scope.loaderMessage = 'Fetching Details....';
        $scope.promise = null;
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var requestData = { ledgerID: ledgerID, fromDate: fromDate, toDate: toDate };
        console.log(requestData)
        $scope.promise = TrailBalanceService.getStatementApi(requestData, config)
            .success(function(responseData, status, headers, config) {
                console.log(responseData);
                $scope.ledgerDetailList.data = responseData.data.transactionList;
                console.log($scope.ledgerDetailList.data);
                $scope.ledgerDetail = responseData.data;
                console.log($scope.ledgerDetail);
                $rootScope.loading = false;
            }).error(function(responseData, status) {
                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, responseData.statusCode, responseData.message);
            });
    };


    $scope.getSummary = function(ledgerID, fromDate, toDate) {
        console.log(fromDate);
        console.log(toDate);
      //  $scope.monthSummaryList.data = [];
        $scope.message = '';
        $scope.loaderMessage = 'Fetching Details....';
        $scope.promise = null;
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var requestData = { ledgerID: ledgerID, fromDate: fromDate, toDate: toDate };
        console.log(requestData)
        $scope.promise = TrailBalanceService.getSummaryApi(requestData, config)
            .success(function(responseData, status, headers, config) {
                console.log(responseData);
                $scope.monthSummaryList.data = responseData.data;
                console.log($scope.monthSummaryList.data);
                $rootScope.loading = false;
            }).error(function(responseData, status) {
                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, responseData.statusCode, responseData.message);
            });
    }





    $scope.InitIncomeReport = function (start, end) {

        // $scope.getTrialBalanceByLedger(start, end);
        $scope.TrailBalanceTab = { selectedIndex: 1 };
        $scope.getIncomeReportByGroup(start, end);
    }
    $scope.InitExpenseReport = function (start, end) {

        // $scope.getTrialBalanceByLedger(start, end);
        $scope.TrailBalanceTab = { selectedIndex: 1 };
        $scope.getExpenseReportByGroup(start, end);
    }

   function handleTotalAmountOfReports(data){
        var value = 0;
       for(let i= 0;i<data.length;i++){
            value = value + data[i].totalAmount;
       }
        return value;
    }

    //income Report Details
    $scope.getIncomeReportByLedger = function (start, end, Type) {
        console.log('Type', Type);
        $scope.message = '';
        $scope.trialBalanceList.data = [];
        $scope.loaderMessage = 'Fetching report ....';
        $scope.promise = null;
        var fromDate = start.format("YYYY-MM-DD");
        var toDate = end.format("YYYY-MM-DD");
        $rootScope.tbFromDate = fromDate;
        $rootScope.tbToDate = toDate;
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var data = { rootID: 1, fromDate: fromDate, toDate: toDate, reportType: 'L' };
        $scope.promise = TrailBalanceService.getIncomeExpenseReportByTypeApi(data, config)
            .success(function (data, status, headers, config) {
                console.log('<>:Ledger', data.data);
                // $scope.trialBalanceListForLedger.data = data.data;
                $scope.IncomeStandardLedgerList.data = data.data;
 		var handleIncomeLedgerTotalAmount = handleTotalAmountOfReports(data.data);
                $scope.IncomeReportByLedgerTotal = handleIncomeLedgerTotalAmount;
                $rootScope.loading = false;
            }).error(function (data, status) {
                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, data.statusCode, data.message);
            });
    };
    //income Report Details
    $scope.getIncomeReportByGroup = function (start, end) {
        $scope.message = '';
        $scope.trialBalanceListForGroup.data = [];
        $scope.loaderMessage = 'Fetching report  ....';
        $scope.promise = null;
        var fromDate = start.format("YYYY-MM-DD");
        var toDate = end.format("YYYY-MM-DD");
        $rootScope.tbFromDate = fromDate;
        $rootScope.tbToDate = toDate;
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var data = { rootID: 1, fromDate: fromDate, toDate: toDate, reportType: 'G' };
        $scope.promise = TrailBalanceService.getIncomeExpenseReportByTypeApi(data, config)
            .success(function (data, status, headers, config) {
                console.log('<>:Ledger', data.data);
                //$scope.trialBalanceListForGroup.data = data.data;
                $scope.IncomeStandardList.data = data.data;
 		var handleIncomeGroupTotalAmount = handleTotalAmountOfReports(data.data);
                $scope.IncomeReportByLedgerTotal = handleIncomeGroupTotalAmount;
                $rootScope.loading = false;
            }).error(function (data, status) {
                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, data.statusCode, data.message);
            });
    };
    //Expense Report Details

    $scope.getExpenseReportByGroup = function (start, end) {
        $scope.message = '';
        $scope.trialBalanceListForGroup.data = [];
        $scope.loaderMessage = 'Fetching report  ....';
        $scope.promise = null;
        var fromDate = start.format("YYYY-MM-DD");
        var toDate = end.format("YYYY-MM-DD");
        $rootScope.tbFromDate = fromDate;
        $rootScope.tbToDate = toDate;
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var data = { rootID: 2, fromDate: fromDate, toDate: toDate, reportType: 'G' };
        $scope.promise = TrailBalanceService.getIncomeExpenseReportByTypeApi(data, config)
            .success(function (data, status, headers, config) {
                console.log('<>:Group', data.data);
              //  $scope.trialBalanceListForGroup.data = data.data;
              $scope.IncomeStandardList.data = data.data;
var handleExpenseGroupTotalAmount = handleTotalAmountOfReports(data.data);
                $scope.IncomeReportByLedgerTotal = handleExpenseGroupTotalAmount;
                $rootScope.loading = false;
            }).error(function (data, status) {
                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, data.statusCode, data.message);
            });
    };

    //Expense Report Details

    $scope.getExpenseReportByLedger = function (start, end) {
        $scope.message = '';
        $scope.trialBalanceListForLedger.data = [];
        $scope.loaderMessage = 'Fetching report ....';
        $scope.promise = null;
        var fromDate = start.format("YYYY-MM-DD");
        var toDate = end.format("YYYY-MM-DD");
        $rootScope.tbFromDate = fromDate;
        $rootScope.tbToDate = toDate;
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var data = { rootID: 2, fromDate: fromDate, toDate: toDate, reportType: 'L' };
        $scope.promise = TrailBalanceService.getIncomeExpenseReportByTypeApi(data, config)
            .success(function (data, status, headers, config) {
                console.log('<>:Expense Report By Ledger', data.data);
                $scope.ExpenseLedgerReportList.data = data.data;
 		var handleExpenseLedgerTotalAmount = handleTotalAmountOfReports(data.data);
                $scope.IncomeReportByLedgerTotal = handleExpenseLedgerTotalAmount;

              //  $scope.trialBalanceListForLedger.data = data.data;
                $rootScope.loading = false;
            }).error(function (data, status) {
                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, data.statusCode, data.message);
            });
    };


    
$scope.PrintBalanceSheetReport = function(fromDate,uptoDate,rpType){
    $scope.loaderMessage = 'Getting your Report....';
    $scope.promise = null;
    var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
    var data = {fromDate:fromDate.format("YYYY-MM-DD") ,uptoDate:uptoDate.format("YYYY-MM-DD"),rpType:rpType,subType:'TB'};
    console.log(data);
            $scope.promise = TrailBalanceService.getDownloadBalanceSheetReportApi(data, config)
            .success(function (data, status, headers, config) {
            console.log(data);
            $scope.printToShareRegister(data.data);
        }).error(function (data, status) {
            $rootScope.errorResponseHandler(status, data.statusCode, data.message);
            $rootScope.loading = false;
        });
}


//-------------Print trialbalance report--------------------------//
$scope.PrintIncomeStatementReport = function(fromDate,uptoDate,rpType){
    $scope.loaderMessage = 'Getting your Report....';
    $scope.promise = null;
    var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
    var data = {fromDate:fromDate.format("YYYY-MM-DD") ,uptoDate:uptoDate.format("YYYY-MM-DD"),rpType:rpType,subType:'IR',rootID:1};
    console.log(data);
            $scope.promise = TrailBalanceService.getDownloadIncomeStatementReportApi(data, config)
            .success(function (data, status, headers, config) {
            console.log(data);
            $scope.printToShareRegister(data.data);
        }).error(function (data, status) {
            $rootScope.errorResponseHandler(status, data.statusCode, data.message);
            $rootScope.loading = false;
        });
}
 //-------------Print trialbalance report--------------------------//
$scope.PrintExpenseStatementReport = function(fromDate,uptoDate,rpType){
    $scope.loaderMessage = 'Getting your Report....';
    $scope.promise = null;
    var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
    var data = {fromDate:fromDate.format("YYYY-MM-DD") ,uptoDate:uptoDate.format("YYYY-MM-DD"),rpType:rpType,subType:'ER',rootID:2};
    console.log(data);
            $scope.promise = TrailBalanceService.getDownloadExpenseStatementReportApi(data, config)
            .success(function (data, status, headers, config) {
            console.log(data);
            $scope.printToShareRegister(data.data);
        }).error(function (data, status) {
            $rootScope.errorResponseHandler(status, data.statusCode, data.message);
            $rootScope.loading = false;
        });
}
$scope.printToShareRegister = function(data) {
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



//AI GENERATED REPORT
$scope.getAIScreen = function(rootID,fromDate,toDate,screenType) {

    console.log(rootID,fromDate,toDate);
    $scope.screenType = screenType;
    $scope.ReportFromDate = fromDate.format("YYYY-MM-DD") ;
    $scope.ReportToDate = toDate.format("YYYY-MM-DD") ;

    if(rootID == 1){
        //$scope.prompt = 'Analyze the Income statement provide key insights and recommendations for further growth';
        $scope.prompt = "Analyze the Income Statement, provide key insights and recommendations for further growth";

    }else{
        $scope.prompt = "Analyze the Expense Statement, provide key insights and recommendations for further growth. ";
    }
    //analysis the given income statement provide insight and areas of improvement give the response in HTML format
   $scope.GetAIGeneratedReport(rootID,fromDate,toDate,$scope.prompt);

    $scope.AIDetailsModal = $uibModal.open({
        size:'m', 
        backdrop: 'static', 
        templateUrl: 'components/Trialbalance/views/AI-Modal.html',
        scope:$scope
        });
  }


//AI GENERATED REPORT
$scope.getAITrialBalanceScreen = function(fromDate,toDate,screenType) {

    console.log(fromDate,toDate);
    $scope.ReportFromDate = fromDate.format("YYYY-MM-DD") ;
    $scope.ReportToDate = toDate.format("YYYY-MM-DD") ;
    $scope.screenType = screenType;
    $scope.prompt = "Provide key ratios and areas of improvement from the trial balance.";

    //analysis the given income statement provide insight and areas of improvement give the response in HTML format
   $scope.GetAIGeneratedBalanceSheetReport(fromDate,toDate,$scope.prompt);

    $scope.AIDetailsModal = $uibModal.open({
        size:'m', 
        backdrop: 'static', 
        templateUrl: 'components/Trialbalance/views/AI-Modal.html',
        scope:$scope
        });
  }

  $scope.cancelAIDetailsModal = function(){
    $scope.AIDetailsModal.close('cancelModal');
   };  


 $scope.isLoading = false;
   $scope.AIGeneratedReport = '';

   $scope.GetAIGeneratedReport = function (rootID,fromDate,toDate,prompt) {
   // $scope.loaderMessage = 'Generating Statement Analysis';
   $scope.AIGeneratedReport = '';
   $scope.isLoading = true;  // Show loader when the report is being generated

    $scope.promise = null;
    var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
    var data = {rootID:rootID,fromDate:fromDate.format("YYYY-MM-DD") ,toDate:toDate.format("YYYY-MM-DD"),reportType:'G',prompt: prompt + "Amount Provided is in INR.Response should be in professional HTML Layout that can be easily understood by non-accounting person. Highlight potential issues in Red.Do not wrap the response inside ```html or other markdown formats."
};
    console.log(data);
    $scope.promise = TrailBalanceService.GetAIReport(data, config)
        .success(function (response, status, headers, config) {
            console.log('Inside Success api call');
            $scope.AIGeneratedReport = $sce.trustAsHtml(response.data);
            console.log('here is data',$scope.AIGeneratedReport);
            $scope.isLoading = false;
        }).error(function (data, status) {
            $rootScope.errorResponseHandler(status, data.status, data.message);
            $rootScope.loading = false;
        });
}


   $scope.GetAIGeneratedBalanceSheetReport = function (fromDate,toDate,prompt) {
   // $scope.loaderMessage = 'Generating Statement Analysis';
   $scope.AIGeneratedReport = '';
   $scope.isLoading = true;  // Show loader when the report is being generated

    $scope.promise = null;
    var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
    var data = {fromDate:fromDate.format("YYYY-MM-DD") ,toDate:toDate.format("YYYY-MM-DD"),reportType:'G',prompt: prompt + "Amount Provided is in INR.Response should be in professional HTML Layout that can be easily understood by non-accounting person. Highlight potential issues in Red. Do not wrap the response inside ```html or other markdown formats."};
    console.log(data);
    $scope.promise = TrailBalanceService.GetAITrialBalanceSheetReport(data, config)
        .success(function (response, status, headers, config) {
            console.log('Inside Success api call');
            $scope.AIGeneratedReport = $sce.trustAsHtml(response.data);
            console.log('here is data',$scope.AIGeneratedReport);
            $scope.isLoading = false;
        }).error(function (data, status) {
            $rootScope.errorResponseHandler(status, data.status, data.message);
            $rootScope.loading = false;
        });
}


$scope.isEditing = false;





    $scope.ExportToExcel = async function (data, start, end) {

        try {
            const columns = [
                { header: "Primary Head", key: "strAccountPrimaryHead" },
                { header: "Category", key: "categoryName" },
                { header: "Group Name", key: "rootGroupName" },
                { header: "Name of the Ledger", key: "ledgerName" },
                { header: "Opening Bal Dr", key: "drOpnBal" },
                { header: "Opening Bal Cr", key: "crOpnBal" },
                { header: "Transactions Dr", key: "drTxBal" },
                { header: "Transactions Cr", key: "crTxBal" },
                { header: "Closing Bal Dr", key: "drClsBal" },
                { header: "Closing Bal Cr", key: "crClsBal" }
            ];

            if (!data || !data.length) {
                alert("No data available!");
                return;
            }

            const ExportedExcelName = `Trial Balance Summary ${start.format("YYYY")} - ${end.format("YYYY")}`;

            const workbook = new ExcelJS.Workbook();
            const sheet = workbook.addWorksheet(ExportedExcelName);

            // Define columns FIRST (creates header at row 1)
            sheet.columns = columns.map(c => ({
                header: c.header,
                key: c.key,
                width: 25
            }));

            // Push header down by 2 rows
            sheet.spliceRows(1, 0, [], []);

            const totalCols = columns.length;

            // Row 1 – Org Name
            sheet.mergeCells(1, 1, 1, totalCols);
            sheet.getCell("A1").value = $rootScope.orgName;
            sheet.getRow(1).height = 28;
            sheet.getCell("A1").font = { bold: true, size: 16 };
            sheet.getCell("A1").alignment = { horizontal: "center", vertical: "middle" };

            // Row 2 – Trial Balance
            sheet.mergeCells(2, 1, 2, totalCols);
            sheet.getCell("A2").value = `Trial Balance Summary ${start.format("YYYY")} - ${end.format("YYYY")}`;
            sheet.getRow(2).height = 22;
            sheet.getCell("A2").font = { bold: true, size: 13 };
            sheet.getCell("A2").alignment = { horizontal: "center", vertical: "middle" };

            // Insert data rows
            data.forEach(r => {
                sheet.addRow(columns.map(c => r[c.key] ?? ""));
            });

            // Add totals row
            const totalRow = sheet.addRow(
                columns.map((c, i) => {
                    if (i === 0) return "Total";
                    const sum = data.reduce((acc, r) => {
                        const n = parseFloat(r[c.key]);
                        return acc + (isNaN(n) ? 0 : n);
                    }, 0);
                    return sum ? sum.toFixed(2) : "";
                })
            );

            // Style header (now on row 3)
            sheet.getRow(3).eachCell(cell => {
                cell.font = { bold: true, color: { argb: "FFFFFFFF" } };
                cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "0078FF" } };
                cell.alignment = { horizontal: "center" };
            });

            // Total row style
            totalRow.eachCell(cell => {
                cell.font = { bold: true };
                cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "DCE6F1" } };
            });

            // Zebra + borders
            sheet.eachRow((row, rowNum) => {
                if (rowNum <= 3 || rowNum === sheet.rowCount) return;

                const isEven = rowNum % 2 === 0;
                const bgColor = isEven ? "F2F2F2" : "FFFFFF";

                row.eachCell(cell => {
                    cell.fill = {
                        type: "pattern",
                        pattern: "solid",
                        fgColor: { argb: bgColor }
                    };

                    if (!isNaN(parseFloat(cell.value))) {
                        cell.alignment = { horizontal: "right" };
                        cell.numFmt = "#,##0.00";
                    }

                    cell.border = {
                        top: { style: "thin" },
                        left: { style: "thin" },
                        bottom: { style: "thin" },
                        right: { style: "thin" }
                    };
                });
            });

            const buffer = await workbook.xlsx.writeBuffer();
            const blob = new Blob([buffer], {
                type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
            });

            const link = document.createElement("a");
            link.href = URL.createObjectURL(blob);
            link.download = `${ExportedExcelName}.xlsx`;
            link.click();

        } catch (err) {
            console.error("Excel Export Error:", err);
            alert("Failed to export Excel!");
        }
    };

    $scope.ExportToDetailExcel = async function (data, start, end) {

        try {
            const columns = [
                { header: "Primary Head", key: "strAccountPrimaryHead" },
                { header: "Category", key: "categoryName" },
                { header: "Group Name", key: "rootGroupName" },
                { header: "Name of the Ledger", key: "ledgerName" },
                { header: "Opening Bal Dr", key: "drOpnBal" },
                { header: "Opening Bal Cr", key: "crOpnBal" },
                { header: "Transactions Dr", key: "drTxBal" },
                { header: "Transactions Cr", key: "crTxBal" },
                { header: "Closing Bal Dr", key: "drClsBal" },
                { header: "Closing Bal Cr", key: "crClsBal" }
            ];

            if (!data || !data.length) {
                alert("No data available!");
                return;
            }

            const ExportedExcelName = `Trial Balance Detail ${start.format("YYYY")} - ${end.format("YYYY")}`;

            const workbook = new ExcelJS.Workbook();
            const sheet = workbook.addWorksheet(ExportedExcelName);

            // Define columns FIRST
            sheet.columns = columns.map(c => ({
                header: c.header,
                key: c.key,
                width: 25
            }));

            // Push header down by 2 rows
            sheet.spliceRows(1, 0, [], []);

            const totalCols = columns.length;

            // Row 1 – Org Name
            sheet.mergeCells(1, 1, 1, totalCols);
            sheet.getCell("A1").value = $rootScope.orgName;
            sheet.getRow(1).height = 28;
            sheet.getCell("A1").font = { bold: true, size: 16 };
            sheet.getCell("A1").alignment = { horizontal: "center", vertical: "middle" };

            // Row 2 – Trial Balance
            sheet.mergeCells(2, 1, 2, totalCols);
            sheet.getCell("A2").value = `Trial Balance Detail ${start.format("YYYY")} - ${end.format("YYYY")}`;
            sheet.getRow(2).height = 22;
            sheet.getCell("A2").font = { bold: true, size: 13 };
            sheet.getCell("A2").alignment = { horizontal: "center", vertical: "middle" };

            // Insert data rows
            data.forEach(r => {
                sheet.addRow(columns.map(c => r[c.key] ?? ""));
            });

            const numericKeys = [
                "drOpnBal",
                "crOpnBal",
                "drTxBal",
                "crTxBal",
                "drClsBal",
                "crClsBal"
            ];

            const totalRow = sheet.addRow(
                columns.map((c, i) => {
                    if (i === 0) return "Total";

                    if (!numericKeys.includes(c.key)) {
                        return "";   // No totals for text columns
                    }

                    const sum = data.reduce((acc, r) => {
                        const n = parseFloat(r[c.key]);
                        return acc + (isNaN(n) ? 0 : n);
                    }, 0);

                    return sum ? sum.toFixed(2) : "";
                })
            );

            // Header styling (row 3)
            sheet.getRow(3).eachCell(cell => {
                cell.font = { bold: true, color: { argb: "FFFFFFFF" } };
                cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "0078FF" } };
                cell.alignment = { horizontal: "center" };
            });

            // Total row style
            totalRow.eachCell(cell => {
                cell.font = { bold: true };
                cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "DCE6F1" } };
            });

            // Zebra rows + borders
            sheet.eachRow((row, rowNum) => {
                if (rowNum <= 3 || rowNum === sheet.rowCount) return;

                const isEven = rowNum % 2 === 0;
                const bgColor = isEven ? "F2F2F2" : "FFFFFF";

                row.eachCell(cell => {

                    cell.fill = {
                        type: "pattern",
                        pattern: "solid",
                        fgColor: { argb: bgColor }
                    };

                    if (!isNaN(parseFloat(cell.value))) {
                        cell.alignment = { horizontal: "right" };
                        cell.numFmt = "#,##0.00";
                    }

                    cell.border = {
                        top: { style: "thin" },
                        left: { style: "thin" },
                        bottom: { style: "thin" },
                        right: { style: "thin" }
                    };
                });
            });

            const buffer = await workbook.xlsx.writeBuffer();
            const blob = new Blob([buffer], {
                type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
            });

            const link = document.createElement("a");
            link.href = URL.createObjectURL(blob);
            link.download = `${ExportedExcelName}.xlsx`;
            link.click();

        } catch (err) {
            console.error("Excel Export Error:", err);
            alert("Failed to export Excel!");
        }
    };


   $scope.ExportToIncomeExpenseCommonDetailExcel = async function (data, start, end, type) {

    try {
        const columns = [
            { header: "Account Name", key: "groupName" },
            { header: "Ledger Name", key: "ledgerName" },
            { header: "Total Amount", key: "totalAmount" },
            { header: "Percentage", key: "budgetPercent" }
        ];

        if (!data || !data.length) {
            alert("No data available!");
            return;
        }

        const ExportedExcelName = `${type} ${start.format("YYYY")} - ${end.format("YYYY")}`;

        const workbook = new ExcelJS.Workbook();
        const sheet = workbook.addWorksheet(ExportedExcelName);

        // Define columns FIRST
        sheet.columns = columns.map(c => ({
            header: c.header,
            key: c.key,
            width: 25
        }));

        // Push header down by 2 rows
        sheet.spliceRows(1, 0, [], []);

        const totalCols = columns.length;

        // Row 1 – Org Name
        sheet.mergeCells(1, 1, 1, totalCols);
        sheet.getCell("A1").value = $rootScope.orgName;
        sheet.getRow(1).height = 28;
        sheet.getCell("A1").font = { bold: true, size: 16 };
        sheet.getCell("A1").alignment = { horizontal: "center", vertical: "middle" };

        // Row 2 – Title
        sheet.mergeCells(2, 1, 2, totalCols);
        sheet.getCell("A2").value = `${type} ${start.format("YYYY")} - ${end.format("YYYY")}`;
        sheet.getRow(2).height = 22;
        sheet.getCell("A2").font = { bold: true, size: 13 };
        sheet.getCell("A2").alignment = { horizontal: "center", vertical: "middle" };

        // Insert data rows
        data.forEach(r => {
            sheet.addRow(columns.map(c => r[c.key] ?? ""));
        });

        // Totals (only for numeric columns)
        const numericKeys = ["totalAmount", "budgetPercent"];

        const totalRow = sheet.addRow(
            columns.map((c, i) => {
                if (i === 0) return "Total";
                if (!numericKeys.includes(c.key)) return "";

                const sum = data.reduce((acc, r) => {
                    const n = parseFloat(r[c.key]);
                    return acc + (isNaN(n) ? 0 : n);
                }, 0);

                return sum ? sum.toFixed(2) : "";
            })
        );

        // Header styling (row 3)
        sheet.getRow(3).eachCell(cell => {
            cell.font = { bold: true, color: { argb: "FFFFFFFF" } };
            cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "0078FF" } };
            cell.alignment = { horizontal: "center" };
        });

        // Total row style
        totalRow.eachCell(cell => {
            cell.font = { bold: true };
            cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "DCE6F1" } };
        });

        // Zebra + borders
        sheet.eachRow((row, rowNum) => {
            if (rowNum <= 3 || rowNum === sheet.rowCount) return;

            const isEven = rowNum % 2 === 0;
            const bgColor = isEven ? "F2F2F2" : "FFFFFF";

            row.eachCell(cell => {
                cell.fill = {
                    type: "pattern",
                    pattern: "solid",
                    fgColor: { argb: bgColor }
                };

                if (!isNaN(parseFloat(cell.value))) {
                    cell.alignment = { horizontal: "right" };
                    cell.numFmt = "#,##0.00";
                }

                cell.border = {
                    top: { style: "thin" },
                    left: { style: "thin" },
                    bottom: { style: "thin" },
                    right: { style: "thin" }
                };
            });
        });

        const buffer = await workbook.xlsx.writeBuffer();
        const blob = new Blob([buffer], {
            type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        });

        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = `${ExportedExcelName}.xlsx`;
        link.click();

    } catch (err) {
        console.error("Excel Export Error:", err);
        alert("Failed to export Excel!");
    }
};

    $scope.ExportToIncomeExpenseCommonSummaryExcel = async function (data, start, end, type) {

        try {
        const columns = [
            { header: "Account Name", key: "groupName" },
            { header: "Total Amount", key: "totalAmount" },
            { header: "Percentage", key: "budgetPercent" }
        ];

        if (!data || !data.length) {
            alert("No data available!");
            return;
        }

        const ExportedExcelName = `${type} ${start.format("YYYY")} - ${end.format("YYYY")}`;

        const workbook = new ExcelJS.Workbook();
        const sheet = workbook.addWorksheet(ExportedExcelName);

        // Define columns FIRST
        sheet.columns = columns.map(c => ({
            header: c.header,
            key: c.key,
            width: 25
        }));

        // Push header down by 2 rows
        sheet.spliceRows(1, 0, [], []);

        const totalCols = columns.length;

        // Row 1 – Org Name
        sheet.mergeCells(1, 1, 1, totalCols);
        sheet.getCell("A1").value = $rootScope.orgName;
        sheet.getRow(1).height = 28;
        sheet.getCell("A1").font = { bold: true, size: 16 };
        sheet.getCell("A1").alignment = { horizontal: "center", vertical: "middle" };

        // Row 2 – Title
        sheet.mergeCells(2, 1, 2, totalCols);
        sheet.getCell("A2").value = `${type} ${start.format("YYYY")} - ${end.format("YYYY")}`;
        sheet.getRow(2).height = 22;
        sheet.getCell("A2").font = { bold: true, size: 13 };
        sheet.getCell("A2").alignment = { horizontal: "center", vertical: "middle" };

        // Insert data rows
        data.forEach(r => {
            sheet.addRow(columns.map(c => r[c.key] ?? ""));
        });

        // Totals (only for numeric columns)
        const numericKeys = ["totalAmount", "budgetPercent"];

        const totalRow = sheet.addRow(
            columns.map((c, i) => {
                if (i === 0) return "Total";
                if (!numericKeys.includes(c.key)) return "";

                const sum = data.reduce((acc, r) => {
                    const n = parseFloat(r[c.key]);
                    return acc + (isNaN(n) ? 0 : n);
                }, 0);

                return sum ? sum.toFixed(2) : "";
            })
        );

        // Header styling (row 3)
        sheet.getRow(3).eachCell(cell => {
            cell.font = { bold: true, color: { argb: "FFFFFFFF" } };
            cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "0078FF" } };
            cell.alignment = { horizontal: "center" };
        });

        // Total row style
        totalRow.eachCell(cell => {
            cell.font = { bold: true };
            cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "DCE6F1" } };
        });

        // Zebra + borders
        sheet.eachRow((row, rowNum) => {
            if (rowNum <= 3 || rowNum === sheet.rowCount) return;

            const isEven = rowNum % 2 === 0;
            const bgColor = isEven ? "F2F2F2" : "FFFFFF";

            row.eachCell(cell => {
                cell.fill = {
                    type: "pattern",
                    pattern: "solid",
                    fgColor: { argb: bgColor }
                };

                if (!isNaN(parseFloat(cell.value))) {
                    cell.alignment = { horizontal: "right" };
                    cell.numFmt = "#,##0.00";
                }

                cell.border = {
                    top: { style: "thin" },
                    left: { style: "thin" },
                    bottom: { style: "thin" },
                    right: { style: "thin" }
                };
            });
        });

        const buffer = await workbook.xlsx.writeBuffer();
        const blob = new Blob([buffer], {
            type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        });

        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = `${ExportedExcelName}.xlsx`;
        link.click();

    } catch (err) {
        console.error("Excel Export Error:", err);
        alert("Failed to export Excel!");
    }
    };




});