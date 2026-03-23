var app = angular.module("account-controller", [])
app.controller('AccountController', function ($rootScope, $scope, $q, $http, $timeout, $location,$sce, $routeParams, $cookies, uiGridConstants, $document, $filter, $window, $uibModal, AccountService, uiGridValidateService, ArrayService, DateService) {


    $scope.saveAddTransaction = function () {
        $location.url("/components/accountInfo/views/ledger");
    };

    $scope.cancelAddTransaction = function () {
        $location.path("/components/accountInfo/views/ledger");
    };

    $scope.dateRange = moment().range(
        moment().startOf("month").startOf("day"),
        moment().endOf("month").startOf("day")
    );

    $scope.action = {
        opened: false
    };


     $scope.AdvanceSearchList = [
        { Id: 1, SearchBy: 'Recent Transaction', data:'RecentTransaction' },
        { Id: 2, SearchBy: 'Voucher By Date Range' , data:'VoucherByDateRange' },
        { Id: 3, SearchBy: 'Custom Voucher', data:'CustomerVoucher' },
        { Id: 4, SearchBy: 'Search By Particular', data: 'SearchParticular' },

    ];
 /* Transaction types*/
    $rootScope.transactionTypeList = [
        { data: '0', label: 'All' },
        { data: '1', label: 'Receipt' },
        { data: '2', label: 'Payment' },
        { data: '3', label: 'Contra' },
        { data: '4', label: 'Journal' },
        { data: '5', label: 'Sales' },
        { data: '6', label: 'Purchase' },
        { data: '7', label: 'Credit Note' },
        { data: '8', label: 'Debit Note' },

    ];


    $scope.ledger = { selected: null };
    $scope.expenseType = { selected: null };
    $scope.transactionDate = new Date();
    $scope.transaction = { transactionMode: 'Cheque' };
    $scope.journal = { type: 'D' };
    $scope.journal.ledger = { selected: null };
    $scope.journal.ledgerTags = { selected: null };


    //refresh 
    $scope.flags = {
        refresh: false
    };

    var refresh = function () {
        $scope.refresh = true;
        $timeout(function () {
            $scope.refresh = false;
        }, 0);
    };

    $scope.closeModal = function () {
        $scope.journal.amount = 0;
        $('body').removeClass('modal-open').css('padding-right', '');
        $scope.modalInstance.close('cancelModal');
    };


    $scope.effectDate = {
        opened: false
    };
    $scope.effectDate = function () {
        return $scope.effectDate.opened = true;
    };

    $scope.lockDate = {
        opened: false
    };
    $scope.lockDate = function () {
        return $scope.lockDate.opened = true;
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


    $scope.initSuspense = function (masterList) {
        console.log("initSuspense", masterList);
        var data = [];
        angular.forEach(masterList, function (item) {
            if ((item.accountGroupID == 36)) {
                console.log('bankCashFilter ' + item.ledgerID);
                data.push(item);
            } else {

            }
        });
        console.log(data);
        //console.log(masterList);

        if (data.length <= 0) {
            $scope.ledger = { selected: null }
        } else {
            $scope.ledger = { selected: { strAccountHeadName: "Suspense A/C", ledgerID: data[0]?.ledgerID } }
            $scope.getStatement(data[0]?.ledgerID, $scope.dateRange.start, $scope.dateRange.end)
        }
    };




    /*************ledgersAccountList***********/

    $rootScope.ledgersAccountList = {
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
            { name: 'ledgerId', field: 'ledgerID', visible: false, width: '95' },
            { name: 'rootId', field: 'rootID', visible: false, width: '80' },
            { name: 'Root Group', field: 'rootGroupName', width: '80', visible: false },
            { name: 'Group Name', field: 'strAccountPrimaryHead' },
            { name: 'Ledger Name', field: 'strAccountHeadName', cellTemplate: '<div class="ui-grid-cell-contents"   ><div class="btn btn-xs btn-default  " style="text-align:right;float:right;;" ng-if="row.entity.projectTags.length>0" uib-tooltip="Report Groups: {{row.entity.projectTags}}" tooltip-append-to-body="true" tooltip-placement="right"  ><i class="fa fa-tag"></i></div><div style="text-align:left;float:left" >{{row.entity[col.field]}}</div> </div>' },
            { name: 'Effective Date', field: 'effectiveDate', visible: false, cellFilter: 'date:"dd-MMM-yy"', width: '130', enableFiltering: false },
            { name: 'Lock Date', field: 'lockDate', cellFilter: 'date:"dd-MMM-yy"', enableFiltering: false, width: '100' },
            { name: 'Type', field: 'accType', width: '100', visible: false },
            {
                name: 'Debit', field: 'drOpnBal', visible: false, enableFiltering: false, cellFilter: 'numberOrNull', headerCellClass: 'text-center', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center">{{row.entity[col.field] | numberOrNull}}</div>',
                width: '110', aggregationType: uiGridConstants.aggregationTypes.sum, footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:center"><i class="fa fa-rupee-sign"></i> {{col.getAggregationValue()| number:2}}</div>'
            },
            {
                name: 'Credit', field: 'crOpnBal', visible: false, enableFiltering: false, cellFilter: 'numberOrNull', headerCellClass: 'text-center', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center">{{row.entity[col.field] | numberOrNull}}</div>',
                width: '110', aggregationType: uiGridConstants.aggregationTypes.sum, footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:center"><i class="fa fa-rupee-sign"></i> {{col.getAggregationValue()| number:2}}</div>'
            },
            {
                name: 'Permanent Lock', field: 'isHidden', width: '150', cellFilter: 'ledgerHideFilter', filterCellFiltered: true,
                cellTemplate: '<div class="ui-grid-cell-contents" ><span ng-if="row.entity.isHidden ==\'0\'"></span>' +
                    '<span ng-if="row.entity.isHidden ==\'1\'">Yes</span></div>'
            },
 	    { name: 'opening Balance', field: 'openingBalance', width: '160', visible: false },
            { name: 'Closing Balance', field: 'closingBalance', width: '160', visible: false },
            { name: 'Created Date', field: 'createDate', width: '120', cellFilter: "date:'dd-MMM-yy hh:mm:a'", visible: false, enableFiltering: false },
            { name: 'Updated Date', field: 'updatedDate', width: '120', cellFilter: "date:'dd-MMM-yy hh:mm:a'", visible: false, enableFiltering: false },

            // { field: ' ', name: '', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center"><button type="button"  class="btn btn-xs btn-default"  ng-click="grid.appScope.getUpdateLedgerScreen(row)" uib-tooltip="Update" tooltip-append-to-body="true" tooltip-placement="bottom"><i class="fa fa-edit"></i></button></div>', width: 34, enableFiltering: false, enableSorting: false, enableColumnMenus: false, enableHiding: false },
            // { field: '  ', name: ' ', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center"><button type="button"  class="btn btn-xs btn-default"  ng-click="grid.appScope.getDeleteLedgerScreen(row)"  uib-tooltip="Delete" tooltip-append-to-body="true" tooltip-placement="bottom"><i class="fa fa-trash-alt" ></i></button></div>', width: 34, enableFiltering: false, enableSorting: false, enableColumnMenus: true, enableHiding: false }

            {
                field: '   ',
                name: '   ',
                cellTemplate: ' <div class="btn-group" uib-dropdown dropdown-append-to-body is-open="status.isopen3">' +
                    '<button  uib-dropdown-toggle class="sm-btn btn-secondary dropdown-toggle" type="button"> Action <span class="caret"></span></button>' +
                    '<ul class="dropleft-menu dropdown-menu-right" uib-dropdown-menu role="menu">' +
                    '<li role="menuitem"><a href="" ng-click="grid.appScope.getUpdateLedgerScreen(row)"><i class="fa fa-edit mr-10"></i>Update Ledger</a></li>' +
                    // '<li role="menuitem"><a href="" ng-click="grid.appScope.getViewStatement(row)"><i class="fa fa-eye mr-10"></i>View Transaction</a></li>' +
                    '<li role="menuitem"><a href="" ng-click="grid.appScope.getDeleteLedgerScreen(row)"><i class="fa fa-trash-alt mr-10"></i>Delete Ledger</a></li></ul></div>',
                enableFiltering: false,
                width: '80',
                enableSorting: false,
                enableColumnMenus: false,
                enableHiding: false
            }
        ]

    };





    //----------------------------- Add Ledger Modal ---------------------------//
    $scope.getAddLedgerScreen = function () {
        $('body').removeClass('modal-open').css('padding-right', '');
        $scope.modalLedgerInstance= $uibModal.open({
            size: 'lg',
            backdrop: 'static',
            templateUrl: 'components/accountInfo/views/addledger.html',
            scope: $scope
        });
    };

 $scope.closeLedgerModal = function () {
        $('body').removeClass('modal-open').css('padding-right', '');

        $scope.modalLedgerInstance.close('cancelModal');
    };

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
	$scope.addLedger.closingBalance = 0;
        $scope.addLedger.projectTags = { selected: null };
        $scope.addLedger.effectiveDate = new Date();
    }

    //---------------------------- Add Ledger ------------------------------//
    $scope.accountGroupID = { selected: null };
    $scope.addLedgerDetails = function (groupdID) {
        var effectiveDate = $scope.addLedger.effectiveDate;
        var dt = new Date(effectiveDate);
        var eDate = $filter('date')(dt, 'yyyy-MM-dd');
        $scope.addLedger.orgID = $rootScope.orgID;
        // $scope.addLedger.accountGroupID = $scope.addLedger.accountGroupID.selected.group_name; 
        $scope.addLedger.accType = $scope.addLedger.accType.selected.label;
        $scope.addLedger.effectiveDate = eDate;

        if (($scope.addLedger.intOpnBalance == null) || ($scope.addLedger.intOpnBalance == undefined) || ($scope.addLedger.intOpnBalance == '')) {
            $scope.addLedger.intOpnBalance = 0;
        }

        if ($scope.addLedger.projectTags.selected == null) {
            $scope.addLedger.projectTags = '';
        } else {
            // projectTag.projectAcronyms +'-'+projectTag.projectName
            // console.log($scope.addLedger.projectTags.selected);
            var projectTags = ArrayService.createProjectTagStringByArray($scope.addLedger.projectTags.selected);
            $scope.addLedger.projectTags = projectTags;
        }
        $scope.loaderMessage = 'Inserting ledger ....';
        $scope.promise = null;

        ledgerVO = {
            "ledgerType": $scope.addLedger.ledgerType,
            "accType": $scope.addLedger.accType,
            "accountGroupID": groupdID,
            "intOpnBalance": $scope.addLedger.intOpnBalance,
            "openingBalance": $scope.addLedger.openingBalance,
            "projectTags": $scope.addLedger.projectTags,
            "effectiveDate": $scope.addLedger.effectiveDate,
            "strAccountHeadName": $scope.addLedger.strAccountHeadName,
            "description": $scope.addLedger.description,
            "orgID": $rootScope.orgID
        }
        console.log(ledgerVO);
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var data = ledgerVO;

        $scope.promise = AccountService.addLedgerDetailsApi(data, config)
            .success(function (data, status, headers, config) {

                $rootScope.resultModal('1', 'Success', data.message, 'cancelCreateAccountModal', true, false);
                $scope.closeLedgerModal();
                $rootScope.getLedgerMasterList();

                $rootScope.loading = false;
            }).error(function (data, status) {
                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, data.status, data.message);
            });
    };


