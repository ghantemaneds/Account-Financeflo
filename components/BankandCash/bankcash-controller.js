var app = angular.module("bankandcash-controller", [])
app.controller('BankAndCashController', function ($rootScope, $scope, $q, $http, $timeout, $location,$sce, $routeParams, $cookies, uiGridConstants, BankAndCashService, DateService, AccountService, $filter, $window, $uibModal, uiGridValidateService, ArrayService) {


    $scope.closeModal = function () {
        $scope.modalInstance.close('cancelModal');
        $scope.bank = {};
        $scope.journal.amount = 0;
        $scope.UploadedBankStatementList.data = [];
    };

    $scope.CancleSuccessModal = function () {
        // $scope.closeModal()
        $('body').removeClass('modal-open').css('padding-right', '');
        $scope.NotificationModalInstance.close('cancelModal');
    };

  


    $scope.dateOptions = { "year-format": "'yy'", "starting-day": 1, maxDate: new Date(), minDate: null };

    $scope.maxDate = new Date();
    $scope.minDate = null;

    $scope.dateRange = moment().range(
        moment().startOf("month").startOf("day"),
        moment().endOf("month").startOf("day")
    );
 $scope.BankStatementDateRange= moment().range(
        moment().startOf("month").startOf("day"),
        moment().endOf("month").startOf("day")
    );
    $scope.open1 = function () {
        $scope.popup1.opened = true;
    };
    $scope.popup1 = {
        opened: false
    };

    $scope.date1 = {
        opened: false
    };
    $scope.date1 = function () {
        return $scope.date1.opened = true;
    };

    $scope.date2 = {
        opened: false
    };
    $scope.date2 = function () {
        return $scope.date2.opened = true;
    };

    $scope.date3 = {
        opened: false
    };
    $scope.date3 = function () {
        return $scope.date3.opened = true;
    };


    $scope.ledger = { selected: null };
    $scope.Bledger = { selected: null };

    $scope.expenseType = { selected: null };
    $scope.transactionDate = new Date();
    $scope.transaction = { transactionMode: 'Cheque' };
    $scope.journal = { type: 'D' };
    $scope.journal.ledger = { selected: null };
    $scope.journal.ledgerTags = { selected: null };





    /* Transaction types*/
    $scope.dateFormatList = [
        { data: 'dd-MMM-yyyy', label: '25-JUL-2003' },
        { data: 'dd-MM-yyyy', label: '25-06-2003' },
        { data: 'dd/MM/yyyy', label: '25/06/2003' },
        //{data:'dd/mm/yyyy',label:'25-JUL-2003'},
        { data: 'MM/dd/yyyy', label: '06/25/2003' }
    ];

    // Single Column Amount - template1.xml
    // Double Column Amount - Template 2. xml


    $scope.templateType = [
        { data: 'template1.xml', label: 'Single Column Amount' },
        { data: 'template2.xml', label: 'Double Column Amount' },
    ];
    $scope.CSVtemplateType = [
        { data: 'template1', label: 'Single Column Amount' },
        { data: 'template2', label: 'Double Column Amount' },
    ];
    /* Delete option list*/
    $rootScope.deleteTypeList = [
        { data: 'delete', label: 'Delete', statusID: '1' },
        { data: '#chqBnc', label: 'Cheque Bounce', statusID: '2' },
        { data: '#chqRtn', label: 'Cheque Return', statusID: '3' },
    ];
    //-----------------------------------Grid Start------------------------------------------//
 //-----------------------------------Grid Start------------------------------------------//
      $scope.unReconciliationList = {
        enableColumnResizing: true,
        enableFiltering: true,
        enableSorting: true,
        enableGridMenu: true,
        showGridFooter: true,
        showColumnFooter: true,
        fastWatch: true,
        multiSelect: true,
        enableCellEditOnFocus: true,
        enableColumnMenus: false,
        enableCellEdit: false,
        rowEditWaitInterval: -1,
        exporterMenuPdf: false,

        onRegisterApi: function (gridApi) {
            $scope.gridApi = gridApi;
            $scope.gridApi.core.notifyDataChange(uiGridConstants.dataChange.ALL);

        },

        exporterFieldCallback: function (grid, row, col, value) {
            return grid.getCellDisplayValue(row, col);
        },

        columnDefs: [
            { name: 'Id', field: 'transactionNumber', width: '50', enableFiltering: false, enableCellEdit: false , visible: false},
            { name: 'Seq No', field: 'transactionID', width: '50', enableFiltering: false, visible: false },
            { name: 'Date', field: 'transactionDate', width: '80', cellFilter: 'date:"dd-MMM-yy"', enableFiltering: false, enableColumnMenus: false },
            {
                name: 'Bank Date',
                field: 'bankDate',
                enableFiltering: false,
                width: '100',
                headerCellClass: 'text-right',
                enableCellEdit: false,
                cellFilter: 'date:"dd-MMM-yyyy"',
                cellTemplate: '<div class="ui-grid-cell-contents "  style="text-align:right">{{row.entity[col.field] | date:"dd-MMM-yy"}} <i class="fa fa-calendar" style="padding-left:10px;cursor:pointer"  ng-click="grid.appScope.showBankDateScreen(row,\'UL\')""></i></div>'
            },
            {
                name: 'Particulars',
                field: 'ledgerName',
                enableColumnMenus: true,
                cellTemplate: '<div class="ui-grid-cell-contents"  ><div style="text-align:left;float:left" >{{row.entity[col.field]}}</div>  <div class="btn btn-xs btn-default " style="text-align:right;float:right"  uib-tooltip="{{row.entity.description|noteFilter:row.entity.creatorName:row.entity.updaterName}}" tooltip-append-to-body="true" tooltip-placement="right"  ><i class="fa fa-info"></i></div></div>'
            },
            { name: 'Notes', field: 'description', width: '150', enableColumnMenus: true, visible: false },
            { name: 'Doc Ref ID', field: 'docID', width: '100', visible: false },
            { name: 'Type', field: 'transactionType', width: '150', visible: false },
            { name: 'Tx Mode', field: 'transactionMode', width: '100', visible: false },
            { name: 'Reference No.', field: 'refNumber', width: '110', visible: false },
            {
                name: 'Receipt (Dr.)',
                field: 'debitAmt',
                cellFilter: 'numberOrNull',
                width: '120',
                headerCellClass: 'text-right',
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">{{row.entity[col.field] | numberOrNull}}</div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{grid.appScope.currencyValue}} {{col.getAggregationValue()| number:2}}</div>'
            },
            {
                name: 'Payment (Cr.)',
                field: 'creditAmt',
                cellFilter: 'numberOrNull',
                width: '120',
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
                    '<ul class="dropleft-menu dropdown-menu-right" uib-dropdown-menu role="menu" style="max-height: 100px; overflow-y: auto;" >' +
                    '<li role="menuitem"><a href="" ng-click="grid.appScope.getUpdateTransactionModal(row)"><i class="fa fa-edit mr-10"></i>Update Transaction</a></li>' +
                    '<li role="menuitem"><a href="" ng-click="grid.appScope.getViewTransactionModal(row)"><i class="fa fa-eye mr-10"></i>View Transaction</a></li>' ,
                enableFiltering: false,
                width: '80',
                enableSorting: false,
                enableColumnMenus: false,
                enableHiding: false
            },
            { name: 'Created Date', field: 'createDate', width: '120', cellFilter: "date:'dd-MMM-yy hh:mm:a'", visible: false, enableFiltering: false },
            { name: 'Updated Date', field: 'updatedDate', width: '120', cellFilter: "date:'dd-MMM-yy hh:mm:a'", visible: false, enableFiltering: false },
            { name: 'subGroupID', field: 'groupID', visible: false, enableHiding: false },
            { name: 'amount', field: 'amount', visible: false, enableHiding: false }
        ]
    };
    $scope.reconciliationList = {
        enableColumnResizing: true,
        enableFiltering: true,
        enableSorting: false,
        enableGridMenu: true,
        showGridFooter: false,
        showColumnFooter: true,
        fastWatch: true,
        multiSelect: true,
        enableCellEditOnFocus: true,
        enableColumnMenus: false,
        enableCellEdit: false,
        rowEditWaitInterval: -1,
        exporterMenuPdf: false,

        onRegisterApi: function (gridApi) {
            $scope.gridApi = gridApi;
            $scope.gridApi.core.notifyDataChange(uiGridConstants.dataChange.ALL);

        },

        exporterFieldCallback: function (grid, row, col, value) {
            return grid.getCellDisplayValue(row, col);
        },

        columnDefs: [
            { name: 'Id', field: 'transactionNumber', width: '50', enableFiltering: false, enableCellEdit: false },
            { name: 'Seq No', field: 'transactionID', width: '50', enableFiltering: false, visible: false },
            { name: 'Date', field: 'transactionDate', visible: false, width: '120', cellFilter: 'date:"dd-MMM-yy"', enableFiltering: false, enableColumnMenus: false },
            {
                name: 'Bank Date',
                field: 'bankDate',
                enableFiltering: false,
                width: '120',
                headerCellClass: 'text-right',
                enableCellEdit: false,
                cellFilter: 'date:"dd-MMM-yyyy"',
                cellTemplate: '<div class="ui-grid-cell-contents "  style="text-align:right">{{row.entity[col.field] | date:"dd-MMM-yy"}} <i class="fa fa-calendar" style="padding-left:10px;cursor:pointer"  ng-click="grid.appScope.showBankDateScreen(row,\'RL\')""></i></div>'
            },
            {
                name: 'Particulars',
                field: 'ledgerName',
                enableColumnMenus: true,
                cellTemplate: '<div class="ui-grid-cell-contents"  ><div style="text-align:left;float:left" >{{row.entity[col.field]}}</div>  <div class="btn btn-xs btn-default " style="text-align:right;float:right"  uib-tooltip="{{row.entity.description|noteFilter:row.entity.creatorName:row.entity.updaterName}}" tooltip-append-to-body="true" tooltip-placement="right"  ><i class="fa fa-info"></i></div></div>'
            },
            { name: 'Notes', field: 'description', width: '150', enableColumnMenus: true, visible: false },
            { name: 'Doc Ref ID', field: 'docID', width: '100', visible: false },
            { name: 'Type', field: 'transactionType', width: '150', visible: false },
            { name: 'Tx Mode', field: 'transactionMode', width: '100', visible: false },
            { name: 'Reference No.', field: 'refNumber', width: '110', visible: false },
            {
                name: 'Receipt (Dr.)',
                field: 'debitAmt',
                cellFilter: 'numberOrNull',
                width: '150',
                headerCellClass: 'text-right',
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">{{row.entity[col.field] | numberOrNull}}</div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{grid.appScope.currencyValue}} {{col.getAggregationValue()| number:2}}</div>'
            },
            {
                name: 'Payment (Cr.)',
                field: 'creditAmt',
                cellFilter: 'numberOrNull',
                width: '150',
                headerCellClass: 'text-right',
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">{{row.entity[col.field] | numberOrNull}}</div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{grid.appScope.currencyValue}} {{col.getAggregationValue()| number:2}}</div>'
            },
            { name: 'Balance', field: 'balance', cellFilter: 'numberOrNull', width: '150', headerCellClass: 'text-right', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">{{row.entity[col.field] | numberOrNull}}</div>' },
            { name: 'Created Date', field: 'createDate', width: '120', cellFilter: "date:'dd-MMM-yy hh:mm:a'", visible: false, enableFiltering: false },
            { name: 'Updated Date', field: 'updatedDate', width: '120', cellFilter: "date:'dd-MMM-yy hh:mm:a'", visible: false, enableFiltering: false },
            { name: 'subGroupID', field: 'groupID', visible: false, enableHiding: false },
            { name: 'amount', field: 'amount', visible: false, enableHiding: false }
        ]
    };

     //Bank statement
    $scope.bankStatementList = {
        enableColumnResizing: true,
        enableFiltering: true,
        enableSorting: true,
        enableGridMenu: true,
        showGridFooter: true,
        showColumnFooter: true,
        fastWatch: true,
        multiSelect: true,
        enableCellEditOnFocus: true,
        enableColumnMenus: false,
        exporterMenuPdf: false,
        enableRowSelection: true,
        enableSelectAll: true,

        onRegisterApi: function (gridApi) {
            $scope.gridApi = gridApi;

            gridApi.selection.on.rowSelectionChanged($scope, function (row) {
            console.log("Selected Row:", row.entity);
    });
        },


    rowTemplate: `
  <div class="ui-grid-row"
       role="row"
       ng-style="row.entity.txIsValid == 1 ? {'background-color':'#ffe5e5'} : null"
       uib-tooltip="{{row.entity.txValidateNote}}"
       tooltip-enable="row.entity.txIsValid == 1"
       tooltip-placement="top"
       tooltip-append-to-body="true">

    <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.uid"
         class="ui-grid-cell"
         role="gridcell"
         ui-grid-cell
         ng-style="row.entity.txIsValid == 1 ? {'background-color':'#ffe5e5'} : null">
    </div>
  </div>
`,

        columnDefs: [
            { name: 'ID', field: 'id', width: '50', enableFiltering: false, visible: false },
            { name: 'Date', field: 'bookingDate', width: '100', cellFilter: 'date:"dd-MMM-yy"', enableFiltering: false },
            {
                name: 'Particulars',
                field: 'description',
                enableColumnMenus: true,
                cellTemplate: '<div class="ui-grid-cell-contents"  ><div style="text-align:left;float:left" >{{row.entity[col.field]}}</div>  </div></div>'
            },
 	  //  {
          //      name: 'Matched Account',
          //      field: 'suspenseLedgerName',
          //      enableColumnMenus: true,
          //      //cellTemplate: '<div class="ui-grid-cell-contents"  ><div style="text-align:left;float:left" >{{row.entity[col.field]}}</div>  </div></div>'
          //  },
 {
                name: 'Matched Account',
                field: 'suspenseLedgerName',
                enableColumnMenus: true,
                // cellTemplate: '<div class="ui-grid-cell-contents"  ><div style="text-align:left;float:left" >{{row.entity[col.field]}}</div>  </div></div>'
                cellTemplate: `
                    <div class="ui-grid-cell-contents" style="text-align:left">
                        <a ng-if="row.entity.txID <= 0"
                        ng-click="grid.appScope.ChangeBankStatementLedger(row)">
                        {{row.entity[col.field] || 'Account Missing'}}
                        </a>

                        <span ng-if="row.entity.txID > 0">
                            {{row.entity[col.field]}}
                        </span>
                    </div>
                `
            },
            { name: 'Notes', field: 'description', width: '150', enableColumnMenus: true, visible: false },
            { name: 'Type', field: 'txType', width: '150', visible: false },
            { name: 'Mode', field: 'payMode', width: '100', visible: false },
            { name: 'Reference No.', field: 'referenceNumber', width: '110', visible: false },
            {
                name: 'Withdrawal',
                field: 'withdrawal',
                cellFilter: 'numberOrNull',
                width: '150',
                headerCellClass: 'text-right',
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">{{row.entity[col.field] | numberOrNull}}</div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{grid.appScope.currencyValue}} {{col.getAggregationValue()| number:2}}</div>'
            },
   	    {
                name: 'Deposit',
                field: 'deposit',
                cellFilter: 'numberOrNull',
                width: '150',
                headerCellClass: 'text-right',
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">{{row.entity[col.field] | numberOrNull}}</div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{grid.appScope.currencyValue}} {{col.getAggregationValue()| number:2}}</div>'
            },
            {
                name: 'Balance',
                field: 'balance',
                cellFilter: 'numberOrNull',
                width: '150',
                headerCellClass: 'text-right',
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">{{row.entity[col.field] | numberOrNull}}</div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{grid.appScope.currencyValue}} {{col.getAggregationValue()| number:2}}</div>'
            },
            { name: 'Transaction id', field: 'txID', width: '50', enableFiltering: false, visible: false},
            { name: 'Created Date', field: 'createDate', width: '120', cellFilter: "date:'dd-MMM-yy hh:mm:a'", visible: false, enableFiltering: false },
            { name: 'Updated Date', field: 'updatedDate', width: '120', cellFilter: "date:'dd-MMM-yy hh:mm:a'", visible: false, enableFiltering: false },
            //{ field: '                   ', name: '                    ', width: '50', enableFiltering: false, visible: true, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center"><button type="button"  class="btn btn-xs btn-default" ng-show="row.entity.txID>0" ng-click="grid.appScope.getViewTransactionModal(row)" uib-tooltip="View transaction" tooltip-append-to-body="true" tooltip-placement="bottom"><i class="fa fa-eye"></i></button></div>' },
            { field: '    ', name: '   ', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center"><button type="button"  class="btn btn-xs btn-default"  ng-click="grid.appScope.getUpdateBankSuspenseScreen(row, \'/bank-cash/bank-statement\')" uib-tooltip="Import transaction" tooltip-append-to-body="true" tooltip-placement="bottom" ng-show="row.entity.txID==0"><i class="fa fa-plus" style="color: red;"></i></button><button type="button"  class="btn btn-xs btn-default"   uib-tooltip="View imported Transaction" tooltip-append-to-body="true" tooltip-placement="bottom" ng-show="row.entity.txID>0" ng-click="grid.appScope.getViewTransactionModal(row)" ><i class="fa fa-check" style="color: green;"></i></button> </div>', width:'50', enableFiltering: false, enableSorting: false, enableColumnMenus: false, enableHiding: false },
 	    { field: '      ', name: '    ',width: '15', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center"><button type="button"  class="btn btn-xs btn-default" ng-show="row.entity.txID==0"  ng-click="grid.appScope.ReconcileBankImportedStatement(row)" uib-tooltip="Reconcile" tooltip-append-to-body="true" tooltip-placement="bottom"><i class="fa fa-sync text-success"></i></button><button type="button"  class="btn btn-xs btn-default"  ng-show="row.entity.txID > 0" ng-click="grid.appScope.getUnReconcilledBankStatementConfirm(row)" uib-tooltip="UnReconcile" tooltip-append-to-body="true" tooltip-placement="bottom"><i class="fa fa-redo text-primary"></i></button></div>', width: 38, enableFiltering: false, enableSorting: false, enableColumnMenus: false, enableHiding: false },
            // { field: '        ', name: '      ',width: '15', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center"><button type="button"  class="btn btn-xs btn-default"  ng-show="row.entity.txID > 0" ng-click="grid.appScope.getReconcileBankStatementConfirm(row)" uib-tooltip="UnReconcile" tooltip-append-to-body="true" tooltip-placement="bottom"><i class="fa fa-undo text-danger"></i></button></div>', width: 38, enableFiltering: false, enableSorting: false, enableColumnMenus: false, enableHiding: false },

        ]


    };

    //cash statement
    $scope.cashStatementList = {
        enableColumnResizing: true,
        enableFiltering: true,
        enableSorting: true,
        enableGridMenu: true,
        showGridFooter: true,
        showColumnFooter: true,
        fastWatch: true,
        multiSelect: false,
        enableCellEditOnFocus: true,
        enableColumnMenus: false,
        exporterMenuPdf: false,

        onRegisterApi: function (gridApi) {
            $scope.gridApi = gridApi;

        },

        columnDefs: [
            { name: 'ID', field: 'transactionID', width: '50', enableFiltering: false, visible: false },
            { name: 'Voucher id', field: 'additionalProps.invoiceNO', width: '130', visible: false ,enableFiltering: false,},
            { name: 'transaction No.', field: 'transactionNumber', width: '130', visible: false ,enableFiltering: true,},
            { name: 'Date', field: 'transactionDate', width: '120', cellFilter: 'date:"dd-MMM-yy"', enableFiltering: false },
            {
                name: 'Particulars',
                field: 'ledgerName',
                enableColumnMenus: true,
                cellTemplate: '<div class="ui-grid-cell-contents"  ><div style="text-align:left;float:left" >{{row.entity[col.field]}}</div>  </div></div>'
            },
            { name: 'Notes', field: 'description', width: '150', enableColumnMenus: true, visible: false },
            { name: 'Type', field: 'transactionType', width: '150', visible: false },
            { name: 'Mode', field: 'payMode', width: '100', visible: false },
            { name: 'Reference No.', field: 'referenceNumber', width: '110', visible: false },
            {
                name: 'Deposit',
                field: 'debitAmt',
                cellFilter: 'numberOrNull',
                width: '150',
                headerCellClass: 'text-right',
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">{{row.entity[col.field] | numberOrNull}}</div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{grid.appScope.currencyValue}} {{col.getAggregationValue()| number:2}}</div>'
            },
            {
                name: 'Withdrawal',
                field: 'creditAmt',
                cellFilter: 'numberOrNull',
                width: '150',
                headerCellClass: 'text-right',
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">{{row.entity[col.field] | numberOrNull}}</div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{grid.appScope.currencyValue}} {{col.getAggregationValue()| number:2}}</div>'
            },
            {
                name: 'Balance',
                field: 'balance',
                cellFilter: 'numberOrNull',
                width: '150',
                headerCellClass: 'text-right',
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">{{row.entity[col.field] | numberOrNull}}</div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{grid.appScope.currencyValue}} {{col.getAggregationValue()| number:2}}</div>'
            },
            { name: 'Transaction id', field: 'txID', width: '50', enableFiltering: false, visible: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center"><button type="button"  class="btn btn-xs btn-default" ng-show="row.entity.txID>0" ng-click="grid.appScope.getViewImportTransactionScreen(row, \'/bank-cash/bank-statement\')" uib-tooltip="View transaction" tooltip-append-to-body="true" tooltip-placement="bottom"><i class="fa fa-eye"></i></button></div>' },
            { name: 'Created Date', field: 'createDate', width: '120', cellFilter: "date:'dd-MMM-yy hh:mm:a'", visible: false, enableFiltering: false },
            { name: 'Updated Date', field: 'updatedDate', width: '120', cellFilter: "date:'dd-MMM-yy hh:mm:a'", visible: false, enableFiltering: false },

            { field: '    ', name: '   ', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center"><button type="button"  class="btn btn-xs btn-default"  ng-click="grid.appScope.getUpdateBankSuspenseScreen(row, \'/bank-cash/bank-statement\')" uib-tooltip="Import transaction" tooltip-append-to-body="true" tooltip-placement="bottom" ng-show="row.entity.transactionID==0"><i class="fa fa-plus"></i></button><button type="button"  class="btn btn-xs btn-default"   uib-tooltip="Transaction already imported in bank" tooltip-append-to-body="true" tooltip-placement="bottom" ng-show="row.entity.transactionID>0" ng-click="grid.appScope.duplicateBankTransaction(row, \'/bank-cash/bank-statement\')" ><i class="fa fa-check"></i></button> </div>', enableFiltering: false, enableSorting: false, enableColumnMenus: false, enableHiding: false },
            {
                field: '   ',
                name: '   ',
                cellTemplate: ' <div class="btn-group" uib-dropdown dropdown-append-to-body is-open="status.isopen3">' +
                    '<button  uib-dropdown-toggle class="sm-btn btn-secondary dropdown-toggle" type="button"> Action <span class="caret"></span></button>' +
                    '<ul class="dropleft-menu dropdown-menu-right" uib-dropdown-menu role="menu" style="max-height: 100px; overflow-y: auto;">' +
                    '<li role="menuitem"><a href="" ng-click="grid.appScope.getUpdateTransactionModal(row)"><i class="fa fa-edit mr-10"></i>Update Transaction</a></li>' +
                    '<li role="menuitem"><a href="" ng-click="grid.appScope.getViewTransactionModal(row)"><i class="fa fa-eye mr-10"></i>View Transaction</a></li>' +
                    '<li role="menuitem"><a href="" ng-click="grid.appScope.printCheque(row)"><i class="fa fa-print mr-10"></i>Print Cheque</a></li>' +
  		    '<li role="menuitem" ng-show = "row.entity.transactionType==\'Payment\'" ><a href="" ng-click="grid.appScope.printPayment(row)"><i class="fas fa-print mr-10"></i>Print Payment</a></li>' +
                    '<li role="menuitem" ng-show = "row.entity.transactionType==\'Receipt\'"><a href="" ng-click="grid.appScope.printReceipt(row)"><i class="fas fa-print mr-10"></i>Print Receipt</a></li>' +
                    '<li role="menuitem" ng-show = "row.entity.transactionType==\'Contra\'" ><a href="" ng-click="grid.appScope.printContra(row)"><i class="fas fa-print mr-10"></i>Print Contra</a></li>' +
                    '<li role="menuitem"><a href="" ng-click="grid.appScope.confirmSendMail(row)"><i class="fa fa-paper-plane mr-10"></i>Send Email</a></li>' +
		    '<li role="menuitem"><a href="" ng-click="grid.appScope.getDeleteTransactionModal(row)"><i class="fa fa-trash-alt mr-10"></i>Delete Transaction</a></li></ul></div>',
                enableFiltering: false,
                width: '80',
                enableSorting: false,
                enableColumnMenus: false,
                enableHiding: false
            },
        ]


    };
    //Bank statement
    $scope.UploadedBankStatementList = {
        enableColumnResizing: true,
        enableFiltering: true,
        enableSorting: true,
        enableGridMenu: true,
        showGridFooter: true,
        showColumnFooter: true,
        fastWatch: true,
        multiSelect: false,
        enableCellEditOnFocus: true,
        enableColumnMenus: false,
        exporterMenuPdf: false,

        onRegisterApi: function (gridApi) {
            $scope.gridApi = gridApi;

        },

        columnDefs: [
            { name: 'ID', field: 'id', width: '50', enableFiltering: false, visible: false },
            { name: 'Entry Date', field: 'rawDate', width: '120', cellFilter: 'date:"dd-MMM-yy"', enableFiltering: false },
            { name: 'Reference No.', field: 'referenceNumber', width: '110', visible: true },
            { name: 'Mode', field: 'payMode', width: '100', visible: true },
            {
                name: 'Particulars',
                field: 'description',
                enableColumnMenus: true,
                cellTemplate: '<div class="ui-grid-cell-contents"  ><div style="text-align:left;float:left" >{{row.entity[col.field]}}</div>  </div></div>'
            },
            { name: 'Debit', field: 'withdrawal', width: '100', visible: true },
            { name: 'Credit', field: 'deposit', width: '100', visible: true },
            { name: 'Balance', field: 'balance', width: '100', visible: true },
            { name: 'Transaction Date', field: 'transactionDate', width: '120', cellFilter: "date:'dd-MMM-yy hh:mm:a'", visible: false, enableFiltering: false },
            { name: 'Type', field: 'txType', width: '150', visible: false },
            { name: 'Transaction id', field: 'txID', width: '50', enableFiltering: false, visible: false },
            { name: 'Created Date', field: 'createDate', width: '120', cellFilter: "date:'dd-MMM-yy hh:mm:a'", visible: false, enableFiltering: false },
            { name: 'Updated Date', field: 'updatedDate', width: '120', cellFilter: "date:'dd-MMM-yy hh:mm:a'", visible: false, enableFiltering: false },
        ]


    };

    //bank Transaction List
    $rootScope.bankTransactionlist = {
        enableColumnResizing: true,
        enableFiltering: true,
        enableSorting: true,
        enableGridMenu: true,
        showGridFooter: true,
        showColumnFooter: true,
        fastWatch: true,
        multiSelect: true,
        enableCellEditOnFocus: true,
        enableColumnMenus: false,
        enableCellEdit: false,
        rowEditWaitInterval: -1,
        exporterMenuPdf: false,


        onRegisterApi: function (gridApi) {
            $scope.gridApi = gridApi;
            $scope.gridApi.core.notifyDataChange(uiGridConstants.dataChange.ALL);

        },

        exporterFieldCallback: function (grid, row, col, value) {
            return grid.getCellDisplayValue(row, col);
        },

        columnDefs: [
            { name: 'ID', field: 'transactionNumber', width: '50', enableFiltering: false, enableCellEdit: false, visible: true },
            { name: 'Voucher id', field: 'additionalProps.invoiceNO', width: '130', visible: false ,enableFiltering: false,},

            { name: 'Seq No', field: 'transactionID', width: '50', enableFiltering: false, visible: false },
            { name: 'Date', field: 'transactionDate', width: '90', cellFilter: 'date:"dd-MMM-yy"', enableFiltering: false, enableColumnMenus: false },
            {
                name: 'Bank Date',
                field: 'bankDate',
                width: '110',
                headerCellClass: 'text-right',
                enableCellEdit: false,
                cellFilter: 'date:"dd-MM-yyyy"',
                enableFiltering: false,
                cellTemplate: '<div class="ui-grid-cell-contents "  style="text-align:right">{{row.entity[col.field] | date:"dd-MMM-yy"}} <i class="fa fa-calendar" style="padding-left:10px;cursor:pointer"  ng-click="grid.appScope.showBankDateScreen(row,\'RL\')""></i></div>'

            },
            {
                name: 'Particulars',
                field: 'ledgerName',
                enableColumnMenus: true,
                cellTemplate: '<div class="ui-grid-cell-contents"  ><div style="text-align:left;float:left" >{{row.entity[col.field]}}</div>  <div class="btn btn-xs btn-default " style="text-align:right;float:right"  uib-tooltip="{{row.entity.description|noteFilter:row.entity.creatorName:row.entity.updaterName}}" tooltip-append-to-body="true" tooltip-placement="right"  ><i class="fa fa-info"></i></div></div>'
                //                cellTemplate: '<div class="ui-grid-cell-contents" uib-tooltip="{{row.entity.ledgerName}}"  tooltip-append-to-body="true" tooltip-placement="top" ><div class="btn btn-xs " style="text-align:right;float:right;font-size:16px;"  uib-tooltip="{{grid.appScope.showTags(row.entity.ledgerTags,row.entity.projectTags)}}" tooltip-append-to-body="true" tooltip-placement="right"  ng-click="grid.appScope.editReportGroupRow(row)"><i class="fa fa-tag"></i></div><div style="text-align:left;float:left" >{{row.entity[col.field]}}</div> </div>',

            },
            { name: 'Notes', field: 'description', width: '150', enableColumnMenus: true, visible: false },
            { name: 'Doc Ref ID', field: 'docID', width: '100', visible: false },
            { name: 'Type', field: 'transactionType', width: '150', visible: false },
            { name: 'Tx Mode', field: 'transactionMode', width: '100', visible: false },
            { name: 'Reference No.', field: 'refNumber', width: '110', visible: false },
            {
                name: 'Receipt (Dr.)',
                field: 'debitAmt',
                cellFilter: 'numberOrNull',
                width: '150',
                headerCellClass: 'text-right',
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">{{row.entity[col.field] | numberOrNull}}</div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{grid.appScope.currencyValue}} {{col.getAggregationValue()| number:2}}</div>'
            },
            {
                name: 'Payment (Cr.)',
                field: 'creditAmt',
                cellFilter: 'numberOrNull',
                width: '150',
                headerCellClass: 'text-right',
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">{{row.entity[col.field] | numberOrNull}}</div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{grid.appScope.currencyValue}} {{col.getAggregationValue()| number:2}}</div>'
            },
            { name: 'Balance', field: 'balance', cellFilter: 'numberOrNull', visible: true, width: '150', headerCellClass: 'text-right', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">{{row.entity[col.field] | numberOrNull}}</div>' },
            { name: 'Created Date', field: 'createDate', width: '120', cellFilter: "date:'dd-MMM-yy hh:mm:a'", visible: false, enableFiltering: false },
            { name: 'Updated Date', field: 'updatedDate', width: '120', cellFilter: "date:'dd-MMM-yy hh:mm:a'", visible: false, enableFiltering: false },

            // { field: '         ', name: '       ', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center" ><button type="button" ng-if="row.entity.transactionType==\'Payment\'" class="btn btn-xs btn-default" style="background-color:green;color:white"  ng-click="grid.appScope.getPrintChequeTransactionScreen(row, \'/bank-cash/bank-book\')" uib-tooltip="Print Cheque" tooltip-append-to-body="true" tooltip-placement="bottom"><i class="fa fa-print"></i></button></div>', width: 34, enableFiltering: false, enableSorting: false, enableColumnMenus: false, enableHiding: false },
            // { field: '  ', name: '  ', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center"><button type="button"  class="btn btn-xs btn-default"  ng-click="grid.appScope.downloadReceiptAndVouchers(row, \'pdf\')" uib-tooltip="Download transaction" tooltip-append-to-body="true" tooltip-placement="bottom"><i class="fa fa-download" ></i></button></div>', width: 34, enableFiltering: false, enableSorting: false, enableColumnMenus: false, enableHiding: false },
            // { field: '    ', name: '   ', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center"><button type="button"  class="btn btn-xs btn-default"  ng-click="grid.appScope.getViewTransactionScreen(row, \'/bank-cash/bank-book\')" uib-tooltip="View transaction" tooltip-append-to-body="true" tooltip-placement="bottom"><i class="fa fa-eye"></i></button></div>', width: 34, enableFiltering: false, enableSorting: false, enableColumnMenus: false, enableHiding: false },
            // { field: ' ', name: '', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center"><button type="button"  class="btn btn-xs btn-default"  ng-click="grid.appScope.getUpdateTransactionScreen(row, \'/bank-cash/bank-book\')" uib-tooltip="Update transaction" tooltip-append-to-body="true" tooltip-placement="bottom"><i class="fa fa-edit"></i></button></div>', width: 34, enableFiltering: false, enableSorting: false, enableColumnMenus: false, enableHiding: false },
            // { field: '  ', name: ' ', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center"><button type="button"  class="btn btn-xs btn-default"  ng-click="grid.appScope.getDeleteTransactionScreen(row,\'/bank-cash/bank-book\')"  uib-tooltip="Delete transaction" tooltip-append-to-body="true" tooltip-placement="bottom"><i class="fa fa-trash-alt" ></i></button></div>', width: 34, enableFiltering: false, enableSorting: false, enableColumnMenus: true, enableHiding: false },
            {
                field: '   ',
                name: '   ',
                cellTemplate: ' <div class="btn-group" uib-dropdown dropdown-append-to-body is-open="status.isopen3">' +
                    '<button  uib-dropdown-toggle class="sm-btn btn-secondary dropdown-toggle" type="button"> Action <span class="caret"></span></button>' +
                    '<ul class="dropleft-menu dropdown-menu-right" uib-dropdown-menu role="menu" style="max-height: 100px; overflow-y: auto;" >' +
                    '<li role="menuitem"><a href="" ng-click="grid.appScope.getUpdateTransactionModal(row)"><i class="fa fa-edit mr-10"></i>Update Transaction</a></li>' +
                    '<li role="menuitem"><a href="" ng-click="grid.appScope.getViewTransactionModal(row)"><i class="fa fa-eye mr-10"></i>View Transaction</a></li>' +
                    '<li role="menuitem"><a href="" ng-click="grid.appScope.printCheque(row)"><i class="fa fa-print mr-10"></i>Print Cheque</a></li>' +
                    '<li role="menuitem" ng-show = "row.entity.transactionType==\'Payment\'"><a href="" ng-click="grid.appScope.printPayment(row)"><i class="fas fa-print mr-10"></i>Print Payment</a></li>' +
                    '<li role="menuitem" ng-show = "row.entity.transactionType==\'Receipt\'"><a href="" ng-click="grid.appScope.printReceipt(row)"><i class="fas fa-print mr-10"></i>Print Receipt</a></li>' +
		    '<li role="menuitem" ng-show = "row.entity.transactionType==\'Contra\'" ><a href="" ng-click="grid.appScope.printContra(row)"><i class="fas fa-print mr-10"></i>Print Contra</a></li>' +
                    '<li role="menuitem"><a href="" ng-click="grid.appScope.confirmSendMail(row)"><i class="fa fa-paper-plane mr-10"></i>Send Email</a></li>' +
                    '<li role="menuitem"><a href="" ng-click="grid.appScope.getDeleteTransactionModal(row)"><i class="fa fa-trash-alt mr-10"></i>Delete Transaction</a></li></ul></div>',
                enableFiltering: false,
                width: '80',
                enableSorting: false,
                enableColumnMenus: false,
                enableHiding: false
            },
            { name: 'subGroupID', field: 'groupID', visible: false, enableHiding: false },
            { name: 'amount', field: 'amount', visible: false, enableHiding: false },
            { name: 'ledgerID', field: 'ledgerID', visible: false, enableHiding: false }

        ]


    };


//bank Transaction List
    $rootScope.ReconciliationBankTransactionlist = {
        enableColumnResizing: true,
        enableFiltering: true,
        enableSorting: true,
        enableGridMenu: true,
        showGridFooter: true,
        showColumnFooter: true,
        fastWatch: true,
        multiSelect: true,
        enableCellEditOnFocus: true,
        enableColumnMenus: false,
        enableCellEdit: false,
        rowEditWaitInterval: -1,
        exporterMenuPdf: false,


        onRegisterApi: function (gridApi) {
            $scope.gridApi = gridApi;
            $scope.gridApi.core.notifyDataChange(uiGridConstants.dataChange.ALL);

        },

        exporterFieldCallback: function (grid, row, col, value) {
            return grid.getCellDisplayValue(row, col);
        },

        columnDefs: [
            { name: 'ID', field: 'transactionNumber', width: '50', enableFiltering: false, enableCellEdit: false, visible: false },
            { name: 'Voucher id', field: 'additionalProps.invoiceNO', width: '130', visible: false ,enableFiltering: false,},

            { name: 'Seq No', field: 'transactionID', width: '50', enableFiltering: false, visible: false },
            { name: 'Date', field: 'transactionDate', width: '90', cellFilter: 'date:"dd-MMM-yy"', enableFiltering: false, enableColumnMenus: false },
            {
                name: 'Bank Date',
                field: 'bankDate',
                width: '110',
                headerCellClass: 'text-right',
                enableCellEdit: false,
                cellFilter: 'date:"dd-MM-yyyy"',
                enableFiltering: false,
                cellTemplate: '<div class="ui-grid-cell-contents "  style="text-align:right">{{row.entity[col.field] | date:"dd-MMM-yy"}} <i class="fa fa-calendar" style="padding-left:10px;cursor:pointer"  ng-click="grid.appScope.showBankDateScreen(row,\'RL\')""></i></div>'

            },
            {
                name: 'Particulars',
                field: 'ledgerName',
                width: '240',
                enableColumnMenus: true,
                cellTemplate: '<div class="ui-grid-cell-contents"  ><div style="text-align:left;float:left" >{{row.entity[col.field]}}</div>  <div class="btn btn-xs btn-default " style="text-align:right;float:right"  uib-tooltip="{{row.entity.description|noteFilter:row.entity.creatorName:row.entity.updaterName}}" tooltip-append-to-body="true" tooltip-placement="right"  ><i class="fa fa-info"></i></div></div>'
                //                cellTemplate: '<div class="ui-grid-cell-contents" uib-tooltip="{{row.entity.ledgerName}}"  tooltip-append-to-body="true" tooltip-placement="top" ><div class="btn btn-xs " style="text-align:right;float:right;font-size:16px;"  uib-tooltip="{{grid.appScope.showTags(row.entity.ledgerTags,row.entity.projectTags)}}" tooltip-append-to-body="true" tooltip-placement="right"  ng-click="grid.appScope.editReportGroupRow(row)"><i class="fa fa-tag"></i></div><div style="text-align:left;float:left" >{{row.entity[col.field]}}</div> </div>',

            },
            { name: 'Notes', field: 'description', width: '150', enableColumnMenus: true, visible: false },
            { name: 'Doc Ref ID', field: 'docID', width: '100', visible: false },
            { name: 'Type', field: 'transactionType', width: '150', visible: false },
            { name: 'Tx Mode', field: 'transactionMode', width: '100', visible: false },
            { name: 'Reference No.', field: 'refNumber', width: '110', visible: false },
            {
                name: 'Receipt (Dr.)',
                field: 'debitAmt',
                cellFilter: 'numberOrNull',
                width: '150',
                headerCellClass: 'text-right',
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">{{row.entity[col.field] | numberOrNull}}</div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{grid.appScope.currencyValue}} {{col.getAggregationValue()| number:2}}</div>'
            },
            {
                name: 'Payment (Cr.)',
                field: 'creditAmt',
                cellFilter: 'numberOrNull',
                width: '150',
                headerCellClass: 'text-right',
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">{{row.entity[col.field] | numberOrNull}}</div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{grid.appScope.currencyValue}} {{col.getAggregationValue()| number:2}}</div>'
            },
            { name: 'Balance', field: 'balance', cellFilter: 'numberOrNull', visible: true, width: '150', headerCellClass: 'text-right', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">{{row.entity[col.field] | numberOrNull}}</div>' },
            { name: 'Created Date', field: 'createDate', width: '120', cellFilter: "date:'dd-MMM-yy hh:mm:a'", visible: false, enableFiltering: false },
            { name: 'Updated Date', field: 'updatedDate', width: '120', cellFilter: "date:'dd-MMM-yy hh:mm:a'", visible: false, enableFiltering: false },

            // { field: '         ', name: '       ', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center" ><button type="button" ng-if="row.entity.transactionType==\'Payment\'" class="btn btn-xs btn-default" style="background-color:green;color:white"  ng-click="grid.appScope.getPrintChequeTransactionScreen(row, \'/bank-cash/bank-book\')" uib-tooltip="Print Cheque" tooltip-append-to-body="true" tooltip-placement="bottom"><i class="fa fa-print"></i></button></div>', width: 34, enableFiltering: false, enableSorting: false, enableColumnMenus: false, enableHiding: false },
            // { field: '  ', name: '  ', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center"><button type="button"  class="btn btn-xs btn-default"  ng-click="grid.appScope.downloadReceiptAndVouchers(row, \'pdf\')" uib-tooltip="Download transaction" tooltip-append-to-body="true" tooltip-placement="bottom"><i class="fa fa-download" ></i></button></div>', width: 34, enableFiltering: false, enableSorting: false, enableColumnMenus: false, enableHiding: false },
            // { field: '    ', name: '   ', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center"><button type="button"  class="btn btn-xs btn-default"  ng-click="grid.appScope.getViewTransactionScreen(row, \'/bank-cash/bank-book\')" uib-tooltip="View transaction" tooltip-append-to-body="true" tooltip-placement="bottom"><i class="fa fa-eye"></i></button></div>', width: 34, enableFiltering: false, enableSorting: false, enableColumnMenus: false, enableHiding: false },
            // { field: ' ', name: '', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center"><button type="button"  class="btn btn-xs btn-default"  ng-click="grid.appScope.getUpdateTransactionScreen(row, \'/bank-cash/bank-book\')" uib-tooltip="Update transaction" tooltip-append-to-body="true" tooltip-placement="bottom"><i class="fa fa-edit"></i></button></div>', width: 34, enableFiltering: false, enableSorting: false, enableColumnMenus: false, enableHiding: false },
            // { field: '  ', name: ' ', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center"><button type="button"  class="btn btn-xs btn-default"  ng-click="grid.appScope.getDeleteTransactionScreen(row,\'/bank-cash/bank-book\')"  uib-tooltip="Delete transaction" tooltip-append-to-body="true" tooltip-placement="bottom"><i class="fa fa-trash-alt" ></i></button></div>', width: 34, enableFiltering: false, enableSorting: false, enableColumnMenus: true, enableHiding: false },
            {
                field: '   ',
                name: '   ',
                cellTemplate: ' <div class="btn-group" uib-dropdown dropdown-append-to-body is-open="status.isopen3">' +
                    '<button  uib-dropdown-toggle class="sm-btn btn-secondary dropdown-toggle" type="button"> Action <span class="caret"></span></button>' +
                    '<ul class="dropleft-menu dropdown-menu-right" uib-dropdown-menu role="menu" style="max-height: 100px; overflow-y: auto;" >' +
                    '<li role="menuitem"><a href="" ng-click="grid.appScope.getUpdateTransactionModal(row)"><i class="fa fa-edit mr-10"></i>Update Transaction</a></li>' +
                    '<li role="menuitem"><a href="" ng-click="grid.appScope.getViewTransactionModal(row)"><i class="fa fa-eye mr-10"></i>View Transaction</a></li>' +
                    '<li role="menuitem"><a href="" ng-click="grid.appScope.printCheque(row)"><i class="fa fa-print mr-10"></i>Print Cheque</a></li>' +
                    '<li role="menuitem" ng-show = "row.entity.transactionType==\'Payment\'"><a href="" ng-click="grid.appScope.printPayment(row)"><i class="fas fa-print mr-10"></i>Print Payment</a></li>' +
                    '<li role="menuitem" ng-show = "row.entity.transactionType==\'Receipt\'"><a href="" ng-click="grid.appScope.printReceipt(row)"><i class="fas fa-print mr-10"></i>Print Receipt</a></li>' +
                    '<li role="menuitem"><a href="" ng-click="grid.appScope.confirmSendMail(row)"><i class="fa fa-paper-plane mr-10"></i>Send Email</a></li>' +
                    '<li role="menuitem"><a href="" ng-click="grid.appScope.getDeleteTransactionModal(row)"><i class="fa fa-trash-alt mr-10"></i>Delete Transaction</a></li></ul></div>',
                enableFiltering: false,
                width: '80',
                enableSorting: false,
                enableColumnMenus: false,
                enableHiding: false
            },
            { name: 'subGroupID', field: 'groupID', visible: false, enableHiding: false },
            { name: 'amount', field: 'amount', visible: false, enableHiding: false },
            { name: 'ledgerID', field: 'ledgerID', visible: false, enableHiding: false }

        ]


    };


    $scope.transactionLedgerEntries = {
        enableColumnResizing: false,
        enableFiltering: false,
        enableSorting: false,
        enableGridMenu: false,
        showGridFooter: true,
        showColumnFooter: true,
        enableColumnMenus: false,
        fastWatch: true,
        multiSelect: true,
        enableCellEditOnFocus: true,
        exporterMenuPdf: false,

        onRegisterApi: function (gridApi) {
            $scope.gridApi = gridApi;
            $scope.gridApi.core.notifyDataChange(uiGridConstants.dataChange.ALL);

        },

        columnDefs: [
            { name: 'ID', field: 'ledgerID', width: '50', visible: false },
             {
                name: 'Ledger Name',
                field: 'ledgerName',
                cellTemplate: '<div class="ui-grid-cell-contents"  tooltip-append-to-body="true" tooltip-placement="top" ><div class="btn btn-xs " style="text-align:right;float:right;font-size:16px;"  uib-tooltip="{{grid.appScope.showTags(row.entity.detailedTags || row.entity.ledgerTags, row.entity.projectTags)}}" tooltip-append-to-body="true" tooltip-placement="right"  ng-click="grid.appScope.editReportGroupRow(row)"><i class="fa fa-tag"></i></div><div style="text-align:left;float:left" >{{row.entity[col.field]}}</div> </div>',
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="color: black;text-align:right">Total: </div>'
            },
          //  {
          //      name: '     ',
          //      enableFiltering: false,
          //      enableSorting: false,
          //      width: '35',
          //      cellTemplate:
          //          '<div class="ui-grid-cell-contents">' +
          //          '<button type="button" class="btn btn-xs btn-default" ' +
          //          'ng-click="grid.appScope.AddDoubleEntryCostCenterList(row.entity.amount, row.entity)" ' +
          //          'uib-tooltip="{{grid.appScope.getCostCenterTooltip(row.entity)}}" ' +
          //          'tooltip-append-to-body="true" tooltip-placement="bottom" >' +
          //          '<i class="fa fa-plus"></i>' +
          //          '</button>' +
          //          '</div>'
          //  }, 

     {
    name: '     ',
    enableFiltering: false,
    enableSorting: false,
    width: '40',
    cellTemplate:
        `<div class="ui-grid-cell-contents text-center">
            <button type="button" class="btn btn-xs btn-default"
                ng-if="!row.entity.itemID"
                ng-click="grid.appScope.AddDoubleEntryCostCenterList(row.entity.amount, row.entity)"
                uib-tooltip="{{grid.appScope.getCostCenterTooltip(row.entity)}}"
                tooltip-append-to-body="true" tooltip-placement="bottom">
                <i class="fa fa-plus"></i>
            </button>
            <button type="button" class="btn btn-xs btn-primary"
                ng-if="row.entity.itemID"
                uib-tooltip="{{grid.appScope.getCostCenterTooltip(row.entity)}}"
                tooltip-append-to-body="true" tooltip-placement="bottom">
                 CC
            </button>
        </div>`
},

{
                name: 'Debit',
                field: 'debit', 
                enableSorting: false,
                enableFiltering: false,
                cellFilter: 'numberOrNull',
                width: '150',
                headerCellClass: 'text-right',
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">{{row.entity[col.field] | numberOrNull}}</div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="color: black;text-align:right"><i class="fa fa-rupee-sign"></i> {{col.getAggregationValue()| number:2}}</div>'
            },
            {
                name: 'Credit',
                field: 'credit',
                enableFiltering: false,
                enableSorting: false,
                cellFilter: 'numberOrNull',
                width: '150',
                headerCellClass: 'text-right',
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">{{row.entity[col.field] | numberOrNull}}</div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style=";color: black;text-align:right"><i class="fa fa-rupee-sign"></i> {{col.getAggregationValue()| number:2}}</div>'
            },
            { name: ' ', enableFiltering: false, enableSorting: false, width: '35', cellTemplate: ' <div  class="ui-grid-cell-contents"  ><button type="button"  class="btn btn-xs btn-default " ng-disabled="grid.appScope.transaction.transactionID && row.entity.currencyID != 1" ng:click="grid.appScope.removeGridRow(row)" uib-tooltip="Delete ledger" tooltip-append-to-body="true" tooltip-placement="bottom"><i class="fa fa-trash-alt"></button></div>' },
            { name: '  ', field: 'ledgerTags', width: '5', visible: true, enableHiding: false },
            { name: '', field: 'projectTags', width: '5', visible: true, enableHiding: false },
            { name: 'invLineItemID', field: 'invLineItemID', visible: false },
            { name: 'itemID', field: 'itemID', visible: false },
        ],
    };




    //---------------------------Grid End-----------------------------------//

    //---------------------------Modal Start---------------------------------//

    //----------------------------- update Transaction Modal ---------------------------//

    // //Remove grid row
    // $scope.removeGridRow = function (row) {
    //     var index = $scope.transactionLedgerEntries.data.indexOf(row.entity);
    //     $scope.transactionLedgerEntries.data.splice(index, 1);
    //     $scope.transaction.isUpdated = "Y";
    // };
    $scope.removeGridRow = function (row) {
        console.log(row.entity);

        if (row.entity.creditDebitFlag == 'C') {
            $scope.journal.type = 'C';
        } else {
            $scope.journal.type = 'D';
        }

        $scope.journal.amount = Math.abs(row.entity.amount);

        console.log($scope.transactionLedgerEntries.data.length);

        if ($scope.transactionLedgerEntries.data.length == 1) {
            console.log('Inside Transaction length is zero');
            $scope.journal.amount = 0;
            $scope.journal.type = 'D';
        }

        var index = $scope.transactionLedgerEntries.data.indexOf(row.entity);
        $scope.transactionLedgerEntries.data.splice(index, 1);
        $scope.transaction.isUpdated = "Y";

        // Recalculate total debit and credit after removing the row
        $scope.TotalDebit = calculateDebitTotal($scope.transactionLedgerEntries.data);
        $scope.TotalCredit = calculateCreditTotal($scope.transactionLedgerEntries.data);

        // Calculate the absolute difference between TotalDebit and TotalCredit
        var absoluteDifference = Math.abs($scope.TotalDebit - $scope.TotalCredit);

        // Set $scope.journal.amount to the absolute difference
        $scope.journal.amount = absoluteDifference;
    };

    $scope.getUpdateTransactionModal = function (row) {
        // console.log(row);
        // $scope.transactionID = row.entity.transactionID;

        // //ledgerID = $scope.ledger.selected.ledgerID;

        // fromDate = $scope.dateRange.start.format("YYYY-MM-DD");
        // toDate = $scope.dateRange.end.format("YYYY-MM-DD");
        // // console.log(ledgerID, fromDate, toDate);
        // $scope.transaction = {};
        // $scope.transaction = row.entity;
        // // $scope.transaction.transactionNumber = row.entity.transactionNumber;
        $scope.getViewTransaction(row.entity.transactionID);


        $scope.transaction.transactionDate = new Date(row.entity.transactionDate);
        $scope.transaction.DefaultCurrencyID = 0;
        $scope.journal.amount =0;


        // $scope.transaction.transactionMode = row.entity.transactionMode;
        // $scope.transaction.refNumber = row.entity.refNumber;
        // $scope.transaction.docID = row.entity.docID;

        // $scope.transaction.ledgerName = row.entity.ledgerName;
        // $scope.transaction.description = row.entity.description;
        $scope.modalInstance = $uibModal.open({
            size: 'lg',
            backdrop: 'static',
            templateUrl: 'components/BankandCash/views/updateTransactionModal.html',
            scope: $scope
        });
    };

    //----------------------------- view Transaction Modal ---------------------------//
    $scope.getViewTransactionModal = function (row) {
        console.log(row);
        $scope.transactionID = row?.entity?.transactionID || row.entity.txID;
        // $scope.transactionNumber = row.entity.transactionNumber;
        // $scope.transactionType = row.entity.transactionType;
        // $scope.transactionDate = row.entity.transactionDate;
        // $scope.transactionMode = row.entity.transactionMode;
        // $scope.refNumber = row.entity.refNumber;
        // $scope.docID = row.entity.docID;
        // $scope.ledgerName = row.entity.ledgerName;
        // $scope.description = row.entity.description;
        $scope.getViewTransaction($scope.transactionID);
        $scope.ViewmodalInstance = $uibModal.open({
            size: 'lg',
            backdrop: 'static',
            templateUrl: 'components/BankandCash/views/viewTransactionModal.html',
            scope: $scope
        });
    };

    $scope.closeViewModal = function () {
        $scope.ViewmodalInstance.close('cancelModal');
    };


    //----------------------------- delete Transaction Modal ---------------------------//
    $scope.deleteType = { selected: null }
    $scope.deleteTransaction = {};
    $scope.getDeleteTransactionModal = function (row) {
        console.log(row);

        ledgerID = $scope.ledger.selected.ledgerID;
        fromDate = $scope.dateRange.start.format("YYYY-MM-DD");
        toDate = $scope.dateRange.end.format("YYYY-MM-DD");
        console.log(ledgerID, fromDate, toDate);

        $scope.deleteTransaction.transactionID = row.entity.transactionID;
        $scope.deleteTransaction.ledgerName = row.entity.ledgerName;
        $scope.deleteTransaction.amount = row.entity.amount;
        $scope.deleteTransaction.description = row.entity.description;

        $scope.modalInstance = $uibModal.open({
            size: 'lg',
            backdrop: 'static',
            templateUrl: 'components/BankandCash/views/deleteTransaction.html',
            scope: $scope
        });
    };

    $scope.closeDeleteModal = function () {
        $scope.modalInstance.close('cancelModal');
    };


    //Get import reconcile screen	
    $scope.getImportReconcileScreen = function (type, screen, ledger) {
        console.log(ledger);
        console.log(screen);

        if (ledger.selected == null) {
            $rootScope.resultModal('3', 'Information', 'Please select Ledger ', '', true, false);
        } else {
            $scope.bank = { selected: null };
            $scope.bank.AccountLedgerName = ledger.selected.strAccountHeadName;
            $scope.bank.ledgerID = ledger.selected.ledgerID;
            // $scope.disabled = true;
            $scope.bank.template = { selected: null }
            $scope.showMsg = false;
            $scope.statmentLable = screen;
            $scope.type = type;
            $scope.bankDateRange = moment().range(
                moment().startOf("month").startOf("day"),
                moment().endOf("month").startOf("day"));
            if (type == 'IB') {
                $scope.btnLable = 'Import';
            } else if (type == 'RB') {
                $scope.btnLable = 'Reconcile';
            }
            $scope.modalInstance = $uibModal.open({
                size: 'm',
                backdrop: 'static',
                templateUrl: 'components/BankandCash/views/modal-import-bank-statement.html',
                scope: $scope
            });
        }

    }




    //Get import reconcile screen	
    $scope.getImportCSVScreen = function (type, screen, ledger) {
        console.log(ledger);
        console.log(screen);

        if (ledger.selected == null) {
            $rootScope.resultModal('3', 'Information', 'Please select Ledger ', '', true, false);
        } else {
            $scope.bank = { selected: null };
            $scope.bank.AccountLedgerName = ledger.selected.strAccountHeadName;
            $scope.bank.ledgerID = ledger.selected.ledgerID;
            // $scope.disabled = true;
            $scope.bank.template = { selected: null }
            $scope.showMsg = false;
            $scope.statmentLable = screen;
            $scope.type = type;
            $scope.bankDateRange = moment().range(
                moment().startOf("month").startOf("day"),
                moment().endOf("month").startOf("day"));
            if (type == 'IB') {
                $scope.btnLable = 'Import';
            } else if (type == 'RB') {
                $scope.btnLable = 'Reconcile';
            }
            $scope.modalInstance = $uibModal.open({
                size: 'm',
                backdrop: 'static',
                templateUrl: 'components/BankandCash/views/modal-import-csv.html',
                scope: $scope
            });
        }

    }


    //Show update bank suspense screen 
    $scope.getUpdateBankSuspenseScreen = function (row, screen) {
        console.log(row.entity)
        // $scope.add = { rootID: 3 };
        $scope.suspenseTransaction = {};
        $scope.suspenseTransaction.txTags = { selected: null };
        $scope.suspenseTransaction.transactionDate = new Date(row.entity.valueDate);;
        if (row.entity.deposit > 0) {
    			$scope.creditDebitFlag = 'C';
	} else if (row.entity.withdrawal > 0) {
    			$scope.creditDebitFlag = 'D';
	} else {
    			$scope.creditDebitFlag = row.entity.txType;
    			console.log('Default Type', row.entity.txType);
	}
       // if (row.entity.txType == 'CR' || row.entity.txType == 'C' || row.entity.txType == 'CD') {
 	if (row.entity.deposit > 0 ) {
            /* Transaction types*/
             $rootScope.transactionTypeList = [
                { data: '1', label: 'Receipt' },
               // { data: '2', label: 'Payment' },
                { data: '3', label: 'Contra' },
            ];
            $scope.rootType = '2';
            $scope.add = { rootID: 3 };
            $scope.suspenseTransaction.transactionType = { selected: { data: '1', label: 'Receipt' } };
            //$scope.suspenseTransaction.transactionType = { selected: { data: '2', label: 'Payment' } };
            // if(row.entity.deposit == 0){
            //     $scope.suspenseTransaction.amount = row.entity.withdrawal;
            // }else{
            //     $scope.suspenseTransaction.amount = row.entity.deposit;
            // }
            $scope.suspenseTransaction.amount = (row.entity.deposit === 0) ? row.entity.withdrawal : row.entity.deposit;
            // $scope.suspenseTransaction.amount = row.entity.deposit;
            //console.log('txtype is DR');
            $scope.getBankVoucherTypeList('Receipt',$scope.suspenseTransaction.transactionDate);

            console.log('txtype is CR');

       // } else if (row.entity.txType == 'DR' || row.entity.txType == 'D' || row.entity.txType == 'DB') {
  } else {
            /* Transaction types*/
             $rootScope.transactionTypeList = [
               // { data: '1', label: 'Receipt' },
                { data: '2', label: 'Payment' },
                { data: '3', label: 'Contra' },
            ];
            $scope.rootType = '1';
            $scope.add = { rootID: 4 };

            $scope.suspenseTransaction.transactionType = { selected: { data: '2', label: 'Payment' } };

            // $scope.suspenseTransaction.transactionType = { selected: { data: '1', label: 'Receipt' } };
            // if(row.entity.withdrawal == 0){
            //     $scope.suspenseTransaction.amount = row.entity.deposit;
            // }else{
            //     $scope.suspenseTransaction.amount = row.entity.withdrawal;
            // }
            $scope.suspenseTransaction.amount = (row.entity.withdrawal === 0) ? row.entity.deposit : row.entity.withdrawal;
            $scope.getBankVoucherTypeList('Payment',$scope.suspenseTransaction.transactionDate);

            // $scope.suspenseTransaction.amount = row.entity.withdrawal;
            //console.log('txtype is CR');
            console.log('txtype is DR');
        }

 	if(row.entity.suspenceLedgerID == 0){
        $scope.member = { selected: null };

        }else{
           $scope.member = {selected:{"ledgerID":row.entity.suspenceLedgerID,"strAccountHeadName":row.entity.suspenseLedgerName}}
        }
        $scope.suspenseTransaction.transactionMode = 'Cheque';
        $scope.suspenseTransaction.refNumber = row.entity.referenceNumber;
        $scope.suspenseTransaction.description = row.entity.description;
        $scope.bankLedgerID = row.entity.bankLedgerID;
        $scope.suspenseTransaction.bankID = row.entity.id;
        $scope.message = "";

        $scope.modalInstance = $uibModal.open({
            size: 'm',
            backdrop: 'static',
            templateUrl: 'components/BankandCash/views/modal-import-transaction.html',
            scope: $scope

        });


    }



    //-----------------------------get Transaction view---------------------------//
    $scope.getViewTransaction = function (transactionID) {
        $scope.message = '';
        $scope.loaderMessage = 'Fetching Details....';
        $scope.promise = null;
        $scope.transaction = {};
	$scope.transactionFixed = {};
        $scope.viewList = {};
        $scope.totalCr = 0;
        $scope.totalDb = 0;

	$scope.totalInrCr = 0;
	$scope.totalInrDb = 0;

        $scope.transactionLedgerEntries.data = [];
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var requestData = { transactionID: transactionID };
        console.log(requestData)
        $scope.promise = AccountService.getViewTransactionApi(requestData, config)
            .success(function (responseData, status, headers, config) {
                console.log(responseData);
                $scope.viewList = responseData.data.ledgerEntries;
                console.log($scope.viewList);
                $scope.transaction = {};
                $scope.transaction = responseData.data;
                $scope.transactionFixed = responseData.data.amount;

                $scope.transaction.transactionDate = new Date(responseData.data.transactionDate);
                $scope.transactionLedgerEntries.data = responseData.data.ledgerEntries;

 		// $scope.transaction.Currency = { selected: { "currencyID": responseData.data.currencyID, "currencyCode": responseData.data.currencyCode, "currencySymbol": responseData.data.currencySymbol } };

                 $scope.transaction.DefaultCurrencyID = responseData.data.currencyID;
                 console.log(responseData.data.currencyID);

                // $scope.totalCr = 0;
                // $scope.totalDb = 0;
                // angular.forEach($scope.viewList, function (value, key) {
                //     $scope.totalCr = $scope.totalCr + value.credit;
                //     $scope.totalDb = $scope.totalDb + value.debit;
                // });

                $scope.totalCr = 0;
$scope.totalDb = 0;
$scope.totalInrCr = 0;
$scope.totalInrDb = 0;

angular.forEach($scope.viewList, function (value) {
    $scope.totalCr += value.credit || 0;
    $scope.totalDb += value.debit || 0;
    $scope.totalInrCr += value.inrCredit || 0;
    $scope.totalInrDb += value.inrDebit || 0;
});
 		var keepGoing = true;
                angular.forEach($rootScope.currencyList, function(value, key) {
                  console.log(value.currencyID ,value.currencyCode);
                  if (keepGoing) {
                      if (value.currencyID == responseData.data.currencyID){
                        // console.log("Inside IF");
                        console.log(value.currencyID + ': ' + value.currencyCode);	
                        $scope.transaction.Currency = { selected: { "currencyID": value.currencyID, "currencyCode": value.currencyCode, "currencySymbol": value.currencySymbol } };
                        console.log("AFter for each loop getting actual currency",$scope.currency);
                        $scope.currencySymbol = $sce.trustAsHtml($scope.currency.selected.currencySymbol);
                        console.log("Currency Symbol" , $scope.currencySymbol);
                        keepGoing = false;
                      }
                  } 
                 });
                $rootScope.loading = false;
            }).error(function (responseData, status) {
                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, responseData.statusCode, responseData.message);
            });
    };


  //ShowTags
    $scope.showTags = function (ledgerTag, projectTag) {

        // console.log(ledgerTag+ '<- projectTag--> '+projectTag)        
        if ((ledgerTag == null) || (ledgerTag == undefined)) {
            ledgerTag = "";
        }
        if (projectTag == null || projectTag == undefined) {
            projectTag = ""
        }

        var gridNotes = "Report Groups: " + ledgerTag + projectTag;
        return gridNotes;
    };
    //----------------------------- Add Ledger Modal ---------------------------//
    $scope.getAddLedgerScreen = function () {
        $scope.modalLedgerInstance = $uibModal.open({
            size: 'lg',
            backdrop: 'static',
            templateUrl: 'components/accountInfo/views/addledger.html',
            scope: $scope
        });
    };

    //Show bank date screen
    $scope.showBankDateScreen = function (row, screenType) {
        console.log(row);
        console.log(screenType);
        ledgerID = $scope.ledger.selected.ledgerID;
        fromDate = $scope.dateRange.start;
        toDate = $scope.dateRange.end;
        $scope.bank = {};
        $scope.row = {};
        $scope.showUnreconcileButton = false;
        $scope.bank.transactionID = row.entity.transactionID;
        $scope.popup1 = { opened: false };
        if (screenType == 'UL') {
            $scope.bank.bankDate = new Date(row.entity.transactionDate);
            $scope.showUnreconcileButton = false;
            $scope.screenTitle = 'ADD';
            $scope.buttonTitle = 'Add';
        } else if (screenType == 'RL') {
            $scope.bank.bankDate = new Date(row.entity.transactionDate);
            $scope.showUnreconcileButton = true;
            $scope.screenTitle = 'UPDATE';
            $scope.buttonTitle = 'Update';
        }

        $scope.bank.amount = row.entity.amount;
        $scope.bank.ledgerName = row.entity.ledgerName;
        $scope.bank.screenType = screenType;

        $scope.dateOptions.minDate = new Date(row.entity.transactionDate);
        $scope.dateOptions.maxDate = new Date();

        // $scope.row = row;

        $scope.modalInstance = $uibModal.open({
            size: 'm',
            backdrop: 'static',
            templateUrl: 'components/BankandCash/views/modal-update-bank-date.html',
            scope: $scope

        });
    };


    //Get notification screen
    $scope.showNotificationScreen = function (message, UploadedData) {
        $('body').removeClass('modal-open').css('padding-right', '');
        console.log(UploadedData);
        $scope.ledgerData = {
            "message": message,
            "UploadedData": UploadedData
        };
        $scope.NotificationModalInstance = $uibModal.open({
            size: 'm',
            backdrop: 'static',
            templateUrl: 'components/BankandCash/views/Confirmation-modal.html',
            scope: $scope

        });
    };

    //----------------------------------Cash book------------------------------------//
    //----------------------------- Add Receipt Modal ---------------------------//
    $scope.getAddReceiptModal = function (Receipt) {
        $rootScope.transactionType = Receipt;
        $scope.modalInstance = $uibModal.open({
            size: 'lg',
            backdrop: 'static',
            templateUrl: 'components/accountInfo/views/addReceipt.html',
            scope: $scope
        });
    };

    //----------------------------- Add Payment Modal ---------------------------//
    $scope.getAddPaymentModal = function (Payment) {
        $rootScope.transactionType = Payment;
        $scope.modalInstance = $uibModal.open({
            size: 'lg',
            backdrop: 'static',
            templateUrl: 'components/accountInfo/views/addPaymentModal.html',
            scope: $scope
        });
    };

    //----------------------------- Add Contra Modal ---------------------------//
    $scope.getAddContraModal = function (Contra) {
        $rootScope.transactionType = Contra;
        $scope.modalInstance = $uibModal.open({
            size: 'lg',
            backdrop: 'static',
            templateUrl: 'components/accountInfo/views/addContraModal.html',
            scope: $scope
        });
    };



    //-------------------------------------------------Bank Book--------------------------------------//

    //Get notification screen
    $scope.showNotification = function (message) {
        //console.log($scope.ledger);
        $scope.ledgerData = {
            "message": message,
        };
        $('body').removeClass('modal-open').css('padding-right', '');
        $scope.NotificationModalInstance = $uibModal.open({
            size: 'm',
            backdrop: 'static',
            templateUrl: 'components/BankandCash/views/notificationModal.html',
            scope: $scope

        });
    };

    $scope.AddMoreCloseModal = function (Data) {
        console.log(Data);
        var previousTransactionDate = $scope.transaction.transactionDate;
        $scope.transaction = {};
        $scope.Bankledger = {};
        $scope.transactionLedgerEntries.data = [];

        $scope.Bankledger = {
            selected: {
                "ledgerID": Data.ledgerID,
                "strAccountHeadName": Data.strAccountHeadName,
                "rootGroupName": Data.rootGroupName,
                "strAccountPrimaryHead": Data.strAccountPrimaryHead,
                "categoryID": Data.categoryID
            }
        };

        $scope.transaction = { statusID: 0 };
        $scope.transaction.transactionType = $rootScope.transactionType;
        $scope.transaction.transactionMode = 'Cheque';
        $scope.transaction.transactionDate = previousTransactionDate;
	$scope.transaction.Currency = { selected: { "currencyID": 1, "currencyCode": "INR", "currencySymbol": "&#x20b9;" } };
        $scope.transaction.currencyRate = '1';
        $scope.getVoucherTypeList($rootScope.transactionType);

        $scope.NotificationModalInstance.close('cancelModal');
        $('body').removeClass('modal-open').css('padding-right', '');
    };

    $scope.CancleSuccessModal = function (Data) {
        $scope.closeModal()
        $scope.NotificationModalInstance.close('cancelModal');

        $scope.ledgerID = Data.ledgerID;
        $scope.fromDate = $scope.dateRange.start.format("YYYY-MM-DD");
        $scope.toDate = $scope.dateRange.end.format("YYYY-MM-DD");

        $scope.getStatement($scope.ledgerID, $scope.fromDate, $scope.toDate);

    };


    //---------------------- Add Single Entry Transaction --------------------------------//
    $scope.addTransactionSingleEntry = function (transaction) {
        ledgerEntries = [];
        //console.log(transaction);
        var txDate = $filter('date')(transaction.transactionDate, 'yyyy-MM-dd');
        console.log(txDate);
        $scope.loaderMessage = 'Creating New Transaction....';
        $scope.promise = null;
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var txVO = {
            "ledgerEntries": $scope.transactionLedgerEntries.data,
            "transactionType": $rootScope.transactionType,
            "refNumber": transaction.refNumber,
            "description": transaction.description,
            "docID": transaction.docID,
            "transactionMode": transaction.transactionMode,
            "transactionDate": txDate,
            "amount": transaction.amount,
            "autoInc": true,
            "isDeleted": transaction.statusID,
            "orgID": $rootScope.orgID,
            "additionalProps": {
                "chequeName":transaction?.chequeName,
                "voucherId": transaction?.selected?.id,
                "voucherName":transaction?.selected?.voucherName,
                "invoiceNO":transaction?.selected?.formattedID ? transaction.selected.formattedID : undefined

            },
            "currencyRate": transaction.currencyRate,
            "currencyAmount": transaction.amount,
            "currencyBalance": transaction.amount,
            "currencyID": transaction.Currency.selected.currencyID,
            "currencyRate": transaction.currencyRate,
        };
        console.log(txVO)
        var requestData = txVO;
        $scope.promise = AccountService.addTransactionApi(requestData, $rootScope.requestHeaders)
            .success(function (responseData, status, headers, config) {
                // $scope.closeModal();
                // $rootScope.resultModal('1', 'Success', responseData.message, '', true, false);
                $scope.showNotification(responseData.message);
                // $scope.getStatement();
                $rootScope.loading = false;
            }).error(function (data, status) {
                $rootScope.loading = false;
                $rootScope.resultModal('2', 'Error', data.message, '', true, false);
            });
    };


    //----------------------------- getBankBookAddReceiptModal ---------------------------//
    $scope.getBankBookAddReceiptModal = function (Receipt, ledgerData, ledgerID) {
        console.log(ledgerData);
        $rootScope.Data = ledgerData;
        $rootScope.transactionType = Receipt;
        if (ledgerID == undefined || ledgerID == null) {
            $rootScope.resultModal('3', 'Information', 'Please Select Ledgers A/c for Statement', '', true, false);
        } else {

            $scope.modalInstance = $uibModal.open({
                size: 'lg',
                backdrop: 'static',
                templateUrl: 'components/BankandCash/views/addReceipt.html',
                scope: $scope
            });
        }
    };


    $scope.Bankledger = { selected: null };
    $scope.initAddReceipt = function (Data) {
        console.log($rootScope.transactionType, Data);
        $scope.transaction = {};
        $scope.Bankledger = {
            selected: {
                "ledgerID": Data.ledgerID,
                "strAccountHeadName": Data.strAccountHeadName,
                "rootGroupName": Data.rootGroupName,
                "strAccountPrimaryHead": Data.strAccountPrimaryHead,
                "categoryID": Data.categoryID
            }
        };
        console.log($scope.Bankledger);
        $scope.add = { rootID: 3 };
        $scope.transaction = { statusID: 0 };
        $scope.transaction.transactionType = $rootScope.transactionType;
        $scope.transaction.transactionDate = new Date();
        $scope.transactionLedgerEntries.data = [];
        $scope.getVoucherTypeList($rootScope.transactionType);

	$scope.transaction.Currency = { selected: { "currencyID": 1, "currencyCode": "INR", "currencySymbol": "&#x20b9;" } };
        $scope.transaction.currencyRate = '1';


    };


    //Change Bank Account
    $scope.changeReceiptBankAccount = function (categoryID) {
        console.log(categoryID);
        //Bank Account
        if (categoryID == 64) {
            $scope.transaction.transactionMode = 'Cheque';
            $scope.requiredRef = true;
        } else if (categoryID == 65) {
            $scope.transaction.transactionMode = 'Cash';
            $scope.requiredRef = false;
            $scope.transaction.refNumber = '';
        } else if (categoryID == 101) {
            $scope.transaction.transactionMode = '';
        }
    };


    //Update Payment mode
    $scope.updatePaymentMode = function (txType, txMode) {
        // console.log(txType+txMode);
        if (txType == 'Receipt' || txType == 'Payment') {
            if (txMode == 'Cash') {
                $scope.requiredRef = false;
                $scope.transaction.refNumber = '';
            } else {
                $scope.requiredRef = true;
                $scope.transaction.refNumber = '';
            }

        } else {
            $scope.requiredRef = false;
            $scope.transaction.refNumber = '';

        }
    };



    $scope.transaction.ReceivedFromledger = { selected: null };
    $scope.transaction.ledgerTags = { selected: null };
    //---------------------- add Receipt Transaction --------------------------------//
    $scope.addSingleEntryReceipt = function (transaction, Bankledger) {
        if ($scope.transaction.ledgerTags == null) {
            //console.log($scope.transaction.hashComments.selected);
            $scope.transaction.ledgerTags = '';
        } else {
            var ledgerTags = ArrayService.createProjectTagStringByArray($scope.transaction.ledgerTags);
            $scope.transaction.ledgerTags = ledgerTags;
        }
        //--------Bank Ledger Details(Deposit A/c) -------//
        $scope.debit = {
            "ledgerID": Bankledger.selected.ledgerID,
            "ledgerName": Bankledger.selected.strAccountHeadName,
            "credit": '0.00',
            "debit": transaction.amount,
            "amount": transaction.amount,
            "creditDebitFlag": "D",

            //Currency Detail
            "currencyAmount": transaction.amount,
            "currencyID": $scope.transaction.Currency.selected.currencyID,
            "currencyRate": $scope.transaction.currencyRate,

            "ledgerTags": $scope.transaction.ledgerTags,
            "projectTags": " ",
        };

        $scope.transactionLedgerEntries.data.push($scope.debit);


        //--------Receivable Ledger Details -------//
        $scope.credit = {
            "ledgerID": transaction.ReceivedFromledger.ledgerID,
            "ledgerName": transaction.ReceivedFromledger.strAccountHeadName,
            "credit": transaction.amount,
            "debit": '0.00',
            "amount": transaction.amount,
            "creditDebitFlag": "C",

             //Currency Detail
            "currencyAmount": transaction.amount,
            "currencyID": $scope.transaction.Currency.selected.currencyID,
            "currencyRate": $scope.transaction.currencyRate,

            "ledgerTags": $scope.transaction.ledgerTags,
            "projectTags": " ",
        };

        $scope.transactionLedgerEntries.data.push($scope.credit);

        $scope.addTransactionSingleEntry(transaction);

    };


    //----------------------------- getBankBookAddPaymentModal ---------------------------//
    $scope.getBankBookAddPaymentModal = function (Payment, ledgerData, ledgerID) {
        console.log(Payment, ledgerData, ledgerID)
        $rootScope.transactionType = Payment;
        $rootScope.Data = ledgerData;
        if (ledgerID == undefined || ledgerID == null) {
            $rootScope.resultModal('3', 'Information', 'Please Select Ledgers A/c for Statement', '', true, false);
        } else {

            $scope.modalInstance = $uibModal.open({
                size: 'lg',
                backdrop: 'static',
                templateUrl: 'components/BankandCash/views/addPayment.html',
                scope: $scope
            });
        }
    };


    $scope.Bankledger = { selected: null };
    $scope.initAddPayment = function (Data) {
        console.log($rootScope.transactionType, Data);
        $scope.Bankledger = {
            selected: {
                "ledgerID": Data.ledgerID,
                "strAccountHeadName": Data.strAccountHeadName,
                "rootGroupName": Data.rootGroupName,
                "strAccountPrimaryHead": Data.strAccountPrimaryHead,
                "categoryID": Data.categoryID
            }
        };
        $scope.transaction = {};
        $scope.add = { rootID: 4 };
        $scope.transaction = { statusID: 0 };
        $scope.transaction.transactionType = $rootScope.transactionType;
        $scope.transaction.transactionDate = new Date();
        $scope.transactionLedgerEntries.data = [];
        $scope.getVoucherTypeList($rootScope.transactionType);

	$scope.transaction.Currency = { selected: { "currencyID": 1, "currencyCode": "INR", "currencySymbol": "&#x20b9;" } };
        $scope.transaction.currencyRate = '1';


    };



    $scope.transaction.payTo = { selected: null };
    //---------------------- Add Payment Transaction --------------------------------//
    $scope.addSingleEntryPayment = function (transaction, Bankledger) {
        if ($scope.transaction.ledgerTags == null) {

            $scope.transaction.ledgerTags = '';
        } else {
            var ledgerTags = ArrayService.createProjectTagStringByArray($scope.transaction.ledgerTags);
            $scope.transaction.ledgerTags = ledgerTags;
        }
        //--------Bank (From A/c) -------//
        $scope.credit = {
            "ledgerID": Bankledger.selected.ledgerID,
            "ledgerName": Bankledger.selected.strAccountHeadName,
            "credit": transaction.amount,
            "debit": '0.00',
            "amount": transaction.amount,
            "creditDebitFlag": "C",

             //Currency Detail
            "currencyAmount": transaction.amount,
            "currencyID": $scope.transaction.Currency.selected.currencyID,
            "currencyRate": $scope.transaction.currencyRate,

            "ledgerTags": $scope.transaction.ledgerTags,
            "projectTags": " ",
        };

        $scope.transactionLedgerEntries.data.push($scope.credit);

        //--------Pay To Ledger Details -------//
        $scope.debit = {
            "ledgerID": transaction.payTo.ledgerID,
            "ledgerName": transaction.payTo.strAccountHeadName,
            "credit": '0.00',
            "debit": transaction.amount,
            "amount": transaction.amount,
            "creditDebitFlag": "D",

              //Currency Detail
            "currencyAmount": transaction.amount,
            "currencyID": $scope.transaction.Currency.selected.currencyID,
            "currencyRate": $scope.transaction.currencyRate,

            "ledgerTags": $scope.transaction.ledgerTags,
            "projectTags": " ",
        };

        $scope.transactionLedgerEntries.data.push($scope.debit);

        $scope.addTransactionSingleEntry(transaction);

    };


    //----------------------------- getBankBookAddContraModal ---------------------------//
    $scope.getBankBookAddContraModal = function (Contra, ledgerData, ledgerID) {
        console.log(Contra, ledgerData, ledgerID);
        $rootScope.transactionType = Contra;
        $rootScope.Data = ledgerData;
        if (ledgerID == undefined || ledgerID == null) {
            $rootScope.resultModal('3', 'Information', 'Please Select Ledgers A/c for Statement', '', true, false);
        } else {
            $scope.modalInstance = $uibModal.open({
                size: 'lg',
                backdrop: 'static',
                templateUrl: 'components/BankandCash/views/addContra.html',
                scope: $scope
            });
        }
    };

    $scope.Bankledger = { selected: null };
    $scope.initAddContra = function (Data) {
        console.log($rootScope.transactionType);
        console.log(Data.ledgerID);
        // $scope.transaction.FromAcc = { selected: null };
        $scope.Bankledger = {
            selected: {
                "ledgerID": Data.ledgerID,
                "strAccountHeadName": Data.strAccountHeadName,
                "rootGroupName": Data.rootGroupName,
                "strAccountPrimaryHead": Data.strAccountPrimaryHead,
                "categoryID": Data.categoryID
            }
        };
        $scope.transaction = {};
        $scope.transaction.transactionMode = "Cheque"
        $scope.transaction.transactionType = $rootScope.transactionType;
        $scope.transaction.transactionDate = new Date();
        $scope.transactionLedgerEntries.data = [];
        $scope.getVoucherTypeList($rootScope.transactionType);

	$scope.transaction.Currency = { selected: { "currencyID": 1, "currencyCode": "INR", "currencySymbol": "&#x20b9;" } };
        $scope.transaction.currencyRate = '1';


    };



    $scope.transaction.FromAcc = { selected: null };
    $scope.transaction.txTags = { selected: null };


    //   $scope.Bankledger = { selected: null };
    //    $scope.initAddContra = function (Data) {
    //        console.log($rootScope.transactionType, Data);

    //       $scope.Bankledger = {
    //           selected: {
    // "ledgerID": Data.ledgerID,
    // "strAccountHeadName": Data.strAccountHeadName,
    // "rootGroupName": Data.rootGroupName,
    //  "strAccountPrimaryHead": Data.strAccountPrimaryHead,
    //    "categoryID": Data.categoryID
    //  }
    //};

    // $scope.transaction = {};
    // $scope.transaction.transactionType = $rootScope.transactionType;
    //   $scope.transaction.transactionDate = new Date();
    //     $scope.transactionLedgerEntries.data = [];
    //   };



    //   $scope.transaction.FromAcc = { selected: null };
    //   $scope.transaction.txTags = { selected: null };
    //---------------------- Add Payment Transaction --------------------------------//
    $scope.addSingleEntryContra = function (transaction, Bankledger) {
        if ($scope.transaction.txTags == null) {

            $scope.transaction.txTags = '';
        } else {
            var ledgerTags = ArrayService.createProjectTagStringByArray($scope.transaction.txTags);
            $scope.transaction.txTags = ledgerTags;
        }

        //--------From A/c -------//
        $scope.credit = {
            "ledgerID": Bankledger.selected.ledgerID,
            "ledgerName": Bankledger.selected.strAccountHeadName,
            "credit": transaction.amount,
            "debit": '0.00',
            "amount": transaction.amount,
            "creditDebitFlag": "C",

            //Currency Detail
            "currencyAmount": transaction.amount,
            "currencyID": $scope.transaction.Currency.selected.currencyID,
            "currencyRate": $scope.transaction.currencyRate,

            "ledgerTags": $scope.transaction.txTags,
            "projectTags": " ",
        };

        $scope.transactionLedgerEntries.data.push($scope.credit);

        //--------To Account -------//
        $scope.debit = {
            "ledgerID": transaction.FromAcc.selected.ledgerID,
            "ledgerName": transaction.FromAcc.selected.strAccountHeadName,
            "credit": '0.00',
            "debit": transaction.amount,
            "amount": transaction.amount,
            "creditDebitFlag": "D",

            //Currency Detail
            "currencyAmount": transaction.amount,
            "currencyID": $scope.transaction.Currency.selected.currencyID,
            "currencyRate": $scope.transaction.currencyRate,

            "ledgerTags": $scope.transaction.txTags,
            "projectTags": " ",
        };

        $scope.transactionLedgerEntries.data.push($scope.debit);

        if (transaction.FromAcc.ledgerID == Bankledger.selected.ledgerID) {
            $rootScope.resultModal('3', 'Information', 'Please select different Bank Accounts', '', true, false);
        } else {
            $scope.addTransactionSingleEntry(transaction);
        };
    }







    //---------------------------Modal End---------------------------------//

    //----------------------------- Init Add ledgers --------------------------------------//
    $scope.initAddLedger = function () {
        $scope.getGroupList();
        $scope.getProjectTagList();
        $scope.addLedger = {};
        $scope.addLedger.ledgerType = "D";
        $scope.addLedger.accType = { selected: { data: '1', label: 'Regular' } };
        $scope.addLedger.accountGroupID = { selected: null };
        $scope.addLedger.intOpnBalance = 0;
        $scope.addLedger.openingBalance = 0;
        $scope.addLedger.projectTags = { selected: null };
        $scope.addLedger.effectiveDate = new Date();
    }

    $scope.ledger = { selected: null };
    //Get bank statement list	
    $scope.getBankStatement = function (ledgerId, fromDate, toDate) {
        console.log(ledgerId, fromDate, toDate);
        $scope.message = '';
        $scope.bankStatementList.data = [];
        var fromDate = fromDate.format("YYYY-MM-DD");
        var toDate = toDate.format("YYYY-MM-DD");
        if (ledgerId == undefined || ledgerId == null) {
            $rootScope.resultModal('3', 'Information', 'Please select bank for statement', '', true, false);
        } else {
            $scope.loaderMessage = 'Fetching statement....';
            $scope.promise = null;
            //console.log("getTransactionList --> Leadger Id: "+ledgerId+" From: "+$scope.dateRange.start.format("YYYY-MM-DD")+" To: "+$scope.dateRange.end.format("YYYY-MM-DD"));
            var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
            var data = { ledgerID: ledgerId, fromDate: fromDate, toDate: toDate };
            $scope.promise = BankAndCashService.getBankStatementList(data, config)

                .success(function (data, status, headers, config) {
                    console.log(data);

                    $scope.bankStatementList.data = data.data;

                    $rootScope.loading = false;
                }).error(function (data, status) {
                    $rootScope.errorResponseHandler(status, data.status, data.message);
                });
        }
    };




   $scope.resetBankStatementGrid = function(newLedgerID) {
    if ($scope.previousLedgerID && $scope.previousLedgerID !== newLedgerID) {
        // Ledger has changed, reset the grid
        $scope.bankStatementList.data = [];

        // Reset BankDateRange to current month's range
        $scope.BankDateRange = {
            start: moment().startOf("month").startOf("day"),
            end: moment().endOf("month").startOf("day")
        };

        // Optionally, you can trigger the API call again with the reset date range
       // $scope.getBankStatement(newLedgerID, $scope.BankDateRange.start, $scope.BankDateRange.end);
    }
    // Store the current ledger ID for future comparison
    $scope.previousLedgerID = newLedgerID;
};
    
    //Get bank statement list	
    $scope.getUnReconciled = function (ledgerId, fromDate, toDate) {
        $scope.message = '';
        $scope.Reconciliation = { selectedIndex: 1 };
        $scope.unReconciliationList.data = [];
        var fromDate = fromDate.format("YYYY-MM-DD");
        var toDate = toDate.format("YYYY-MM-DD");
        if (ledgerId == undefined || ledgerId == null) {
            $rootScope.resultModal('3', 'Information', 'Please select bank for statement', '', true, false);
        } else {
            $scope.loaderMessage = 'Fetching statement....';
            $scope.promise = null;
            //console.log("getTransactionList --> Leadger Id: "+ledgerId+" From: "+$scope.dateRange.start.format("YYYY-MM-DD")+" To: "+$scope.dateRange.end.format("YYYY-MM-DD"));
            var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
            var data = { bankLedgerID: ledgerId, fromDate: fromDate, toDate: toDate };
            $scope.promise = BankAndCashService.getUnReconciledList(data, config)
                .success(function (data, status, headers, config) {
                    console.log(data);

                    $scope.unReconciliationList.data = data.data;
  		    let totalDebitAmt = 0; // Initialize total for debitAmt
                    let totalCreditAmt = 0; // Initialize total for creditAmt
                    
                    for (let i = 0; i < data.data.length; i++) {
                        const transaction = data.data[i]; // Get each transaction object
                        console.log(transaction); // Log the transaction object
                    
                        // Add debitAmt and creditAmt to their respective totals
                        totalDebitAmt += transaction.debitAmt || 0; // Add debitAmt, handling undefined values
                        totalCreditAmt += transaction.creditAmt || 0; // Add creditAmt, handling undefined values
                    }
                    
                    // Assign the calculated totals to scope variables
                    $scope.DebitTotalAmount = totalDebitAmt;
                    $scope.CreditTotalAmount = totalCreditAmt;

                    $rootScope.loading = false;
                }).error(function (data, status) {
                    $rootScope.errorResponseHandler(status, data.status, data.message);
                });
        }
    };
    //Get bank statement list	
    //Get bank statement list	
    $scope.getReconciledStatement = function (ledgerId, fromDate, toDate) {
        $scope.message = '';
        $scope.ReconciliationBankTransactionlist.data = [];
        var fromDate = fromDate.format("YYYY-MM-DD");
        var toDate = toDate.format("YYYY-MM-DD");
        if (ledgerId == undefined || ledgerId == null) {
            $rootScope.resultModal('3', 'Information', 'Please select bank for statement', '', true, false);
        } else {
            $scope.loaderMessage = 'Fetching statement....';
            $scope.promise = null;
            //console.log("getTransactionList --> Leadger Id: "+ledgerId+" From: "+$scope.dateRange.start.format("YYYY-MM-DD")+" To: "+$scope.dateRange.end.format("YYYY-MM-DD"));
            var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
            var data = { bankLedgerID: ledgerId, fromDate: fromDate, toDate: toDate };
            $scope.promise = BankAndCashService.getReconciledStatementList(data, config)

                .success(function (data, status, headers, config) {
                    console.log(data.data.transactionList);
                    $scope.ReconciliationBankTransactionlist.data = data.data.transactionList;
                    $scope.openingBalance = data.data.openingBalance;
                    $scope.closingBalance = data.data.closingBalance;
                    $rootScope.loading = false;
                }).error(function (data, status) {
                    $rootScope.errorResponseHandler(status, data.status, data.message);
                });
        }
    };
    //Get Ledger Balance	
    $scope.getLedgerBalanceDetails = function (ledgerId, fromDate, toDate) {
        $scope.message = '';
        //$scope.reconciliationList.data = [];
        var fromDate = fromDate.format("YYYY-MM-DD");
        var toDate = toDate.format("YYYY-MM-DD");
        if (ledgerId == undefined || ledgerId == null) {
            $rootScope.resultModal('3', 'Information', 'Please select bank for statement', '', true, false);
        } else {
            $scope.loaderMessage = 'Fetching statement....';
            $scope.promise = null;
            //console.log("getTransactionList --> Leadger Id: "+ledgerId+" From: "+$scope.dateRange.start.format("YYYY-MM-DD")+" To: "+$scope.dateRange.end.format("YYYY-MM-DD"));
            var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
            var data = { ledgerID: ledgerId, fromDate: fromDate, toDate: toDate };
            $scope.promise = BankAndCashService.getLedgerBalance(data, config)

                .success(function (data, status, headers, config) {
                    console.log(data.data);
                    $scope.LedgerClosingBalance = data.data.closingBalance;
                    console.log($scope.LedgerClosingBalance);
                    //  $scope.reconciliationList.data = data.data.transactionList;
                    $rootScope.loading = false;
                }).error(function (data, status) {
                    $rootScope.errorResponseHandler(status, data.status, data.message);
                });
        }
    };


    //-----------------------------getStatement---------------------------//
    $scope.ledger = { selected: null };
    $scope.getStatement = function (ledgerID, fromDate, toDate, toggleValue) {

        console.log(toggleValue);
        if (ledgerID == null || ledgerID == undefined) {
            $rootScope.resultModal('3', 'Information', 'Please select Ledger ', '', true, false);
        } else {
            // $scope.statementTab = { selectedIndex: 1 };
            // $scope.flags.refresh = true;
            $scope.cashStatementList.data = [];
            console.log(ledgerID, fromDate, toDate);
            $rootScope.fDate = fromDate;
            $rootScope.TDate = fromDate;
            var fromDate = fromDate.format("YYYY-MM-DD");
            var toDate = toDate.format("YYYY-MM-DD");
            console.log(fromDate);
            console.log(toDate);
            $scope.message = '';
            $scope.loaderMessage = 'Fetching Details....';
            $scope.promise = null;
            var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
            var bankType = toggleValue == true ? 'bankDate' : undefined;
            var requestData = { ledgerID: ledgerID, fromDate: fromDate, toDate: toDate, Type: bankType };
            console.log(requestData)
            $scope.promise = AccountService.getStatementApi(requestData, config)
                .success(function (responseData, status, headers, config) {
                    console.log(responseData.data);
                    $scope.bankTransactionlist.data = responseData.data.transactionList;
                    $scope.cashStatementList.data = responseData.data.transactionList;
                    $scope.balance = responseData.data.closingBalance;
                    console.log($scope.balance);
                    $scope.previousbalance = responseData.data.openingBalance;
                    console.log($scope.previousbalance);
                    console.log($scope.bankTransactionlist.data);
                    console.log($scope.cashStatementList.data);
                    $rootScope.loading = false;
                }).error(function (responseData, status) {
                    $rootScope.loading = false;
                    $rootScope.errorResponseHandler(status, responseData.statusCode, responseData.message);
                });
        }
    };


    $scope.toggleApi = function (ledgerID, fromDate, toDate, toggleValue) {
        console.log(ledgerID, fromDate, toDate, toggleValue);
        if (toggleValue == false) {
            $scope.getStatement(ledgerID, fromDate, toDate, toggleValue);
        } else {
            $scope.getStatement(ledgerID, fromDate, toDate, toggleValue);
        }
    }


    // import bank statement transaction for suspense entry	  
    $scope.importStatmentTransaction = function () {

        var txDate = $scope.suspenseTransaction.transactionDate;
        var dt = new Date(txDate);
        var transactionDate = $filter('date')(dt, 'yyyy-MM-dd');
        var success = DateService.compareLockDate($scope.socLockDate, transactionDate);
        $scope.impTx = { selected: { data: $scope.suspenseTransaction.transactionType.selected.data, label: $scope.suspenseTransaction.transactionType.selected.label } };
        if (success == true) {
            console.log('success');
            $scope.suspenseTransaction.societyID = $rootScope.orgID;
            $scope.suspenseTransaction.createdBy = "1";
            $scope.suspenseTransaction.updatedBy = "1";
            $scope.suspenseTransaction.transactionDate = transactionDate;
            $scope.suspenseTransaction.bankDate = transactionDate;
            $scope.suspenseTransaction.autoInc = true;
            $scope.suspenseTransaction.transactionNumber = 0;
            $scope.suspenseTransaction.docID = "";
            $scope.suspenseTransaction.ledgerID  = $scope.member?.selected?.ledgerID;
   	    $scope.suspenseTransaction.additionalProps = {
               "chequeName": null,
                "voucherId": $scope.suspenseTransaction?.Voucher.selected?.id ?$scope.suspenseTransaction?.Voucher.selected?.id : null,
                "voucherName": $scope.suspenseTransaction?.Voucher.selected?.voucherName ? $scope.suspenseTransaction?.Voucher.selected?.voucherName : null,
                "invoiceNO": $scope.suspenseTransaction?.Voucher.selected?.formattedID ? $scope.suspenseTransaction?.Voucher.selected?.formattedID : null,
            };
            $scope.suspenseTransaction.transactionType = $scope.suspenseTransaction.transactionType.selected.label;
            console.log($scope.suspenseTransaction.transactionType);
            if ($scope.suspenseTransaction.txTags.selected == null) {
                // console.log($scope.transaction.hashComments.selected);
                $scope.suspenseTransaction.txTags = '';
            } else {
                var ledgerTags = ArrayService.createProjectTagStringByArray($scope.suspenseTransaction.txTags.selected);
                $scope.suspenseTransaction.txTags = ledgerTags;
            }
            $scope.items = [];
            if (($scope.suspenseTransaction.transactionType == 'Receipt' || $scope.suspenseTransaction.transactionType == 'Contra') && ($scope.creditDebitFlag == 'CR' || $scope.creditDebitFlag == 'C' || $scope.creditDebitFlag == 'CD')) {
                console.log($scope.creditDebitFlag);

                //bank ledger entry
                $scope.ledgerEntryBank = {
                    "ledgerID": $scope.bankLedgerID,
                    "amount": $scope.suspenseTransaction.amount,
                    "balance": $scope.suspenseTransaction.amount,
                    "creditDebitFlag": 'D',
                    "ledgerTags": $scope.suspenseTransaction.txTags,
                };
                //member ledger entry
                $scope.ledgerEntryMember = {
                    "ledgerID": $scope.member.selected.ledgerID,
                    "amount": $scope.suspenseTransaction.amount,
                    "balance": $scope.suspenseTransaction.amount,
                    "creditDebitFlag": 'C',
                    "ledgerTags": $scope.suspenseTransaction.txTags,
                };

                $scope.items.push($scope.ledgerEntryBank);
                $scope.items.push($scope.ledgerEntryMember);
                $scope.suspenseTransaction.ledgerEntries = $scope.items;
                console.log($scope.suspenseTransaction.ledgerEntries)

            } else if (($scope.suspenseTransaction.transactionType == 'Payment' || $scope.suspenseTransaction.transactionType == 'Contra') && ($scope.creditDebitFlag == 'DR' || $scope.creditDebitFlag == 'D' || $scope.creditDebitFlag == 'DB')) {
                //member ledger entry
                console.log($scope.creditDebitFlag);
                console.log($scope.suspenseTransaction.transactionType);
                $scope.ledgerEntryMember = {
                    "ledgerID": $scope.member.selected.ledgerID,
                    "amount": $scope.suspenseTransaction.amount,
                    "balance": $scope.suspenseTransaction.amount,
                    "creditDebitFlag": 'D',
                    "ledgerTags": $scope.suspenseTransaction.txTags,
                };
                //bank ledger entry
                $scope.ledgerEntryBank = {
                    "ledgerID": $scope.bankLedgerID,
                    "amount": $scope.suspenseTransaction.amount,
                    "balance": $scope.suspenseTransaction.amount,
                    "creditDebitFlag": 'C',
                    "ledgerTags": $scope.suspenseTransaction.txTags,
                };

                $scope.items.push($scope.ledgerEntryMember);
                $scope.items.push($scope.ledgerEntryBank);
                $scope.suspenseTransaction.ledgerEntries = $scope.items;
                console.log($scope.suspenseTransaction.ledgerEntries)
            }
            console.log($scope.items)
            $scope.loaderMessage = 'importing transaction ....';
            $scope.promise = null;
            console.log($scope.suspenseTransaction);
            var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
            var data = $scope.suspenseTransaction;
            $scope.promise = BankAndCashService.InsertSingleTransaction(data, config)
                .success(function (data, status, headers, config) {
                    // $scope.suspenseTransaction = {};
                    var message = data.message
                    $scope.loading = false;
                    $scope.getBankStatement($scope.bankLedgerID, $scope.BankStatementDateRange.start, $scope.BankStatementDateRange.end);
                    $rootScope.resultModal('1', 'Success', message, '', true, false);
                    $scope.closeModal();
                }).error(function (data, status) {
                    $rootScope.loading = false;

                    //  $rootScope.errorResponseHandler(status,data.status,data.message);	
                    $scope.suspenseTransaction.transactionType = { selected: { data: $scope.impTx.selected.data, label: $scope.impTx.selected.label } };
                    $scope.message = data.message;
                });

        } else {
            $scope.message = "Transaction can not be updated against before lock date " + $scope.socLockDate;
            $rootScope.resultModal('3', 'Information', $scope.message, '', true, false);

        }

    };

    //Reconcilied Transaction
    $scope.addBankDate = function (bank, bankDate) {
        $scope.message = '';
        //var transactionDate = bankDate.format("YYYY-MM-DD");
        var transactionDate = $filter('date')(bankDate, 'yyyy-MM-dd');
        $scope.loaderMessage = 'Fetching statement....';
        $scope.promise = null;

        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var data = { transactionID: bank.transactionID, bankDate: transactionDate };
        console.log(data);
        console.log(ledgerID, fromDate, toDate);
        $scope.promise = BankAndCashService.transactionReconcile(data, config)
            .success(function (data, status, headers, config) {
                console.log(data);
                $scope.getStatement(ledgerID, fromDate, toDate);
                $scope.getUnReconciled(ledgerID, fromDate, toDate);

                $rootScope.resultModal('1', 'Success', data.message, '', true, false);
                $scope.closeModal()
                $rootScope.loading = false;
            }).error(function (data, status) {
                $rootScope.errorResponseHandler(status, data.status, data.message);
            });
    }

    //Unreconcilied Transaction
    $scope.UnreconciliedTransaction = function (bank) {
        $scope.message = '';
        $scope.loaderMessage = 'Fetching statement....';
        $scope.promise = null;
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var data = { transactionID: bank.transactionID };
        console.log(data);
        console.log(ledgerID, fromDate, toDate);
        $scope.promise = BankAndCashService.transactionUnReconcile(data, config)
            .success(function (data, status, headers, config) {
                console.log(data);
                $scope.getStatement(ledgerID, fromDate, toDate);
                $scope.getUnReconciled(ledgerID, fromDate, toDate);
                $rootScope.resultModal('1', 'Success', data.message, '', true, false);
                $scope.closeModal()
                $rootScope.loading = false;
            }).error(function (data, status) {
                $rootScope.errorResponseHandler(status, data.status, data.message);
            });
    }


    //upload
    $scope.importReconcileStatement = function (bank) {
        $scope.loaderMessage = 'File Uploading ....';
        $scope.UploadedBankStatementList.data = [];
        console.log(bank);
        // console.log(bank.date.selected.data);
        // console.log(bank.file);
        // console.log(bank.selected.ledgerID);
        // console.log(bank.template.selected.data);
        Details = {
            'file': bank.file,
            'bankLedgerID': bank.ledgerID,
            'templateID': bank.template.selected.data,
            'dateFormat': bank.date.selected.data
        };
        var data = new FormData();
        for (var key in Details)
            data.append(key, Details[key]);
        //  console.log('Data Console', data);
        var config = {
            transformRequest: angular.identity,
            headers: { 'Content-Type': undefined }
        }
        // console.log('Config Console', config);
        $scope.message = '';
        $scope.promise = null;
        $scope.promise = $http.post($rootScope.gatewayRouter + '/finance/banks/upload', data, config)
            .then(function successCallback(response) {
                $scope.UploadedData = response.data.data;
                $scope.fromDate = response.data.data.fromDate;
                $scope.toDate = response.data.data.toDate;
                $scope.bankLedgerID = response.data.data.bankLedgerID;
                console.log(response.data.data.bankStatement);
                $scope.UploadedBankStatementList.data = response.data.data.bankStatement;
                //$scope.closeModal();
                //$scope.showNotificationScreen(response.data.message, $scope.UploadedData);
                // $rootScope.resultModal('1', 'Success', response.data.message, '', true, false);
                console.log($scope.UploadedData);
                if ($scope.UploadedData.status == "Failed") {
                    $rootScope.errorResponseHandler('2', 'Danger', $scope.UploadedData.notes, '', true, false);
                }
                $rootScope.loading = false;
            }, function errorCallback(response) {
                $rootScope.errorResponseHandler('2', 'Danger', 'Unable to Upload File', '', true, false);

            });
    }




    $scope.importCSVStatement = function (bank) {
        $scope.loaderMessage = 'File Uploading ....';
        $scope.UploadedBankStatementList.data = [];
        console.log(bank);
        // console.log(bank.date.selected.data);
        // console.log(bank.file);
        // console.log(bank.selected.ledgerID);
        // console.log(bank.template.selected.data);
        Details = {
            'file': bank.file,
            'bankLedgerID': bank.ledgerID,
            'templateID': bank.template.selected.data,
            'dateFormat': bank.date.selected.data
        };
        var data = new FormData();
        for (var key in Details)
            data.append(key, Details[key]);
        //  console.log('Data Console', data);
        var config = {
            transformRequest: angular.identity,
            headers: { 'Content-Type': undefined }
        }
        // console.log('Config Console', config);
        $scope.message = '';
        $scope.promise = null;
        $scope.promise = $http.post($rootScope.gatewayRouter + '/finance/banks/uploadCSV', data, config)
            .then(function successCallback(response) {
                $scope.UploadedData = response.data.data;
                $scope.fromDate = response.data.data.fromDate;
                $scope.toDate = response.data.data.toDate;
                $scope.bankLedgerID = response.data.data.bankLedgerID;
                console.log(response.data.data.bankStatement);
                $scope.UploadedBankStatementList.data = response.data.data.bankStatement;
                //$scope.closeModal();
                //$scope.showNotificationScreen(response.data.message, $scope.UploadedData);
                // $rootScope.resultModal('1', 'Success', response.data.message, '', true, false);
                console.log($scope.UploadedData);
                if ($scope.UploadedData.status == "Failed") {
                    $rootScope.errorResponseHandler('2', 'Danger', $scope.UploadedData.notes, '', true, false);
                }
                $rootScope.loading = false;
            }, function errorCallback(response) {
                $rootScope.errorResponseHandler('2', 'Danger', 'Unable to Upload File', '', true, false);

            });
    }


    //Confirm Upload
    $scope.ConfirmUpload = function (UploadedData, fromDate, toDate, bankLedgerID) {
        console.log(UploadedData, fromDate, toDate, bankLedgerID);
        var from_date = $filter('date')(fromDate, 'yyyy-MM-dd');
        var to_date = $filter('date')(toDate, 'yyyy-MM-dd');
        // console.log(from_date);
        $scope.message = '';
        $scope.loaderMessage = 'Fetching statement....';
        $scope.promise = null;
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var jobVO = UploadedData;
        $scope.promise = BankAndCashService.ConfirmUpload(jobVO, config)
            .success(function (data, status, headers, config) {
                console.log(data);
                $scope.getBankStatement(bankLedgerID, from_date, to_date)
                $rootScope.resultModal('1', 'Success', data.message, '', true, false);
                $scope.closeModal()
                $rootScope.loading = false;
            }).error(function (data, status) {
                $rootScope.errorResponseHandler(status, data.status, data.message);
            });
    }


	//to check Duplicate ledger entries
    function isDuplicateLedger(ledgerID) {
        return $scope.transactionLedgerEntries.data.some(entry => entry.ledgerID === ledgerID);
    }

    // Add journal entry	
    $scope.addJournalEntry = function (transactionDate, societyLockDate, memberLockDate) {
        $scope.transaction.amount = Math.abs($scope.journal.amount);
        //console.log($scope.journal.ledger.selected.ledgerID);
        if (($scope.transactionLedgerEntries.data == '' || $scope.transactionLedgerEntries.data == null) && ($scope.journal.type != "D")) {
            $rootScope.resultModal('3', 'Information', 'Inital journal entry should be debit', '', true, false);
        } else {
            // if ($scope.journal.ledger.selected.ledgerID == $scope.transactionLedgerEntries.data.ledgerID || $scope.journal.type == "C") {
            //     $rootScope.resultModal('3', 'Information', 'Please select different Bank Accounts', '', true, false);
            // } else {
            if ($scope.journal.amount == undefined || parseFloat($scope.journal.amount) == 0) {
                $rootScope.resultModal('3', 'Information', 'Amount should be greater than 0 or Valid Amount', '', true, false);
            } else {
                var dt = new Date(transactionDate);
                var txDate = $filter('date')(dt, 'yyyy-MM-dd');
                var societyLockDt = $filter('date')(societyLockDate, 'yyyy-MM-dd');
                var memberLockDt = $filter('date')(memberLockDate, 'yyyy-MM-dd');
                //console.log(txDate);
                var success = DateService.validateLockDate(txDate, societyLockDt, memberLockDt)

                if (success == true) {
                    var n = $scope.transactionLedgerEntries.data.length + 1;
                    $scope.transaction.isUpdated = "Y";
                    //console.log( $scope.transaction.isUpdated);
                    $scope.journalFormData = {};
                    console.log($scope.journal)
                    if ($scope.journal.ledgerTags.selected == null) {
                        //console.log($scope.transaction.hashComments.selected);
                        $scope.journal.ledgerTags = '';
                    } else {
                        var ledgerTags = ArrayService.createProjectTagStringByArray($scope.journal.ledgerTags.selected);
                        $scope.journal.ledgerTags = ledgerTags;
                    }
                    //	 console.log('ledgerTags'+$scope.journal.ledgerTags)
                    // console.log('projectTags'+$scope.journal.ledger.selected.projectTags)

                    if ($scope.journal.type == "D") {
                        // console.log($scope.journal.ledger.selected.strAccountHeadName);	 
                        $scope.journalFormData = {
                            "ledgerID": $scope.journal.ledger.selected.ledgerID,
                            "ledgerName": $scope.journal.ledger.selected.strAccountHeadName,
                            "credit": '0.00',
                            "debit": $scope.journal.amount,
                            "amount": $scope.journal.amount,
                            "creditDebitFlag": $scope.journal.type,

                            //currency Detail
                            "currencyAmount": $scope.journal.amount,
                            "currencyID": $scope.transaction.Currency.selected.currencyID,
                            "currencyRate": $scope.transaction.currencyRate,

                            "ledgerTags": $scope.journal.ledgerTags,
                            "projectTags": $scope.journal.ledger.selected.projectTags,

			     //Cost center
                            "costCentersList": angular.copy($scope.journal.costCentersList || [])

                        };
                    } else {
                        $scope.journalFormData = {
                            "ledgerID": $scope.journal.ledger.selected.ledgerID,
                            "ledgerName": $scope.journal.ledger.selected.strAccountHeadName,
                            "credit": $scope.journal.amount,
                            "debit": '0.00',
                            "amount": $scope.journal.amount,
                            "creditDebitFlag": $scope.journal.type,

                              //currency Detail
                            "currencyAmount": $scope.journal.amount,
                            "currencyID": $scope.transaction.Currency.selected.currencyID,
                            "currencyRate": $scope.transaction.currencyRate,

                            "ledgerTags": $scope.journal.ledgerTags,
                            "projectTags": $scope.journal.ledger.selected.projectTags,

			     //Cost center
                            "costCentersList": angular.copy($scope.journal.costCentersList || [])

                        };
                    }
                    //  console.log($scope.journalFormData);
 // Add the new entry only if it's not a duplicate
                //    if ($scope.transactionLedgerEntries.data.length > 0) {
                    //    console.log('Existing Ledger', $scope.transactionLedgerEntries.data);
                    //    console.log('Selected 2nd Ledger', $scope.journalFormData);

                    //   if (isDuplicateLedger($scope.journalFormData.ledgerID)) {
                   //        $rootScope.resultModal('3', 'Information', 'Select Different Ledger', '', true, false);
                   //    } else {
                    //        $scope.transactionLedgerEntries.data.push($scope.journalFormData);
                   //    }
                  //  } else {
                        $scope.transactionLedgerEntries.data.push($scope.journalFormData);
                //    }

                   // $scope.transactionLedgerEntries.data.push($scope.journalFormData);
                    console.log($scope.transactionLedgerEntries.data);
                    $scope.TotalDebit = calculateDebitTotal($scope.transactionLedgerEntries.data);
                    $scope.TotalCredit = calculateCreditTotal($scope.transactionLedgerEntries.data);
                    $rootScope.TotalCrDrAmount = calculateDebitTotal($scope.transactionLedgerEntries.data);
		    $rootScope.CrTotalLedgerAmount = calculateCreditTotal($scope.transactionLedgerEntries.data);
                    $rootScope.DrTotalLedgerAmount = calculateDebitTotal($scope.transactionLedgerEntries.data);
                    console.log(Math.abs($scope.TotalDebit));
                    console.log(Math.abs($scope.TotalCredit));
                    $scope.journal = '';
  		  //  if($scope.transactionLedgerEntries.data[$scope.transactionLedgerEntries.data.length-1].creditDebitFlag == 'D'){
                  //  console.log($scope.transactionLedgerEntries.data[$scope.transactionLedgerEntries.data.length-1].creditDebitFlag)
                  //  $scope.journal = { type: 'C' };
                  //  }else{
                  //      $scope.journal = { type: 'D' };
                  //  }  
   if($scope.TotalDebit - $scope.TotalCredit > 0){
                        $scope.journal = { type: 'C' };
                    }else{
                        $scope.journal = { type: 'D' };
                    }                 
		     $scope.errMessage = '';
                   $scope.journal.ledgerTags = { selected: null };
                // Calculate the absolute difference between TotalDebit and TotalCredit
                var absoluteDifference = Math.abs($scope.TotalDebit - $scope.TotalCredit);

                // Set $scope.journal.amount to the absolute difference
                $scope.journal.amount = absoluteDifference.toFixed(2);
                } else {
                    $scope.errMessage = 'Transaction can not be added against before lock date ' + societyLockDate;
                    $rootScope.resultModal('3', 'Information', $scope.errMessage, '', true, false);
                }

            }
            //}
        }
    };
    function calculateDebitTotal(entries) {
        // Initialize total to zero
        let debitTotal = 0;
        // Use a for loop to iterate through the entries
        for (let i = 0; i < entries.length; i++) {
            // Check if the entry has creditDebitFlag equal to 'D'
            if (entries[i].creditDebitFlag === 'D') {
                // Add the debit amount to the total
                debitTotal += parseFloat(entries[i].debit) || 0;
                console.log(debitTotal)
            }
        }
        return debitTotal.toFixed(2);
    }
    function calculateCreditTotal(entries) {
        // Initialize total to zero
        let creditTotal = 0;
        // Use a for loop to iterate through the entries
        for (let i = 0; i < entries.length; i++) {
            // Check if the entry has creditDebitFlag equal to 'D'
            if (entries[i].creditDebitFlag === 'C') {
                // Add the debit amount to the total
                creditTotal += parseFloat(entries[i].credit) || 0;
                console.log(creditTotal)
            }
        }
        return creditTotal.toFixed(2);
    }


    
    //---------------------- Update Transaction --------------------------------//
    $scope.updateTransaction = function (transaction) {
        console.log(transaction);
        ledgerEntries = [];
        //console.log(transaction);
        var txDate = $filter('date')(transaction.transactionDate, 'yyyy-MM-dd');
        console.log(txDate);
        if ($scope.transaction.refNumber == null) {
            $scope.transaction.refNumber = '';
        } else {
            $scope.transaction.refNumber = transaction.refNumber;
        }
         // var isUpdated = (currency.currencyID > 1) ? 'N' : 'Y';
        if (transaction.currencyID > 1) {
            isUpdated = 'N';
            console.log("if currencyID is > 1", isUpdated);
        } else {
            isUpdated = 'Y';
            console.log("if currencyID is = 1", isUpdated);
        }
        $scope.loaderMessage = 'Updating Transaction....';
        $scope.promise = null;
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var txVO = {
            "ledgerEntries": $scope.transactionLedgerEntries.data,
            "transactionID": transaction.transactionID,
            "transactionType": transaction.transactionType,
            "refNumber": transaction.refNumber,
            "description": transaction.description,
            "docID": transaction.docID,
            "transactionMode": transaction.transactionMode,
            "transactionDate": txDate,
           // "amount": ($rootScope.TotalCrDrAmount === undefined || $rootScope.TotalCrDrAmount === null) ? Math.abs(transaction.amount) : Math.abs($rootScope.TotalCrDrAmount),
            "amount": (parseFloat(calculateDebitTotal($scope.transactionLedgerEntries.data)) === parseFloat(calculateCreditTotal($scope.transactionLedgerEntries.data))? parseFloat(calculateDebitTotal($scope.transactionLedgerEntries.data)): Math.abs(transaction.amount)),
            "autoInc": true,
            "orgID": $rootScope.orgID,
            "isUpdated": isUpdated,
            "additionalProps": transaction?.additionalProps,
            "currencyRate": transaction.currencyRate,
            "currencyAmount": (parseFloat(calculateDebitTotal($scope.transactionLedgerEntries.data)) === parseFloat(calculateCreditTotal($scope.transactionLedgerEntries.data))? parseFloat(calculateDebitTotal($scope.transactionLedgerEntries.data)): Math.abs(transaction.amount)),
            "currencyBalance":(parseFloat(calculateDebitTotal($scope.transactionLedgerEntries.data)) === parseFloat(calculateCreditTotal($scope.transactionLedgerEntries.data))? parseFloat(calculateDebitTotal($scope.transactionLedgerEntries.data)): Math.abs(transaction.amount)),
            "currencyID": transaction.Currency.selected.currencyID,
            "currencyRate": transaction.currencyRate,
        };

        console.log(txVO)
        var requestData = txVO;
        $scope.promise = AccountService.updateTransactionApi(requestData, $rootScope.requestHeaders)
            .success(function (responseData, status, headers, config) {
                // $scope.cancelAddTransaction();
                $scope.closeModal();
                $rootScope.resultModal('1', 'Success', responseData.message, '', true, false);
                $scope.getStatement($scope.ledger.selected.ledgerID, fromDate, toDate);

                //$scope.getStatement(ledgerID, fromDate, toDate);
                // $scope.saveAddTransaction();
                $rootScope.loading = false;
            }).error(function (data, status) {
                $rootScope.loading = false;
                $rootScope.resultModal('2', 'Error', data.message, '', true, false);
                $('.disable-double-click').prop('disabled', false); // Re-enable the button


            });
    };




    $scope.closeDeleteModal = function () {
        $scope.modalInstance.close('cancelModal');
    };

    //Delete Transaction
    $scope.deleteTransactionRecord = function (statusID) {
        $scope.loaderMessage = 'Deleting Transaction';
        $scope.promise = null;
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var data = {
            "transactionID": $scope.deleteTransaction.transactionID,
            "statusCode": statusID,
            "orgID": $rootScope.orgID
        };

        console.log(data);

        $scope.promise = AccountService.deleteTransactionApi(data, config)

            .success(function (data, status, headers, config) {
                $scope.closeDeleteModal();
                $rootScope.resultModal('1', 'Success', 'Transaction Successfully Deleted', '', true, false);
                $scope.getStatement($scope.ledger.selected.ledgerID, fromDate, toDate);
                $rootScope.loading = false;
            }).error(function (data, status) {

                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, data.status, data.message);
            });
    };



      $scope.printLedgerStatement = function (ledgerID, fromDate, toDate) {
        if (ledgerID == null || ledgerID == undefined) {
            $rootScope.resultModal('3', 'Information', 'Please select a ledger', '', true, false)
        } else {
            console.log(ledgerID, fromDate, toDate);
            var fromDate = fromDate.format("YYYY-MM-DD");
            var toDate = toDate.format("YYYY-MM-DD");
            console.log(fromDate);
            console.log(toDate);
            $scope.loaderMessage = 'Fetching Html....';
            $scope.promise = null;
            var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
            var data = { ledgerID: ledgerID, fromDate: fromDate, toDate: toDate };
            console.log(data);
            $scope.promise = AccountService.printLedgerStatementApi(data, $rootScope.requestHeaders)
                .success(function (data, status, headers, config) {
                    console.log(data.data);
                    $scope.printToStatement(data.data);
                }).error(function (data, status) {
                    $rootScope.errorResponseHandler(status, data.status, data.message);
                    $rootScope.loading = false;
                });
        }
    };


    $scope.printToStatement = function (data) {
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
    };

    
        //------------------------ printReconciledStatement ----------------------------------//   
        $scope.printReconciledStatement = function (ledgerID, fromDate, toDate) {
            console.log(ledgerID, fromDate, toDate);
            if (ledgerID == null || ledgerID == undefined) {
                $rootScope.resultModal('3', 'Information', 'Please Select Ledgers A/c', '', true, false)
            } else {
                console.log(ledgerID, fromDate, toDate);
                var fromDate = fromDate.format("YYYY-MM-DD");
                var toDate = toDate.format("YYYY-MM-DD");
                console.log(fromDate);
                console.log(toDate);
                $scope.loaderMessage = 'Fetching Html....';
                $scope.promise = null;
                var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
                var data = { fromDate: fromDate, toDate: toDate ,ledgerID : ledgerID , rpType : 'RL' };
                console.log(data);
                $scope.promise = BankAndCashService.printReconciledStatementApi(data, $rootScope.requestHeaders)
                    .success(function (data, status, headers, config) {
                        console.log(data.data);
                        $scope.printToReconcile(data.data);
                    }).error(function (data, status) {
                        $rootScope.errorResponseHandler(status, data.status, data.message);
                        $rootScope.loading = false;
                    });
            }
        };
    
    
        //---------------------------printToStatement----------------------//
        $scope.printToReconcile = function (data) {
            console.log(data);
            var originalContents, popupWin,printContents;
            originalContents = void 0;
            popupWin = void 0;
            printContents = void 0;
           // printContents = document.getElementById("bill").innerHTML;
           // originalContents = document.body.innerHTML;
            popupWin = window.open();
            popupWin.document.open(data);
            popupWin.document.write(data);
            return popupWin.document.close();  
        };

    //------------------------ printReconsilation ----------------------------------//   
    $scope.printReconsilation = function (ledgerID, fromDate, toDate) {
        if (ledgerID == null || ledgerID == undefined) {
            $rootScope.resultModal('3', 'Information', 'Please select a ledger', '', true, false)
        } else {
            console.log(ledgerID, fromDate, toDate);
            var fromDate = fromDate.format("YYYY-MM-DD");
            var toDate = toDate.format("YYYY-MM-DD");
            console.log(fromDate);
            console.log(toDate);
            $scope.loaderMessage = 'Fetching Html....';
            $scope.promise = null;
            var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
            var data = { ledgerID: ledgerID, fromDate: fromDate, uptoDate: toDate };
            console.log(data);
            $scope.promise = BankAndCashService.printReconsilationApi(data, $rootScope.requestHeaders)
                .success(function (data, status, headers, config) {
                    console.log(data);
                    $scope.print(data.data);
                }).error(function (data, status) {
                    $rootScope.errorResponseHandler(status, data.status, data.message);
                    $rootScope.loading = false;
                });
        }
    };



    //------------------------ Html for printPayment ----------------------------------//   
    $scope.printPayment = function (row) {
        console.log(row.entity);

        $scope.loaderMessage = 'Fetching Html....';
        $scope.promise = null;

        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var data = { transactionID: row.entity.transactionID, ledgerID: row.entity.ledgerID };
        console.log(data);

        $scope.promise = BankAndCashService.printPayment(data, $rootScope.requestHeaders)
            .success(function (data, status, headers, config) {

                console.log(data);
                $rootScope.printPayment = data.data;
                $scope.print(data.data);
            }).error(function (data, status) {
                $rootScope.errorResponseHandler(status, data.status, data.message);
                $rootScope.loading = false;
            });
    }


    //------------------------ Html for printReceipt ----------------------------------//   
    $scope.printReceipt = function (row) {
        console.log(row.entity);

        $scope.loaderMessage = 'Fetching Html....';
        $scope.promise = null;

        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var data = { transactionID: row.entity.transactionID, ledgerID: row.entity.ledgerID };
        console.log(data);

        $scope.promise = BankAndCashService.printReceipt(data, $rootScope.requestHeaders)
            .success(function (data, status, headers, config) {

                console.log(data);
                $rootScope.printReceipt = data.data;
                $scope.print(data.data);
            }).error(function (data, status) {
                $rootScope.errorResponseHandler(status, data.status, data.message);
                $rootScope.loading = false;
            });
    }

    //   //--------------------------- print Payment ----------------------//
    //   $scope.printToScreen = function(data){
    //     console.log(data);
    //     var originalContents, popupWin,printContents;
    //     originalContents = void 0;
    //     popupWin = void 0;
    //     printContents = void 0;
    //   //  printContents = document.getElementById(data).innerHTML;
    //     originalContents = document.body.innerHTML;
    //     popupWin = window.open();
    //     popupWin.document.open();
    //     popupWin.document.write(data);
    //     // window.print(); 
    //     return popupWin.document.close(); 

    //     }



    //---------------------------print----------------------//
    $scope.print = function (data) {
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
    };




    //------------------------ printCheque ----------------------------------//   
    $scope.printCheque = function (row) {
        console.log(row);
        $scope.transactionID = row.entity.transactionID;
        $scope.loaderMessage = 'Fetching Html....';
        $scope.promise = null;
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var data = { transactionID: $scope.transactionID };
        console.log(data);
        $scope.promise = BankAndCashService.printChequeApi(data, $rootScope.requestHeaders)
            .success(function (data, status, headers, config) {
                console.log(data.data);
                $scope.printOfCheque(data.data);
            }).error(function (data, status) {
                $rootScope.errorResponseHandler(status, data.status, data.message);
                $rootScope.loading = false;
            });
    };


    //---------------------------printOfCheque----------------------//
    $scope.printOfCheque = function (data) {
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
    };


 $scope.printContra = function (row) {
        console.log(row.entity);

        $scope.loaderMessage = 'Fetching Contra....';
        $scope.promise = null;

        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var data = {  ledgerID: row.entity.ledgerID,transactionID: row.entity.transactionID};
        console.log(data);

        $scope.promise = AccountService.printContraApi(data, $rootScope.requestHeaders)
            .success(function (data, status, headers, config) {

                console.log(data);
                $rootScope.printReceipt = data.data;
                $scope.printToScreen(data.data);
            }).error(function (data, status) {
                $rootScope.errorResponseHandler(status, data.status, data.message);
                $rootScope.loading = false;
            });
    }


    //--------------------------- Print Receipt ----------------------//
    $scope.printToScreen = function (data) {
        console.log(data);

        var originalContents, popupWin, printContents;
        originalContents = void 0;
        popupWin = void 0;
        printContents = void 0;
        //  printContents = document.getElementById(data).innerHTML;
        originalContents = document.body.innerHTML;
        popupWin = window.open();
        popupWin.document.open();
        popupWin.document.write(data);
        // window.print(); 
        return popupWin.document.close();

    }



    //----------------------------- All Transactiion -----------------------//
    $scope.payuStatementList = {
        enableColumnResizing: true,
        enableFiltering: true,
        enableSorting: true,
        enableGridMenu: true,
        showGridFooter: true,
        showColumnFooter: true,
        fastWatch: true,
        multiSelect: false,
        enableCellEditOnFocus: true,
        enableColumnMenus: false,
        exporterMenuPdf: false,

        onRegisterApi: function (gridApi) {
            $scope.gridApi = gridApi;

        },

        columnDefs: [
            { name: 'ID', field: 'id', width: '10%', enableFiltering: false },
            { name: 'Date', field: 'txDate', width: '10%', cellFilter: 'date:"dd-MMM-yy"', enableFiltering: false },
            { name: 'societyName', field: 'customerName', width: '36%' },
            {
                name: 'Particulars', field: 'description', visible: false, enableColumnMenus: true,
                cellTemplate: '<div class="ui-grid-cell-contents"  ><div style="text-align:left;float:left" >{{row.entity[col.field]}}</div>  </div></div>'
            },
            { name: 'Notes', field: 'description', width: '150', enableColumnMenus: true, visible: false },
            //{ name: 'Type', field:'txType', width: '150',visible: false},
            { name: 'Mode', field: 'paymentMode', width: '100', visible: false },
            { name: 'childPaymentId', field: 'childPaymentID', width: '15%' },
            { name: 'childUtr', field: 'childUtr', width: '110', visible: false },
            { name: 'parentPaymentId', field: 'parentPaymentID', width: '15%' },
            { name: 'parentUtr', field: 'parentUtr', width: '110', visible: false },
            { name: 'customerName', field: 'customerName', width: '110', visible: false },
            { name: 'customerEmail', field: 'customerEmail', width: '110', visible: false },
            { name: 'customerPhone', field: 'customerPhone', width: '110', visible: false },
            {
                name: 'Amount', field: 'actualAmount', cellFilter: 'numberOrNull', width: '10%', headerCellClass: 'text-left', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:left">{{row.entity[col.field] | numberOrNull}}</div>',
                aggregationType: uiGridConstants.aggregationTypes.sum, footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:left">{{grid.appScope.currencyValue}} {{col.getAggregationValue()| number:2}}</div>'
            },
            {
                name: 'Charges', field: 'commissionAmount', cellFilter: 'numberOrNull', visible: false, width: '150', headerCellClass: 'text-right', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">{{row.entity[col.field] | numberOrNull}}</div>'
                , aggregationType: uiGridConstants.aggregationTypes.sum, footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{grid.appScope.currencyValue}} {{col.getAggregationValue()| number:2}}</div>'
            },
            {
                name: 'totalAmount', field: 'totalAmount', visible: false, cellFilter: 'numberOrNull', width: '150', headerCellClass: 'text-right', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">{{row.entity[col.field] | numberOrNull}}</div>'
                , aggregationType: uiGridConstants.aggregationTypes.sum, footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{grid.appScope.currencyValue}} {{col.getAggregationValue()| number:2}}</div>'
            },
            { name: 'Transaction id', field: 'txID', width: '50', enableFiltering: false, visible: false },


            { field: '    ', name: '   ', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center"><button type="button"  class="btn btn-xs btn-default"   uib-tooltip="Setteled Transaction" tooltip-append-to-body="true" tooltip-placement="bottom" ng-show="row.entity.isComplete==1" ng-click="" ><i class="fa fa-check" style="color:green;"></i></button><button type="button"  class="btn btn-xs btn-default"   uib-tooltip="UnSetteled Transaction" tooltip-append-to-body="true" tooltip-placement="bottom" ng-show="row.entity.isComplete==0" ng-click="" ><i class="fa fa-times" style="color:red;"></i></button> </div>', width: 34, enableFiltering: false, enableSorting: false, enableColumnMenus: false, enableHiding: false },
        ]
    };



    //--------------------------- Get All Transaction	 ---------------------------//
    $scope.getPayUStatementList = function (frmDt, toDate) {
        $scope.message = '';
        $scope.payuStatementList.data = [];
        var fromDate = frmDt.format("YYYY-MM-DD");
        var toDate = toDate.format("YYYY-MM-DD");


        $scope.loaderMessage = 'Fetching transactions....';
        $scope.promise = null;
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var data = { fromDate: fromDate, toDate: toDate };

        $scope.promise = BankAndCashService.getPayUStatementList(data, config)

            .success(function (data, status, headers, config) {
                console.log("payment gateway statement list", data);

                $scope.payuStatementList.data = data.data;

                $rootScope.loading = false;

            }).error(function (data, status) {
                $rootScope.errorResponseHandler(status, data.status, data.message);
            });
    };




    //------------------------- confirmation for broadcast mailing ------------------------------//
    $scope.confirmSendMail = function (row) {
        console.log(row.entity);
        $scope.confirmMail = {};
        $scope.confirmMail = row.entity;
        $scope.ConfirmModal = $uibModal.open({
            size: 'm',
            backdrop: 'static',
            templateUrl: 'components/BankandCash/views/confirmMail-modal.html',
            scope: $scope

        });
    };

    $scope.cancelConfirmModal = function () {
        $scope.ConfirmModal.close('cancelModal');
    };



    //sendMailToCustomer invoice
    $scope.sendReceiptEmail = function (confirmMail) {
        $scope.loaderMessage = 'Sending email Receipt....';
        $scope.promise = null;
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var data = { transactionID: confirmMail.transactionID, ledgerID: confirmMail.ledgerID };
        console.log(data);
        $scope.promise = BankAndCashService.sendReceiptEmail(data, config)
            .success(function (data, status, headers, config) {
                $scope.cancelConfirmModal();

                $rootScope.resultModal('1', 'Success', data.message, '', true, false);

            }).error(function (data, status) {
                $rootScope.errorResponseHandler(status, data.status, data.message);
            });

    }


    //Get Voucher Type List
//$scope.getVoucherTypeList = function(Type){
  //  console.log(Type);
   // $scope.message = '';
    // if (Type == null || label == undefined) {
    //     $rootScope.resultModal('3', 'Information', 'Please select transaction type', '', true, false);
    // } else {
    //    $scope.loaderMessage = 'Fetching Details ....';
    //    $scope.promise = null;
    //    var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
    //    var data = {VoucherType: Type };
    //    $scope.promise = AccountService.getVoucherTypeListApi(data, config)
    //        .success(function (data, status, headers, config) {
    //            $scope.VoucherTypeList =data.data;
                // $scope.transaction={selected:null};
    //            console.log(data.data);
    //            $rootScope.loading = false;
    //        }).error(function (data, status) {
    //            $rootScope.loading = false;
    //            $rootScope.errorResponseHandler(status, data.status, data.message);
    //        });
       // }
 //   }


//Get Voucher Type List
$scope.getVoucherTypeList = function(Type,date){
    console.log(Type);
    $scope.message = '';
    // if (Type == null || label == undefined) {
    //     $rootScope.resultModal('3', 'Information', 'Please select transaction type', '', true, false);
    // } else {

        $scope.loaderMessage = 'Fetching Details ....';
        $scope.promise = null;
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var data = {VoucherType: Type,txDate:$filter('date')(date, 'yyyy-MM-dd')};
        $scope.promise = AccountService.getVoucherTypeListApi(data, config)
            .success(function (data, status, headers, config) {
		//if (data.data.length==0) {
            //	$rootScope.resultModal('3', 'Information', 'No voucher List Available for this Tx Type', '', true, false);
             //   $scope.VoucherTypeList = data.data;
		//$scope.transaction.selected.voucherName = null;
    		//$scope.transaction.selected.formattedID= null; // Reset custom voucher prefix
     //   }else{
                $scope.VoucherTypeList = data.data;
		$scope.transaction.selected.voucherName = null;
    		$scope.transaction.selected.formattedID= null; // Reset custom voucher prefix
    		console.log(data.data);
	//	}
                $rootScope.loading = false;
            }).error(function (data, status) {
                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, data.status, data.message);
            });
       // }
    }


//Get Voucher Type List
$scope.getBankVoucherTypeList = function(Type,date){
    console.log(Type);
    $scope.message = '';
        $scope.loaderMessage = 'Fetching Details ....';
        $scope.promise = null;
        $scope.suspenseTransaction.Voucher = $scope.suspenseTransaction.Voucher || {};

        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var data = {VoucherType: Type,txDate:$filter('date')(date, 'yyyy-MM-dd')};
        $scope.promise = AccountService.getVoucherTypeListApi(data, config)
            .success(function (data, status, headers, config) {
            $scope.VoucherTypeList = data.data;
		    $scope.suspenseTransaction.Voucher.selected= null;
    		// $scope.suspenseTransaction.Voucher.selected.formattedID= null; // Reset custom voucher prefix
    		console.log(data.data);
                $rootScope.loading = false;
            }).error(function (data, status) {
                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, data.status, data.message);
            });
    }


 $scope.resetDropdownValues = function() {
        $scope.ledger.selected = null; // Reset ledger selection
    
        // Reset values for the lists
        $scope.bankStatementList.data = [];
        $scope.unReconciliationList.data = [];
        $scope.ReconciliationBankTransactionlist.data = [];
    
        // Reset table values
        $scope.LedgerClosingBalance = null; 
        $scope.debitAmt = null;
    };




    $scope.toggleState = false; // true for INR, false for USD

$scope.updateCurrency = function (id) {
    console.log(id);
    if (id == 1) {
        // If base currency (e.g., INR), clear the exchange rate
        $scope.transaction.currencyRate = 1.00;
    }
};



//multi Cost center List 


  $scope.AddDoubleEntryCostCenterList = function (amount, rowEntity) {
        console.log(rowEntity)
        $scope.fixedTotalAmount = Math.abs(amount);
        $scope.costCentersList = angular.copy(rowEntity.costCentersList || []);
        $scope.totalValue = getTotalCostCenterAmount($scope.costCentersList);
        $scope.CostCenter = { selected: null };
        $scope.CostCenterItem = {};
        $scope.CostCenterItem.Amount = Math.abs(amount);
        $scope.targetRowForCostCenter = rowEntity; // Save the reference to the row
        
        $('body').removeClass('modal-open').css('padding-right', '');

        $scope.ReportmodalInstance = $uibModal.open({
            size: 'm',
            backdrop: 'static',
            templateUrl: 'components/BankandCash/views/Modal-Add-DoubleEntry-CostCenterList.html',
            scope: $scope
        });
    };


 $scope.closeReportModal = function () {
        $('body').removeClass('modal-open').css('padding-right', '');
        $scope.ReportmodalInstance.close('cancelModal');
    };


    // $scope.CostCenter = { selected: null };
    // $scope.costCentersList = [];
    // $scope.CostCenterItem = {}; // Use null to properly clear input binding
    $scope.DoubleEntryCostCenterList = function (CostCenter, amount) {
        if (CostCenter && amount) {
            $scope.costCentersList.push({
                amount: parseFloat(amount),
                ccID: CostCenter.projectID,
                name: CostCenter.projectName,
		acronyms: CostCenter.projectAcronyms,
                id:0,
                lineItemsID:0,
                orgID:$rootScope.orgID,
                txEntryID:0
            });
            $scope.CostCenter = { selected: null };
            $scope.CostCenterItem = {};
        }
        // Use null to properly clear input binding
        $scope.totalValue = getTotalCostCenterAmount($scope.costCentersList);
        // $scope.CostCenterItem.amount = $scope.fixedTotalAmount - totalValue ;
    };

    $scope.deleteDoubleEntryCostCenterItem = function (index) {
        $scope.costCentersList.splice(index, 1);
        // $scope.CostCenterAmount = parseFloat($scope.fixedTotalAmount) - $scope.getTotalCostCenterAmount();
        $scope.totalValue = getTotalCostCenterAmount($scope.costCentersList); // <-- Add this line


    };

    function getTotalCostCenterAmount(Array) {
        var total = 0;
        for (var i = 0; i < Array.length; i++) {
            total += parseFloat(Array[i].amount) || 0;
        }
        return total;
    };


    // $scope.isAmountMatched = function () {
    //     return Math.abs($scope.totalValue - $scope.fixedTotalAmount) < 0.01;
    // };

    $scope.isAmountMatched = function () {
        // Allow save when no cost centers (user wants to clear them)
        if (!$scope.costCentersList || $scope.costCentersList.length === 0) {
            return true;
        }

        // If list exists, ensure amounts match (with tolerance)
        return Math.abs($scope.totalValue - $scope.fixedTotalAmount) < 0.01;
    };

    $scope.SaveCostCenterItemToLedger = function () {
        if ($scope.targetRowForCostCenter) {
            $scope.targetRowForCostCenter.costCentersList = angular.copy($scope.costCentersList);
        }

        $scope.ReportmodalInstance.close();

        // Clean up
        $scope.targetRowForCostCenter = null;
        $scope.costCentersList = [];
        $scope.CostCenter = { selected: null };
        $scope.CostCenterItem = {};
        $scope.totalValue = 0;
    };


    $scope.getCostCenterTooltip = function (row) {
        if (!row.costCentersList || !row.costCentersList.length) {
            return 'No Cost Centers';
        }

        return row.costCentersList.map(function (cc, index) {
            return cc.acronyms+ ' : ' + (cc.amount || 0).toFixed(2);
        }).join(',');
    };











 //Update report group grid row 
    $scope.editReportGroupRow = function (row) {
        console.log($scope.transactionType, $scope.transactionID);
        $scope.itemID = row.itemID;
        if (row.itemID == undefined || row.itemID == "") {

        } else {

            // $scope.updateRow = {};
            $scope.lineItemTags = { selected: null };

            if (row.ledgerTags == null || row.ledgerTags == '') {
                $scope.lineItemTags = { selected: null };
            } else {
                $scope.lineItemTags = ArrayService.createArrayByProjectTagString($scope.projectTags, row.ledgerTags);
            }
            $('body').removeClass('modal-open').css('padding-right', '');
            //$scope.updateRow = row;
            $scope.ReportmodalInstance = $uibModal.open({
                size: 'm',
                backdrop: 'static',
                templateUrl: 'components/BankandCash/views/updateLineItemTagsModal.html',
                scope: $scope

            });
        }
    };

    $scope.updateReportGroupTxLineItem = function () {

        if ($scope.lineItemTags.selected == null || $scope.lineItemTags.selected == '') {
            $scope.lineItemTags = '';
        } else {
            $scope.lineItemTags = ArrayService.createProjectTagStringByArray($scope.lineItemTags.selected);
        }

        $scope.loaderMessage = 'Updating report group ....';
        $scope.promise = null;
        var config = { headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' } };
        var data = {
            "orgID": $rootScope.orgID,
            "invLineItemID": 0,
            "transactionType": $scope.transactionType,
            "txLineItemID": $scope.itemID,
            "txTags": $scope.lineItemTags
        };
        console.log(data);
        $scope.promise = AccountService.updateReportGroupTxLineItemApi(data, config)
            .success(function (data, status, headers, config) {
                $scope.closeReportModal();

                //$scope.getViewTransaction($scope.transactionID);
                $rootScope.$broadcast('REFRESH_TRANSACTION_VIEW', $scope.transactionID);

                $rootScope.resultModal('1', 'Success', data.message, '', true, false);

                $rootScope.loading = false;
            }).error(function (data, status) {
                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, data.status, data.message);
            });
    }



  $scope.$on('REFRESH_TRANSACTION_VIEW', function (e, transactionID) {
    $scope.getViewTransaction(transactionID);
        });


$scope.getReconcileBankStatementConfirm = function(row){
        console.log(row);
        // $scope.TransactionDescriptionDetail = row.entity.description;
        // $scope.BankStatementID = row.entity.id;
        $scope.selectedBankLedgerID = $scope.ledger?.selected?.ledgerID;
        $scope.selectedLedgerName = $scope.ledger?.selected?.strAccountHeadName;
        $scope.ConfirmModal = $uibModal.open({
            size: 'm',
            backdrop: 'static',
            templateUrl: 'components/BankandCash/views/ConfirmReconcileBankStatement-modal.html',
            scope: $scope
        });

}

    //Reconcile bank Statement Transaction
    $scope.ReconcileBankImportedStatement = function (row) {
        $scope.message = '';
        console.log('Row data', row)
        $scope.loaderMessage = 'Reconciling....';
        $scope.promise = null;
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        //ledgerID=14&statementID=142
        var data = { bankLedgerID: row.entity.bankLedgerID, statementID:row.entity.id };
        console.log(data);
        $scope.promise = BankAndCashService.getBankStatementReconciled(data, config)
            .success(function (data, status, headers, config) {
                console.log(data);
                $scope.getBankStatement($scope.ledger?.selected?.ledgerID, $scope.BankStatementDateRange?.start,$scope.BankStatementDateRange?.end);
                $rootScope.resultModal('1', 'Success', data.message, '', true, false);
               // $scope.cancelConfirmModal()
                $rootScope.loading = false;
            }).error(function (data, status) {
                $rootScope.errorResponseHandler(status, data.status, data.message);
            });
    }



  $scope.getUnReconcilledBankStatementConfirm = function (row) {
        console.log(row);
        $scope.selectedBankLedgerID = row?.entity?.txID;
        $scope.selectedLedgerName = row?.entity?.description;
        $scope.selectedDataFromGrid = row.entity;
        
        $scope.ConfirmModal = $uibModal.open({
            size: 'm',
            backdrop: 'static',
            templateUrl: 'components/BankandCash/views/ConfirmUnreconcileTransaction-modal.html',
            scope: $scope
        });
    }

    //Unreconciled bank Statement Transaction
    // $scope.UnReconcileBankImportedStatement = function (selectedBankLedgerID) {
    //     $scope.message = '';
    //     console.log('Row data', selectedBankLedgerID)
    //     $scope.loaderMessage = 'Unreconciling....';
    //     $scope.promise = null;
    //     var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
    //     var data = { transactionID: selectedBankLedgerID };
    //     console.log(data);
    //     $scope.promise = BankAndCashService.getBankStatementUnReconciled(data, config)
    //         .success(function (data, status, headers, config) {
    //             console.log(data);
    //             $scope.getBankStatement($scope.ledger?.selected?.ledgerID, $scope.BankStatementDateRange?.start, $scope.BankStatementDateRange?.end);
    //             $rootScope.resultModal('1', 'Success', data.message, '', true, false);
    //             $scope.cancelConfirmModal()
    //             $rootScope.loading = false;
    //         }).error(function (data, status) {
    //             $rootScope.errorResponseHandler(status, data.status, data.message);
    //         });
    // }
    $scope.UnReconcileBankImportedStatement = function (selectedDataFromGrid) {
        console.log('Data is here',selectedDataFromGrid)
       $scope.loaderMessage = 'Updating....';
        $scope.promise = null;
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var data = { statementID: selectedDataFromGrid.id, matchedLedgerID: selectedDataFromGrid.suspenceLedgerID, reconciledTxID: 0 };
        console.log(data);
        $scope.promise = BankAndCashService.changeMatchedAccountApi(data, config)
            .success(function (data, status, headers, config) {
                console.log(data);
                $scope.cancelConfirmModal();
                $scope.getBankStatement($scope.ledger?.selected?.ledgerID, $scope.BankStatementDateRange?.start, $scope.BankStatementDateRange?.end);
                $rootScope.resultModal('1', 'Success', data.message, '', true, false);
                $rootScope.loading = false;
            }).error(function (data, status) {
                $rootScope.errorResponseHandler(status, data.status, data.message);
            });
    }


$scope.reconcileAllBankStatement = function (ledgerID) {
        $scope.message = '';
        $scope.loaderMessage = 'Reconciling....';
        $scope.promise = null;
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        //ledgerID=14&statementID=142
        var data = { bankLedgerID: ledgerID, statementID:0 };
        console.log(data);
        $scope.promise = BankAndCashService.getBankStatementReconciled(data, config)
            .success(function (data, status, headers, config) {
                console.log(data);
                $scope.cancelConfirmModal();
                $scope.getBankStatement($scope.ledger?.selected?.ledgerID, $scope.BankStatementDateRange?.start,$scope.BankStatementDateRange?.end);
                $rootScope.resultModal('1', 'Success', data.message, '', true, false);
                $rootScope.loading = false;
            }).error(function (data, status) {
                $rootScope.errorResponseHandler(status, data.status, data.message);
            });
    }


$scope.reconcileSelectedBankStatement = function (ledgerID) {
        $scope.message = '';
        $scope.loaderMessage = 'Reconciling....';

        console.log('Selected Row', $scope.gridApi.selection.getSelectedRows()); 

        var selectedRowData = $scope.gridApi.selection.getSelectedRows();
        var selectedBankStatementIDs=[];
        for( let i =0 ; i < selectedRowData.length;i++ ){
            selectedBankStatementIDs.push(selectedRowData[i].id)
        }
 // Remove duplicates (optional but safe)
    selectedBankStatementIDs = [...new Set(selectedBankStatementIDs)];

    // Convert to comma-separated string
    var statementIDString = selectedBankStatementIDs.join(',');
    console.log("Statement ID String:", statementIDString);

 // If nothing selected
    if (selectedBankStatementIDs.length === 0) {
        $rootScope.resultModal('3', 'Warning', 'Please select at least one row.', '', true, false);
        return;
    }

        $scope.promise = null;
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        //ledgerID=14&statementID=142
        var data = { bankLedgerID : ledgerID, statementID:selectedBankStatementIDs };
        console.log(data);
        $scope.promise = BankAndCashService.getBankStatementReconciled(data, config)
            .success(function (data, status, headers, config) {
                console.log(data);
                $scope.getBankStatement($scope.ledger?.selected?.ledgerID, $scope.BankStatementDateRange?.start,$scope.BankStatementDateRange?.end);
                $rootScope.resultModal('1', 'Success', data.message, '', true, false);
                $rootScope.loading = false;
            }).error(function (data, status) {
                $rootScope.errorResponseHandler(status, data.status, data.message);
            });
    }


   
      $scope.MatchedAccount = { selected: null };



$scope.setReconcileMode = function (mode) {
    $scope.reconcileMode = mode;
};

    $scope.ChangeBankStatementLedger = function (row) {
        // $scope.add.rootID = 3;
        $scope.StatementID = row.entity.id;

        if(row.entity.suspenceLedgerID == 0){
        $scope.MatchedAccount = { selected: null };

        }else{
        $scope.MatchedAccount = {selected:{"ledgerID":row.entity.suspenceLedgerID,"strAccountHeadName":row.entity.suspenseLedgerName}};
        $scope.GetExistingTransactionList($scope.MatchedAccount.selected.ledgerID,row);
        }
        $scope.ExistingTransactionList = [];
        $scope.tableSelection = { row: null }
        $scope.existingTrasactionDetails = row;
        $scope.reconcileMode = 'UNRECONCILE'; // default

        console.log('here is row Data', row);
        $scope.ConfirmModal = $uibModal.open({
            size: 'lg',
            backdrop: 'static',
            templateUrl: 'components/BankandCash/views/ChangeBankStatementLedgerID-modal.html',
            scope: $scope
        });

    }

    $scope.existingTxList = [];
    $scope.tableSelection = { row: null }
    //changeMatchedAccountApi
    $scope.changeReconciledMatchedAccountLedger = function (ledgerID, StatementID, selectedRow) {
        $scope.message = '';
        // console.log('hERE IS DATA ledger ID', ledgerID);
        // console.log('hERE IS DATA StatemtnID ', StatementID);
        // console.log('hERE IS DATA selected row', selectedRow);

       
        if (selectedRow && selectedRow.transactionID) {
            $scope.selectedRowTxID = selectedRow.transactionID;
        } else {
            $scope.selectedRowTxID = 0;
        }
        $scope.loaderMessage = 'Updating....';
        $scope.promise = null;
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var data = { statementID: StatementID, matchedLedgerID: ledgerID, reconciledTxID: $scope.selectedRowTxID };
        console.log(data);
        $scope.promise = BankAndCashService.changeMatchedAccountApi(data, config)
            .success(function (data, status, headers, config) {
                console.log(data);
                $scope.cancelConfirmModal();
                $scope.getBankStatement($scope.ledger?.selected?.ledgerID, $scope.BankStatementDateRange?.start, $scope.BankStatementDateRange?.end);
                $rootScope.resultModal('1', 'Success', data.message, '', true, false);
                $rootScope.loading = false;
            }).error(function (data, status) {
                $rootScope.errorResponseHandler(status, data.status, data.message);
            });
    }


    $scope.GetExistingTransactionList = function (ledgerID, row) {

        console.log('ledgerID', ledgerID)
        console.log('row', row)
        //GetExistingTransactionListApi
        $scope.message = '';
        $scope.ExistingTransactionList = [];
        $scope.loaderMessage = 'Loading List....';
        $scope.promise = null;
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var data = {
            "amount": row.entity.deposit || row.entity.withdrawal,
            "bankLedgerID": row.entity.bankLedgerID,
            "suspenseLedgerID": ledgerID,
            "txDate": $filter('date')(row.entity.bookingDate, 'yyyy-MM-dd'),
            "txType": row.entity.txType,
        };
        console.log(data);
        $scope.promise = BankAndCashService.GetExistingTransactionListApi(data, config)
            .success(function (data, status, headers, config) {
                console.log(data);
                $scope.ExistingTransactionList = data.data;
                $rootScope.loading = false;
            }).error(function (data, status) {
                $rootScope.errorResponseHandler(status, data.status, data.message);
            });
    }



  $scope.ExportToBankBookExcel = async function (data  ) {

    console.log( $rootScope.orgName );
    console.log("Data",data  );


    try {
        const columns = [
            { header: "Transaction Number", key: "transactionNumber" },
            { header: "transactionDate", key: "transactionDate" },
            { header: "bankDate", key: "bankDate" },
            { header: "Particular", key: "ledgerName" },
            { header: "Reference Number", key: "refNumber" },
            { header: "Type", key: "transactionType" },
            { header: "Debit Amt", key: "debitAmt" },
            { header: "Credit Amt", key: "creditAmt" },
            { header: "balance", key: "balance" },

        ];

        // Validate
        if (!data || !data.length) {
            alert("No data available!");
            return;
        }
    const ExportedExcelName = `BankBook Statement` ;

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

       // Add totals row (ONLY Debit, Credit, balance)
const totalKeys = ["debitAmt", "creditAmt", "balance"];

const totalRow = sheet.addRow(
    columns.map((c, i) => {

        // First column label
        if (i === 0) return "Total";

        // Calculate total only for selected columns
        if (totalKeys.includes(c.key)) {
            const sum = data.reduce((acc, r) => {
                const n = parseFloat(r[c.key]);
                return acc + (isNaN(n) ? 0 : n);
            }, 0);

            return sum.toFixed(2);
        }

        // Other columns remain blank
        return "";
    })
);

        // Header styling
        sheet.getRow(1).eachCell(cell => {
            cell.font = { bold: true, color: { argb: "FFFFFFFF" } };
            cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "0078FF" } };
            cell.alignment = { horizontal: "center" };
        });

        // Total row style
        totalRow.eachCell(cell => {
            cell.font = { bold: true };
            cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "DCE6F1" } };
        });

        // Style each data row + zebra pattern
sheet.eachRow((row, rowNum) => {

    // Skip header and totals row
    if (rowNum === 1 || rowNum === sheet.rowCount) return;

    const isEven = rowNum % 2 === 0;
    const bgColor = isEven ? "F2F2F2" : "FFFFFF";   // Zebra colors

    row.eachCell((cell, colNum) => {
        const key = columns[colNum - 1].key;
        const val = row.values[colNum];

        // Apply zebra background
        cell.fill = {
            type: "pattern",
            pattern: "solid",
            fgColor: { argb: bgColor }
        };

        // Numeric formatting
        if (!isNaN(parseFloat(val))) {
            cell.alignment = { horizontal: "right" };
            cell.numFmt = "#,##0.00";
        }

        // Borders for every cell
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



$scope.bankCashExcelData = [];

$scope.importExcel = function(files) {

    var file = files[0];
    var reader = new FileReader();

    reader.onload = function(e) {

        var data = new Uint8Array(e.target.result);

        var workbook = XLSX.read(data, {
            type: 'array'
        });

        var sheetName = workbook.SheetNames[0];

        var sheet = workbook.Sheets[sheetName];

        var jsonData = XLSX.utils.sheet_to_json(sheet);

        $scope.$apply(function() {
            $scope.bankCashExcelData = jsonData;
        });

    };

    reader.readAsArrayBuffer(file);
};





    //Get import reconcile screen	
    // $scope.getCashBookModal = function ( ) {
    //         $scope.modalInstance = $uibModal.open({
    //             size: 'm',
    //             backdrop: 'static',
    //             templateUrl: 'components/BankandCash/views/modal-import-cashBook.html',
    //             scope: $scope
    //         });

              $scope.getCashBookModal = function () {
                $scope.ledger = {selected:null};
            $location.path("components/BankandCash/views/ImportCashBookStatement");
        }









$scope.triggerFileInput = function () {
        document.getElementById("excelFile").click();
    };
    
// Import excel
$scope.excelData = [];
$scope.headers = [];
$scope.excelFileName = "";


/* Load Excel */
/* Load Excel */
$scope.loadExcelFile = function (element) {

    var file = element.files[0];
    if (!file) return;

    var reader = new FileReader();

    reader.onload = function (e) {

        var data = e.target.result;

        var workbook = XLSX.read(data, {
            type: 'binary',
            cellDates: true
        });

        $scope.$apply(function () {

            $scope.excelFileName = file.name;

            var firstSheet = workbook.SheetNames[0];
            var sheet = workbook.Sheets[firstSheet];

            var sheetData = XLSX.utils.sheet_to_json(sheet, {
                header: 1,
                raw: false,
                dateNF: 'yyyy-mm-dd',
                blankrows: false
            });

            if (!sheetData || sheetData.length < 2) {
                alert("Excel file does not contain enough rows.");
                return;
            }

            /* ================= HEADER ================= */
            var rawHeaders = sheetData[1] || [];

            var headerCount = {};
            $scope.headers = [];

            rawHeaders.forEach(function (h, index) {

                // ❌ Remove first column
                if (index === 0) return;

                if (!h) h = "Column_" + index;

                h = h.toString().trim();

                var key = h.toLowerCase();

                if (headerCount[key]) {
                    headerCount[key]++;
                    $scope.headers.push(h + "_" + headerCount[key]);
                } else {
                    headerCount[key] = 1;
                    $scope.headers.push(h);
                }

            });

            $scope.excelData = [];

            /* ================= HELPERS ================= */

            function cleanAmount(value) {
                if (!value) return 0;

                if (typeof value === "string") {
                    value = value.replace(/[,₹\s]/g, '');
                }

                var num = parseFloat(value);
                return isNaN(num) ? 0 : num;
            }

            function formatDate(value) {
                if (!value) return "";

                // Excel numeric date
                if (!isNaN(value)) {
                    var d = new Date((value - 25569) * 86400 * 1000);
                    return isNaN(d.getTime()) ? "" : d.toISOString().split('T')[0];
                }

                value = value.toString().trim();

                // ✅ Handle dd-mm-yyyy correctly
                var match = value.match(/^(\d{2})-(\d{2})-(\d{4})$/);

                if (match) {
                    var day = match[1];
                    var month = match[2];
                    var year = match[3];

                    return year + "-" + month + "-" + day;
                }

                return "";
            }

            /* ================= DATA ================= */

            var lastDate = "";

            sheetData.slice(2).forEach(function (row) {

                if (!row || row.length === 0) return;

                var obj = {};
                var isEmptyRow = true;
                var isRemoveRow = false;

                $scope.headers.forEach(function (h, i) {

                    var value = row[i + 1]; // skip first column

                    if (value !== undefined && value !== null && value !== "") {
                        isEmptyRow = false;
                    }

                    value = (value || "").toString().trim();
                    var lowerValue = value.toLowerCase();

                    // ❌ Remove unwanted rows
                    if (
                        lowerValue.includes("total") ||
                        lowerValue.includes("opening balance") ||
                        lowerValue.includes("closing balance")
                    ) {
                        isRemoveRow = true;
                    }

                    obj[h] = value;

                });

                if (isEmptyRow) return;
                if (isRemoveRow) return;

                /* ================= FIX DATE ================= */

                Object.keys(obj).forEach(function (key) {

                    var lowerKey = key.toLowerCase();

                    if (lowerKey.includes("date")) {

                        var formatted = formatDate(obj[key]);

                        // ✅ If date exists → update lastDate
                        if (formatted) {
                            lastDate = formatted;
                            obj[key] = formatted;
                        } else {
                            // ✅ If empty → use previous date
                            obj[key] = lastDate;
                        }
                    }

                    // ✅ Amount cleanup
                    if (
                        lowerKey.includes("debit") ||
                        lowerKey.includes("credit") ||
                        lowerKey.includes("balance") ||
                        lowerKey.includes("amount")
                    ) {
                        obj[key] = cleanAmount(obj[key]);
                    }

                });

                $scope.excelData.push(obj);

            });
            /* ================= REMOVE FIRST & LAST ROW ================= */

            if ($scope.excelData.length > 2) {
                $scope.excelData = $scope.excelData.slice(1, $scope.excelData.length - 1);
            }

            console.log("✅ Final Clean Excel Data:", $scope.excelData);

        });

        };

        reader.readAsBinaryString(file);
    };



    /* Calculate Total */
    $scope.getTotalAmount = function (header) {

        var total = 0;

        angular.forEach($scope.excelData, function (row) {

            var value = row[header];

            if (value) {

                var amt = parseFloat(
                    value.toString().replace(/,/g, '')
                );

                total += amt || 0;

            }

        });

        return total;

    };


    /* detect amount column */
    $scope.isAmountColumn = function (header) {

        if (!header) return false;

        header = header.toLowerCase();

        return header.includes("debit") ||
            header.includes("credit") ||
            header.includes("withdrawal") ||
            header.includes("deposit") ||
            header.includes("amount") ||
            header.includes("balance");

    };


    /* total calculation */
    $scope.getColumnTotal = function (header) {

        var total = 0;

        $scope.excelData.forEach(function (row) {

            var val = parseFloat(row[header]);

            if (!isNaN(val)) {
                total += val;
            }

        });

        return total;

    };








    /* Update Editable Cell */
    $scope.updateCell = function (row, column, event) {

        var value = event.target.innerText;

        if ($scope.isAmountColumn(column)) {
            value = parseFloat(value) || 0;
        }

        row[column] = value;

        if (!$scope.$$phase) {
            $scope.$applyAsync();
        }

    };



    /* Remove File */
    $scope.removeFile = function () {

        $scope.excelFileName = "";
        $scope.excelData = [];
        $scope.headers = [];

        document.getElementById("excelFile").value = "";

    };



/* Submit Excel */
// $scope.submitExcel = function(ledger){
//     console.log("ledger data",ledger)

// console.log("Excel Data :", $scope.excelData);

// let ExcelArray = $scope.excelData.map(function(row){

//     return {
         
//         transactionDate: row["DATE"],
       
//         deposit: row.CREDIT || 0,
//         withdrawal: row.DEBIT || 0,
//         balance: row.BALANCE || 0,
//         description: row.PURTACULER || 0
//     }

// });


//  $scope.loaderMessage = 'Fetching groups ....';
//         $scope.promise = null;
//         var jobVO ={
//         "bankLedgerID": ledger.ledgerID,
//         "bankLedgerName":  ledger.strAccountHeadName,
//         "bankStatement": ExcelArray
//         }
//         var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
//         var data =  jobVO;
//         console.log("data" ,data)
//         $scope.promise =  BankAndCashService.submitExcel(data, config)
//             .success(function (data, status, headers, config) {
//                 $rootScope.loading = false;
//                 console.log(data);
//                 $scope.subGroupList = data.data;
//             }).error(function (data, status) {
//                 $rootScope.loading = false;
//                 $rootScope.errorResponseHandler(status, data.status, data.message);
//             });
// };


// OPTION 2
// $scope.submitExcel = function(ledger){

//     console.log("ledger data",ledger);
//     console.log("Excel Data :", $scope.excelData);

//     // Date format function
//     function formatDate(dateValue){

//         // Handle Excel numeric date
//         if(typeof dateValue === "number"){
//             dateValue = new Date((dateValue - 25569) * 86400 * 1000);
//         }else{
//             dateValue = new Date(dateValue);
//         }

//         let year = dateValue.getFullYear();
//         let month = ("0" + (dateValue.getMonth()+1)).slice(-2);
//         let day = ("0" + dateValue.getDate()).slice(-2);

//         return year + "-" + month + "-" + day;
//     }

//     // Convert Excel data
//     let ExcelArray = $scope.excelData.map(function(row){

//         return {
//             transactionDate: formatDate(row["DATE"]),
            
//             deposit: row["CREDIT"] || 0,
//             withdrawal: row["DEBIT"] || 0,
//             balance: row["BALANCE"] || 0,
//             description: row["PURTACULER"] || ""
//         }

//     });

//     console.log("Formatted Excel Data :", ExcelArray);

//     $scope.loaderMessage = 'Uploading Bank Statement...';
//     $scope.promise = null;

//     var jobVO ={
//         bankLedgerID: ledger.ledgerID,
//         bankLedgerName: ledger.strAccountHeadName,
//         bankStatement: ExcelArray
//     };

//     var config = {
//         headers: {
//             'Accept': 'application/json',
//             'Content-Type': 'application/json'
//         }
//     };

//     console.log("Final API Data :", jobVO);

//     $scope.promise = BankAndCashService.submitExcel(jobVO, config)
//         .success(function (data, status, headers, config) {

//             $rootScope.loading = false;
//             console.log("API Response :", data);
//             $scope.subGroupList = data.data;

//         }).error(function (data, status) {

//             $rootScope.loading = false;
//             $rootScope.errorResponseHandler(status, data.status, data.message);

//         });
// };


// option 3



// $scope.submitExcel = function (ledger) {

//     console.log("Ledger Data :", ledger);
//     console.log("Excel Data :", $scope.excelData);
     
//      /* Prepare Clean Data */
//     var cleanData = $scope.excelData.map(function (row) {

//         return {
//             transactionDate: row.DATE || "",
//             description: row.PURTACULER || "",
//             withdrawal: Number(row.DEBIT) || 0,
//             deposit: Number(row.CREDIT) || 0,
//             balance: Number(row.BALANCE) || 0
//         };

//     });

 
//     /* Final API Object */

//     var jobVO = {

//         bankLedgerID: ledger.ledgerID,
//         bankLedgerName: ledger.strAccountHeadName,
//         bankStatement: $scope.excelData

//     };

//     console.log("Final API Data :", jobVO);

//     var config = {
//         headers: {
//             'Accept': 'application/json',
//             'Content-Type': 'application/json'
//         }
//     };

//     $scope.loaderMessage = 'Uploading Bank Statement...';
//     $rootScope.loading = true;

//     $scope.promise = BankAndCashService.submitExcel(jobVO, config)

//         .success(function (data) {

//             $rootScope.loading = false;

//             console.log("API Response :", data);

//             if (data.statusCode === 0) {

//                 alert("Excel Uploaded Successfully");

//                 $scope.excelData = [];

//             }

//         })

//         .error(function (data, status) {

//             $rootScope.loading = false;

//             console.log("API Error :", data);

//             $rootScope.errorResponseHandler(status, data.status, data.message);

//         });

// };

// submit


    $scope.submitExcel = function (ledger) {
        console.log("ledger data", ledger)

        console.log("Excel Data :", $scope.excelData);

        let ExcelArray = $scope.excelData.map(function (row) {

            return {

                transactionDate: row["DATE"],
                description:
                    row["PARTICULAR"] ||
                    row["PURTACULER"] ||
                    row["DESCRIPTION"] ||
                    "",

                deposit: row.CREDIT || 0,
                withdrawal: row.DEBIT || 0,
                balance: row.BALANCE || 0,

            }

        });

        /* Loader Start */
        $scope.loaderMessage = "Uploading Bank Statement...";
        $rootScope.loading = true;
        $scope.promise = null;
        var jobVO = {
            "bankLedgerID": ledger.ledgerID,
            "bankLedgerName": ledger.strAccountHeadName,
            "bankStatement": ExcelArray
        }
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var data = jobVO;
        console.log("data", data)
        /* API Call */
        $scope.promise = BankAndCashService.submitExcel(jobVO, config)
            .success(function (data, status, headers, config) {
                $rootScope.loading = false;
                console.log("API Response :", data);

                $scope.subGroupList = data.data;
                /* SUCCESS RESPONSE */
                if (data.statusCode === 200) {

                    alert(data.message || "Upload Successful");

                    // Clear data after success
                    $scope.excelData = [];

                } else {

                    alert("Failed: " + data.message);

                }

            })



            .error(function (data, status) {

                $rootScope.loading = false;

                console.log("API Error :", data);

                alert("Server Error! Please try again.");

                $rootScope.errorResponseHandler(status, data.status, data.message);

            });
    };

















$scope.ledger ={selected:null}
$scope.submit=function(data){
    console.log("data",data)
}

































    $scope.ExportToCashBookExcel = async function (data  ) {

    console.log( $rootScope.orgName );
    console.log("Data",data  );


    try {
        const columns = [
            { header: "Transaction Number", key: "transactionNumber" },
            { header: "transactionDate", key: "transactionDate" },
            { header: "Particular", key: "ledgerName" },
            { header: "Reference Number", key: "refNumber" },
            { header: "Type", key: "transactionType" },
            { header: "Debit Amt", key: "debitAmt" },
            { header: "Credit Amt", key: "creditAmt" },
            { header: "balance", key: "balance" },

        ];

        // Validate
        if (!data || !data.length) {
            alert("No data available!");
            return;
        }
    const ExportedExcelName = `CashBook Statement` ;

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

       // Add totals row (ONLY Debit, Credit, Amount)
const totalKeys = ["debitAmt", "creditAmt", "balance"];

const totalRow = sheet.addRow(
    columns.map((c, i) => {

        // First column label
        if (i === 0) return "Total";

        // Calculate total only for selected columns
        if (totalKeys.includes(c.key)) {
            const sum = data.reduce((acc, r) => {
                const n = parseFloat(r[c.key]);
                return acc + (isNaN(n) ? 0 : n);
            }, 0);

            return sum.toFixed(2);
        }

        // Other columns remain blank
        return "";
    })
);

        // Header styling
        sheet.getRow(1).eachCell(cell => {
            cell.font = { bold: true, color: { argb: "FFFFFFFF" } };
            cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "0078FF" } };
            cell.alignment = { horizontal: "center" };
        });

        // Total row style
        totalRow.eachCell(cell => {
            cell.font = { bold: true };
            cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "DCE6F1" } };
        });

        // Style each data row + zebra pattern
sheet.eachRow((row, rowNum) => {

    // Skip header and totals row
    if (rowNum === 1 || rowNum === sheet.rowCount) return;

    const isEven = rowNum % 2 === 0;
    const bgColor = isEven ? "F2F2F2" : "FFFFFF";   // Zebra colors

    row.eachCell((cell, colNum) => {
        const key = columns[colNum - 1].key;
        const val = row.values[colNum];

        // Apply zebra background
        cell.fill = {
            type: "pattern",
            pattern: "solid",
            fgColor: { argb: bgColor }
        };

        // Numeric formatting
        if (!isNaN(parseFloat(val))) {
            cell.alignment = { horizontal: "right" };
            cell.numFmt = "#,##0.00";
        }

        // Borders for every cell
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





   $scope.ExportToBankStatementExcel = async function (data) {

    try {
        const columns = [
            { header: "Transaction id", key: "id" },
            { header: "Date", key: "bookingDate" },
            { header: "Particular", key: "description" },
            { header: "Matched Account", key: "suspenseLedgerName" },
            { header: "Reference Number", key: "referenceNumber" },
            { header: "Type", key: "txType" },
            { header: "Withdrawal", key: "withdrawal" },
            { header: "Deposit", key: "deposit" },
            { header: "Balance", key: "balance" }
        ];

        if (!data || !data.length) {
            alert("No data available!");
            return;
        }

        const ExportedExcelName = "Bank Statement";

        // ? CREATE WORKBOOK & SHEET
        const workbook = new ExcelJS.Workbook();
        const sheet = workbook.addWorksheet(ExportedExcelName);

        // ? DEFINE COLUMNS
        sheet.columns = columns.map(c => ({
            header: c.header,
            key: c.key,
            width: 25
        }));

        // ? INSERT DATA ROWS (FIX ID & DATE)
        data.forEach(r => {
            sheet.addRow(
                columns.map(c => {
                    if (c.key === "id") {
                        return String(r[c.key] ?? ""); // force TEXT
                    }
                    if (c.key === "bookingDate" && r[c.key]) {
                        return new Date(r[c.key]); // timestamp ? Date
                    }
                    return r[c.key] ?? "";
                })
            );
        });

        // ? ADD TOTAL ROW (ONLY AMOUNT COLUMNS)
        const totalKeys = ["withdrawal", "deposit", "balance"];

        const totalRow = sheet.addRow(
            columns.map((c, i) => {
                if (i === 0) return "Total";

                if (totalKeys.includes(c.key)) {
                    const sum = data.reduce((acc, r) => {
                        const n = parseFloat(r[c.key]);
                        return acc + (isNaN(n) ? 0 : n);
                    }, 0);
                    return sum;
                }
                return "";
            })
        );

        // ? HEADER STYLE
        sheet.getRow(1).eachCell(cell => {
            cell.font = { bold: true, color: { argb: "FFFFFFFF" } };
            cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "0078FF" } };
            cell.alignment = { horizontal: "center" };
            cell.border = {
                top: { style: "thin" },
                left: { style: "thin" },
                bottom: { style: "thin" },
                right: { style: "thin" }
            };
        });

        // ? TOTAL ROW STYLE
        totalRow.eachCell(cell => {
            cell.font = { bold: true };
            cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "DCE6F1" } };
            cell.numFmt = "#,##0.00";
        });

        // ? ROW STYLING + FORMATTING
        sheet.eachRow((row, rowNum) => {

            if (rowNum === 1) return; // skip header

            const isTotalRow = rowNum === sheet.rowCount;
            const isEven = rowNum % 2 === 0;
            const bgColor = isTotalRow ? "DCE6F1" : (isEven ? "F2F2F2" : "FFFFFF");

            row.eachCell((cell, colNum) => {
                const key = columns[colNum - 1].key;

                // Background
                cell.fill = {
                    type: "pattern",
                    pattern: "solid",
                    fgColor: { argb: bgColor }
                };

                // ID ? TEXT
                if (key === "id") {
                    cell.numFmt = "@";
                    cell.alignment = { horizontal: "left" };
                }

                // DATE FORMAT
                else if (key === "bookingDate") {
                    cell.numFmt = "dd-mmm-yyyy";
                    cell.alignment = { horizontal: "center" };
                }

                // AMOUNT FORMAT
                else if (["withdrawal", "deposit", "balance"].includes(key)) {
                    cell.numFmt = "#,##0.00";
                    cell.alignment = { horizontal: "right" };
                }

                // BORDERS
                cell.border = {
                    top: { style: "thin" },
                    left: { style: "thin" },
                    bottom: { style: "thin" },
                    right: { style: "thin" }
                };
            });
        });

        // ? FREEZE HEADER
        sheet.views = [{ state: "frozen", ySplit: 1 }];

        // ? DOWNLOAD FILE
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



//Unreconcilled and Reconcilled Transaction Export
   $scope.ExportUnReconcilledAndReconcilledExcel = async function (data , start,end ,type) {
     console.log("Date",start.format("YYYY"),end.format("YYYY"), $rootScope.orgName );
    console.log("Data",data  );

    try {
        const columns = [
            { header: "Transaction id", key: "transactionID" },
            { header: "Date", key: "transactionDate" },
            { header: "Particular", key: "ledgerName" },
            { header: "Reference Number", key: "refNumber" },
            { header: "Type", key: "transactionType" },
            { header: "Receipt", key: "debitAmt" },
            { header: "Payment", key: "creditAmt" },
            { header: "Balance", key: "balance" }
        ];

        if (!data || !data.length) {
            alert("No data available!");
            return;
        }

        const ExportedExcelName =`${type}  ${start.format("YYYY")} - ${end.format("YYYY")}` ;

        // ? CREATE WORKBOOK & SHEET
        const workbook = new ExcelJS.Workbook();
        const sheet = workbook.addWorksheet(ExportedExcelName);

        // ? DEFINE COLUMNS
        sheet.columns = columns.map(c => ({
            header: c.header,
            key: c.key,
            width: 25
        }));

        // ? INSERT DATA ROWS (FIX ID & DATE)
        data.forEach(r => {
            sheet.addRow(
                columns.map(c => {
                    if (c.key === "id") {
                        return String(r[c.key] ?? ""); // force TEXT
                    }
                    if (c.key === "transactionDate" && r[c.key]) {
                        return new Date(r[c.key]); // timestamp ? Date
                    }
                    return r[c.key] ?? "";
                })
            );
        });

        // ? ADD TOTAL ROW (ONLY AMOUNT COLUMNS)
        const totalKeys = ["debitAmt", "creditAmt", "balance"];

        const totalRow = sheet.addRow(
            columns.map((c, i) => {
                if (i === 0) return "Total";

                if (totalKeys.includes(c.key)) {
                    const sum = data.reduce((acc, r) => {
                        const n = parseFloat(r[c.key]);
                        return acc + (isNaN(n) ? 0 : n);
                    }, 0);
                    return sum;
                }
                return "";
            })
        );

        // ? HEADER STYLE
        sheet.getRow(1).eachCell(cell => {
            cell.font = { bold: true, color: { argb: "FFFFFFFF" } };
            cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "0078FF" } };
            cell.alignment = { horizontal: "center" };
            cell.border = {
                top: { style: "thin" },
                left: { style: "thin" },
                bottom: { style: "thin" },
                right: { style: "thin" }
            };
        });

        // ? TOTAL ROW STYLE
        totalRow.eachCell(cell => {
            cell.font = { bold: true };
            cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "DCE6F1" } };
            cell.numFmt = "#,##0.00";
        });

        // ? ROW STYLING + FORMATTING
        sheet.eachRow((row, rowNum) => {

            if (rowNum === 1) return; // skip header

            const isTotalRow = rowNum === sheet.rowCount;
            const isEven = rowNum % 2 === 0;
            const bgColor = isTotalRow ? "DCE6F1" : (isEven ? "F2F2F2" : "FFFFFF");

            row.eachCell((cell, colNum) => {
                const key = columns[colNum - 1].key;

                // Background
                cell.fill = {
                    type: "pattern",
                    pattern: "solid",
                    fgColor: { argb: bgColor }
                };

                // ID ? TEXT
                if (key === "id") {
                    cell.numFmt = "@";
                    cell.alignment = { horizontal: "left" };
                }

                // DATE FORMAT
                else if (key === "transactionDate") {
                    cell.numFmt = "dd-mmm-yyyy";
                    cell.alignment = { horizontal: "center" };
                }

                // AMOUNT FORMAT
                else if (["debitAmt", "creditAmt", "balance"].includes(key)) {
                    cell.numFmt = "#,##0.00";
                    cell.alignment = { horizontal: "right" };
                }

                // BORDERS
                cell.border = {
                    top: { style: "thin" },
                    left: { style: "thin" },
                    bottom: { style: "thin" },
                    right: { style: "thin" }
                };
            });
        });

        // ? FREEZE HEADER
        sheet.views = [{ state: "frozen", ySplit: 1 }];

        // ? DOWNLOAD FILE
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