var app = angular.module("daybook-controller", [])
app.controller('DayBookController', function($rootScope, $scope, $q, $http, $timeout, $location, $routeParams, $cookies, uiGridConstants, $filter, $window, $uibModal, DaybookService, AccountService, uiGridValidateService, ArrayService) {


    $scope.cancel = function() {
        $scope.modalInstance.close('cancelModal');
    };
    $scope.closeModal = function() {
        $scope.modalInstance.close('cancelModal');
    };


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



    $scope.dayBookList = {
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
            { name: 'ID', field: 'transactionNumber', width: '50', cellTemplate: '<div class="ui-grid-cell-contents" >{{row.entity[col.field]}}</div>', enableFiltering: false, enableCellEdit: false },
            { name: 'Seq No.', field: 'transactionID', width: '60', visible: false },
            { name: 'Date', field: 'transactionDate', width: '100', cellFilter: 'date:"dd-MMM-yy"', enableFiltering: false },
            { name: 'Bank Date', field: 'bankDate', width: '100', cellFilter: 'date:"dd-MMM-yy"', enableFiltering: false, visible: false },
            {
                name: 'Particulars',
                field: 'displayNote',
                enableColumnMenus: true,

                cellTemplate: '<div class="ui-grid-cell-contents"  ><div style="text-align:left;float:left" >{{row.entity[col.field]}}</div>  <div class="btn btn-xs btn-default " style="text-align:right;float:right"  uib-tooltip="{{row.entity.description|noteFilter:row.entity.creatorName:row.entity.updaterName}}" tooltip-append-to-body="true" tooltip-placement="right"  ><i class="fa fa-info"></i></div> <div class="btn btn-xs  " style="text-align:right;float:right;font-size:16px" uib-tooltip="Report Groups: {{row.entity.txTags}}" tooltip-append-to-body="true" tooltip-placement="left"  ><i class="fa fa-tag"></i></div></div>'
            },
            { name: 'Notes', field: 'description', width: '150', enableColumnMenus: true, visible: false },
            { name: 'Doc Ref id.', field: 'docID', width: '100', visible: false },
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
            { field: '    ', name: '    ', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center"><button type="button"  class="btn btn-xs btn-default"  ng-click="grid.appScope.getViewTransactionModal(row)" uib-tooltip="View details" tooltip-append-to-body="true" tooltip-placement="bottom"><i class="fa fa-eye"></i></button></div>', width: 34, enableFiltering: false, enableSorting: false, enableColumnMenus: false, enableHiding: false },
            { name: 'Tags', field: 'txTags', width: '100', visible: false },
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
        $scope.modalInstance = $uibModal.open({
            size: 'lg',
            backdrop: 'static',
            templateUrl: 'components/Daybook/views/viewTransactionModal.html',
            scope: $scope
        });
    };


    //-----------------------------get Transaction view---------------------------//

    //----------------------------Modal End---------------------------------------------//

    //----------------------Function Start--------------------------------------//
    $scope.initDayBook = function() {
        $scope.transactionLabel = { selected: null };
        $scope.accountGroupID = { selected: { strAccountHeadName: 'All', groupID: 0, rootGroupName: '' } };

        $scope.getGroupList(0);
        $scope.dateRange = moment().range(
            moment().startOf("month").startOf("day"),
            moment().endOf("month").startOf("day"));
    }



    $scope.transactionLabel = { selected: null };
    $scope.accountGroupID = { selected: null };


    // Get Group List
    $scope.getGroupList = function(rootID) {
        $scope.subGroupList = [];
        $scope.loaderMessage = 'Fetching groups ....';
        $scope.promise = null;

        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var data = { rootID: 0 };

        $scope.promise = DaybookService.getChartOfAccountGroupList(data, config)
            .success(function(data, status, headers, config) {
                $rootScope.loading = false;
                console.log(data);
                $scope.group = { strAccountHeadName: 'All', accountGroupID: 0, rootGroupName: '' };
                $scope.subGroupList = data.objectList;
                $scope.subGroupList.splice(0, 0, $scope.group);
            }).error(function(data, status) {
                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, data.status, data.message);
            });
    }



    //Get transaction list
    $scope.getDaybookList = function(txType, fromDate, toDate) {
        $scope.message = '';
        console.log(txType, fromDate, toDate);
        $scope.dayBookList.data = [];

        if (txType == null || txType == undefined) {

            $rootScope.resultModal('3', 'Information', 'Please select transaction type', '', true, false);
        } else {

            var fromDate = fromDate.format("YYYY-MM-DD");
            var toDate = toDate.format("YYYY-MM-DD");

            $scope.loaderMessage = 'Fetching transactions ....';
            $scope.promise = null;


            var config = { headers: { 'Accept': 'application/json;odata=verbose' } };
            var data = { fromDate: fromDate, toDate: toDate, transactionType: txType };

            $scope.promise = DaybookService.getAllTransactionReport(data, config)
                .success(function(data, status, headers, config) {
                    console.log(data.data);
                    //  $rootScope.clearFilters();					 
                    $scope.dayBookList.data = data.data;
                    $rootScope.loading = false;
                }).error(function(data, status) {
                    $rootScope.loading = false;
                    $rootScope.errorResponseHandler(status, data.status, data.message);
                });
        }
    };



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

});