//SynceLedgerBalanceApi 

 $scope.getSyncLedgerBalance = function () {
        $scope.loaderMessage = 'Fetching ....';
        $scope.promise = null;
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var data = { };
        $scope.promise = AccountService.SynceLedgerBalanceApi (data, config)
            .success(function (data, status, headers, config) {
                $rootScope.resultModal('1', 'Success', data.message, '', true, false);
                $rootScope.loading = false;
            }).error(function (data, status) {
                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, data.status, data.message);
            });
    };


    // // Get Group List
    $scope.getGroupListByRootID = function (rootID) {
        $scope.subGroupList = [];
        $scope.loaderMessage = 'Fetching groups ....';
        $scope.promise = null;
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var data = { rootID: rootID };
        $scope.promise = AccountService.getChartOfAccountGroupList(data, config)
            .success(function (data, status, headers, config) {
                $rootScope.loading = false;
                console.log(data);
                $scope.subGroupList = data.data;
            }).error(function (data, status) {
                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, data.status, data.message);
            });
    };

    //----------------------------- Update Ledger Modal ---------------------------//
    $scope.getUpdateLedgerScreen = function (row) {
        // if (ledger == null) {
        //     $rootScope.resultModal('3', 'Information', 'Please select Ledger ', '', true, false);
        // } else {
        console.log(row);

        $scope.getProjectTagList();
        $scope.addLedger = {};
        $scope.addLedger.strAccountHeadName = row.entity.strAccountHeadName;
        $scope.addLedger.projectType = { selected: null };
        $scope.addLedger.projectTags = { selected: { "projectTag.projectAcronyms": row.entity.projectTags } };
        $scope.accountGroupID = { selected: { "categoryName": row.entity.strAccountPrimaryHead, "categoryID": row.entity.categoryID, "accountGroupID": row.entity.accountGroupID, "rootID": row.entity.rootID } };
        console.log($scope.accountGroupID);
        $scope.addLedger.accType = { selected: { data: '1', label: 'Regular' } };
        $scope.addLedger.effectiveDate = new Date(row.entity.effectiveDate);
        if (row.entity.normalBalance == 'C') {
            if (row.entity.openingBalance < 0) {
                $scope.addLedger.ledgerType = 'D';
            } else {
                $scope.addLedger.ledgerType = 'C';
            }
        } else if (row.entity.normalBalance == 'D') {
            if (row.entity.openingBalance < 0) {
                $scope.addLedger.ledgerType = 'C';
            } else {
                $scope.addLedger.ledgerType = 'D';
            }
        }

        $scope.addLedger.description = row.entity.description;
        $scope.addLedger.openingBalance = Math.abs(row.entity.openingBalance);
        $scope.addLedger.closingBalance = Math.abs(row.entity.closingBalance);
        $scope.addLedger.ledgerID = row.entity.ledgerID;
 	$scope.addLedger.tallyLedger = row.entity.tallyLedger;
        $scope.addLedger.intOpnBalance = Math.abs(row.entity.intOpnBalance);

        if (row.entity.lockDate != null) {
            $scope.addLedger.lockDate = new Date(row.entity.lockDate);
        }
        if (row.entity.isHidden == 1) {
            $scope.addLedger.isHidden = true;
        } else {
            $scope.addLedger.isHidden = false;
        }

        angular.forEach($scope.accountTypeList, function (value, key) {
            if (value.label == row.entity.accType) {
                $scope.addLedger.accType = { selected: { "data": value.data, "label": value.label } };
            }
        });

        $scope.addLedger.projectType = row.entity.projectTags;
        console.log($scope.addLedger.projectType);
        if ($scope.addLedger.projectType == null || $scope.addLedger.projectType == '') {
            $scope.addLedger.projectType = '';
        } else {
            $scope.addLedger.projectType = ArrayService.createArrayByProjectTagString($scope.projectTags, $scope.addLedger.projectType);
        }

        $scope.getGroupListByRootID(row.entity.rootID);

        $scope.modalInstance = $uibModal.open({
            size: 'lg',
            backdrop: 'static',
            templateUrl: 'components/accountInfo/views/updateledger.html',
            scope: $scope
        });
        // }
    };


    //------------------------- Update Ledger method --------------------------------------//
    $scope.accountGroupID = { selected: null };
    $scope.updateLedgerDetails = function (addLedger, accountGroupID, categoryID) {
        console.log(addLedger, accountGroupID, categoryID);
        // console.log(addLedger.projectType);
        var effectiveDate = $scope.addLedger.effectiveDate;
        var dt = new Date(effectiveDate);
        var eDate = $filter('date')(dt, 'yyyy-MM-dd');

        if ($scope.addLedger.lockDate != null || $scope.addLedger.lockDate != undefined) {
            var lDate = $scope.addLedger.lockDate;
            var dt = new Date(lDate);
            var ledgerLockDate = $filter('date')(dt, 'yyyy-MM-dd');
            $scope.addLedger.lockDate = ledgerLockDate;
        }
        //$scope.addLedger.accountGroupID=$scope.addLedger.accountGroupID.selected.accountGroupID; 
        $scope.addLedger.accType = $scope.addLedger.accType.selected.label;
        $scope.addLedger.effectiveDate = eDate;
        $scope.addLedger.orgID = parseInt($rootScope.orgID);
        if ($scope.addLedger.isHidden == true) {
            $scope.addLedger.isHidden = 1;
        } else {
            $scope.addLedger.isHidden = 0;
        }
        if (($scope.addLedger.intOpnBalance == null) || ($scope.addLedger.intOpnBalance == undefined) || ($scope.addLedger.intOpnBalance == '')) {
            $scope.addLedger.intOpnBalance = 0;
        }
        //tags		
        if ($scope.addLedger.projectType.selected == null) {
            $scope.addLedger.projectType = '';
        } else {
            var projectType = ArrayService.createProjectTagStringByArray($scope.addLedger.projectType.selected);
            $scope.addLedger.projectType = projectType;
        }
        $scope.addLedger.groupTags = '';

        $scope.loaderMessage = 'Updating ledger ....';
        $scope.promise = null;
        ledgerVO = {
            "ledgerType": $scope.addLedger.ledgerType,
            "accType": $scope.addLedger.accType,
            "accountGroupID": accountGroupID,
            "groupID": accountGroupID,
            "categoryID": categoryID,
            "groupTags": $scope.addLedger.groupTags,
            "intOpnBalance": $scope.addLedger.intOpnBalance,
            "isHidden": $scope.addLedger.isHidden,
            "ledgerID": $scope.addLedger.ledgerID,
	    "tallyLedger":$scope.addLedger.tallyLedger,
            "lockDate": $scope.addLedger.lockDate,
            "openingBalance": $scope.addLedger.openingBalance,
            "projectTags": addLedger.projectType,
            "effectiveDate": $scope.addLedger.effectiveDate,
            "strAccountHeadName": $scope.addLedger.strAccountHeadName,
            "description": $scope.addLedger.description,
            "orgID": $rootScope.orgID
        }
        console.log(ledgerVO);
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var data = ledgerVO;

        $scope.promise = AccountService.updateLedgerDetailApi(data, config)
            .success(function (data, status, headers, config) {

                $rootScope.loading = false;

                $rootScope.resultModal('1', 'Success', data.message, '', true, false);
                $scope.closeModal();
                $rootScope.getLedgerMasterList();
                //$scope.flags.refresh = true;								 

            }).error(function (data, status) {
                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, data.status, data.message);
            });
    };


    $rootScope.deleteLedger = {};
    //----------------------------- Delete Ledger Modal ---------------------------//
    $scope.getDeleteLedgerScreen = function (row) {
        // if (ledger == null) {
        //     $rootScope.resultModal('3', 'Information', 'Please select Ledger ', '', true, false);
        // } else {

        console.log(row.entity.strAccountHeadName);
        $rootScope.deleteLedger.ledgerName = row.entity.strAccountHeadName;
        $rootScope.deleteLedger.ledgerID = row.entity.ledgerID;
        console.log($rootScope.deleteLedger.ledgerID);
        $scope.modalInstance = $uibModal.open({
            size: 'lg',
            backdrop: 'static',
            templateUrl: 'components/accountInfo/views/deleteLedger.html',
            scope: $scope
        });
        // }

    };


    //Delete Ledger
    $scope.deleteLedgerRecord = function () {
        $scope.loaderMessage = 'Deleting Ledger';
        $scope.promise = null;
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var data = { ledgerID: $rootScope.deleteLedger.ledgerID };

        $scope.promise = AccountService.deleteLedgerApi(data, config)

            .success(function (data, status, headers, config) {
                $scope.closeDeleteModal();
                $rootScope.resultModal('1', 'Success', 'Ledger Successfully Deleted', '', true, false);
                $rootScope.getLedgerMasterList();
                $rootScope.loading = false;
            }).error(function (data, status) {

                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, data.status, data.message);
            });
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
            { name: 'ID', field: 'transactionNumber', width: '50', visible: false, cellTemplate: '<div class="ui-grid-cell-contents" >{{row.entity[col.field]}} </div>' },
            { name: 'Tx ID', field: 'transactionID', width: 50, headerCellClass: 'text-center', visible: false },
            { name: 'Voucher id', field: 'transactionNumber', width: '130', visible: false, enableFiltering: false, },
            { name: 'Date', field: 'transactionDate', width: 100, cellFilter: 'date:"dd-MMM-yy"', headerCellClass: 'text-center' },
            { name: 'Bank Date', field: 'bankDate', width: '120', cellFilter: 'date:"dd-MMM-yy"', enableFiltering: false, visible: false },
            { name: 'ledgerName', field: 'ledgerName' },
            { field: 'description', name: '', enableColumnMenus: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center"><button type="button"  class="btn btn-xs btn-default"  uib-tooltip="Notes : {{row.entity.description}} Created by: {{row.entity.creatorName}} Updated By : {{row.entity.updaterName}} " tooltip-append-to-body="true" tooltip-placement="bottom"><i class="fa fa-info"></i></button></div>', width: 34, enableFiltering: false, enableSorting: false, enableColumnMenus: false, enableHiding: false },
            { name: 'Notes', field: 'description', visible: false },
            { name: 'Doc Ref ID', field: 'docID', width: '100', visible: false },
            { name: 'Type', field: 'transactionType', width: '100', visible: false },
            { name: 'Tx Mode', field: 'transactionMode', width: '100', visible: false },
            { name: 'Reference No.', field: 'refNumber', width: '110', visible: false },
            {
                name: 'debit (?)',
                field: 'debitAmt',
                width: 110,
                headerCellClass: 'text-right',
                // cellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">' +
                //'<span ng-if="row.entity.debitAmt == null ">0.00</span><span ng-if="row.entity.debitAmt !==\'0.00\'">{{row.entity.debitAmt}}</span></div>' +
                // '<span >{{row.entity.debitAmt}}</span></div>',
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">{{row.entity[col.field] | numberOrNull}}</div>',

                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{grid.appScope.currencyValue}} {{col.getAggregationValue()| number:2}}</div>',
            },
            {
                name: 'credit (?)',
                field: 'creditAmt',
                width: 110,
                headerCellClass: 'text-right',
                // cellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">' +
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">{{row.entity[col.field] | numberOrNull}}</div>',

                //'<span ng-if="row.entity.creditAmt == null ">0.00</span><span ng-if="row.entity.creditAmt !==\'0.00\'">{{row.entity.creditAmt}}</span></div>'+
                // '<span >{{row.entity.creditAmt}}</span></div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{grid.appScope.currencyValue}} {{col.getAggregationValue()| number:2}}</div>',
            },
            {
                name: 'balance (?)',
                field: 'balance',
                width: 120,
                headerCellClass: 'text-right',
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">{{row.entity[col.field] | numberOrNull}}</div>'

                // cellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right"><span >{{row.entity.balance}}</span></div>',
            }, { name: 'created By', field: 'creatorName', visible: false },
            { name: 'updated By', field: 'updaterName', visible: false },
            { name: 'Created Date', field: 'createDate', width: '120', cellFilter: "date:'dd-MMM-yy hh:mm:a'", visible: false, enableFiltering: false },
            { name: 'Updated Date', field: 'updatedDate', width: '120', cellFilter: "date:'dd-MMM-yy hh:mm:a'", visible: false, enableFiltering: false },
            // {
            //     field: '   ',
            //     name: '   ',
            //     cellTemplate: ' <div class="btn-group" uib-dropdown dropdown-append-to-body is-open="status.isopen3">' +
            //         '<button  uib-dropdown-toggle class="sm-btn btn-secondary dropdown-toggle" type="button"> Action <span class="caret"></span></button>' +
            //         '<ul class="dropleft-menu dropdown-menu-right" uib-dropdown-menu role="menu">' +
            //         '<li role="menuitem"><a href="" ng-click="grid.appScope.getUpdateTransactionModal(row)"><i class="fa fa-edit mr-10"></i>Update Transaction</a></li>' +
            //         '<li role="menuitem"><a href="" ng-click="grid.appScope.getViewTransactionModal(row)"><i class="fa fa-eye mr-10"></i>View Transaction</a></li>' +
            //         '<li role="menuitem"><a href="" ng-click="grid.appScope.getDeleteTransactionModal(row)"><i class="fa fa-trash-alt mr-10"></i>Delete Transaction</a></li></ul></div>',
            //     enableFiltering: false,
            //     width: '80',
            //     enableSorting: false,
            //     enableColumnMenus: false,
            //     enableHiding: false
            // }
            { field: '         ', name: '       ', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center" ><button type="button"  class="btn btn-xs btn-default" ng-click="grid.appScope.getViewTransactionModal(row)" uib-tooltip="View Details" tooltip-append-to-body="true" tooltip-placement="bottom"><i class="fa fa-eye"></i></button></div>', width: 34, enableFiltering: false, enableSorting: false, enableColumnMenus: false, enableHiding: false },
            { field: '  ', name: '  ', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center"><button type="button"  class="btn btn-xs btn-default"  ng-click="grid.appScope.getUpdateTransactionModal(row)" uib-tooltip="Update Transaction" tooltip-append-to-body="true" tooltip-placement="bottom"><i class="fa fa-edit" ></i></button></div>', width: 34, enableFiltering: false, enableSorting: false, enableColumnMenus: false, enableHiding: false },
            { field: '            ', name: '          ', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center"><button type="button"  class="btn btn-xs btn-default"   ng-click="grid.appScope.getDeleteTransactionModal(row)" uib-tooltip="Delete Transaction" tooltip-append-to-body="true" tooltip-placement="bottom"><i class="fa fa-trash text-danger"></i></button></div>', width: 38, enableFiltering: false, enableSorting: false, enableColumnMenus: false, enableHiding: false },
        ]
    };



    //---------------------- ledgerList --------------------------//
    $scope.SuspenseDetailList = {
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
            { name: 'transactionNumber', field: 'transactionNumber', width: '50', visible: false, cellTemplate: '<div class="ui-grid-cell-contents" >{{row.entity[col.field]}} </div>' },
            { name: 'Id', field: 'transactionID', width: 50, headerCellClass: 'text-center', visible: false },
            { name: 'Date', field: 'transactionDate', width: 100, cellFilter: 'date:"dd-MMM-yy"', headerCellClass: 'text-center' },
            { name: 'Bank Date', field: 'bankDate', width: '120', cellFilter: 'date:"dd-MMM-yy"', enableFiltering: false, visible: false },
            { name: 'ledgerName', field: 'ledgerName' },
            { field: 'description', name: '', enableColumnMenus: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center"><button type="button"  class="btn btn-xs btn-default"  uib-tooltip="Notes : {{row.entity.description}}  " tooltip-append-to-body="true" tooltip-placement="bottom"><i class="fa fa-info"></i></button></div>', width: 34, enableFiltering: false, enableSorting: false, enableColumnMenus: false, enableHiding: false },
            { name: 'Notes', field: 'description', visible: false },
            { name: 'Doc Ref ID', field: 'docID', width: '100', visible: false },
            { name: 'Type', field: 'transactionType', width: '100', visible: false },
            { name: 'Tx Mode', field: 'transactionMode', width: '100', visible: false },
            { name: 'Reference No.', field: 'refNumber', width: '110', visible: false },
            {
                name: 'debit',
                field: 'debitAmt',
                width: 110,
                headerCellClass: 'text-right',
                cellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">' +
                    //'<span ng-if="row.entity.debitAmt == null ">0.00</span><span ng-if="row.entity.debitAmt !==\'0.00\'">{{row.entity.debitAmt}}</span></div>' +
                    '<span >{{row.entity.debitAmt}}</span></div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{grid.appScope.currencyValue}} {{col.getAggregationValue()| number:2}}</div>',
            },
            {
                name: 'credit',
                field: 'creditAmt',
                width: 110,
                headerCellClass: 'text-right',
                cellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">' +
                    //'<span ng-if="row.entity.creditAmt == null ">0.00</span><span ng-if="row.entity.creditAmt !==\'0.00\'">{{row.entity.creditAmt}}</span></div>'+
                    '<span >{{row.entity.creditAmt}}</span></div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{grid.appScope.currencyValue}} {{col.getAggregationValue()| number:2}}</div>',
            },
            {
                name: 'balance',
                field: 'balance',
                width: 120,
                headerCellClass: 'text-right',
                cellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right"><span >{{row.entity.balance}}</span></div>',
            },
            { name: 'created By', field: 'creatorName', visible: false },
            { name: 'updated By', field: 'updaterName', visible: false },
            { name: 'Created Date', field: 'createDate', width: '120', cellFilter: "date:'dd-MMM-yy hh:mm:a'", visible: false, enableFiltering: false },
            { name: 'Updated Date', field: 'updatedDate', width: '120', cellFilter: "date:'dd-MMM-yy hh:mm:a'", visible: false, enableFiltering: false },
            {
                field: '   ',
                name: '   ',
                cellTemplate: ' <div class="btn-group" uib-dropdown dropdown-append-to-body is-open="status.isopen3">' +
                    '<button  uib-dropdown-toggle class="sm-btn btn-secondary dropdown-toggle" type="button"> Action <span class="caret"></span></button>' +
                    '<ul class="dropleft-menu dropdown-menu-right" uib-dropdown-menu role="menu">' +
                    '<li role="menuitem"><a href="" ng-click="grid.appScope.showUpdateSuspenseScreen(row)"><i class="fa fa-edit mr-10"></i>Update Transaction</a></li>' +
                    '<li role="menuitem"><a href="" ng-click="grid.appScope.getViewTransactionModal(row)"><i class="fa fa-eye mr-10"></i>View Transaction</a></li>' +
                    '<li role="menuitem"><a href="" ng-click="grid.appScope.getDeleteTransactionModal(row)"><i class="fa fa-trash-alt mr-10"></i>Delete Transaction</a></li></ul></div>',
                enableFiltering: false,
                width: '80',
                enableSorting: false,
                enableColumnMenus: false,
                enableHiding: false
            }
        ]
    };


    //-----------------------------getStatement---------------------------//
    $scope.ledger = { selected: null };
    $scope.getStatement = function (ledgerID, fromDate, toDate) {
        if (ledgerID == null || ledgerID == undefined) {
            $rootScope.resultModal('3', 'Information', 'Please select a ledger', '', true, false)

        } else {
            $scope.statementTab = { selectedIndex: 1 };
            // $scope.flags.refresh = true;
            //console.log(ledgerID, fromDate, toDate);
            var fromDate = fromDate.format("YYYY-MM-DD");
            var toDate = toDate.format("YYYY-MM-DD");
            console.log(fromDate);
            console.log(toDate);
            $scope.message = '';
            $scope.loaderMessage = 'Fetching Details....';
            $scope.promise = null;
            var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
            var requestData = { ledgerID: ledgerID, fromDate: fromDate, toDate: toDate };
            console.log(requestData)
            $scope.promise = AccountService.getStatementApi(requestData, config)
                .success(function (responseData, status, headers, config) {
                    console.log(responseData);

                    $scope.ledgerDetailList.data = responseData.data.transactionList;
                    $scope.SuspenseDetailList.data = responseData.data.transactionList;

                    console.log($scope.ledgerDetailList.data);
                    $scope.ledgerDetail = responseData.data;
                    console.log($scope.ledgerDetail);
                    $rootScope.loading = false;
                }).error(function (responseData, status) {
                    $rootScope.loading = false;
                    $rootScope.errorResponseHandler(status, responseData.statusCode, responseData.message);
                });
        }

    };


    //------------------------ printLedgerStatement ----------------------------------//   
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




    // $scope.getViewLedger = function (row) {

    //     ledgerID = row.entity.ledgerID;
    //     fromDate = $scope.dateRange.start.format("YYYY-MM-DD");
    //     toDate = $scope.dateRange.end.format("YYYY-MM-DD");
    //     console.log(ledgerID, fromDate, toDate);
    // 	$location.path('components/accountInfo/views/ledger');
    //     $scope.getStatement(ledgerID, fromDate, toDate);
    // };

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
            { name: 'Month', field: '', visible: true, enableFiltering: true, cellTemplate: '<div class="ui-grid-cell-contents">{{row.entity.from_date | date:"dd-MMM-yy"}} - {{row.entity.to_date | date:"dd-MMM-yy" }} </div>' },

            {
                name: 'debit (?)',
                field: 'debit_amount',
                headerCellClass: 'text-center',
                cellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right" ><span ng-if="row.entity.debit_amount == null ">0</span><span ng-if="row.entity.debit_amount !==\'0\'">{{row.entity.debit_amount}}</span></div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:left">{{grid.appScope.currencyValue}} {{col.getAggregationValue()| number:2}}</div>',
            },
            {
                name: 'credit (?)',
                field: 'credit_amount',
                headerCellClass: 'text-center',
                cellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right"><span ng-if="row.entity.credit_amount == null ">0</span><span ng-if="row.entity.credit_amount !==\'0\'">{{row.entity.credit_amount}}</span></div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:left">{{grid.appScope.currencyValue}} {{col.getAggregationValue()| number:2}}</div>',
            },
            {
                name: 'Transaction count', field: 'transaction_count',
                headerCellClass: 'text-center',
                cellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right"><span ng-if="row.entity.transaction_count == null ">0</span><span ng-if="row.entity.transaction_count !==\'0\'">{{row.entity.transaction_count}}</span></div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:left">Tx-Count : {{col.getAggregationValue()}}</div>',
            },
            {
                field: '  ', name: ' ', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center">' +
                    '<button type="button" class="btn btn-xs btn-default" uib-tooltip="View Day Wise Summary" tooltip-append-to-body="true" tooltip-placement="bottom" ' +
                    'ng-click="grid.appScope.getDaySummaryScreen(row)" ><i class="fa fa-eye" ></i></button>' +
                    '</div>', width: 80, enableFiltering: false, enableColumnMenu: false, enableSorting: false, enableHiding: false
            },
        ]
    };


    $scope.getSummary = function (ledgerID, fromDate, toDate) {
        if (ledgerID == null | ledgerID == undefined | fromDate == null | fromDate == undefined | toDate == null | toDate == undefined) {
            $rootScope.resultModal('3', 'Information', 'Please select the Ledger', '', true, false);
        } else {
            var fromDate = fromDate.format("YYYY-MM-DD");
            var toDate = toDate.format("YYYY-MM-DD");
            console.log(fromDate);
            console.log(toDate);

            $scope.message = '';
            $scope.loaderMessage = 'Fetching Details....';
            $scope.promise = null;
            var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
            var requestData = { ledgerID: ledgerID, fromDate: fromDate, toDate: toDate };
            console.log(requestData)
            $scope.promise = AccountService.getSummaryApi(requestData, config)
                .success(function (responseData, status, headers, config) {
                    console.log(responseData);
                    $scope.monthSummaryList.data = responseData.data;
                    console.log($scope.monthSummaryList.data);
                    $rootScope.loading = false;
                }).error(function (responseData, status) {
                    $rootScope.loading = false;
                    $rootScope.errorResponseHandler(status, responseData.statusCode, responseData.message);
                });
        }
    };





    //---------------------- daySummaryList --------------------------//
    $scope.daySummaryList = {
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
            { name: 'Date', field: 'tx_date', cellFilter: 'date:"dd-MMM-yy"', headerCellClass: 'text-center' },
            // { name: 'Month', field: '', visible: true, enableFiltering: true, cellTemplate: '<div class="ui-grid-cell-contents">{{row.entity.from_date | date:"dd-MMM-yy"}} - {{row.entity.to_date | date:"dd-MMM-yy" }} </div>' },
            {
                name: 'debit (?)',
                field: 'debit_amount',
                cellTemplate: '<div class="ui-grid-cell-contents" ><span ng-if="row.entity.debit_amount == null ">0</span><span ng-if="row.entity.debit_amount !==\'0\'">{{row.entity.debit_amount}}</span></div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:left">{{grid.appScope.currencyValue}} {{col.getAggregationValue()| number:2}}</div>',
            },
            {
                name: 'credit (?)',
                field: 'credit_amount',
                cellTemplate: '<div class="ui-grid-cell-contents" ><span ng-if="row.entity.credit_amount == null ">0</span><span ng-if="row.entity.credit_amount !==\'0\'">{{row.entity.credit_amount}}</span></div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:left">{{grid.appScope.currencyValue}} {{col.getAggregationValue()| number:2}}</div>',
            },
            {
                name: 'Transaction count', field: 'transaction_count',
                cellTemplate: '<div class="ui-grid-cell-contents" ><span ng-if="row.entity.transaction_count == null ">0</span><span ng-if="row.entity.transaction_count !==\'0\'">{{row.entity.transaction_count}}</span></div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:left">Tx-Count : {{col.getAggregationValue()}}</div>',
            },
        ]
    };


    //----------------------------getDaySummaryScreen Modal -----------------------------//
    $scope.getDaySummaryScreen = function (row) {
        console.log(row);
        $scope.ledgerID = row.entity.ledger_id;
        $scope.fromDate = row.entity.from_date.format("YYYY-MM-DD");
        $scope.toDate = row.entity.to_date.format("YYYY-MM-DD");
        console.log($scope.ledgerID, $scope.fromDate, $scope.toDate)
        $scope.modalInstance = $uibModal.open({
            size: 'lg',
            backdrop: 'static',
            templateUrl: 'components/accountInfo/views/daySummary.html',
            scope: $scope
        });
    };


    $scope.getDaySummary = function () {
        $scope.message = '';
        $scope.loaderMessage = 'Fetching Details....';
        $scope.promise = null;
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var requestData = { ledgerID: $scope.ledgerID, fromDate: $scope.fromDate, toDate: $scope.toDate };
        console.log(requestData)
        $scope.promise = AccountService.getDaySummaryApi(requestData, config)
            .success(function (responseData, status, headers, config) {
                console.log(responseData);
                $scope.daySummaryList.data = responseData.data;
                console.log($scope.daySummaryList.data);
                $rootScope.loading = false;
            }).error(function (responseData, status) {
                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, responseData.statusCode, responseData.message);
            });

    };


    //Remove grid row
    //     $scope.removeGridRow = function (row) {
    //         console.log(row.entity);
    //        // $scope.journal.amount = Math.abs(row.entity.amount);
    //        // console.log($scope.transactionLedgerEntries.data.length);
    //        // if($scope.transactionLedgerEntries.data.length == 1){
    //        //     console.log('Inside Transaction length is zero');
    //        //     $scope.journal.amount = 0;
    //        // }
    //       //  var index = $scope.transactionLedgerEntries.data.indexOf(row.entity);
    //       //  $scope.transactionLedgerEntries.data.splice(index, 1);
    //       //  $scope.transaction.isUpdated = "Y";

    //  if(row.entity.creditDebitFlag == 'C'){
    //             $scope.journal.type = 'C'
    //         }else{
    //             $scope.journal.type = 'D'
    //         }
    //         $scope.journal.amount = Math.abs(row.entity.amount);
    //         console.log($scope.transactionLedgerEntries.data.length);

    //         if($scope.transactionLedgerEntries.data.length == 1){
    //             console.log('Inside Transaction length is zero');
    //             $scope.journal.amount = 0;
    //             $scope.journal.type = 'D'
    //         }
    //         var index = $scope.transactionLedgerEntries.data.indexOf(row.entity);
    //         $scope.transactionLedgerEntries.data.splice(index, 1);
    //         $scope.transaction.isUpdated = "Y";
    //     };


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
        //$scope.journal.amount = absoluteDifference;
        $scope.journal.amount = absoluteDifference.toFixed(2);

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


    //---------------------------- Add Transaction Modal -----------------------------//
     $scope.getAddTransactionScreen = function (txType,ScreenType) {
        console.log(txType);
        console.log(ScreenType);
        $rootScope.transactionScreenType = ScreenType;
        $rootScope.transactionType = txType;
        $scope.modalInstance = $uibModal.open({
            size: 'lg',
            backdrop: 'static',
            templateUrl: 'components/accountInfo/views/addTransaction.html',
            scope: $scope
        });
    };
    //---------------------------- Init Add Transaction -----------------------------//
    $scope.transaction = { selected: null };

    $scope.initAddTransaction = function () {
        console.log($rootScope.transactionType);
        $scope.transaction = {};
        $scope.transaction.transactionType = $rootScope.transactionType;
        $scope.transaction.transactionDate = new Date();
        $scope.transaction.transactionMode = 'Cash';
        $scope.transactionLedgerEntries.data = [];
        $scope.getVoucherTypeList($rootScope.transactionType, $scope.transaction.transactionDate);
        $scope.transaction.Currency = { selected: { "currencyID": 1, "currencyCode": "INR", "currencySymbol": "&#x20b9;" } };
        $scope.transaction.currencyRate = '1';
    };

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

                            //Currency Detail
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

                             //Currency Detail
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
                    //         if ($scope.transactionLedgerEntries.data.length > 0) {
                    //    //         console.log('Existing Ledger', $scope.transactionLedgerEntries.data);
                    //    //         console.log('Selected 2nd Ledger', $scope.journalFormData);

                    //            if (isDuplicateLedger($scope.journalFormData.ledgerID)) {
                    //                $rootScope.resultModal('3', 'Information', 'Select Different Ledger', '', true, false);
                    //             } else {
                    //                 $scope.transactionLedgerEntries.data.push($scope.journalFormData);
                    //             }
                    //         } else {
                    $scope.transactionLedgerEntries.data.push($scope.journalFormData);
                    // }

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
                    if ($scope.TotalDebit - $scope.TotalCredit > 0) {
                        $scope.journal = { type: 'C' };
                    } else {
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



 
    $scope.initResetPage = function(txType, txScreenType) {
        console.log(txType, txScreenType);

    
        if (txScreenType == undefined) {
            console.log('Daybook Screen', txScreenType);
            // Any additional logic for when txScreenType is undefined
        } else {
            console.log('Inside IF Daybook Screen', txScreenType);


		$scope.dateRangeDisabled = false;
                $scope.RecentListDisabled = true;
                $scope.DefaultRecentTransactionByType = true;
                $rootScope.SearchBy = {selected:{ Id: 1, SearchBy: 'Recent Transaction' }};
       	    $scope.transactionLabel.selected = null;
            $scope.transactionLabel.selected = { label: txType };
            console.log($scope.transactionLabel);
            $scope.getRecentTransactionList($scope.transactionLabel.selected.label);
        }
    }    
   $scope.addTransactionDoubleEntry = function (transaction) {
        ledgerEntries = [];
        console.log(transaction);
        var txDate = $filter('date')(transaction.transactionDate, 'yyyy-MM-dd');
        console.log(txDate);
        if ($rootScope.CrTotalLedgerAmount == $rootScope.DrTotalLedgerAmount) {
            console.log('Statement');
            if ($scope.transaction.refNumber != null) {
                $scope.transaction.refNumber = transaction.refNumber;
            } else {
                $scope.transaction.refNumber = '';
            }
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
                 //"amount": ($rootScope.TotalCrDrAmount === undefined || $rootScope.TotalCrDrAmount === null) ? calculateDebitTotal($scope.transactionLedgerEntries.data) : $rootScope.TotalCrDrAmount,
                "amount": (parseFloat(calculateDebitTotal($scope.transactionLedgerEntries.data)) === parseFloat(calculateCreditTotal($scope.transactionLedgerEntries.data))? parseFloat(calculateDebitTotal($scope.transactionLedgerEntries.data)): Math.abs($rootScope.TotalCrDrAmount)),
		        "autoInc": true,
                "orgID": $rootScope.orgID,
               "additionalProps": {
                    "chequeName": transaction?.chequeName,
                    "voucherId": transaction?.selected?.id ? transaction.selected.id : undefined,
                    "voucherName": transaction?.selected?.voucherName,
                    "invoiceNO": transaction?.selected?.formattedID ? transaction.selected.formattedID : undefined,
                   // "challan_date":$filter('date')(transaction?.ChallanDate, 'yyyy-MM-dd')? $filter('date')(transaction?.ChallanDate, 'yyyy-MM-dd') : undefined,
                   // "challan_no":transaction?.ChallanNumber ?transaction?.ChallanNumber: undefined ,
                   // "bsr_code":transaction?.BSRCode ? transaction.BSRCode : undefined
                },
                "currencyRate": transaction.currencyRate,
                "currencyAmount": (parseFloat(calculateDebitTotal($scope.transactionLedgerEntries.data)) === parseFloat(calculateCreditTotal($scope.transactionLedgerEntries.data)) ? parseFloat(calculateDebitTotal($scope.transactionLedgerEntries.data)) : Math.abs($rootScope.TotalCrDrAmount)),
                "currencyBalance": (parseFloat(calculateDebitTotal($scope.transactionLedgerEntries.data)) === parseFloat(calculateCreditTotal($scope.transactionLedgerEntries.data)) ? parseFloat(calculateDebitTotal($scope.transactionLedgerEntries.data)) : Math.abs($rootScope.TotalCrDrAmount)),
                "currencyID": transaction.Currency.selected.currencyID,
                "currencyRate": transaction.currencyRate,
            };
            console.log(txVO)
            var requestData = txVO;
            $scope.promise = AccountService.addTransactionApi(requestData, $rootScope.requestHeaders)
                .success(function (responseData, status, headers, config) {
                    $rootScope.transactionType = txVO.transactionType;
                    $scope.initResetPage($rootScope.transactionType, $rootScope.transactionScreenType);
                    $scope.showNotificationScreen(responseData.message);
                    $rootScope.loading = false;
                }).error(function (data, status) {
                    $rootScope.loading = false;
                    $rootScope.resultModal('2', 'Error', data.message, '', true, false);
                });
        } else {
            $scope.message = "The Sum of Credit and Debit should be equal ";
            $rootScope.resultModal('3', 'Information', $scope.message, '', true, false);
        }
    };



    //Get notification screen
    $scope.showNotificationScreen = function (message) {
        //console.log($scope.ledger);
        $('.disable-double-click').prop('disabled', false); // Re-enable the button
        $scope.ledgerData = {
            "message": message,
        };
        $('body').removeClass('modal-open').css('padding-right', '');
        $scope.NotificationModalInstance = $uibModal.open({
            size: 'm',
            backdrop: 'static',
            templateUrl: 'components/accountInfo/views/notificationModal.html',
            scope: $scope

        });
    };

    $scope.AddMoreCloseModal = function () {
        // Store the previously selected transaction date
        var previousTransactionDate = $scope.transaction.transactionDate;
    
        console.log('Form state after reset:', $scope.addTransactionForm);
    
        $('body').removeClass('modal-open').css('padding-right', '');
    
        // Reset the form and its validation states, if the form is defined
        if ($scope.addTransactionForm) {
            $scope.addTransactionForm.$setPristine();
            $scope.addTransactionForm.$setUntouched();
        }
    
        // Reset other transaction fields
        $scope.transaction = {};
        $scope.transactionLedgerEntries.data = [];
        $scope.transaction.transactionType = $rootScope.transactionType;
        $scope.transaction.transactionMode = 'Cash';
    
        // Restore the previously selected transaction date
        $scope.transaction.transactionDate = previousTransactionDate;
       // $scope.journalEntries = [];  // <--- This is important if deposit A/C is stored here

 	$scope.transaction.amount = 0;
        $scope.add = { rootID: 3 };
	$scope.transaction.statusID = 0;
	$scope.transaction.Currency = { selected: { "currencyID": 1, "currencyCode": "INR", "currencySymbol": "&#x20b9;" } };
        $scope.transaction.currencyRate = '1';

    	// Reset Deposit A/C entries
    	$scope.journalEntries = [{ ledger: null,amount: null}];  
        $scope.getVoucherTypeList($rootScope.transactionType, $scope.transaction.transactionDate);
        $scope.NotificationModalInstance.close('cancelModal');
    
        $('#exampleInputFile').val(null);
    };
    $scope.CancleSuccessModal = function () {
        $scope.closeModal()
        $('body').removeClass('modal-open').css('padding-right', '');
        $scope.NotificationModalInstance.close('cancelModal');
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
                "chequeName": transaction?.chequeName,
                "voucherId": transaction?.selected?.id,
                "voucherName": transaction?.selected?.voucherName,
                "invoiceNO": transaction?.selected?.formattedID ? transaction.selected.formattedID : undefined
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
                //$scope.closeModal();
                //$rootScope.resultModal('1', 'Success', responseData.message, '', true, false);
               // $scope.getRecentTransactionList($scope.transactionLabel?.selected?.label);
                $scope.showNotificationScreen(responseData.message);
                //$scope.getStatement();
                $rootScope.loading = false;
            }).error(function (data, status) {
                $rootScope.loading = false;
                $rootScope.resultModal('2', 'Error', data.message, '', true, false);
            });
    };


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

    $scope.initAddReceipt = function () {
        console.log($rootScope.transactionType);
        $scope.transaction = {};
        $scope.add = { rootID: 3 };
        $scope.transaction = { statusID: 0 };
        $scope.transaction.transactionType = $rootScope.transactionType;
        $scope.transaction.transactionMode = 'Cash';
        $scope.transaction.transactionDate = new Date();
        $scope.transactionLedgerEntries.data = [];
        $scope.getVoucherTypeList($rootScope.transactionType, $scope.transaction.transactionDate);

        $scope.transaction.Currency = { selected: { "currencyID": 1, "currencyCode": "INR", "currencySymbol": "&#x20b9;" } };
        $scope.transaction.currencyRate = '1';
	$scope.addClicked = false;



    };

