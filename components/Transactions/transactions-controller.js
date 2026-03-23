var app = angular.module("transactions-controller", [])
app.controller('TransactionsController', function($rootScope, $scope, $q, $http, $timeout, $location, $routeParams, $cookies, uiGridConstants, $filter, $window, $uibModal, TransactionsService, AccountService, uiGridValidateService, ArrayService) {


    $scope.cancel = function() {
        $scope.modalInstance.close('cancelModal');
    };
    $scope.closeModal = function() {
        $scope.modalInstance.close('cancelModal');
    };
$scope.closeViewModal = function () {
        $scope.ViewmodalInstance.close('cancelModal');
    };


    $scope.open1 = function() {
        $scope.popup1.opened = true;
    };
    $scope.popup1 = {
        opened: false
    };

    /* Delete option list*/
    $rootScope.deleteTypeList = [
        { data: 'delete', label: 'Delete', statusID: '1' },
        { data: '#chqBnc', label: 'Cheque Bounce', statusID: '2' },
        { data: '#chqRtn', label: 'Cheque Return', statusID: '3' },
        { data: '#rejected', label: 'Rejected', statusID: '5' },
    ];
    $rootScope.ModaldeleteTypeList = [
        { data: 'delete', label: 'Delete', statusID: '1' },
        { data: '#chqBnc', label: 'Cheque Bounce', statusID: '2' },
        { data: '#chqRtn', label: 'Cheque Return', statusID: '3' },
        { data: '#notRcrd', label: 'Awaiting Approval', statusID: '4' },
        { data: '#rejected', label: 'Rejected', statusID: '5' },
        { data: '#accepted', label: 'Approved', statusID: '0' },
    ];

    /* Transaction types*/
    $rootScope.transactionTypeList = [
        { data: '1', label: 'Receipt' },
        { data: '2', label: 'Payment' },
        { data: '3', label: 'Contra' },
        { data: '4', label: 'Journal' },
        { data: '5', label: 'Sales' },
        { data: '6', label: 'Purchase' },
        { data: '7', label: 'Credit Note' },
        { data: '8', label: 'Debit Note' },

    ];

    $scope.dateRange = moment().range(
                        moment().startOf("month").startOf("day"),
                        moment().endOf("month").startOf("day")
                    );



    //----------------------------------Grid Start--------------------------------------------//
    /******************Memo Transactions **************/
    $scope.memoTransactionList = {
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

        columnDefs: [
            { name: 'ID', field: 'transactionID', width: '50', cellTemplate: '<div class="ui-grid-cell-contents" >{{row.entity[col.field]}}</div>', enableFiltering: false, enableCellEdit: false, visible: false },
            { name: 'Date', field: 'transactionDate', width: '100', cellFilter: 'date:"dd-MMM-yy"', enableFiltering: false },
            { name: 'Bank Date', field: 'bankDate', width: '100', cellFilter: 'date:"dd-MMM-yy"', enableFiltering: false, visible: false },
            {
                name: 'Particulars',
                field: 'ledgerName',
                enableColumnMenus: true,
                cellTemplate: '<div class="ui-grid-cell-contents"  ><div style="text-align:left;float:left" >{{row.entity[col.field]}}</div>  <div class="btn btn-xs btn-default " style="text-align:right;float:right"  uib-tooltip="{{row.entity.description|noteFilter:row.entity.creatorName:row.entity.updaterName}}" tooltip-append-to-body="true" tooltip-placement="right"  ><i class="fa fa-info"></i></div></div>'
            },
            { name: 'Opp. Ledger', field: 'displayNote', width: '150', visible: false },
            { name: 'Notes', field: 'description', width: '150', enableColumnMenus: true, visible: false },
            { name: 'Inv / Recpt No.', field: 'docID', width: '100', visible: false },
            { name: 'Type', field: 'transactionType', width: '100', visible: true },
            { name: 'Tx Mode', field: 'transactionMode', width: '100', visible: false },
            { name: 'Reference No.', field: 'refNumber', width: '110', visible: false },
            {
                name: 'Amount',
                field: 'amount',
                cellFilter: 'numberOrNull',
                width: '150',
                headerCellClass: 'text-right',
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">{{row.entity[col.field] | numberOrNull}}</div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{grid.appScope.currencyValue}} {{col.getAggregationValue()| number:2}}</div>'
            },
            {
                name: 'Debit',
                field: 'debitAmt',
                cellFilter: 'numberOrNull',
                width: '150',
                visible: false,
                headerCellClass: 'text-right',
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">{{row.entity[col.field] | numberOrNull}}</div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{grid.appScope.currencyValue}} {{col.getAggregationValue()| number:2}}</div>'
            },
            {
                name: 'Credit ',
                field: 'creditAmt',
                cellFilter: 'numberOrNull',
                width: '150',
                visible: false,
                headerCellClass: 'text-right',
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">{{row.entity[col.field] | numberOrNull}}</div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{grid.appScope.currencyValue}} {{col.getAggregationValue()| number:2}}</div>'
            },

            { name: 'creatorName', field: 'creatorName', width: '110', visible: false },
            { name: 'updaterName', field: 'updaterName', width: '110', visible: false },

// {
            //     field: '   ',
            //     name: '   ',
            //     cellTemplate: ' <div class="btn-group" uib-dropdown dropdown-append-to-body is-open="status.isopen3">' +
            //         '<button  uib-dropdown-toggle class="sm-btn btn-secondary dropdown-toggle" type="button"> Action <span class="caret"></span></button>' +
            //         '<ul class="dropleft-menu dropdown-menu-right" uib-dropdown-menu role="menu">' +
            //         '<li role="menuitem"><a href="" ng-click="grid.appScope.getViewTransactionModal(row)"><i class="fa fa-eye mr-10"></i>View Transaction</a></li>' +
            //         '<li role="menuitem"><a href="" ng-click="grid.appScope.getUpdateTransactionModal(row)"><i class="fa fa-edit mr-10"></i>Update Transaction</a></li>',
            //     enableFiltering: false,
            //     width: '80',
            //     enableSorting: false,
            //     enableColumnMenus: false,
            //     enableHiding: false
            // }
              { field: '    ', name: '    ' ,cellTemplate:'<div class="ui-grid-cell-contents " style="text-align:center"><button type="button"  class="btn btn-xs btn-default"  ng-click="grid.appScope.getViewTransactionModal(row)" uib-tooltip="View details" tooltip-append-to-body="true" tooltip-placement="bottom"><i class="fa fa-eye"></i></button></div>' , width: 34, enableFiltering:false,enableSorting:false,enableColumnMenu: false, enableHiding:false},		         		       
             { field: '  ', name: ' ',enableColumnMenu: false,enableHiding:false, cellTemplate:'<div class="ui-grid-cell-contents " style="text-align:center"><button type="button"  class="btn btn-xs btn-default "  ng-click="grid.appScope.getUpdateTransactionModal(row)" uib-tooltip="Update Status" tooltip-append-to-body="true" tooltip-placement="bottom"><i class="fa fa-edit" ></i></button></div>' , width: 40, enableFiltering:false},

        ]


    };

    $scope.approvalTransactionList = {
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

        columnDefs: [
            { name: 'ID', field: 'transactionID', width: '50', cellTemplate: '<div class="ui-grid-cell-contents" >{{row.entity[col.field]}}</div>', enableFiltering: false, enableCellEdit: false, visible: false },
            { name: 'Date', field: 'transactionDate', width: '100', cellFilter: 'date:"dd-MMM-yy"', enableFiltering: false },
            { name: 'Bank Date', field: 'bankDate', width: '100', cellFilter: 'date:"dd-MMM-yy"', enableFiltering: false, visible: false },
            {
                name: 'Particulars',
                field: 'ledgerName',
                enableColumnMenus: true,
                cellTemplate: '<div class="ui-grid-cell-contents"  ><div style="text-align:left;float:left" >{{row.entity[col.field]}}</div>  <div class="btn btn-xs btn-default " style="text-align:right;float:right"  uib-tooltip="{{row.entity.description|noteFilter:row.entity.creatorName:row.entity.updaterName}}" tooltip-append-to-body="true" tooltip-placement="right"  ><i class="fa fa-info"></i></div></div>'
            },
            { name: 'Opp. Ledger', field: 'displayNote', width: '150', visible: false },
            { name: 'Notes', field: 'description', width: '150', enableColumnMenus: true, visible: false },
            { name: 'Inv / Recpt No.', field: 'docID', width: '100', visible: false },
            { name: 'Type', field: 'transactionType', width: '100', visible: true },
            { name: 'Tx Mode', field: 'transactionMode', width: '100', visible: false },
            { name: 'Reference No.', field: 'refNumber', width: '110', visible: false },
            {
                name: 'Amount',
                field: 'amount',
                cellFilter: 'numberOrNull',
                width: '150',
                headerCellClass: 'text-right',
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">{{row.entity[col.field] | numberOrNull}}</div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{grid.appScope.currencyValue}} {{col.getAggregationValue()| number:2}}</div>'
            },
            {
                name: 'Debit',
                field: 'debitAmt',
                cellFilter: 'numberOrNull',
                width: '150',
                visible: false,
                headerCellClass: 'text-right',
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">{{row.entity[col.field] | numberOrNull}}</div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{grid.appScope.currencyValue}} {{col.getAggregationValue()| number:2}}</div>'
            },
            {
                name: 'Credit ',
                field: 'creditAmt',
                cellFilter: 'numberOrNull',
                width: '150',
                visible: false,
                headerCellClass: 'text-right',
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">{{row.entity[col.field] | numberOrNull}}</div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{grid.appScope.currencyValue}} {{col.getAggregationValue()| number:2}}</div>'
            },
            {
                field: '   ',
                name: '   ',
                cellTemplate: ' <div class="btn-group" uib-dropdown dropdown-append-to-body is-open="status.isopen3">' +
                    '<button  uib-dropdown-toggle class="sm-btn btn-secondary dropdown-toggle" type="button"> Action <span class="caret"></span></button>' +
                    '<ul class="dropleft-menu dropdown-menu-right" uib-dropdown-menu role="menu">' +
                    '<li role="menuitem"><a href="" ng-click="grid.appScope.getViewTransactionModal(row)"><i class="fa fa-eye mr-10"></i>View Transaction</a></li>' +
                    '<li role="menuitem"><a href="" ng-click="grid.appScope.getUpdateTransactionModal(row)"><i class="fa fa-edit mr-10"></i>Update Transaction</a></li>',
                enableFiltering: false,
                width: '80',
                enableSorting: false,
                enableColumnMenus: false,
                enableHiding: false
            }
            //  { field: '    ', name: '    ' ,cellTemplate:'<div class="ui-grid-cell-contents " style="text-align:center"><button type="button"  class="btn btn-xs btn-default"  ng-click="grid.appScope.getViewTransactionScreen(row,\'/reports/memo-transactions\')" uib-tooltip="View details" tooltip-append-to-body="true" tooltip-placement="bottom"><i class="fa fa-eye"></i></button></div>' , width: 34, enableFiltering:false,enableSorting:false,enableColumnMenu: false, enableHiding:false},		         		       
            // { field: '  ', name: ' ',enableColumnMenu: false,enableHiding:false, cellTemplate:'<div class="ui-grid-cell-contents " style="text-align:center"><button type="button"  class="btn btn-xs btn-default "  ng-click="grid.appScope.showUpdateTransactionStatusScreen(row,\'/reports/memo-transactions\')" uib-tooltip="Update Status" tooltip-append-to-body="true" tooltip-placement="bottom"><i class="fa fa-edit" ></i></button></div>' , width: 34, enableFiltering:false},

        ]


    };


    $scope.suspenseTXList = {
        enableColumnResizing: true,
        enableFiltering: true,
        enableSorting: true,
        enableGridMenu: true,
        showGridFooter: true,
        showColumnFooter: true,
        enableColumnMenus: false,
        fastWatch: true,
        enableCellEditOnFocus: true,
        exporterMenuPdf: false,

        onRegisterApi: function(gridApi) {
            $scope.gridApi = gridApi;

        },

        exporterFieldCallback: function(grid, row, col, value) {
            return grid.getCellDisplayValue(row, col);
        },

        columnDefs: [
            { name: 'ID', field: 'transactionNumber', width: '50', enableFiltering: false, cellTemplate: '<div class="ui-grid-cell-contents" >{{row.entity[col.field]}} </div>' },
            { name: 'Seq No', field: 'transactionID', width: '50', enableFiltering: false, visible: false },
            { name: 'Date', field: 'transactionDate', width: '120', cellFilter: 'date:"dd-MMM-yy"', enableFiltering: false },
            { name: 'Bank Date', field: 'bankDate', width: '120', cellFilter: 'date:"dd-MMM-yy"', enableFiltering: false, visible: false },
            {
                name: 'Particulars',
                field: 'ledgerName',
                enableColumnMenus: true,
                cellTemplate: '<div class="ui-grid-cell-contents"  ><div style="text-align:left;float:left" >{{row.entity[col.field]}}</div>  <div class="btn btn-xs btn-default " style="text-align:right;float:right" uib-tooltip-template="\'tooltipTemplate.html\'" tooltip-append-to-body="true" tooltip-placement="right"  ><i class="fa fa-info"></i></div></div>'
            },
            { name: 'Notes', field: 'description', width: '150', enableColumnMenus: true, visible: false },
            { name: 'Doc Ref ID', field: 'docID', width: '100', visible: false },
            { name: 'Type', field: 'transactionType', width: '100', visible: false },
            { name: 'Tx Mode', field: 'transactionMode', width: '100', visible: false },
            { name: 'Reference No.', field: 'refNumber', width: '110', visible: false },
            {
                name: 'Debit',
                field: 'debitAmt',
                cellFilter: 'numberOrNull',
                width: '150',
                headerCellClass: 'text-right',
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">{{row.entity[col.field] | numberOrNull}}</div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right"><i class="fa fa-rupee-sign"></i> {{col.getAggregationValue()| number:2}}</div>'
            },
            {
                name: 'Credit ',
                field: 'creditAmt',
                cellFilter: 'numberOrNull',
                width: '150',
                headerCellClass: 'text-right',
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">{{row.entity[col.field] | numberOrNull}}</div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right"><i class="fa fa-rupee-sign"></i> {{col.getAggregationValue()| number:2}}</div>'
            },
            { name: 'Created Date', field: 'createDate', width: '120', cellFilter: "date:'dd-MMM-yy hh:mm:a'", visible: false, enableFiltering: false },
            { name: 'Updated Date', field: 'updatedDate', width: '120', cellFilter: "date:'dd-MMM-yy hh:mm:a'", visible: false, enableFiltering: false },
            { field: '    ', name: '   ', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center"><button type="button"  class="btn btn-xs btn-default"  ng-click="grid.appScope.getViewTransactionScreen(row, \'/transactions/suspense-list\')" uib-tooltip="View transaction" tooltip-append-to-body="true" tooltip-placement="bottom"><i class="fa fa-eye"></i></button></div>', width: 34, enableFiltering: false, enableSorting: false, enableColumnMenu: false, enableHiding: false },
            { field: ' ', name: '', enableColumnMenus: false, enableHiding: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center"><button type="button"  class="btn btn-xs btn-default"  ng-click="grid.appScope.showUpdateSuspenseScreen(row,\'/transactions/suspense-list\')" uib-tooltip="Update transaction" tooltip-append-to-body="true" tooltip-placement="bottom"><i class="fa fa-edit"></i></button></div>', width: 34, enableFiltering: false },
            { field: '  ', name: ' ', enableColumnMenus: false, enableHiding: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center"><button type="button"  class="btn btn-xs btn-default "  ng-click="grid.appScope.getDeleteTransactionScreen(row,\'/transactions/suspense-list\')" ><i class="fa fa-trash-alt" uib-tooltip="Delete transaction" tooltip-append-to-body="true" tooltip-placement="bottom"></i></button></div>', width: 34, enableFiltering: false },


        ]


    };
    //----------------------------------Grid End--------------------------------------------//

    //----------------------------Modal Start---------------------------------------------//


    $scope.getprofitLossCategoryDetailsScreen = function(row, screen) {

        console.log(row);
        $scope.groupID = row.entity.id;
        $scope.categoryName = row.entity.categoryName;
        $scope.rptFromDate = $rootScope.plFromDate;
        $scope.rptToDate = $rootScope.plToDate;
        // $scope.screenType = screen;
        console.log(row);

        $scope.modalInstance = $uibModal.open({
            size: 'lg',
            backdrop: 'static',
            templateUrl: 'components/profitLoss/views/modal-pl-category-details.html',
            scope: $scope

        });
    }


    //----------------------------- view Transaction Modal ---------------------------//
    $scope.getViewTransactionModal = function(row) {
        console.log(row);
        $scope.transactionID = row.entity.transactionID;
        $scope.transactionNumber = row.entity.transactionNumber;
        $scope.transactionType = row.entity.transactionType;
        $scope.transactionDate = row.entity.transactionDate;
        $scope.transactionMode = row.entity.transactionMode;
        $scope.refNumber = row.entity.refNumber;
        $scope.docID = row.entity.docID;
        $scope.ledgerName = row.entity.ledgerName;
        $scope.description = row.entity.description;
        $scope.ViewmodalInstance= $uibModal.open({
            size: 'lg',
            backdrop: 'static',
            templateUrl: 'components/accountInfo/views/viewTransactionModal.html',
            scope: $scope
        });
    };

    //-----------------------------Get update transaction status screen---------------------------//
    //Get update transaction status screen
    $scope.getUpdateTransactionModal = function(row) {
        console.log(row);
        console.log($scope.dateRange);
        $scope.updateTransaction = {};
        $scope.deleteType = { selected: null };
        $scope.updateTransaction.transactionID = row.entity.transactionID;
        $scope.updateTransaction.amount = row.entity.amount;
        $scope.updateTransaction.transactionType = row.entity.transactionType;
        $scope.updateTransaction.isDeleted = row.entity.isDeleted;
        //console.log($scope.updateTransaction)
        angular.forEach($rootScope.deleteTypeList, function(value, key) {
            if (value.statusID == $scope.updateTransaction.isDeleted) {
                //console.log(key + ': ' + value.label +value.data);
                $scope.deleteType = { selected: { "data": value.data, "label": value.label, "statusID": value.statusID } };
            }
        });
        $scope.ledgerData = {
            ledgerID: 0,
            statusID: $scope.updateTransaction.isDeleted,
            transactionType: row.entity.transactionType,
            fromDate: $scope.dateRange.start.format("YYYY-MM-DD"),
            toDate: $scope.dateRange.end.format("YYYY-MM-DD"),

        };
        $scope.modalInstance = $uibModal.open({
            size: 'md',
            backdrop: 'static',
            templateUrl: 'components/Transactions/views/modal-update-memo-tx.html',
            scope: $scope

        });
    }

    //----------------------------Modal End---------------------------------------------//

    //----------------------Function Start--------------------------------------//

    //-----------------------------get Transaction view---------------------------//

    $scope.getViewTransaction = function(transactionID) {
        $scope.message = '';
        $scope.loaderMessage = 'Fetching Details....';
        $scope.promise = null;
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var requestData = { transactionID: transactionID };
        console.log(requestData)
        $scope.promise = AccountService.getViewTransactionApi(requestData, config)
            .success(function(responseData, status, headers, config) {
                console.log(responseData);
                $scope.viewList = responseData.data.ledgerEntries;
                console.log($scope.viewList);
                $scope.totalCr = 0;
                $scope.totalDb = 0;
                angular.forEach($scope.viewList, function(value, key) {
                    $scope.totalCr = $scope.totalCr + value.credit;
                    $scope.totalDb = $scope.totalDb + value.debit;
                });

                $rootScope.loading = false;
            }).error(function(responseData, status) {
                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, responseData.status, responseData.message);
            });
    };





    //------------Memo Transaction----------------//
    $scope.deleteStatus = { selected: null }
        //Get transaction list
    $scope.getMemoTransactionList = function(statusID, dateRange) {
        if (statusID == null | statusID == undefined | dateRange == null | dateRange == undefined ) {
            $rootScope.resultModal('3', 'Information', 'Please select Status', '', true, false);
        } else {
        $scope.message = '';
        $scope.memoTransactionList.data = [];

        $scope.loaderMessage = 'Fetching transactions ....';
        $scope.promise = null;

        var fromDate = $scope.dateRange.start.format("YYYY-MM-DD");
        var toDate = $scope.dateRange.end.format("YYYY-MM-DD");
        //console.log('statusID '+statusID)  				  
        var config = { headers: { 'Accept': 'application/json;odata=verbose' } };
        var data = { fromDate: fromDate, toDate: toDate, statusCode: statusID };

        $scope.promise = TransactionsService.getAllMemoTransaction(data, config)
            .success(function(data, status, headers, config) {
                console.log(data.data)
                if (data.data.length != 0 || data.data != null) {
                    $scope.memoTransactionList.data = data.data;
                    $scope.approvalTransactionList.data = data.data;
                    $rootScope.loading = false;
                }
                $rootScope.loading = false;

            }).error(function(data, status) {
                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, data.status, data.message);
            });
        }


    };


    // {"orgID":"35","ledgerID":40,"fromDate":"2022-04-01","toDate":"2023-03-31"}


    //{"transactionID":3127,"amount":308,"transactionType":"Payment","isDeleted":5,"description":"testing","societyID":"35","updatedBy":"2168","hashComments":"#rejected"}

    //Delete transaction  
    $scope.updateTransactionStatus = function(dateRange) {
        $scope.message = '';
        $scope.modalInstance.close('cancel');
        $scope.updateTransaction.societyID = $rootScope.orgID;
        $scope.updateTransaction.updatedBy = '1';
        $scope.updateTransaction.isDeleted = parseInt($scope.deleteType.selected.statusID);
        //   console.log($scope.deleteType.selected.data);
        if ($scope.deleteType.selected.data == 'delete') {

        } else {
            // console.log('deleteTX '+$scope.deleteType.selected.data);
            $scope.updateTransaction.hashComments = $scope.deleteType.selected.data;
        }

        $scope.loaderMessage = 'Update transaction ....';
        $scope.promise = null;

        var config = { headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' } };
        var data = $scope.updateTransaction;
        console.log(data);
        console.log(dateRange);

        $scope.promise = TransactionsService.TransactionStatus(data, config)

        .success(function(data, status, headers, config) {
            $rootScope.loading = false;
           // $scope.getMemoTransactionList($scope.deleteStatus.selected.statusID,dateRange);
	    $scope.getPendingApprovalTransactionList();
            $scope.updateTransaction = {};
            $rootScope.resultModal('1', 'Success', data.message, '', true, false);

        }).error(function(data, status) {
            $rootScope.loading = false;
            $scope.modalInstance.close('cancel');
            $rootScope.errorResponseHandler(status, data.status, data.message);

        });

    };


    $scope.initApprovalTransaction = function() {
        // $scope.deleteStatus ={selected:{ label: 'Awaiting Approval', statusID: '4'}}
        // $scope.getMemoTransactionList(4,dateRange)

    }

    

$scope.getPendingApprovalTransactionList = function() {
        $scope.message = '';
        $scope.loaderMessage = 'Fetching transactions ....';
        $scope.promise = null;

        //console.log('statusID '+statusID)  				  
        var config = { headers: { 'Accept': 'application/json;odata=verbose' } };
        var data = {  };

        $scope.promise = TransactionsService.pendingApprovalTransactionListApi(data, config)
            .success(function(data, status, headers, config) {
                console.log(data.data)
                if (data.data.length != 0 || data.data != null) {
                    $scope.approvalTransactionList.data = data.data;
                    $rootScope.loading = false;
                }
                $rootScope.loading = false;

            }).error(function(data, status) {
                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, data.status, data.message);
            });
        }

    	
    $scope.activeTab = 'DETAIL';

});