$scope.setAddClicked = function () {
    $scope.addClicked = true;
};


    //Change Bank Account
    $scope.changeReceiptBankAccount = function (categoryID) {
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
    $scope.transaction.Depositledger = { selected: null };
    $scope.transaction.ledgerTags = { selected: null };

    //---------------------- add Receipt Transaction --------------------------------//
    $scope.addSingleEntryReceipt = function (transaction,entry) {
        console.log(transaction,entry);
        if ($scope.transaction.ledgerTags == null) {
            //console.log($scope.transaction.hashComments.selected);
            $scope.transaction.ledgerTags = '';
        } else {
            var ledgerTags = ArrayService.createProjectTagStringByArray($scope.transaction.ledgerTags);
            $scope.transaction.ledgerTags = ledgerTags;
        }
        //--------Bank Ledger Details(Deposit A/c) -------//
        $scope.debit = {
            // "ledgerID": transaction.Depositledger.ledgerID,
            // "ledgerName": transaction.Depositledger.strAccountHeadName,
            "ledgerID": transaction.ReceivedFromledger.ledgerID,
            "ledgerName": transaction.ReceivedFromledger.strAccountHeadName,
            "credit": '0.00',
            "debit": transaction.amount,
            "amount": transaction.amount,
            "creditDebitFlag": "C",

            //Currency Detail
            "currencyAmount": transaction.amount,
            "currencyID": $scope.transaction.Currency.selected.currencyID,
            "currencyRate": $scope.transaction.currencyRate,

            "ledgerTags": $scope.transaction.ledgerTags,
            "projectTags": " ",
        };

        $scope.transactionLedgerEntries.data.push($scope.debit);


        //--------Receivable Ledger Details -------//
        // $scope.credit = {
        //     "ledgerID": transaction.ReceivedFromledger.ledgerID,
        //     "ledgerName": transaction.ReceivedFromledger.strAccountHeadName,
        //     "credit": transaction.amount,
        //     "debit": '0.00',
        //     "amount": transaction.amount,
        //     "creditDebitFlag": "C",

        //     //Currency Detail
        //     "currencyAmount": transaction.amount,
        //     "currencyID": $scope.transaction.Currency.selected.currencyID,
        //     "currencyRate": $scope.transaction.currencyRate,

        //     "ledgerTags": $scope.transaction.ledgerTags,
        //     "projectTags": " ",
        // };

        // $scope.transactionLedgerEntries.data.push($scope.credit);
         //--------Multiple Receivable Ledger Details (Credit Entries) -------//
    angular.forEach($scope.combineEntries, function (entry) {
        if (entry.ledger && entry.amount) {
            var creditEntry = {
                "ledgerID": entry.ledger.ledgerID,
                "ledgerName": entry.ledger.strAccountHeadName,
                "credit": entry.amount,
                "debit": '0.00',
                "amount": entry.amount,
                "creditDebitFlag": "D",

                //Currency Detail
                "currencyAmount": entry.amount,
                "currencyID": $scope.transaction.Currency.selected.currencyID,
                "currencyRate": $scope.transaction.currencyRate,

                "ledgerTags": $scope.transaction.ledgerTags,
                "projectTags": " ",
            };
            $scope.transactionLedgerEntries.data.push(creditEntry);
        }
    });
    console.log('Final Ledger Entries:', $scope.transactionLedgerEntries.data);

    $scope.addTransactionSingleEntry(transaction);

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

    $scope.initAddPayment = function () {
        console.log($rootScope.transactionType);
        $scope.transaction = {};
        $scope.add = { rootID: 4 };
        $scope.transaction = { statusID: 0 };
        $scope.transaction.transactionType = $rootScope.transactionType;
        $scope.transaction.transactionMode = 'Cash';
        $scope.transaction.transactionDate = new Date();
        $scope.transactionLedgerEntries.data = [];
        $scope.getVoucherTypeList($rootScope.transactionType, $scope.transaction.transactionDate);
        $scope.transaction.Currency = { selected: { "currencyID": 1, "currencyCode": "INR", "currencySymbol": "&#x20b9;" } };
        $scope.transaction.currencyRate = '1';

    };



    $scope.transaction.payTo = { selected: null };
    $scope.transaction.Bankledger = { selected: null };
    //---------------------- Add Payment Transaction --------------------------------//
    $scope.addSingleEntryPayment = function (transaction) {
        if ($scope.transaction.ledgerTags == null) {

            $scope.transaction.ledgerTags = '';
        } else {
            var ledgerTags = ArrayService.createProjectTagStringByArray($scope.transaction.ledgerTags);
            $scope.transaction.ledgerTags = ledgerTags;
        }
        //--------Bank (From A/c) -------//
        $scope.credit = {
            "ledgerID": transaction.Bankledger.ledgerID,
            "ledgerName": transaction.Bankledger.strAccountHeadName,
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

    $scope.initAddContra = function () {
        console.log($rootScope.transactionType);
        $scope.transaction = {};
        $scope.transaction.transactionType = $rootScope.transactionType;
        $scope.transaction.transactionDate = new Date();
        $scope.transactionLedgerEntries.data = [];
        $scope.getVoucherTypeList($rootScope.transactionType, $scope.transaction.transactionDate);
        $scope.transaction.Currency = { selected: { "currencyID": 1, "currencyCode": "INR", "currencySymbol": "&#x20b9;" } };
        $scope.transaction.currencyRate = '1';

    };



    $scope.transaction.FromAcc = { selected: null };
    $scope.transaction.ToAcc = { selected: null };
    $scope.transaction.txTags = { selected: null };
    //---------------------- Add Payment Transaction --------------------------------//
    $scope.addSingleEntryContra = function (transaction) {
        if ($scope.transaction.txTags == null) {

            $scope.transaction.txTags = '';
        } else {
            var ledgerTags = ArrayService.createProjectTagStringByArray($scope.transaction.txTags);
            $scope.transaction.txTags = ledgerTags;
        }
        //--------From A/c -------//
        $scope.credit = {
            "ledgerID": transaction.FromAcc.ledgerID,
            "ledgerName": transaction.FromAcc.strAccountHeadName,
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
            "ledgerID": transaction.ToAcc.ledgerID,
            "ledgerName": transaction.ToAcc.strAccountHeadName,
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

        if (transaction.FromAcc.ledgerID == transaction.ToAcc.ledgerID) {
            $rootScope.resultModal('3', 'Information', 'Please select different Bank Accounts', '', true, false);
        } else {
            $scope.addTransactionSingleEntry(transaction);
        };
    }


    //----------------------------- view Transaction Modal ---------------------------//
    $scope.getViewTransactionModal = function (row) {
        console.log(row);
        $scope.transactionID = row.entity.transactionID;
        $scope.transactionNumber = row.entity.transactionNumber;
        $scope.transactionType = row.entity.transactionType;
        $scope.transactionDate = row.entity.transactionDate;
        $scope.transactionMode = row.entity.transactionMode;
        // $scope.refNumber = row.entity.refNumber;
        //$scope.docID = row.entity.docID;
        $scope.ledgerName = row.entity.ledgerName;
        $scope.description = row.entity.description;
        $scope.ViewmodalInstance = $uibModal.open({
            size: 'lg',
            backdrop: 'static',
            templateUrl: 'components/accountInfo/views/viewTransactionModal.html',
            scope: $scope
        });
    };

    $scope.closeViewModal = function () {
        $scope.ViewmodalInstance.close('cancelModal');
    };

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

                 //$scope.transaction.Currency = { selected: { "currencyID": responseData.data.currencyID, "currencyCode": responseData.data.currencyCode, "currencySymbol": responseData.data.currencySymbol } };

                 $scope.transaction.DefaultCurrencyID = responseData.data.currencyID;
                 console.log(responseData.data.currencyID)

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
                        $scope.currencySymbol = $sce.trustAsHtml($scope.currency?.selected?.currencySymbol);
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

    $scope.closeReportModal = function () {
        $('body').removeClass('modal-open').css('padding-right', '');
        $scope.ReportmodalInstance.close('cancelModal');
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
                templateUrl: 'components/accountInfo/views/updateLineItemTagsModal.html',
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

    //----------------------------- update Transaction Modal ---------------------------//
    $scope.getUpdateTransactionModal = function (row) {
        console.log(row);

        $scope.getViewTransaction(row.entity.transactionID);
        // $scope.transactionID = row.entity.transactionID;

        // //ledgerID = $scope.ledger.selected.ledgerID;

        // fromDate = $scope.dateRange.start.format("YYYY-MM-DD");
        // toDate = $scope.dateRange.end.format("YYYY-MM-DD");
        // // console.log(ledgerID, fromDate, toDate);
        // $scope.transaction = {};
        // $scope.transaction = row.entity;
        // // $scope.transaction.transactionNumber = row.entity.transactionNumber;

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
            templateUrl: 'components/accountInfo/views/updateTransactionModal.html',
            scope: $scope
        });
    };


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
            "amount": (parseFloat(calculateDebitTotal($scope.transactionLedgerEntries.data)) === parseFloat(calculateCreditTotal($scope.transactionLedgerEntries.data))? parseFloat(calculateDebitTotal($scope.transactionLedgerEntries.data)): Math.abs(transaction.amount)),
            "autoInc": true,
            "orgID": $rootScope.orgID,
            "isUpdated": isUpdated,
            "additionalProps": transaction?.additionalProps,
            "currencyRate": transaction.currencyRate,
            "currencyAmount": (parseFloat(calculateDebitTotal($scope.transactionLedgerEntries.data)) === parseFloat(calculateCreditTotal($scope.transactionLedgerEntries.data)) ? parseFloat(calculateDebitTotal($scope.transactionLedgerEntries.data)) : Math.abs(transaction.amount)),
            "currencyBalance":(parseFloat(calculateDebitTotal($scope.transactionLedgerEntries.data)) === parseFloat(calculateCreditTotal($scope.transactionLedgerEntries.data)) ? parseFloat(calculateDebitTotal($scope.transactionLedgerEntries.data)) : Math.abs(transaction.amount)),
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
                $scope.getStatement($scope.ledger.selected.ledgerID, $scope.dateRange.start, $scope.dateRange.end);

                //$scope.getStatement(ledgerID, fromDate, toDate);
                // $scope.saveAddTransaction();
                $rootScope.loading = false;
            }).error(function (data, status) {
                $rootScope.loading = false;
                $rootScope.resultModal('2', 'Error', data.message, '', true, false);
                $('.disable-double-click').prop('disabled', false); // Re-enable the button

            });
    };




    /* Delete option list*/
    $rootScope.deleteTypeList = [
        { data: 'delete', label: 'Delete', statusID: '1' },
        { data: '#chqBnc', label: 'Cheque Bounce', statusID: '2' },
        { data: '#chqRtn', label: 'Cheque Return', statusID: '3' },
        // { data: '#notRcrd', label: 'Awaiting Approval', statusID: '4' },
        //{ data: '#rejected', label: 'Rejected', statusID: '5' },
        // { data: '#accepted', label: 'Approved', statusID: '0' },
    ];
    //----------------------------- delete Transaction Modal ---------------------------//

    $scope.deleteTransaction = {};
    $scope.deleteType = { selected: null };
    $scope.getDeleteTransactionModal = function (row) {
        console.log(row);

        ledgerID = $scope.ledger.selected.ledgerID;
        fromDate = $scope.dateRange.start.format("YYYY-MM-DD");
        toDate = $scope.dateRange.end.format("YYYY-MM-DD");
        console.log(ledgerID, fromDate, toDate);

        $scope.deleteTransaction.transactionID = row.entity.transactionID;
        $scope.deleteTransaction.transactionType = row.entity.transactionType;
        $scope.deleteTransaction.ledgerName = row.entity.ledgerName;
        $scope.deleteTransaction.amount = row.entity.amount;
        $scope.deleteTransaction.description = row.entity.description;

        $scope.modalInstance = $uibModal.open({
            size: 'lg',
            backdrop: 'static',
            templateUrl: 'components/accountInfo/views/deleteTransaction.html',
            scope: $scope
        });
    };

    $scope.getDeleteDayBookTransactionModal = function (row) {
        console.log(row);

        // ledgerID = $scope.ledger.selected.ledgerID;
        fromDate = $scope.dateRange.start.format("YYYY-MM-DD");
        toDate = $scope.dateRange.end.format("YYYY-MM-DD");
        //console.log(ledgerID, fromDate, toDate);

        $scope.deleteTransaction.transactionID = row.entity.transactionID;
        $scope.deleteTransaction.transactionType = row.entity.transactionType;
        $scope.deleteTransaction.ledgerName = row.entity.ledgerName;
        $scope.deleteTransaction.amount = row.entity.amount;
        $scope.deleteTransaction.description = row.entity.description;

        $scope.modalInstance = $uibModal.open({
            size: 'lg',
            backdrop: 'static',
            templateUrl: 'components/accountInfo/views/delete-dayBook-modal.html',
            scope: $scope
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
                $scope.getStatement(ledgerID, $scope.dateRange.start, $scope.dateRange.end);
                $rootScope.loading = false;
            }).error(function (data, status) {

                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, data.status, data.message);
            });
    };


      //Delete Transaction
    $scope.deleteDayBookTransactionRecord = function (statusID) {
        $scope.loaderMessage = 'Deleting Transaction';
        $scope.promise = null;
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var data = {
            "transactionID": $scope.deleteTransaction.transactionID,
            "statusCode": statusID,
            "orgID": $rootScope.orgID
        };

        console.log(data);

        console.log('Here is Search',$scope.SearchBy.selected.Id);

        $scope.promise = AccountService.deleteTransactionApi(data, config)

            .success(function (data, status, headers, config) {
                $scope.closeDeleteModal();

                $rootScope.resultModal('1', 'Success', 'Transaction Successfully Deleted', '', true, false);
                
                if($scope.SearchBy.selected.Id == 1 ){
                        $scope.getRecentTransactionList($scope.transactionLabel.selected.label);
                }else if ($scope.SearchBy.selected.Id == 2) {
                    $scope.getDaybookList($scope.transactionLabel.selected.label, fromDate, toDate);
                } else if($scope.SearchBy.selected.Id == 3) {
                    $scope.getDaybookVoucherTxList(fromDate, toDate,$scope.Vtransaction.selected.voucherName)
                } else{
                  $scope.getDayBookTransactionListBySearchText(fromDate, toDate , $scope.SearchText);
                }
                $rootScope.loading = false;
            }).error(function (data, status) {

                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, data.status, data.message);
            });
    };




    //----------------------------------------Chart Of Accounts List------------------------------------------------//

    $rootScope.incomeList = {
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
            { name: 'rootID', field: 'rootID', width: 80, visible: false },
            { name: 'groupdID', field: 'groupdID', width: 80, visible: false },
            { name: 'Id', field: 'categoryID', width: 80 },
            { name: 'categoryName', field: 'categoryName' },
            { name: 'groupName', field: 'groupName' },
            {
                name: 'rootName',
                field: 'rootName',
                visible: false,
                filter: {
                    term: 1,
                    //options: [{ id: 1, value: 'active' }],
                    condition: function (searchTerm, cellValue) {
                        return searchTerm == 0 || searchTerm == null || (searchTerm == 1 && cellValue == 'Income');
                    }
                },
            },
            { name: 'orgType', field: 'orgType', width: 100, visible: false },
            {
                field: ' ', name: '', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center">' +
                    '<button type="button"  ng-if="row.entity.orgID>\'0\'" class="btn btn-xs btn-default" uib-tooltip="Update Group" ' +
                    'tooltip-append-to-body="true" tooltip-placement="bottom"  ng-click="grid.appScope.getUpdateGroupModal(row)">' +
                    '<i class="fa fa-edit"></i></button> <button type="button"  ng-if="row.entity.orgID==\'0\'" class="btn btn-xs btn-default" ' +
                    'uib-tooltip="Non Editable Group" tooltip-append-to-body="true" tooltip-placement="bottom"  ><i class="fa fa-info"></i></button>' +
                    '</div>', width: 34, enableFiltering: false, enableSorting: false, enableColumnMenu: false, enableHiding: false
            },
            {
                field: '  ', name: ' ', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center">' +
                    '<button type="button" ng-if="row.entity.orgID>\'0\'" class="btn btn-xs btn-default" uib-tooltip="Delete Group" tooltip-append-to-body="true" tooltip-placement="bottom" ' +
                    'ng-click="grid.appScope.getDeleteGroupModal(row)" ><i class="fa fa-trash-alt" ></i></button>' +
                    '</div>', width: 34, enableFiltering: false, enableColumnMenu: false, enableSorting: false, enableHiding: false
            },
            // {
            //     field: '   ',
            //     name: '   ',
            //     cellTemplate: ' <div class="btn-group" uib-dropdown dropdown-append-to-body is-open="status.isopen3">' +
            //         '<button  uib-dropdown-toggle class="sm-btn btn-secondary dropdown-toggle" type="button"> Action <span class="caret"></span></button>' +
            //         '<ul class="dropleft-menu dropdown-menu-right" uib-dropdown-menu role="menu">' +
            //         '<li role="menuitem"><a href="" ng-click="grid.appScope.getUpdateGroupModal(row)">Update Group</a></li>' +

            //         '<li role="menuitem"><a href="" ng-click="grid.appScope.getDeleteGroupModal(row)">Delete Group</a></li></ul></div>',
            //     enableFiltering: false,
            //     width: '80',
            //     enableSorting: false,
            //     enableColumnMenus: false,
            //     enableHiding: false
            // }
        ]
    };

    $rootScope.expenseList = {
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
            { name: 'rootID', field: 'rootID', width: 80, visible: false },
            { name: 'groupdID', field: 'groupdID', width: 80, visible: false },
            { name: 'Id', field: 'categoryID', width: 80 },
            { name: 'categoryName', field: 'categoryName' },
            { name: 'groupName', field: 'groupName' },
            {
                name: 'rootName',
                field: 'rootName',
                visible: false,
                filter: {
                    term: 1,
                    //options: [{ id: 1, value: 'active' }],
                    condition: function (searchTerm, cellValue) {
                        return searchTerm == 0 || searchTerm == null || (searchTerm == 1 && cellValue == 'Expense');
                    }
                },
            },
            { name: 'orgType', field: 'orgType', width: 100, visible: false },
            {
                field: ' ', name: '', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center">' +
                    '<button type="button"  ng-if="row.entity.orgID>\'0\'" class="btn btn-xs btn-default" uib-tooltip="Update Group" ' +
                    'tooltip-append-to-body="true" tooltip-placement="bottom"  ng-click="grid.appScope.getUpdateGroupModal(row)">' +
                    '<i class="fa fa-edit"></i></button> <button type="button"  ng-if="row.entity.orgID==\'0\'" class="btn btn-xs btn-default" ' +
                    'uib-tooltip="Non Editable Group" tooltip-append-to-body="true" tooltip-placement="bottom"  ><i class="fa fa-info"></i></button>' +
                    '</div>', width: 34, enableFiltering: false, enableSorting: false, enableColumnMenu: false, enableHiding: false
            },
            {
                field: '  ', name: ' ', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center">' +
                    '<button type="button" ng-if="row.entity.orgID>\'0\'" class="btn btn-xs btn-default" uib-tooltip="Delete Group" tooltip-append-to-body="true" tooltip-placement="bottom" ' +
                    'ng-click="grid.appScope.getDeleteGroupModal(row)" ><i class="fa fa-trash-alt" ></i></button>' +
                    '</div>', width: 34, enableFiltering: false, enableColumnMenu: false, enableSorting: false, enableHiding: false
            },
            // {
            //     field: '   ',
            //     name: '   ',
            //     cellTemplate: ' <div class="btn-group" uib-dropdown dropdown-append-to-body is-open="status.isopen3">' +
            //         '<button  uib-dropdown-toggle class="sm-btn btn-secondary dropdown-toggle" type="button"> Action <span class="caret"></span></button>' +
            //         '<ul class="dropleft-menu dropdown-menu-right" uib-dropdown-menu role="menu">' +
            //         '<li role="menuitem"><a href="" ng-click="grid.appScope.getUpdateGroupModal(row)">Update Group</a></li>' +

            //         '<li role="menuitem"><a href="" ng-click="grid.appScope.getDeleteGroupModal(row)">Delete Group</a></li></ul></div>',
            //     enableFiltering: false,
            //     width: '80',
            //     enableSorting: false,
            //     enableColumnMenus: false,
            //     enableHiding: false
            // }
        ]
    };

    $rootScope.assetList = {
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
            { name: 'rootID', field: 'rootID', width: 80, visible: false },
            { name: 'groupdID', field: 'groupdID', width: 80, visible: false },
            { name: 'Id', field: 'categoryID', width: 80 },
            { name: 'categoryName', field: 'categoryName' },
            { name: 'groupName', field: 'groupName' },
            {
                name: 'rootName',
                field: 'rootName',
                visible: false,
                filter: {
                    term: 1,
                    //options: [{ id: 1, value: 'active' }],
                    condition: function (searchTerm, cellValue) {
                        return searchTerm == 0 || searchTerm == null || (searchTerm == 1 && cellValue == 'Asset');
                    }
                },
            },
            { name: 'orgType', field: 'orgType', width: 100, visible: false },
            {
                field: ' ', name: '', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center">' +
                    '<button type="button"  ng-if="row.entity.orgID>\'0\'" class="btn btn-xs btn-default" uib-tooltip="Update Group" ' +
                    'tooltip-append-to-body="true" tooltip-placement="bottom"  ng-click="grid.appScope.getUpdateGroupModal(row)">' +
                    '<i class="fa fa-edit"></i></button> <button type="button"  ng-if="row.entity.orgID==\'0\'" class="btn btn-xs btn-default" ' +
                    'uib-tooltip="Non Editable Group" tooltip-append-to-body="true" tooltip-placement="bottom"  ><i class="fa fa-info"></i></button>' +
                    '</div>', width: 34, enableFiltering: false, enableSorting: false, enableColumnMenu: false, enableHiding: false
            },
            {
                field: '  ', name: ' ', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center">' +
                    '<button type="button" ng-if="row.entity.orgID>\'0\'" class="btn btn-xs btn-default" uib-tooltip="Delete Group" tooltip-append-to-body="true" tooltip-placement="bottom" ' +
                    'ng-click="grid.appScope.getDeleteGroupModal(row)" ><i class="fa fa-trash-alt" ></i></button>' +
                    '</div>', width: 34, enableFiltering: false, enableColumnMenu: false, enableSorting: false, enableHiding: false
            },
            // {
            //     field: '   ',
            //     name: '   ',
            //     cellTemplate: ' <div class="btn-group" uib-dropdown dropdown-append-to-body is-open="status.isopen3">' +
            //         '<button  uib-dropdown-toggle class="sm-btn btn-secondary dropdown-toggle" type="button"> Action <span class="caret"></span></button>' +
            //         '<ul class="dropleft-menu dropdown-menu-right" uib-dropdown-menu role="menu">' +
            //         '<li role="menuitem"><a href="" ng-click="grid.appScope.getUpdateGroupModal(row)">Update Group</a></li>' +

            //         '<li role="menuitem"><a href="" ng-click="grid.appScope.getDeleteGroupModal(row)">Delete Group</a></li></ul></div>',
            //     enableFiltering: false,
            //     width: '80',
            //     enableSorting: false,
            //     enableColumnMenus: false,
            //     enableHiding: false
            // }
        ]
    };

    $rootScope.liabilityList = {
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
            { name: 'rootID', field: 'rootID', width: 80, visible: false },
            { name: 'groupID', field: 'groupdID', width: 80, visible: false },
            { name: 'Id', field: 'categoryID', width: 80 },
            { name: 'categoryName', field: 'categoryName' },
            { name: 'groupName', field: 'groupName' },
            {
                name: 'rootName',
                field: 'rootName',
                visible: false,
                filter: {
                    term: 1,
                    //options: [{ id: 1, value: 'active' }],
                    condition: function (searchTerm, cellValue) {
                        return searchTerm == 0 || searchTerm == null || (searchTerm == 1 && cellValue == 'Liability');
                    }
                },
            },
            { name: 'orgType', field: 'orgType', width: 100, visible: false },
            {
                field: ' ', name: '', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center">' +
                    '<button type="button"  ng-if="row.entity.orgID>\'0\'" class="btn btn-xs btn-default" uib-tooltip="Update Group" ' +
                    'tooltip-append-to-body="true" tooltip-placement="bottom"  ng-click="grid.appScope.getUpdateGroupModal(row)">' +
                    '<i class="fa fa-edit"></i></button> <button type="button"  ng-if="row.entity.orgID==\'0\'" class="btn btn-xs btn-default" ' +
                    'uib-tooltip="Non Editable Group" tooltip-append-to-body="true" tooltip-placement="bottom"  ><i class="fa fa-info"></i></button>' +
                    '</div>', width: 34, enableFiltering: false, enableSorting: false, enableColumnMenu: false, enableHiding: false
            },
            {
                field: '  ', name: ' ', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center">' +
                    '<button type="button" ng-if="row.entity.orgID>\'0\'" class="btn btn-xs btn-default" uib-tooltip="Delete Group" tooltip-append-to-body="true" tooltip-placement="bottom" ' +
                    'ng-click="grid.appScope.getDeleteGroupModal(row)" ><i class="fa fa-trash-alt" ></i></button>' +
                    '</div>', width: 34, enableFiltering: false, enableColumnMenu: false, enableSorting: false, enableHiding: false
            },
            // {
            //     field: '   ',
            //     name: '   ',
            //     cellTemplate: ' <div class="btn-group" uib-dropdown dropdown-append-to-body is-open="status.isopen3">' +
            //         '<button  uib-dropdown-toggle class="sm-btn btn-secondary dropdown-toggle" type="button"> Action <span class="caret"></span></button>' +
            //         '<ul class="dropleft-menu dropdown-menu-right" uib-dropdown-menu role="menu">' +
            //         '<li role="menuitem"><a href="" ng-click="grid.appScope.getUpdateGroupModal(row)">Update Group</a></li>' +

            //         '<li role="menuitem"><a href="" ng-click="grid.appScope.getDeleteGroupModal(row)">Delete Group</a></li></ul></div>',
            //     enableFiltering: false,
            //     width: '80',
            //     enableSorting: false,
            //     enableColumnMenus: false,
            //     enableHiding: false
            // }
        ]
    };


    //----------------------------- Add Group Modal ---------------------------//
    $scope.getAddGroupModal = function () {
        $scope.addGroup = {};
        $scope.addGroup.rootID = 1;
        $scope.category = { selected: null };
        $scope.modalInstance = $uibModal.open({
            size: 'lg',
            backdrop: 'static',
            templateUrl: 'components/accountInfo/views/addGroupModal.html',
            scope: $scope
        });
    };

    //---------------------- Add Group --------------------------------//
    $scope.createGroup = function (addGroup) {
        console.log(addGroup);
        $scope.addGroup.rootID = parseInt(addGroup.rootID);
        $scope.loaderMessage = 'Creating Group....';
        $scope.promise = null;
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var groupVo = {
            "rootID": $scope.addGroup.rootID,
            "categoryID": addGroup.selected.categoryID,
            "groupName": addGroup.groupName,
            "orgID": $rootScope.orgID,
        };
        console.log(groupVo)
        var requestData = groupVo;
        $scope.promise = AccountService.createGroupApi(requestData, $rootScope.requestHeaders)
            .success(function (responseData, status, headers, config) {
                $scope.closeModal();
                $rootScope.resultModal('1', 'Success', responseData.message, '', true, false);
                $rootScope.getGroupList();
                $rootScope.loading = false;
            }).error(function (data, status) {
                $rootScope.loading = false;
                $rootScope.resultModal('2', 'Error', data.message, '', true, false);
            });
    };

    //----------------------------- Update Group Modal ---------------------------//
    $scope.getUpdateGroupModal = function (row) {
        console.log(row)
        $scope.updateGroup = {};
        $scope.updateGroup.rootID = row.entity.rootID;
        $scope.category = { selected: { categoryName: row.entity.categoryName, categoryID: row.entity.categoryID } };
        $scope.updateGroup.groupID = row.entity.groupdID;
        $scope.updateGroup.groupName = row.entity.groupName;
        //$scope.updateGroup.orgID = row.entity.orgID;
        $scope.modalInstance = $uibModal.open({
            size: 'lg',
            backdrop: 'static',
            templateUrl: 'components/accountInfo/views/updateGroupModal.html',
            scope: $scope
        });
    };

    //---------------------- Add Group --------------------------------//
    $scope.updateGroupRecord = function (updateGroup, categoryID) {
        console.log(updateGroup);
        $scope.updateGroup.rootID = parseInt(updateGroup.rootID);
        $scope.loaderMessage = 'Creating Group....';
        $scope.promise = null;
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var groupVo = {
            "rootID": updateGroup.rootID,
            "categoryID": categoryID,
            "groupID": $scope.updateGroup.groupID,
            "groupName": updateGroup.groupName,
            "orgID": $rootScope.orgID,
        };
        console.log(groupVo)
        var requestData = groupVo;
        $scope.promise = AccountService.updateGroupApi(requestData, $rootScope.requestHeaders)
            .success(function (responseData, status, headers, config) {
                $scope.closeModal();
                $rootScope.resultModal('1', 'Success', responseData.message, '', true, false);
                $rootScope.getGroupList();
                $rootScope.loading = false;
            }).error(function (data, status) {
                $rootScope.loading = false;
                $rootScope.resultModal('2', 'Error', data.message, '', true, false);
            });
    };



    //----------------------------- getDeleteGroupModal ---------------------------//

    $scope.getDeleteGroupModal = function (row) {
        $scope.deleteGroup = {};
        console.log(row);
        $scope.deleteGroup.groupID = row.entity.groupdID;
        console.log($scope.deleteGroup.groupID);
        $scope.deleteGroup.groupName = row.entity.groupName;
        $scope.modalInstance = $uibModal.open({
            size: 'lg',
            backdrop: 'static',
            templateUrl: 'components/accountInfo/views/deleteGroupModal.html',
            scope: $scope
        });
    };

    $scope.closeDeleteModal = function () {
        $scope.modalInstance.close('cancelModal');
    };

    //Delete Transaction
    $scope.deleteGroupRecord = function (groupID) {
        console.log(groupID);
        $scope.loaderMessage = 'Deleting Group';
        $scope.promise = null;

        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var data = { groupID: groupID };
        console.log(data);
        $scope.promise = AccountService.deleteGroupApi(data, config)
            .success(function (data, status, headers, config) {
                console.log(data);
                $scope.closeDeleteModal();
                $rootScope.resultModal('1', 'Success', 'Group Successfully Deleted', '', true, false);
                $rootScope.getGroupList();
                $rootScope.loading = false;
            }).error(function (data, status) {
                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, data.status, data.message);
            });
    };



    //-------------------------------Day Book-------------------------------------------//

    $scope.cancel = function () {
        $scope.modalInstance.close('cancelModal');
    };
    $scope.closeModal = function () {
        $scope.modalInstance.close('cancelModal');
    };


   

    // $scope.dateRange = moment().range(
    //     moment().startOf("year").add(0, "year").add(+3, "month").startOf("month"),
    //     moment().endOf("year").add(3, "month").endOf("month")
    // )

    //----------------------------------Grid Start--------------------------------------------//

    $rootScope.dayBookList = {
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

        columnDefs: [
            //{ name: 'ID', field: 'transactionNumber', width: '50', cellTemplate: '<div class="ui-grid-cell-contents" >{{row.entity[col.field]}}</div>', enableFiltering: false, enableCellEdit: false,visible:true },
            { name: 'Tx ID', field: 'transactionID', width: '60', visible: false },
            {
                name: ' ID',
                width: '130',
                field: 'transactionNumber',
                enableFiltering: true,
                enableCellEdit: false,
                visible: true
            },
            //{ name: 'Voucher id', field: 'additionalProps.invoiceNO', width: '130', visible: false ,enableFiltering: false,},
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
	    { name: 'created By', field: 'creatorName', width: '120',visible: false, enableFiltering: false },
            { name: 'updated By', field: 'updaterName', width: '120', visible: false, enableFiltering: false },
            //{ field: '    ', name: '    ', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center"><button type="button"  class="btn btn-xs btn-default"  ng-click="grid.appScope.getViewTransactionModal(row)" uib-tooltip="View details" tooltip-append-to-body="true" tooltip-placement="bottom"><i class="fa fa-eye"></i></button></div>', width: 34, enableFiltering: false, enableSorting: false, enableColumnMenus: false, enableHiding: false },
            // {
            //     field: '   ',
            //     name: '   ',
            //     cellTemplate: ' <div class="btn-group" uib-dropdown dropdown-append-to-body is-open="status.isopen3">' +
            //         '<button  uib-dropdown-toggle class="sm-btn btn-secondary dropdown-toggle" type="button"> Action <span class="caret"></span></button>' +
            //         '<ul class="dropleft-menu dropdown-menu-right" uib-dropdown-menu role="menu" style="max-height: 100px; overflow-y: auto;">' +
            //         '<li role="menuitem"><a href="" ng-click="grid.appScope.getUpdateTransactionModal(row)"><i class="fa fa-edit mr-10"></i>Update Transaction</a></li>' +
            //         '<li role="menuitem"><a href="" ng-click="grid.appScope.getViewTransactionModal(row)"><i class="fa fa-eye mr-10"></i>View Transaction</a></li>' +
            //         '<li role="menuitem" ng-show = "row.entity.transactionType==\'Receipt\'" ><a href="" ng-click="grid.appScope.printReceipt(row)"><i class="fas fa-print mr-10"></i>Print Receipt</a></li>' +
            //         '<li role="menuitem" ng-show = "row.entity.transactionType==\'Payment\'" ><a href="" ng-click="grid.appScope.printPayment(row)"><i class="fas fa-print mr-10"></i>Print Payment</a></li>' +
            //         '<li role="menuitem" ng-show = "row.entity.transactionType==\'Contra\'" ><a href="" ng-click="grid.appScope.printContra(row)"><i class="fas fa-print mr-10"></i>Print Contra</a></li>' +
            //         '<li role="menuitem"><a href="" ng-click="grid.appScope.getDeleteDayBookTransactionModal(row)"><i class="fa fa-trash-alt mr-10"></i>Delete Transaction</a></li></ul></div>',
            //     enableFiltering: false,
            //     width: '80',
            //     enableSorting: false,
            //     enableColumnMenus: false,
            //     enableHiding: false
            // }

            { field: '         ', name: '       ', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center" ><button type="button"  class="btn btn-xs btn-default" ng-click="grid.appScope.getViewTransactionModal(row)" uib-tooltip="View Details" tooltip-append-to-body="true" tooltip-placement="bottom"><i class="fa fa-eye"></i></button></div>', width: 34, enableFiltering: false, enableSorting: false, enableColumnMenus: false, enableHiding: false },
            { field: '    ',name: '   ',cellTemplate: `<div class="ui-grid-cell-contents" style="text-align:center"><button type="button" class="btn btn-xs btn-default"ng-if="row.entity.transactionType === 'Receipt'"ng-click="grid.appScope.printReceipt(row)"uib-tooltip="Print Receipt" tooltip-append-to-body="true" tooltip-placement="bottom"><i class="fa fa-print text-success"></i></button><button type="button" class="btn btn-xs btn-default" ng-if="row.entity.transactionType === 'Payment'" ng-click="grid.appScope.printPayment(row)" uib-tooltip="Print Payment" tooltip-append-to-body="true" tooltip-placement="bottom">  <i class="fa fa-print text-info"></i> </button> <button type="button" class="btn btn-xs btn-default" ng-if="row.entity.transactionType === 'Contra'" ng-click="grid.appScope.printContra(row)" uib-tooltip="Print Contra" tooltip-append-to-body="true" tooltip-placement="bottom"> <i class="fa fa-print text-warning"></i> </button> </div> `,
                width: 38,
                enableFiltering: false,
                enableSorting: false,
                enableColumnMenus: false,
                enableHiding: false
            },
            { field: '  ', name: '  ', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center"><button type="button"  class="btn btn-xs btn-default"  ng-click="grid.appScope.getUpdateTransactionModal(row)" uib-tooltip="Update Transaction" tooltip-append-to-body="true" tooltip-placement="bottom"><i class="fa fa-edit" ></i></button></div>', width: 34, enableFiltering: false, enableSorting: false, enableColumnMenus: false, enableHiding: false },
            { field: ' ', name: '', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center"><button type="button"  class="btn btn-xs btn-default"   ng-click="grid.appScope.getDeleteDayBookTransactionModal(row)" uib-tooltip="Delete Transaction" tooltip-append-to-body="true" tooltip-placement="bottom"><i class="fa fa-trash text-danger"></i></button></div>', width: 38, enableFiltering: false, enableSorting: false, enableColumnMenus: false, enableHiding: false },
            , { name: 'Tags', field: 'txTags', width: '100', visible: false },
        ]


    };
    // //----------------------------------Grid End--------------------------------------------//


    // //----------------------Function Start--------------------------------------//



    //------------------------ Html for printReceipt ----------------------------------//   
    $scope.printReceipt = function (row) {
        console.log(row.entity);

        $scope.loaderMessage = 'Fetching Html....';
        $scope.promise = null;

        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var data = { transactionID: row.entity.transactionID, ledgerID: row.entity.ledgerID };
        console.log(data);

        $scope.promise = AccountService.printReceipt(data, $rootScope.requestHeaders)
            .success(function (data, status, headers, config) {

                console.log(data);
                $rootScope.printReceipt = data.data;
                $scope.printToScreen(data.data);
            }).error(function (data, status) {
                $rootScope.errorResponseHandler(status, data.status, data.message);
                $rootScope.loading = false;
            });
    }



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


    //------------------------ Html for printPayment ----------------------------------//   
    $scope.printPayment = function (row) {
        console.log(row.entity);

        $scope.loaderMessage = 'Fetching Html....';
        $scope.promise = null;

        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var data = { transactionID: row.entity.transactionID, ledgerID: row.entity.ledgerID };
        console.log(data);

        $scope.promise = AccountService.printPayment(data, $rootScope.requestHeaders)
            .success(function (data, status, headers, config) {

                console.log(data);
                $rootScope.printPayment = data.data;
                $scope.printToScreen(data.data);
            }).error(function (data, status) {
                $rootScope.errorResponseHandler(status, data.status, data.message);
                $rootScope.loading = false;
            });
    }

    //--------------------------- print Payment ----------------------//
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



    // // Get Group List
    $scope.getGroupListByRoot = function (rootID) {
        $scope.subGroupList = [];
        $scope.loaderMessage = 'Fetching groups ....';
        $scope.promise = null;

        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var data = { rootID: 0 };

        $scope.promise = AccountService.getChartOfAccountGroupList(data, config)
            .success(function (data, status, headers, config) {
                $rootScope.loading = false;
                console.log(data);
                $scope.group = { strAccountHeadName: 'All', accountGroupID: 0, rootGroupName: '' };
                $scope.subGroupList = data.data;
                $scope.subGroupList.splice(0, 0, $scope.group);
            }).error(function (data, status) {
                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, data.status, data.message);
            });
    }




   $scope.InitDayBook = function () {
        console.log('Init Day Book')
        $scope.dateRangeDisabled = false;
        $scope.RecentListDisabled = true;
            $scope.DefaultRecentTransactionByType = true;
            $rootScope.SearchBy = {selected:{ Id: 1, SearchBy: 'Recent Transaction', data:'RecentTransaction' }};
            $scope.transactionLabel = {};
            $scope.transactionLabel = { selected: { label: 'All' } };
            console.log($scope.transactionLabel);
            $scope.getRecentTransactionList($scope.transactionLabel.selected.label);
    };
    //Get Day book transaction list
    $scope.getDaybookList = function (txType, fromDate, toDate) {
        $scope.message = '';
        console.log(txType, fromDate, toDate);
        $rootScope.dayBookList.data = [];

        if (txType == null || txType == undefined) {

            $rootScope.resultModal('3', 'Information', 'Please select transaction type', '', true, false);
        } else {

            var fromDate = fromDate.format("YYYY-MM-DD");
            var toDate = toDate.format("YYYY-MM-DD");

            $scope.loaderMessage = 'Fetching transactions ....';
            $scope.promise = null;


            var config = { headers: { 'Accept': 'application/json;odata=verbose' } };
            var data = { fromDate: fromDate, toDate: toDate, transactionType: txType };

            $scope.promise = AccountService.getAllTransactionReport(data, config)
                .success(function (data, status, headers, config) {
                    console.log(data.data);
                    //  $rootScope.clearFilters();					 
                    $rootScope.dayBookList.data = data.data;
                    $rootScope.loading = false;
                }).error(function (data, status) {
                    $rootScope.loading = false;
                    $rootScope.errorResponseHandler(status, data.status, data.message);
                });
        }
    };



 $scope.getDayBookTransactionListBySearchText = function (fromDate, toDate, SearchText) {

        $scope.message = '';
        console.log(fromDate, toDate, SearchText);
        $rootScope.dayBookList.data = [];



        var fromDate = fromDate.format("YYYY-MM-DD");
        var toDate = toDate.format("YYYY-MM-DD");

        $scope.loaderMessage = 'Fetching transactions ....';
        $scope.promise = null;


        var config = { headers: { 'Accept': 'application/json;odata=verbose' } };
        var data = { fromDate: fromDate, toDate: toDate, transactionType: 'All', perticulars: SearchText };

        $scope.promise = AccountService.getDayBookTransactionListBySearchTextApi(data, config)
            .success(function (data, status, headers, config) {
                console.log(data.data);
                //  $rootScope.clearFilters();					 
                $rootScope.dayBookList.data = data.data;
                $rootScope.loading = false;
            }).error(function (data, status) {
                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, data.status, data.message);
            });
    }



    //------------------------------------- get Synch Receipt Screen --------------------------------------//
    $scope.getSynchReceiptScreen = function () {
        $scope.todaysDateRange = moment().range(
            moment().subtract(0, 'day').startOf("day")
        )
        $scope.cancelSynchReceiptsModal = $uibModal.open({
            size: 's',
            backdrop: 'static',
            templateUrl: 'components/accountInfo/views/synchReceipts-modal.html',
            scope: $scope
        });
    };


    $scope.cancelSynchReceipts = function () {
        $scope.cancelSynchReceiptsModal.close('cancel');
    };


    //--------------------- Synch Receipts --------------------//
    $scope.getSynchReceipts = function (fromDate, toDate) {
        $scope.message = '';

        $scope.loaderMessage = 'Fetching Synch Receipts....';
        $scope.promise = null;

        var fromDate = fromDate.format("YYYY-MM-DD");
        var toDate = toDate.format("YYYY-MM-DD");
        console.log(fromDate);
        console.log(toDate);


        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var data = { fromDate: fromDate, toDate: toDate };

        $scope.promise = AccountService.getSynchReceipts(data, config)
            .success(function (data, status, headers, config) {
                console.log(data);
                $rootScope.resultModal('3', 'Information', data.data, '', true, false);

                $rootScope.loading = false;
            }).error(function (data, status) {
                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, data.status, data.message);
            });
    };



    //Show update suspense screen 
    $scope.showUpdateSuspenseScreen = function (row, screen) {
        // console.log(row);
        // $scope.testing();
        // $scope.transactionID = row.entity.transactionID;
        // //ledgerID = $scope.ledger.selected.ledgerID;
        // fromDate = $scope.dateRange.start.format("YYYY-MM-DD");
        // toDate = $scope.dateRange.end.format("YYYY-MM-DD");
        // // console.log(ledgerID, fromDate, toDate);
        $scope.transaction = {};
        $scope.transaction.transactionID = row.entity.transactionID;
        // $scope.transaction.commonAmount = row.entity.amount;
        // if (row.entity.creditDebitFlag == 'D') {
        //     $scope.transaction.commonAmount = row.entity.amount;
        // } else if (row.entity.creditDebitFlag == 'C') {
        //     $scope.transaction.commonAmount = row.entity.amount;
        // } else {
        //     $scope.transaction.commonAmount = '';
        // }
        $scope.transaction.transactionDate = new Date(row.entity.transactionDate);
        $scope.modalInstance = $uibModal.open({
            size: 'm',
            backdrop: 'static',
            templateUrl: 'components/Transactions/views/modal-update-suspense-tx.html',
            scope: $scope
        });
    }


    $scope.testing = function () {
        alert('Testing')
    }


    function handleTransactionLedgerEntries(Details) {
        var FilteredValue = [];
        for (let i = 0; i < Details.data.length; i++) {
            if (Details?.data[i]?.ledgerID != 40) {
                FilteredValue.push(Details.data[i])
            }
        }
        return FilteredValue;
    }

    $scope.transaction.ledgerTags = { selected: null }
    $scope.transaction.ledger = { selected: null }

    // Update transaction for suspense entry	  
 $scope.updateSuspenseTransaction = function (transaction) {
        console.log(transaction);
        console.log($scope.transactionLedgerEntries);
        var FilteredLedgerEntry = handleTransactionLedgerEntries($scope.transactionLedgerEntries);
        console.log(FilteredLedgerEntry);

        console.log($scope.transactionLedgerEntries.data[1]);
        var txDate = $filter('date')(transaction.transactionDate, 'yyyy-MM-dd');
        if ($scope.transaction.ledgerTags == null || $scope.transaction.ledgerTags == undefined) {
            //console.log($scope.transaction.hashComments.selected);
            $scope.transaction.ledgerTags = '';
        } else {
            var ledgerTags = ArrayService.createProjectTagStringByArray($scope.transaction.ledgerTags.selected);
            $scope.transaction.ledgerTags = ledgerTags;
        }
        $scope.transactionLedger = [];
        console.log(FilteredLedgerEntry[0].creditDebitFlag);
        if (FilteredLedgerEntry[0].creditDebitFlag == 'D' || FilteredLedgerEntry[0].creditDebitFlag == 'Dr' || FilteredLedgerEntry[0].creditDebitFlag == 'Db') {

            $scope.debit = {
                "ledgerID": FilteredLedgerEntry[0].ledgerID,
                "ledgerName": FilteredLedgerEntry[0].ledgerName,
                "credit": Math.abs(FilteredLedgerEntry[0].debit),
                "debit": '0.00',
                "amount": Math.abs(FilteredLedgerEntry[0].debit),
                "creditDebitFlag": "D",
                "ledgerTags": FilteredLedgerEntry[0].ledgerTags,
                "projectTags": "",


            // Currency Info
                "currencyAmount": Math.abs(FilteredLedgerEntry[0].debit),
                "currencyID": $scope.transaction.Currency?.selected?.currencyID ?? 1,
                "currencyRate": $scope.transaction.currencyRate ?? 1
            };
            $scope.transactionLedger.push($scope.debit);
            //--------Receivable Ledger Details -------//
            $scope.credit = {
                "ledgerID": $scope.transaction.ledger.selected.ledgerID,
                "ledgerName": $scope.transaction.ledger.selected.strAccountHeadName,
                "credit": '0.00',
                "debit": Math.abs($scope.transaction.balance),
                "amount": Math.abs($scope.transaction.balance),
                "creditDebitFlag": "C",
                "ledgerTags": $scope.transaction.ledgerTags,
                "projectTags": "",
                // Currency Info
                "currencyAmount": Math.abs($scope.transaction.balance),
                "currencyID": $scope.transaction.Currency?.selected?.currencyID ?? 1,
                "currencyRate": $scope.transaction.currencyRate ?? 1
            };
            $scope.transactionLedger.push($scope.credit);
        } else {

            $scope.debit = {
                "ledgerID": $scope.transaction.ledger.selected.ledgerID,
                "ledgerName": $scope.transaction.ledger.selected.strAccountHeadName,
                "credit": '0.00',
                "debit": Math.abs($scope.transaction.balance),
                "amount": Math.abs($scope.transaction.balance),
                "creditDebitFlag": "D",
                "ledgerTags": $scope.transaction.ledgerTags,
                "projectTags": "",
                // Currency Info
                "currencyAmount": Math.abs($scope.transaction.balance),
                "currencyID": $scope.transaction.Currency?.selected?.currencyID ?? 1,
                "currencyRate": $scope.transaction.currencyRate ?? 1
            };
            $scope.transactionLedger.push($scope.debit);
            //--------Receivable Ledger Details -------//
            $scope.credit = {
                "ledgerID": FilteredLedgerEntry[0].ledgerID,
                "ledgerName": FilteredLedgerEntry[0].ledgerName,
                "credit": Math.abs(FilteredLedgerEntry[0].credit),
                "debit": '0.00',
                "amount": Math.abs(FilteredLedgerEntry[0].credit),
                "creditDebitFlag": "C",
                "ledgerTags": FilteredLedgerEntry[0].ledgerTags,
                "projectTags": "",
                // Currency Info
            "currencyAmount": Math.abs(FilteredLedgerEntry[0].credit),
            "currencyID": $scope.transaction.Currency?.selected?.currencyID ?? 1,
                "currencyRate": $scope.transaction.currencyRate ?? 1
            };

            $scope.transactionLedger.push($scope.credit);
        }
        if ($scope.transaction.refNumber == null || $scope.transaction.refNumber == undefined) {
            $scope.transaction.refNumber = '';
        } else {
            $scope.transaction.refNumber = transaction.refNumber;
        }
        if ($scope.transaction.docID == null || $scope.transaction.docID == undefined) {
            $scope.transaction.docID = '';
        } else {
            $scope.transaction.docID = transaction.docID;
        }

          // var isUpdated = (currency.currencyID > 1) ? 'N' : 'Y';
        // if (transaction.currencyID > 1) {
        //     isUpdated = 'N';
        //     console.log("if currencyID is > 1", isUpdated);
        // } else {
        //     isUpdated = 'Y';
        //     console.log("if currencyID is = 1", isUpdated);
        // }
        $scope.loaderMessage = 'Updating Details ....';

        var txVO = {
            "ledgerEntries": $scope.transactionLedger,
            "transactionID": transaction.transactionID,
            "transactionType": transaction.transactionType,
            "refNumber": $scope.transaction.refNumber,
            "description": transaction.description,
            "docID": $scope.transaction.docID,
            "transactionMode": transaction.transactionMode,
            "transactionDate": txDate,
            "amount": Math.abs(transaction.amount),
            "autoInc": true,
            "orgID": $rootScope.orgID,
            //isUpdated: isUpdated,
 	    isUpdated: 'Y',
            "additionalProps": transaction?.additionalProps,
            "currencyAmount": Math.abs(transaction.amount),
            "currencyBalance":Math.abs(transaction.amount),
            "currencyID": transaction?.Currency?.selected?.currencyID,
            "currencyRate": transaction?.currencyRate,

        };
        console.log(txVO);
        var requestData = txVO;
        $scope.promise = AccountService.updateTransactionApi(requestData, $rootScope.requestHeaders)
            .success(function (responseData, status, headers, config) {
                // $scope.cancelAddTransaction();
                $scope.closeModal();
                $scope.getStatement($scope.ledger.selected.ledgerID, $scope.dateRange.start, $scope.dateRange.end);
                $rootScope.resultModal('1', 'Success', responseData.message, '', true, false);
                // $scope.saveAddTransaction();
                $rootScope.loading = false;
            }).error(function (data, status) {
                $rootScope.loading = false;
                $scope.cancel();
                $rootScope.resultModal('2', 'Error', data.message, '', true, false);

            });
    };
    


//Get Recent Transaction List


    //Get Recent Transaction List
    $scope.getRecentTransactionList = function (label) {
        console.log(label);
       // console.log($window.sessionStorage.getItem('authToken'));

        $scope.message = '';
        $rootScope.dayBookList.data = [];

        if (label == null || label == undefined) {

            $rootScope.resultModal('3', 'Information', 'Please select transaction type', '', true, false);
        } else {
            $scope.loaderMessage = 'Fetching Recent transactions ....';
            $scope.promise = null;
            var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
            var data = { transactionType: label };
            $scope.promise = AccountService.getRecentTransactionsList(data, config)
                .success(function (data, status, headers, config) {
                    console.log(data.data);
                    $rootScope.dayBookList.data = data.data;
                    $rootScope.loading = false;
                }).error(function (data, status) {
                    $rootScope.loading = false;
                    $rootScope.errorResponseHandler(status, data.status, data.message);
                });
        }
    }



    //Get Voucher Type List
    $scope.getVoucherTypeList = function (Type, date) {
        console.log(Type);
        $scope.message = '';
        // if (Type == null || label == undefined) {
        //     $rootScope.resultModal('3', 'Information', 'Please select transaction type', '', true, false);
        // } else {

        $scope.loaderMessage = 'Fetching Details ....';
        $scope.promise = null;
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var data = { VoucherType: Type, txDate: $filter('date')(date, 'yyyy-MM-dd') };
        $scope.promise = AccountService.getVoucherTypeListApi(data, config)
            .success(function (data, status, headers, config) {
                //if (data.data.length==0) {
                //$rootScope.resultModal('3', 'Information', 'No voucher List Available for this Tx Type', '', true, false);
                //  $scope.VoucherTypeList = data.data;
                //$rootScope.dayBookList.data=[];
                //$scope.transaction.selected.voucherName = null;
                //$scope.transaction.selected.formattedID= null; // Reset custom voucher prefix
                //   }else{
                if(data.data.length>0){
                    $scope.VoucherTypeList = data.data;
                    // $rootScope.dayBookList.data = [];
                     $scope.transaction.selected.voucherName = null;
                     $scope.transaction.selected.formattedID = null; // Reset custom voucher prefix
                     console.log(data.data);
                }
             
                //	}
                $rootScope.loading = false;
            }).error(function (data, status) {
                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, data.status, data.message);
            });
        // }
    }
   // $rootScope.SearchBy = { selected: null }

    $scope.toggleApi = function (toggleState, label) {
        console.log(toggleState);
        if (toggleState == false) {
            $scope.dateRangeDisabled = false;
            // $scope.getRecentInvoices();
            $scope.RecentListDisabled = true;
            $scope.getRecentTransactionList(label);
        } else {
            $scope.dateRangeDisabled = true;
            $scope.RecentListDisabled = false;
            $scope.AdvanceSearch = { selected: { SearchBy: 'Date Range' } }
            $scope.getDaybookList($scope.transactionLabel.selected.label, $scope.dateRange.start, $scope.dateRange.end);
        }
    }



    $scope.Vtransaction = { selected: null }




    // //Get Day book transaction list
    $scope.getDaybookVoucherTxList = function (fromDate, toDate, voucherName) {
        $scope.message = '';
        console.log(fromDate, toDate, voucherName);
        $rootScope.dayBookList.data = [];

        if (voucherName == null || voucherName == undefined) {

            $rootScope.resultModal('3', 'Information', 'No voucher List Available for this Tx Type', '', true, false);
        } else {

            var fromDate = fromDate.format("YYYY-MM-DD");
            var toDate = toDate.format("YYYY-MM-DD");

            $scope.loaderMessage = 'Fetching transactions ....';
            $scope.promise = null;


            var config = { headers: { 'Accept': 'application/json;odata=verbose' } };
            var data = { fromDate: fromDate, toDate: toDate, voucherName: voucherName };

            $scope.promise = AccountService.getAllVoucherTypeTXApi(data, config)
                .success(function (data, status, headers, config) {
                    console.log(data.data);
                    //  $rootScope.clearFilters();					 
                    $rootScope.dayBookList.data = data.data;
                    $rootScope.loading = false;
                }).error(function (data, status) {
                    $rootScope.loading = false;
                    $rootScope.errorResponseHandler(status, data.status, data.message);
                });
        }
    };




    $scope.getAllVoucherList = function () {
        $scope.message = '';
        // $scope.loaderMessage = 'Fetching Details....';
        $scope.promise = null;
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var requestData = {};

        $scope.promise = AccountService.GetAllVoucherDetailsApi(requestData, config)
            .success(function (responseData, status, headers, config) {
                //console.log(responseData);
                $scope.MasterVoucherList = responseData.data;
                console.log($scope.MasterVoucherList);
                $rootScope.loading = false;
            }).error(function (responseData, status) {
                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, responseData.status, responseData.message);
            });
    };

   
    $scope.SearchByFunction = function (id) {
        console.log(id);
        if (id == 1) {
            $scope.transactionLabel = { selected: { label: 'All' } };
            $scope.SearchText = null;
            $scope.getRecentTransactionList($scope.transactionLabel.selected.label)
        } else if (id == 2) {
            $scope.transactionLabel = { selected: null };
            $scope.SearchText =null;
            $rootScope.dayBookList.data = [];
        } else if (id == 3) {
            $scope.transactionLabel = { selected: null };
            $scope.transaction = { selected: null };
            $scope.SearchText = null;
            $rootScope.dayBookList.data = [];
        }else{
            $scope.transactionLabel = { selected: null };
            $scope.transaction = { selected: null };
            $scope.SearchText = null;
            $rootScope.dayBookList.data = [];
        }
    }





    //upload
    $scope.importLedgerEntryListStatement = function (bank) {
        $scope.loaderMessage = 'File Uploading ....';
        console.log(bank);
        // console.log(bank.date.selected.data);
        // console.log(bank.file);
        // console.log(bank.selected.ledgerID);
        // console.log(bank.template.selected.data);
        Details = {
            'file': bank.file,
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
        $scope.promise = $http.post($rootScope.gatewayRouter + '/finance/transaction/getLedgerEntriesFromExcel', data, config)
            .then(function successCallback(response) {
                console.log(response.data.data);

                $scope.transactionLedgerEntries.data = response.data.data;
                // if ($scope.UploadedData.status == "Failed") {
                //     $rootScope.errorResponseHandler('2', 'Danger', 'Fail to ', '', true, false);
                // }
                $rootScope.loading = false;
            }, function errorCallback(response) {
                $rootScope.errorResponseHandler('2', 'Danger', 'Unable to Upload File', '', true, false);

            });
    }




     //Show update suspense screen 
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
            $scope.promise = AccountService.getSummaryReportViaEmail(data, config)
                .success(function (data, status, headers, config) {
                    $rootScope.resultModal('1', 'Success', data.message, '', true, false);
                    $scope.closeModal();
                }).error(function (data, status) {
                    $rootScope.errorResponseHandler(status, data.status, data.message);
                    $rootScope.loading = false;
                });
    };



  //Show Daybook Statement screen 
     $scope.getDaybookStatementScreen = function () {
        console.log('getDaybookStatementScreen',)
        $scope.modalInstance = $uibModal.open({
            size: 'm',
            backdrop: 'static',
            templateUrl: 'components/accountInfo/views/Print-DayBook-Statement.html',
            scope: $scope
        });
    }





  $scope.PrintTypeList = [
        { Id: 1, Plabel: 'Recent Transaction', data:'RecentTransaction' },
        { Id: 2, Plabel: 'Voucher By Date Range' , data:'VoucherByDateRange' },
        { Id: 3, Plabel: 'Custom Voucher' , data:'CustomerVoucher'},
    ];


    $rootScope.PrintTransactionTypeList = [
        { data: '1', Plabel: 'Receipt' },
        { data: '2', Plabel: 'Payment' },
        { data: '3', Plabel: 'Contra' },
        { data: '4', Plabel: 'Journal' },
        { data: '5', Plabel: 'Sales' },
        { data: '6', Plabel: 'Purchase' },
        { data: '7', Plabel: 'Credit Note' },
        { data: '8', Plabel: 'Debit Note' },

    ];



    $scope.OnPrintTypeChange = function(){

        $scope.PrintTypeLabel = {selected:null};

    }



    $scope.PrintType = {selected:null}
    $scope.PrintTypeLabel = {selected:null}
    $scope.PrintTypeVoucher = {selected:null}

$scope.DayBookPrintLedgerStatement= function(rpType,VoucherType,voucherName,CustomVoucher,fromDate,toDate){

    console.log('DayBook Print Ledger')
    console.log(rpType,VoucherType,voucherName,CustomVoucher,fromDate,toDate)

    // var TransactionVoucherType = rpType == 'CustomerVoucher' ? voucherName :  VoucherType;
    var TransactionVoucherType = rpType === 'CustomerVoucher' ? CustomVoucher : VoucherType;

    if (rpType === 'RecentTransaction') {
        fromDate = null;
        toDate = null;
    } else {
        if (fromDate != undefined && toDate != undefined) {
            fromDate = fromDate.format("YYYY-MM-DD");
            toDate = toDate.format("YYYY-MM-DD");
        }
    }

    $scope.loaderMessage = 'Printing Report....';
    $scope.promise = null;
    var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
     var data = {transactionType: TransactionVoucherType , fromDate: fromDate ,toDate:toDate , rpType: rpType};
     console.log(data);
    $scope.promise = AccountService.getDayBookPrintStatementApi(data, config)
        .success(function (data, status, headers, config) {
            console.log(data.data)
            $scope.printToStatement(data.data);

            // $rootScope.resultModal('1', 'Success', data.message, '', true, false);
            // $scope.closeModal();
        }).error(function (data, status) {
            $rootScope.errorResponseHandler(status, data.status, data.message);
            $rootScope.loading = false;
        });   
}
//fy year 
//var yearData = JSON.parse($window.sessionStorage.getItem('financialYearData'));
var yearData = JSON.parse($window.sessionStorage.getItem('financialYearData')) == null ? [{orgID: 35, fyName: "FY 24-25", startDate: "2024-04-01", endDate: "2025-03-31", countryCode: "IN"}]:JSON.parse($window.sessionStorage.getItem('financialYearData'));
console.log(JSON.parse($window.sessionStorage.getItem('financialYearData')));
console.log(yearData);

$rootScope.fyName = {selected:{fyName:yearData[0].fyName,startDate:yearData[0].startDate,endDate:yearData[0].endDate}}; 







 $scope.DailyCollectionList = {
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
               { name: 'Date', field: 'tx_date', width: '100', cellFilter: 'date:"dd-MMM-yy"', enableFiltering: false },
               { name: 'Transaction Type', field: 'tx_type', visible: true },
               { name: 'Transaction Count', field: 'tx_count', width: '200', visible: true },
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
               { name: 'From Date', field: 'from_date', width: '100', cellFilter: 'date:"dd-MMM-yy"', enableFiltering: false, visible: false },
               { name: 'To Date', field: 'upto_date', width: '100', cellFilter: 'date:"dd-MMM-yy"', enableFiltering: false , visible: false},

               
               //{ field: '    ', name: '    ', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center"><button type="button"  class="btn btn-xs btn-default"  ng-click="grid.appScope.getViewTransactionModal(row)" uib-tooltip="View details" tooltip-append-to-body="true" tooltip-placement="bottom"><i class="fa fa-eye"></i></button></div>', width: 34, enableFiltering: false, enableSorting: false, enableColumnMenus: false, enableHiding: false },
            //    {
            //        field: '   ',
            //        name: '   ',
            //        cellTemplate: ' <div class="btn-group" uib-dropdown dropdown-append-to-body is-open="status.isopen3">' +
            //            '<button  uib-dropdown-toggle class="sm-btn btn-secondary dropdown-toggle" type="button"> Action <span class="caret"></span></button>' +
            //            '<ul class="dropleft-menu dropdown-menu-right" uib-dropdown-menu role="menu" style="max-height: 100px; overflow-y: auto;">' +
            //            '<li role="menuitem"><a href="" ng-click="grid.appScope.getUpdateTransactionModal(row)"><i class="fa fa-edit mr-10"></i>Update Transaction</a></li>' +
            //            '<li role="menuitem"><a href="" ng-click="grid.appScope.getViewTransactionModal(row)"><i class="fa fa-eye mr-10"></i>View Transaction</a></li>' +
            //            '<li role="menuitem" ng-show = "{{row.entity.transactionType==\'Receipt\'}}" ><a href="" ng-click="grid.appScope.printReceipt(row)"><i class="fas fa-print mr-10"></i>Print Receipt</a></li>' +
            //            '<li role="menuitem" ng-show = "{{row.entity.transactionType==\'Payment\'}}" ><a href="" ng-click="grid.appScope.printPayment(row)"><i class="fas fa-print mr-10"></i>Print Payment</a></li>' +
            //            '<li role="menuitem" ng-show = "{{row.entity.transactionType==\'Contra\'}}" ><a href="" ng-click="grid.appScope.printContra(row)"><i class="fas fa-print mr-10"></i>Print Contra</a></li>' +
            //            '<li role="menuitem"><a href="" ng-click="grid.appScope.getDeleteDayBookTransactionModal(row)"><i class="fa fa-trash-alt mr-10"></i>Delete Transaction</a></li></ul></div>',
            //        enableFiltering: false,
            //        width: '80',
            //        enableSorting: false,
            //        enableColumnMenus: false,
            //        enableHiding: false
            //    }
            { field: '  ', name: ' ', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center"><button type="button"  class="btn btn-xs btn-default"   uib-tooltip="Print Report" tooltip-append-to-body="true" tooltip-placement="bottom"  ng-click="grid.appScope.getCollectionReportPrint(row)" ><i class="fa fa-print"></i></button> </div>', width: 68, enableFiltering: false, enableSorting: false, enableColumnMenus: false, enableHiding: false },

        ]
    };






   // $scope.DailytransactionLabel = {selected:null};
    $scope.InitDailyCollectionReport = function () {
        console.log('Init Daily Collection Report')
           // $scope.DailytransactionLabel = {};
         //   $scope.DailytransactionLabel = { selected: { label: 'Receipt' } };
           // console.log($scope.DailytransactionLabel);
            //$scope.getDailyCollectionTxList( $scope.dateRange.start, $scope.dateRange.end,$scope.DailytransactionLabel.selected.label);
            $scope.getDailyCollectionTxList( $scope.dateRange.start, $scope.dateRange.end);

    };

 // //Get Day book transaction list
 $scope.getDailyCollectionTxList = function (fromDate, toDate) {
    $scope.message = '';
    //console.log(fromDate, toDate, txType);
    $scope.DailyCollectionList.data = [];

    //if (txType == null || txType == undefined) {
    //    $rootScope.resultModal('3', 'Information', 'Transaction List Available for this Tx Type', '', true, false);
   // } else {
        var fromDate = fromDate.format("YYYY-MM-DD");
        var toDate = toDate.format("YYYY-MM-DD");
        $scope.loaderMessage = 'Fetching transactions ....';
        $scope.promise = null;
        var config = { headers: { 'Accept': 'application/json;odata=verbose' } };
        var data = { fromDate: fromDate, toDate: toDate, txType: 'Receipt'};
        $scope.promise = AccountService.getDailyCollectionApi(data, config)
            .success(function (data, status, headers, config) {
                console.log(data.data.length);
		if (data.data.length == 0) {
       				$rootScope.resultModal('3', 'Information', 'No transactions found for this date range', '', true, false);
    			} else{
               	$scope.DailyCollectionList.data = data.data;
		}
                $rootScope.loading = false;
            }).error(function (data, status) {
                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, data.status, data.message);
            });
    //}
};

$scope.getCollectionReportPrint = function (row) {
    console.log(row.entity);

    $scope.loaderMessage = 'Printing Collection Report....';
    $scope.promise = null;

    var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
    var data = { fromDate: row.entity.from_date, toDate: row.entity.upto_date, txType: row.entity.tx_type};
    console.log(data);

    $scope.promise = AccountService.getPrintDailyCollectionApi(data, $rootScope.requestHeaders)
        .success(function (data, status, headers, config) {
            console.log(data);
            $scope.printToScreen(data.data);
        }).error(function (data, status) {
            $rootScope.errorResponseHandler(status, data.status, data.message);
            $rootScope.loading = false;
        });
}






    //----------------------------------Grid Start--------------------------------------------//

    $scope.InterCompanyTransactionList = {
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

        columnDefs: [
            //{ name: 'ID', field: 'transactionNumber', width: '50', cellTemplate: '<div class="ui-grid-cell-contents" >{{row.entity[col.field]}}</div>', enableFiltering: false, enableCellEdit: false,visible:true },
            { name: 'Tx ID', field: 'transactionID', width: '60', visible: false },
         {
                name: ' ID',
                width: '100',
                field: 'transactionNumber',
                enableFiltering: true,
                enableCellEdit: false,
                visible: true
            },
            //{ name: 'Voucher id', field: 'additionalProps.invoiceNO', width: '130', visible: false ,enableFiltering: false,},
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
                visible: false,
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
                visible: true,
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
                visible: true,
                headerCellClass: 'text-right',
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">{{row.entity[col.field] | numberOrNull}}</div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{grid.appScope.currencyValue}} {{col.getAggregationValue()| number:2}}</div>'
            },
            { field: '    ', name: '    ', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center"><button type="button"  class="btn btn-xs btn-default"  ng-click="grid.appScope.getViewTransactionModal(row)" uib-tooltip="View details" tooltip-append-to-body="true" tooltip-placement="bottom"><i class="fa fa-eye"></i></button></div>', width: 34, enableFiltering: false, enableSorting: false, enableColumnMenus: false, enableHiding: false },
            // {
            //    field: '   ',
             //   name: '   ',
            //    cellTemplate: ' <div class="btn-group" uib-dropdown dropdown-append-to-body is-open="status.isopen3">' +
            //        '<button  uib-dropdown-toggle class="sm-btn btn-secondary dropdown-toggle" type="button"> Action <span class="caret"></span></button>' +
             //        '<ul class="dropleft-menu dropdown-menu-right" uib-dropdown-menu role="menu" style="max-height: 100px; overflow-y: auto;">' +
            //         '<li role="menuitem"><a href="" ng-click="grid.appScope.getUpdateTransactionModal(row)"><i class="fa fa-edit mr-10"></i>Update Transaction</a></li>' +
            //         '<li role="menuitem"><a href="" ng-click="grid.appScope.getViewTransactionModal(row)"><i class="fa fa-eye mr-10"></i>View Transaction</a></li>' +
            //         '<li role="menuitem" ng-show = "{{row.entity.transactionType==\'Receipt\'}}" ><a href="" ng-click="grid.appScope.printReceipt(row)"><i class="fas fa-print mr-10"></i>Print Receipt</a></li>' +
            //         '<li role="menuitem" ng-show = "{{row.entity.transactionType==\'Payment\'}}" ><a href="" ng-click="grid.appScope.printPayment(row)"><i class="fas fa-print mr-10"></i>Print Payment</a></li>' +
            //         '<li role="menuitem" ng-show = "{{row.entity.transactionType==\'Contra\'}}" ><a href="" ng-click="grid.appScope.printContra(row)"><i class="fas fa-print mr-10"></i>Print Contra</a></li>' +
           //          '<li role="menuitem"><a href="" ng-click="grid.appScope.getDeleteDayBookTransactionModal(row)"><i class="fa fa-trash-alt mr-10"></i>Delete Transaction</a></li></ul></div>',
            //     enableFiltering: false,
            //    width: '80',
            //     enableSorting: false,
            //     enableColumnMenus: false,
            //     enableHiding: false
            // },
	//	{ name: 'Tags', field: 'txTags', width: '100', visible: false },
        ]
    };

$scope.initInterCompany = function(){
		$scope.getInterCompanyTransactionReport($scope.dateRange.start, $scope.dateRange.end);
	}
$scope.getInterCompanyTransactionReport = function (startDate,endDate) {
	// console.log(startDate);
	// console.log(endDate);
	$scope.InterCompanyTransactionList.data = [];
	$scope.message = '';
	var fromDate = startDate.format("YYYY-MM-DD");
	var toDate = endDate.format("YYYY-MM-DD");
	$scope.promise = null;
	$scope.loaderMessage = 'Fetching InterCompany report ....';
	var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
	var data = { fromDate: fromDate, toDate: toDate};
	$scope.promise = AccountService.getInterCompanyTransactionListReportApi(data, config)
		.success(function (data, status, headers, config) {
			console.log(data.data);
	$scope.InterCompanyTransactionList.data = data.data;

			$rootScope.loading = false;

		}).error(function (data, status) {
			$rootScope.loading = false;
			$rootScope.errorResponseHandler(status, data.statusCode, data.message);
		});

};







  //------------------------ Download XML File ----------------------------------//   
  $scope.downloadVoucherXMLLedgerScreen = function (ledgerID, fromDate, toDate,txType) {
    if (ledgerID == null || ledgerID == undefined) {
        $rootScope.resultModal('3', 'Information', 'Please select a ledger', '', true, false)
    } else {
        console.log(ledgerID, fromDate, toDate);
        var fromDate = fromDate.format("YYYY-MM-DD");
        var toDate = toDate.format("YYYY-MM-DD");
        console.log(fromDate);
        console.log(toDate);
        $scope.loaderMessage = 'Downloading....';
        $scope.promise = null;
        var config = { headers: { 'Accept': 'application/xml', 'Content-Type': 'application/xml' } };
        var data = { ledgerID: ledgerID, fromDate: fromDate, toDate: toDate , txType:'All'};
        console.log(data);
        $scope.promise = AccountService.DownloadVoucherXMLApi(data, config)
            .success(function (data, status, headers, config) {
                console.log(data);
              //  $scope.printToStatement(data);

              var xmlData = data;

        // Convert string to Blob and trigger download
        var blob = new Blob([xmlData], { type: 'application/xml' });
        var url = URL.createObjectURL(blob);

        var a = document.createElement('a');
        a.href = url;
        a.download = `TallyXML_${fromDate}_to_${toDate}.xml`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

              
            }).error(function (data, status) {
                $rootScope.errorResponseHandler(status, data.status, data.message);
                $rootScope.loading = false;
            });
    }
};




  //------------------------ printLedgerStatement ----------------------------------//   
    $scope.downloadVoucherXMLTxTypeScreen = function (txType, fromDate, toDate) {

            console.log(txType, fromDate, toDate);
            var fromDate = fromDate.format("YYYY-MM-DD");
            var toDate = toDate.format("YYYY-MM-DD");
            console.log(fromDate);
            console.log(toDate);
            $scope.loaderMessage = 'Downloading....';
            $scope.promise = null;
            var config = { headers: { 'Accept': 'application/xml', 'Content-Type': 'application/xml' } };
            var data = { ledgerID: 0, fromDate: fromDate, toDate: toDate, txType: txType };
            console.log(data);
            $scope.promise = AccountService.DownloadVoucherXMLApi(data, config)
                .success(function (data, status, headers, config) {
                    console.log(data);
                    //  $scope.printToStatement(data);

                    var xmlData = data;

                    // Convert string to Blob and trigger download
                    var blob = new Blob([xmlData], { type: 'application/xml' });
                    var url = URL.createObjectURL(blob);

                    var a = document.createElement('a');
                    a.href = url;
                    a.download = `LedgerStatement_${ledgerID}_${fromDate}_to_${toDate}.xml`;
                    document.body.appendChild(a);
                    a.click();
                    document.body.removeChild(a);
                    URL.revokeObjectURL(url);


                }).error(function (data, status) {
                    $rootScope.errorResponseHandler(status, data.status, data.message);
                    $rootScope.loading = false;
                });
    };


    $scope.toggleState = false; // true for INR, false for USD

   //receipt with multi credit ledger 
 $scope.journalEntries = [{
        ledger: null,
        amount: '',
        isSaved: false
    }];

    $scope.combineEntries = [];

    $scope.saveRow = function (index) {
        var entry = $scope.journalEntries[index];

        console.log(index,$scope.journalEntries[index]);

        // Save entry (disable editing)
        entry.isSaved = true;
    entry.savedAmount = entry.amount; // store original amount

        // Add new row if this is the last one
        if (index === $scope.journalEntries.length - 1) {
            $scope.journalEntries.push({
                ledger: null,
                amount: '',
                isSaved: false
            });
        }

        // ? Check if index exists in combineEntries
        if ($scope.combineEntries[index]) {
            $scope.combineEntries[index] = entry; // update existing
        } else {
            $scope.combineEntries.push(entry); // add new
        }

        console.log('Ledger Entries', entry);
        console.log('Combine Ledger Entries', $scope.combineEntries);
        $scope.TotalCalculatedAmount = getTotalAmount($scope.combineEntries);
        $scope.transaction.amount = getTotalAmount($scope.combineEntries);
    };

    $scope.editRow = function (index) {
        $scope.journalEntries[index].isSaved = false;
        $scope.TotalCalculatedAmount = getTotalAmount($scope.combineEntries);
                $scope.transaction.amount = getTotalAmount($scope.combineEntries);


    };

    $scope.removeRow = function (index) {
        $scope.journalEntries.splice(index, 1);
        $scope.combineEntries.splice(index, 1);
        $scope.TotalCalculatedAmount = getTotalAmount($scope.combineEntries);
                $scope.transaction.amount = getTotalAmount($scope.combineEntries);

    };



    function getTotalAmount(array) {

        console.log(array)

        let totalAmount = 0;

        for (let i = 0; i < array.length; i++) {
            totalAmount += parseFloat(array[i].amount) || 0;
            console.log(totalAmount)
        }
        console.log(totalAmount)
        return totalAmount.toFixed(2);
    }
$scope.updateCurrency = function (id) {
    console.log(id);
    if (id == 1) {
        // If base currency (e.g., INR), clear the exchange rate
        $scope.transaction.currencyRate = 1.00;
    }
};


$scope.calculateTotalAmount = function () {
    let total = 0;
    $scope.journalEntries.forEach(entry => {
        const amt = parseFloat(entry.amount);
        if (!isNaN(amt)) {
            total += amt;
        }
    });
    $scope.TotalCalculatedAmount = total;
    $scope.transaction.amount = total.toFixed(2); // Sync with bound input
    //entry.isSaved = false;

};

//$scope.detectInputChange = function(){
//}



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
            templateUrl: 'components/accountInfo/views/Modal-Add-DoubleEntry-CostCenterList.html',
            scope: $scope
        });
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



    //    $scope.SaveCostCenterItemToLedger = function () {
    //     // Enrich costCentersList with required fields
    //     $scope.tempCostCentersForLedger = ($scope.costCentersList || []).map(function (item) {
    //         return {
    //             amount: item.amount,
    //             ccID: item.ccID || item.projectID, // ensure fallback
    //             id: 0,
    //             lineItemsID: 0,
    //             name: item.name || item.projectName,
    //             orgID: 0,
    //             txEntryID: 0
    //         };
    //     });

    //     $scope.ReportmodalInstance.close();
    // };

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
            return cc.acronyms + ' : ' + (cc.amount || 0).toFixed(2);
        }).join(',');
    };



    $scope.activeTab = 'DETAIL';



    //getViewTransactionLogDetailApi
    //-----------------------------get Transaction view---------------------------//
    $scope.getViewTransactionLog = function (transactionID) {
        $scope.message = '';
        $scope.loaderMessage = 'Fetching Details....';
        $scope.promise = null;
        $scope.transactionLogs = [];
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var requestData = { txID: transactionID };
        console.log(requestData)
        $scope.promise = AccountService.getViewTransactionLogDetailApi(requestData, config)
            .success(function (responseData, status, headers, config) {
                console.log(responseData.data);
                $scope.transactionLogs = responseData.data;
                 if ($scope.transactionLogs.length) {
                    $scope.transactionLogs[0].isOpen = true;
                   }
                $rootScope.loading = false;
            }).error(function (responseData, status) {
                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, responseData.statusCode, responseData.message);
            });
    };

$scope.getTotalDebit = function (entries) {
    var total = 0;
    angular.forEach(entries, function (e) {
        if (e.debit) {
            total += Number(e.debit);
        }
    });
    return total;
};

$scope.getTotalCredit = function (entries) {
    var total = 0;
    angular.forEach(entries, function (e) {
        if (e.credit) {
            total += Number(e.credit);
        }
    });
    return total;
};






$scope.ExportToDayBookExcel = async function (data  ) {

    console.log( $rootScope.orgName );
    console.log("Data",data  );


    try {
        const columns = [
            { header: "Transaction Number", key: "transactionNumber" },
            { header: "transactionDate", key: "transactionDate" },
            { header: "creatorName", key: "creatorName" },
            { header: "Reference Number", key: "refNumber" },
            { header: "Particular", key: "displayNote" },
            { header: "Type", key: "transactionType" },
            { header: "Debit Amt", key: "debitAmt" },
            { header: "Credit Amt", key: "creditAmt" },
            { header: "amount", key: "amount" },

        ];

        // Validate
        if (!data || !data.length) {
            alert("No data available!");
            return;
        }
    const ExportedExcelName = `DayBook Statement` ;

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
const totalKeys = ["debitAmt", "creditAmt", "amount"];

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








$scope.ExportToLedgerStatementExcel = async function (data  ) {

    console.log( $rootScope.orgName );
    console.log("Data",data  );


    try {
        const columns = [
            { header: "Transaction Number", key: "transactionNumber" },
            { header: "transactionDate", key: "transactionDate" },
            { header: "Type", key: "transactionType" },
            { header: "ledgerName", key: "ledgerName" },
            { header: "Reference Number", key: "refNumber" },
            { header: "creatorName", key: "creatorName" },
            { header: "Debit Amt", key: "debitAmt" },
            { header: "Credit Amt", key: "creditAmt" },
            { header: "balance", key: "balance" },

        ];

        // Validate
        if (!data || !data.length) {
            alert("No data available!");
            return;
        }
    const ExportedExcelName = `Ledger Statement` ;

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


});