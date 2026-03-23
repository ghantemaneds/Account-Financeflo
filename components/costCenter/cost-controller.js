var app = angular.module("cost-controller", []);

app.controller('CostController', function ($rootScope, $scope, $location, $http, CostService,ProfitLossService, ArrayService,AccountService, $base64, $uibModal, $cookies, $window, $filter, uiGridConstants) {


    // $scope.fyName = { selected: { fyName: 'FY 22-23' } };

    $scope.closeModal = function () {
        $scope.modalInstance.close('cancelModal');
    };

    $scope.dateRange = moment().range(
	moment().startOf("year").add(-1, "year").add(+3, "month").startOf("month"),
	moment().endOf("year").add(-9, "month").endOf("month")
)
    $scope.getCostCenterIncVsExpReport = function () {
        $location.path('components/costCenter/views/costCenterReport');
    };

    $scope.getCostCenterAssetVsLiabilityReport = function () {
        $location.path('components/costCenter/views/costCenterAssetVsLiability');
    };

    $scope.getCCCashFlowReport = function () {
        $location.path('components/costCenter/views/CCCashFlowReport');
    };

    $scope.getCCCategoryIncVsExpReport = function () {
        $location.path('components/costCenter/views/CCCategoryReport');
    };

    $scope.getCCCategoryAssetVsLiabilityReport = function () {
        $location.path('components/costCenter/views/CCCategoryAssetVsLiability');
    };




$scope.AdvanceSearchList = [
        { id: 1, SearchBy: 'Standard Report' },
        { id: 3, SearchBy: 'T Format Report' },
    ]

    $scope.SearchBy = { selected: null }




   

    //---------------------- Cost List --------------------------//
    $rootScope.costCenterList = {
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
            { name: 'projectId', field: 'projectID', headerCellClass: 'text-center',visible:false },
            { name: 'referenceId', field: 'referenceID', headerCellClass: 'text-center',visible:false },
            { name: 'Name', field: 'projectName', headerCellClass: 'text-center' },
            { name: 'Acroynyms', field: 'projectAcronyms', headerCellClass: 'text-center' },
            { name: 'Description', field: 'description', headerCellClass: 'text-center' },
            {
                name: 'type', field: 'type',
                cellTemplate: '<div class="ui-grid-cell-contents" ><span ng-if="row.entity.type ==\'CC\'">Cost Center</span>' +
                    '<span ng-if="row.entity.type ==\'PC\'">Profit Center</span>' +
                    '<span ng-if="row.entity.type ==\'LC\'">Location Center</span>' +
                    '<span ng-if="row.entity.type ==\'PR\'">Project Center</span></div>'
            },
            { name: 'Status', field:'isDeleted',
            cellTemplate:'<div ng-if="row.entity.isDeleted == 0" class="ui-grid-cell-contents" style="overflow:visible;text-align:center;color:green;text:bold;">Active</div><div ng-if="row.entity.isDeleted == 1" class="ui-grid-cell-contents" style="overflow: visible;text-align:center;color:red">Inactive</div>', width: '80' },
            //{ name: 'SLA', field: '', width:'80', enableFiltering: false, headerCellClass: 'text-center'},
            // { field: '    ', name: '   ', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center"><button type="button"  class="btn btn-xs btn-default"  ng-click="grid.appScope.getViewTransactionScreen(row)" uib-tooltip="View" tooltip-append-to-body="true" tooltip-placement="bottom"><i class="fa fa-eye"></i></button></div>', width: 34, enableFiltering: false, enableSorting: false, enableColumnMenus: false, enableHiding: false },
            { field: ' ', name: '', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center"><button type="button"  class="btn btn-xs btn-default"  ng-click="grid.appScope.getUpdateCostCenterModal(row)" uib-tooltip="Update" tooltip-append-to-body="true" tooltip-placement="bottom"><i class="fa fa-edit"></i></button></div>', width: 34, enableFiltering: false, enableSorting: false, enableColumnMenus: false, enableHiding: false },
            { field: '  ', name: ' ', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center"><button type="button"  class="btn btn-xs btn-default"  ng-click="grid.appScope.deleteCostCenterModal(row)"  uib-tooltip="Delete" tooltip-append-to-body="true" tooltip-placement="bottom"><i class="fa fa-trash-alt" ></i></button></div>', width: 34, enableFiltering: false, enableSorting: false, enableColumnMenus: true, enableHiding: false }

        ]
    };


    $scope.CCtypeList = [
        { type: 'CC', label: 'Cost Center' },
        { type: 'PC', label: 'Profit Center' },
        { type: 'LC', label: 'Location Center' },
        { type: 'PR', label: 'Project Center' }
    ];

    $scope.type = { selected: null };
    //----------------------------- Add Cost Center Modal ---------------------------//
    $scope.getAddCostCenterModal = function () {
        $scope.addProject = {};
        $scope.modalInstance = $uibModal.open({
            size: 'lg',
            backdrop: 'static',
            templateUrl: 'components/costCenter/views/addCostCenter.html',
            scope: $scope
        });
    };


    //---------------------- Add createCost --------------------------------//
    $scope.createCost = function (addProject, type) {
        console.log(addProject, type);
        $scope.loaderMessage = 'Creating Project....';
        $scope.promise = null;
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var projectVo = {
            "type": type,
            "projectCost": "0.00",
            "projectName": addProject.projectName,
            "projectAcronyms": addProject.projectAcronyms,
            "description": addProject.description,
            "referenceID": addProject.referenceID,
            "orgID": $rootScope.orgID,
            // "createdBy": "7725",
            // "updatedBy": "7725"
        };
        console.log(projectVo);
        var requestData = projectVo;
        $scope.promise = CostService.createCostApi(requestData, $rootScope.requestHeaders)
            .success(function (responseData, status, headers, config) {
                $scope.closeModal();
                $rootScope.resultModal('1', 'Success', responseData.message, '', true, false);
                 $rootScope.getProjectTagList();
                $scope.getAllCostCenterList();
                $rootScope.loading = false;
            }).error(function (data, status) {
                $rootScope.loading = false;
                $rootScope.resultModal('2', 'Error', data.message, '', true, false);
            });
    };


    //----------------------------- Update Cost Center Modal ---------------------------//
    $scope.getUpdateCostCenterModal = function (row) {
        console.log(row);
        $scope.updateProject = {};
        $scope.updateProject.projectName = row.entity.projectName;
        $scope.updateProject.projectAcronyms = row.entity.projectAcronyms;
        $scope.updateProject.description = row.entity.description;
        $scope.updateProject.projectID = row.entity.projectID;
        $scope.updateProject.referenceID = row.entity.referenceID;
        $scope.updateProject.type = row.entity.type;
        $scope.updateProject.isDeleted = row.entity.isDeleted;
        $scope.modalInstance = $uibModal.open({
            size: 'lg',
            backdrop: 'static',
            templateUrl: 'components/costCenter/views/updateCostCenter.html',
            scope: $scope
        });
    };


    //---------------------- updateCost --------------------------------//
    $scope.updateCost = function (updateProject) {
        console.log(updateProject);
        $scope.loaderMessage = 'Updating Project....';
        $scope.promise = null;
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var projectVo = {
            "projectID": $scope.updateProject.projectID,
            "type": $scope.updateProject.type,
            "projectCost": "0.00",
            "projectName": updateProject.projectName,
            "projectAcronyms": updateProject.projectAcronyms,
            "referenceID": updateProject.referenceID,
            "description": updateProject.description,
            "isDeleted":updateProject.isDeleted ,
            "orgID": $rootScope.orgID,

            // "createdBy": "7725",
            // "updatedBy": "7725"
        };
        console.log(projectVo)
        var requestData = projectVo;
        $scope.promise = CostService.updateCostApi(requestData, $rootScope.requestHeaders)
            .success(function (responseData, status, headers, config) {
                $scope.closeModal();
                $rootScope.resultModal('1', 'Success', responseData.message, '', true, false);
                 $rootScope.getProjectTagList();
                $scope.getAllCostCenterList();
                $rootScope.loading = false;
            }).error(function (data, status) {
                $rootScope.loading = false;
                $rootScope.resultModal('2', 'Error', data.message, '', true, false);
            });
    };


    $scope.deleteProject = {};
    //----------------------------- deleteCostCenterModal ---------------------------//
    $scope.deleteCostCenterModal = function (row) {
        console.log(row);
        // $scope.deleteProject.projectName = row.entity.projectName;
        // $scope.deleteProject.projectAcronyms = row.entity.projectAcronyms;
        // $scope.deleteProject.description = row.entity.description;
        $scope.deleteProject.projectID = row.entity.projectID;
        // $scope.deleteProject.referenceID = row.entity.referenceID;
        // $scope.deleteProject.type = row.entity.type;
        $scope.modalInstance = $uibModal.open({
            size: 'lg',
            backdrop: 'static',
            templateUrl: 'components/costCenter/views/deleteCostCenter.html',
            scope: $scope
        });
    };


    $scope.closeDeleteModal = function () {
        $scope.modalInstance.close('cancelModal');
    };


    //---------------------- deleteCost --------------------------------//
    $scope.deleteCost = function (deleteProject) {
        console.log(deleteProject);
        $scope.loaderMessage = 'Deleting Project....';
        $scope.promise = null;
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var projectVo = {costCenterID: $scope.deleteProject.projectID};
        console.log(projectVo)
        var requestData = projectVo;
        $scope.promise = CostService.deleteCostApi(requestData, $rootScope.requestHeaders)
            .success(function (responseData, status, headers, config) {
                $scope.closeDeleteModal();
                $rootScope.resultModal('1', 'Success', responseData.message, '', true, false);
                 $rootScope.getProjectTagList();
                $scope.getAllCostCenterList();
                $rootScope.loading = false;
            }).error(function (data, status) {
                $rootScope.loading = false;
                $rootScope.resultModal('2', 'Error', data.message, '', true, false);
            });
    };



    //----------------------------------------Cost Center Category-------------------------------//


    //---------------------- Category List --------------------------//
    $rootScope.CategoryList = {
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
            { name: 'ID', field: 'projectCategoryID', width: 80, headerCellClass: 'text-center', visible: false },
            { name: 'Name', field: 'projectCategoryName', headerCellClass: 'text-center' },
            //{ name: 'Cost', field: '', headerCellClass: 'text-center', visible: false },
            { name: 'Description', field: 'description', headerCellClass: 'text-center' },
            { field: '    ', name: '   ', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center"><button type="button"  class="btn btn-xs btn-default"  ng-click="grid.appScope.getViewModal(row)" uib-tooltip="View" tooltip-append-to-body="true" tooltip-placement="bottom"><i class="fa fa-eye"></i></button></div>', width: 34, enableFiltering: false, enableSorting: false, enableColumnMenus: false, enableHiding: false },
            { field: ' ', name: '', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center"><button type="button"  class="btn btn-xs btn-default"  ng-click="grid.appScope.getUpdateCCCategoryModal(row)" uib-tooltip="Update" tooltip-append-to-body="true" tooltip-placement="bottom"><i class="fa fa-edit"></i></button></div>', width: 34, enableFiltering: false, enableSorting: false, enableColumnMenus: false, enableHiding: false },
            { field: '  ', name: ' ', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center"><button type="button"  class="btn btn-xs btn-default"  ng-click="grid.appScope.getDeleteCCCategoryModal(row)"  uib-tooltip="Delete" tooltip-append-to-body="true" tooltip-placement="bottom"><i class="fa fa-trash-alt" ></i></button></div>', width: 34, enableFiltering: false, enableSorting: false, enableColumnMenus: true, enableHiding: false }

        ]
    };


    //-----------------------------getCostCenterCategoryList---------------------------//
    $scope.getCostCenterCategoryList = function () {
        $scope.message = '';
        $scope.loaderMessage = 'Fetching Details....';
        $scope.promise = null;
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var requestData = {};

        $scope.promise = CostService.getCostCategoryApi(requestData, config)
            .success(function (responseData, status, headers, config) {
                console.log(responseData);
                $scope.CategoryReport = responseData.data;
                $scope.CategoryList.data = responseData.data;
                console.log($scope.CategoryList.data);
                $rootScope.loading = false;
            }).error(function (responseData, status) {
                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, responseData.statusCode, responseData.message);
            });
    };

    //----------------------------- getAddCCCategoryModal ---------------------------//
    $scope.getAddCCCategoryModal = function () {
        $scope.modalInstance = $uibModal.open({
            size: 'lg',
            backdrop: 'static',
            templateUrl: 'components/costCenter/views/addCCCategory.html',
            scope: $scope
        });
    };

    //---------------------- Add createCostCategory --------------------------------//
    $scope.createCostCategory = function (addCategory) {
        console.log(addCategory);
        $scope.loaderMessage = 'Creating Project....';
        $scope.promise = null;
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var requestData = {
            "groupName": addCategory.groupName,
            "description": addCategory.description,
            "orgID": $rootScope.orgID,
        };
        console.log(requestData)
        $scope.promise = CostService.createCostCategoryApi(requestData, $rootScope.requestHeaders)
            .success(function (responseData, status, headers, config) {
                $scope.closeModal();
                $rootScope.resultModal('1', 'Success', responseData.message, '', true, false);
                $scope.getCostCenterCategoryList();
                $rootScope.loading = false;
            }).error(function (data, status) {
                $rootScope.loading = false;
                $rootScope.resultModal('2', 'Error', data.message, '', true, false);
            });
    };


    //----------------------------- getUpdateCCCategoryModal ---------------------------//
    $scope.getUpdateCCCategoryModal = function (row) {
        console.log(row);
        $scope.updateCategory = {};
        $scope.groupID = row.entity.projectCategoryID;
        $scope.updateCategory.groupName = row.entity.projectCategoryName;
        $scope.updateCategory.description = row.entity.description;

        $scope.modalInstance = $uibModal.open({
            size: 'lg',
            backdrop: 'static',
            templateUrl: 'components/costCenter/views/updateCCCategory.html',
            scope: $scope
        });
    };


    //---------------------- updateCostCategory  --------------------------------//
    $scope.updateCostCategory = function (updateCategory) {
        console.log(updateCategory);
        $scope.loaderMessage = 'Creating Project....';
        $scope.promise = null;
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var requestData = {
            "groupID": $scope.groupID,
            "groupName": updateCategory.groupName,
            "description": updateCategory.description,
            "orgID": $rootScope.orgID,
        };
        console.log(requestData)
        $scope.promise = CostService.updateCostCategoryApi(requestData, $rootScope.requestHeaders)
            .success(function (responseData, status, headers, config) {
                $scope.closeModal();
                $rootScope.resultModal('1', 'Success', responseData.message, '', true, false);
                $scope.getCostCenterCategoryList();
                $rootScope.loading = false;
            }).error(function (data, status) {
                $rootScope.loading = false;
                $rootScope.resultModal('2', 'Error', data.message, '', true, false);
            });
    };


    //----------------------------- getDeleteCCCategoryModal ---------------------------//
    $scope.getDeleteCCCategoryModal = function (row) {
        console.log(row);
        $scope.groupID = row.entity.projectCategoryID;
        $scope.groupName = row.entity.projectCategoryName;
        $scope.modalInstance = $uibModal.open({
            size: 'lg',
            backdrop: 'static',
            templateUrl: 'components/costCenter/views/DeleteCCCategory.html',
            scope: $scope
        });
    };

    //---------------------- deleteCostCategory  --------------------------------//
    $scope.deleteCostCategory = function () {
        $scope.loaderMessage = 'Deleting Category....';
        $scope.promise = null;
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var requestData = { groupID: $scope.groupID };
        console.log(requestData)
        $scope.promise = CostService.deleteCostCategoryApi(requestData, $rootScope.requestHeaders)
            .success(function (responseData, status, headers, config) {
                $scope.closeDeleteModal();
                $rootScope.resultModal('1', 'Success', responseData.message, '', true, false);
                $scope.getCostCenterCategoryList();
                $rootScope.loading = false;
            }).error(function (data, status) {
                $rootScope.loading = false;
                $rootScope.resultModal('2', 'Error', data.message, '', true, false);
            });
    };


    //---------------------- Category List --------------------------//
    $rootScope.viewCategoryListbyId = {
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

            { name: 'Name', field: 'projectName', enableFiltering: false },
            //{ name: 'Acroynyms', field: 'projectAcronyms', headerCellClass: 'text-center',visible: false },
            //{ name: 'Cost', field: '', headerCellClass: 'text-center', visible: false },
            { name: 'Description', field: 'description', enableFiltering: false },
            //{ field: '    ', name: '   ', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center"><button type="button"  class="btn btn-xs btn-default"  ng-click="grid.appScope.getViewModal(row)" uib-tooltip="View" tooltip-append-to-body="true" tooltip-placement="bottom"><i class="fa fa-eye"></i></button></div>', width: 34, enableFiltering: false, enableSorting: false, enableColumnMenus: false, enableHiding: false },
            //{ field: ' ', name: '', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center"><button type="button"  class="btn btn-xs btn-default"  ng-click="grid.appScope.getUpdateCostCenterModal(row)" uib-tooltip="Update" tooltip-append-to-body="true" tooltip-placement="bottom"><i class="fa fa-edit"></i></button></div>', width: 34, enableFiltering: false, enableSorting: false, enableColumnMenus: false, enableHiding: false },
            { field: '  ', name: ' ', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center"><button type="button"  class="btn btn-xs btn-default"  ng-click="grid.appScope.removeCCFromCategoryModal(row)"  uib-tooltip="Delete" tooltip-append-to-body="true" tooltip-placement="bottom"><i class="fa fa-trash-alt" ></i></button></div>', width: 34, enableFiltering: false, enableSorting: false, enableColumnMenus: true, enableHiding: false }

        ]
    };



    //----------------------------- view Modal ---------------------------//
    $scope.getViewModal = function (row) {
        console.log(row);
        $scope.costCenterCategoryID = row.entity.projectCategoryID;
        $scope.projectCategoryName = row.entity.projectCategoryName;
        // $rootScope.getProjectTagList();
        $scope.getAllCostCenterList();
        $scope.getViewListbyCategory();
        $scope.ViewmodalInstance = $uibModal.open({
            size: 'lg',
            backdrop: 'static',
            templateUrl: 'components/costCenter/views/viewListCCbyCategory.html',
            scope: $scope
        });
    };

    $scope.ledgerTag = { selected: null };

    $scope.closeViewModal = function () {
        $scope.ViewmodalInstance.close('cancelModal');
    };


    //-----------------------------get view---------------------------//
    $scope.getViewListbyCategory = function () {
        $scope.viewCategoryListbyId.data = [];
        $scope.message = '';
        $scope.loaderMessage = 'Fetching Details....';
        $scope.promise = null;
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var requestData = { costCenterCategoryID: $scope.costCenterCategoryID };
        console.log(requestData)
        $scope.promise = CostService.getViewListbyCategoryApi(requestData, config)
            .success(function (responseData, status, headers, config) {
                console.log(responseData);

                $scope.viewCategoryListbyId.data = responseData.data;
                console.log($scope.viewCategoryListbyId.data);

                $rootScope.loading = false;
            }).error(function (responseData, status) {
                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, responseData.statusCode, responseData.message);
            });
    };


    //---------------------- LinkCostCategoryApi --------------------------------//
    $scope.LinkCostCategory = function (projectID) {
        //console.log();
        $scope.loaderMessage = 'Creating Project....';
        $scope.promise = null;
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var requestData = {
            "costCenterGroupID": $scope.costCenterCategoryID,
            "costCenterID": projectID,
            "orgID": $rootScope.orgID,
        };
        console.log(requestData)
        $scope.promise = CostService.LinkCostCategoryApi(requestData, $rootScope.requestHeaders)
            .success(function (responseData, status, headers, config) {
                //$scope.closeModal();
                $rootScope.resultModal('1', 'Success', responseData.message, '', true, false);
                $scope.getViewListbyCategory($scope.costCenterCategoryID);
                $rootScope.loading = false;
            }).error(function (data, status) {
                $rootScope.loading = false;
                $rootScope.resultModal('2', 'Error', data.message, '', true, false);
            });
    };



    //----------------------------- remove Cost Center From Category Modal ---------------------------//

    $scope.removeCCFromCategoryModal = function (row) {
        console.log(row);
        $scope.projectName = row.entity.projectName;
        $scope.projectID = row.entity.projectID;

        $scope.modalInstance = $uibModal.open({
            size: 'lg',
            backdrop: 'static',
            templateUrl: 'components/costCenter/views/removeCCFromCategory.html',
            scope: $scope
        });
    };


    //---------------------- removeCCFromCategory --------------------------------//
    $scope.removeCCFromCategory = function () {
        //console.log();
        $scope.loaderMessage = 'Removing Cost Center From Category....';
        $scope.promise = null;
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var requestData = {
            "costCenterGroupID": $scope.costCenterCategoryID,
            "costCenterID": $scope.projectID,
            "orgID": $rootScope.orgID,
        };
        console.log(requestData)
        $scope.promise = CostService.removeCCFromCategoryApi(requestData, $rootScope.requestHeaders)
            .success(function (responseData, status, headers, config) {
                //$scope.closeModal();
                $scope.closeDeleteModal();
                $rootScope.resultModal('1', 'Success', responseData.message, '', true, false);
                $scope.getViewListbyCategory($scope.costCenterCategoryID);
                $rootScope.loading = false;
            }).error(function (data, status) {
                $rootScope.loading = false;
                $rootScope.resultModal('2', 'Error', data.message, '', true, false);
            });
    };






    //--------------------------------------Report of Cost Center/Category -------------------------------------//


    //---------------------- ViewledgerDetailList --------------------------//
    $scope.ViewledgerDetailList = {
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
            { name: 'tx_number', field: 'tx_number', width: '50', visible: false, enableFiltering: false },
            { name: 'tx_id', field: 'tx_id', width: 50, enableFiltering: false, headerCellClass: 'text-center', visible: false },
            { name: 'Date', field: 'tx_date', width: 100, enableFiltering: false, cellFilter: 'date:"dd-MMM-yy"', headerCellClass: 'text-center' },
            { name: 'ledger_name', field: 'ledger_name', visible: false },
            { name: 'notes', field: 'description', enableFiltering: false },
            { name: 'tx_type', field: 'tx_type', width: 100, visible: false },
            { name: 'tx_le_tags', field: 'tx_le_tags', visible: false },
            {
                name: 'amount', field: 'amount', width: 120, enableFiltering: false, headerCellClass: 'text-center',
                cellTemplate: '<div class="ui-grid-cell-contents" style="text-align:center"><span >{{row.entity.amount}}</span></div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:center">{{grid.appScope.currencyValue}} {{col.getAggregationValue()| number:2}}</div>',
            }
        ]
    };



 //----------------------------- getLedgerDetailsScreen ---------------------------//
    $scope.getViewReportTagWiseScreen = function (row) {
        console.log(row);

        if(row.entity ==null || row.entity == undefined){
            $scope.ledgerID = row.ledgerID;
            $scope.ledgerName = row.ledgerName;
            $scope.fromDate = $scope.dateRange.start.format("YYYY-MM-DD");
            $scope.toDate = $scope.dateRange.end.format("YYYY-MM-DD");
            //$scope.fromDate = $rootScope.DateRangeFromDate;
           // $scope.toDate =  $rootScope.DateRangeToDate;

        }else{

            $scope.ledgerID = row.entity.ledgerID;
            $scope.ledgerName = row.entity.ledgerName;
            $scope.fromDate = $scope.dateRange.start.format("YYYY-MM-DD");
            $scope.toDate = $scope.dateRange.end.format("YYYY-MM-DD");
           // $scope.fromDate = $rootScope.DateRangeFromDate;
           // $scope.toDate =  $rootScope.DateRangeToDate;

        }
       

        // $scope.fromDate = $scope.dateRange.start.format("YYYY-MM-DD");
        // $scope.toDate = $scope.dateRange.end.format("YYYY-MM-DD");
        // $scope.ledger = { selected: { 'strAccountHeadName': row.entity.ledgerName } }
        $scope.ViewmodalInstance = $uibModal.open({
            size: 'lg',
            backdrop: 'static',
            templateUrl: 'components/costCenter/views/viewTagTransaction.html',
            scope: $scope
        });
    };
    //-----------------------------getViewReportTagWise---------------------------//
    //$scope.ledger = { selected: null };
    $scope.getViewReportTagWise = function () {
        $scope.message = '';
        $scope.loaderMessage = 'Fetching Details....';
        $scope.promise = null;
	$scope.ViewledgerDetailList.data = [];
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var requestData = {
            "fromDate": $scope.fromDate,
            "toDate": $scope.toDate,
            "projectAcronyms": $scope.finalTags,
            "orgID": $rootScope.orgID,
            "ledgerID": $scope.ledgerID
        };
        console.log(requestData)
        $scope.promise = CostService.getViewReportTagWiseApi(requestData, config)
            .success(function (responseData, status, headers, config) {
                console.log(responseData);
                $scope.ViewledgerDetailList.data = responseData.data;
                console.log($scope.ViewledgerDetailList.data);
                $rootScope.loading = false;
            }).error(function (responseData, status) {
                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, responseData.statusCode, responseData.message);
            });
    };


    //---------------------- Cost Center Report --------------------------//

    //Project Summary  report	
    $scope.IncomeExpenseList = {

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


        rowTemplate: rowTreeTemplate(),

        onRegisterApi: function (gridApi) {
            $scope.gridApi = gridApi;
            $scope.gridApi.grid.registerDataChangeCallback(function () {
                $scope.gridApi.treeBase.expandAllRows();
            });
        },


        columnDefs: [
            { name: 'categoryID', field: 'categoryID', enableColumnMenu: false, visible: false, enableHiding: false },
            { name: 'Item', field: 'categoryName', enableColumnMenu: false, enableHiding: false },
            { name: 'treeLevel', field: '$$treeLevel', enableColumnMenu: false, enableHiding: false, visible: false },
            { name: '', field: 'actualAmount', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><span ng-if="row.entity.$$treeLevel == 0 || row.entity.categoryName == \'TOTAL\' || row.entity.categoryName==\'Net Loss before tax\' || row.entity.categoryName==\'Net Profit before tax\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>', footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right"><span ng-if="grid.appScope.grandTotal1>0" style="color:green">  {{grid.appScope.grandTotal1| number:2}}</span><span ng-if="grid.appScope.grandTotal1<0" style="color:red">  {{grid.appScope.grandTotal1| number:2}}</span></div>' },
            { name: 'Amount', field: 'actualAmount', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.$$treeLevel != 0"  ng-click="grid.appScope.getViewReportTagWiseScreen(row)"  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a></div>' },
            { name: 'groupID', field: 'groupID', enableColumnMenu: false, visible: false, enableHiding: false },
        ]

    };

    function rowTreeTemplate() {

        return '<div  ng-class="{ \'text-info text-bold\': grid.appScope.rowLevel( row ), \'text-success text-bold\': grid.appScope.rowFormatter1(row)}">' +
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


    $scope.AssetLiabilityList = {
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


        rowTemplate: rowTreeTemplate(),

        onRegisterApi: function (gridApi) {
            $scope.gridApi = gridApi;
            $scope.gridApi.grid.registerDataChangeCallback(function () {
                $scope.gridApi.treeBase.expandAllRows();
            });
        },

        columnDefs: [
            { name: 'categoryID', field: 'categoryID', enableColumnMenu: false, visible: false, enableHiding: false },
            { name: 'Item', field: 'categoryName', enableColumnMenu: false, enableHiding: false },
            { name: 'treeLevel', field: '$$treeLevel', enableColumnMenu: false, enableHiding: false, visible: false },
            { name: '', field: 'actualAmount', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><span ng-if="row.entity.$$treeLevel == 0 || row.entity.categoryName == \'TOTAL\' || row.entity.categoryName==\'Net Loss before tax\' || row.entity.categoryName==\'Net Profit before tax\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>', footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right"><span ng-if="grid.appScope.grandTotal1>0" style="color:green">  {{grid.appScope.grandTotal1| number:2}}</span><span ng-if="grid.appScope.grandTotal1<0" style="color:red">  {{grid.appScope.grandTotal1| number:2}}</span></div>' },
            { name: 'Amount', field: 'actualAmount', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.$$treeLevel != 0"  ng-click="grid.appScope.getViewReportTagWiseScreen(row)"  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a></div>' },
            { name: 'groupID', field: 'groupID', enableColumnMenu: false, visible: false, enableHiding: false },
        ]
    };

    $scope.initCostCenter = function () {
        $scope.SearchBy = { selected: { id: 3, SearchBy: 'T Format Report' } }

        $scope.projectTag = { selected: null };
        $scope.getAllCostCenterList();
    };


    $scope.removeSelectedGroup = function () {
        $scope.IncomeExpenseList.data = [];
        $scope.AssetLiabilityList.data = [];
    };

    //-----------------------------getprojectDetailsTagWise---------------------------//
    $scope.getProjectDetailsTagWise = function (fromDate, toDate) {
        $scope.message = '';
        $scope.IncomeExpenseList.data = [];     
        $rootScope.grandTotal1 = 0;

        var fromDate = fromDate.format("YYYY-MM-DD");
        var toDate = toDate.format("YYYY-MM-DD");
	
	$rootScope.DateRangeFromDate = fromDate.format("YYYY-MM-DD");
        $rootScope.DateRangeToDate = toDate.format("YYYY-MM-DD");

        if ($scope.projectTag.selected == null || $scope.projectTag.selected == "") {
            $scope.IncomeExpenseList.data = [];
            $rootScope.resultModal('3', 'Information', 'Please select report groups ', '', true, false);
        } else {
            var ledgerTags = ArrayService.createProjectTagStringByArray($scope.projectTag.selected);
            var comments = ledgerTags.replace('#', "");
            $scope.finalTags = comments.replace(new RegExp('#', 'g'), ",");

            $scope.loaderMessage = 'Fetching Details....';
            $scope.promise = null;
            var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };

            var requestData = {
                "fromDate": fromDate,
                "toDate": toDate,
                "projectAcronyms": $scope.finalTags,
                "orgID": $rootScope.orgID,
            };

            console.log(requestData);
            $scope.promise = CostService.getProjectDetailsTagWiseApi(requestData, config)
                .success(function (data, status, headers, config) {
                    console.log(data);

                    if (data.objectList.length != 0) {
                        $scope.incExp = [];
                        $scope.income = [];
                        $scope.expense = [];
                        var totalIncome = 0;
                        var totalExpense = 0;

                        $scope.grandTotal1 = data.actualAmount;
                        totalIncome = data.incomeTotal;
                        totalExpense = data.expenseTotal;

                        var obj1 = [], obj2 = [], obj3 = [], obj4 = [], obj5 = [], obj6 = [], obj7 = [], obj8 = [], obj9 = [], obj10 = [];
                        obj1.categoryName = 'INCOME';
                        obj1.groupID = '0';
                        obj1.actualAmount = null;
                        obj1.$$treeLevel = 0;
                        $scope.incExp.push(obj1);
                        var incList = $scope.incExp;

                        var childArray = data.objectList;
                        var currentLevel = 0;

                        angular.forEach(childArray, function (childNode) {
                            if ((childNode.rootID == '1') && (parseFloat(childNode.actualAmount) != 0)) {
                                console.log('bankCashFilter ' + childNode.groupName);
                                childNode.$$treeLevel = currentLevel;
                                childNode.categoryName = childNode.groupName;
                                if (childNode.objectList != null) {
                                    $scope.income.push(childNode);
                                    //console.log('categoryName: '+childNode.categoryName)
                                    angular.forEach(childNode.objectList, function (childNode) {
                                        childNode.categoryName = childNode.ledgerName;
                                        $scope.income.push(childNode);
                                    });
                                }
                            } else if ((childNode.rootID == '2') && (parseFloat(childNode.actualAmount) != 0)) {
                                childNode.$$treeLevel = currentLevel;
                                childNode.categoryName = childNode.groupName;
                                if (childNode.objectList != null) {
                                    $scope.expense.push(childNode);
                                    //console.log('categoryName: '+childNode.categoryName)
                                    angular.forEach(childNode.objectList, function (childNode) {
                                        childNode.categoryName = childNode.ledgerName;
                                        $scope.expense.push(childNode);
                                    });
                                }
                            }
                        });

                        var newList = incList.concat($scope.income);
                        $scope.incExp = newList;

                        obj2.categoryName = 'TOTAL';
                        obj2.categoryID = '0';
                        obj2.actualAmount = totalIncome;
                        obj2.$$treeLevel = 0;
                        $scope.incExp.push(obj2);

                        obj3.categoryName = 'EXPENSE';
                        obj3.actualAmount = null;
                        obj3.categoryID = '0';
                        obj3.$$treeLevel = 0;
                        $scope.incExp.push(obj3);
                        var expList = $scope.incExp;

                        var newList = expList.concat($scope.expense);
                        $scope.incExp = newList;

                        obj4.categoryName = 'TOTAL';
                        obj4.categoryID = '0';
                        obj4.actualAmount = totalExpense;
                        obj4.$$treeLevel = 0;
                        $scope.incExp.push(obj4);

                        obj9.categoryName = 'Net Amount';
                        obj9.categoryID = '0';
                        obj9.actualAmount = obj4.actualAmount - obj2.actualAmount;
                        obj9.$$treeLevel = 0;
                        if (obj9.actualAmount > 0) {
                            //obj5.icon='fa fa-caret-up';
                            //obj9.color = 'color:green;';
                            obj5.color = 'color:green;';
                        } else {
                            //  obj5.icon='fa fa-caret-down';
                            obj9.color = 'color:red;';
                        }
                        $scope.incExp.push(obj9);

                        $scope.IncomeExpenseList.data = $scope.incExp;
                      
                    } else {
                        $rootScope.resultModal('3', 'Information', 'No records found ', '', true, false);
                    }
                }).error(function (data, status) {
                    $rootScope.loading = false;
                    $rootScope.errorResponseHandler(status, data.statusCode, data.message);
                });
        }
    };



    //-----------------------------getTagWiseAssetVsLiability---------------------------//
    $scope.getTagWiseAssetVsLiability = function (fromDate, toDate) {
        //$scope.Tab = { selectedIndex: 1 };
        $scope.message = '';
        $scope.AssetLiabilityList.data = [];
        $rootScope.grandTotal1 = 0;

        var fromDate = fromDate.format("YYYY-MM-DD");
        var toDate = toDate.format("YYYY-MM-DD");

        if ($scope.projectTag.selected == null || $scope.projectTag.selected == "") {
            $scope.AssetLiabilityList.data = [];
            $rootScope.resultModal('3', 'Information', 'Please select report groups ', '', true, false);
        } else {
            //$scope.project=row.entity;
            var ledgerTags = ArrayService.createProjectTagStringByArray($scope.projectTag.selected);
            var comments = ledgerTags.replace('#', "");
            $scope.finalTags = comments.replace(new RegExp('#', 'g'), ",");

            $scope.loaderMessage = 'Fetching Details....';
            $scope.promise = null;
            var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };

            var requestData = {
                "fromDate": fromDate,
                "toDate": toDate,
                "projectAcronyms": $scope.finalTags,
                "orgID": $rootScope.orgID,
            };

            console.log(requestData);
            $scope.promise = CostService.getTagWiseAssetVsLiabilityApi(requestData, config)
                .success(function (data, status, headers, config) {
                    console.log(data);
                    if (data.objectList.length != 0) {
                        $scope.assetLiability = [];
                        $scope.asset = [];
                        $scope.liability = [];
                        var totalAsset = 0;
                        var totalLiablity = 0;

                        $scope.grandTotal1 = data.actualAmount;
                        totalAsset = data.assetsTotal;
                        totalLiablity = data.liabilityTotal;

                        var obj1 = [], obj2 = [], obj3 = [], obj4 = [], obj5 = [], obj6 = [], obj7 = [], obj8 = [], obj9 = [], obj10 = [];

                        var childArray = data.objectList;
                        var currentLevel = 0;

                        angular.forEach(childArray, function (childNode) {

                            if ((childNode.rootID == '3') && (parseFloat(childNode.actualAmount) != 0)) {
                                childNode.$$treeLevel = currentLevel;
                                childNode.categoryName = childNode.groupName;
                                // totalExpense=(parseFloat(totalExpense)+parseFloat(childNode.actualAmount)).toFixed(2)		  
                                if (childNode.objectList != null) {
                                    $scope.asset.push(childNode);
                                    //console.log('categoryName: '+childNode.categoryName)
                                    angular.forEach(childNode.objectList, function (childNode) {
                                        childNode.categoryName = childNode.ledgerName;
                                        $scope.asset.push(childNode);
                                    });
                                }
                            } else if ((childNode.rootID == '4') && (parseFloat(childNode.actualAmount) != 0)) {
                                childNode.$$treeLevel = currentLevel;
                                childNode.categoryName = childNode.groupName;
                                // totalExpense=(parseFloat(totalExpense)+parseFloat(childNode.actualAmount)).toFixed(2)		  
                                if (childNode.objectList != null) {
                                    $scope.liability.push(childNode);
                                    //console.log('categoryName: '+childNode.categoryName)
                                    angular.forEach(childNode.objectList, function (childNode) {
                                        childNode.categoryName = childNode.ledgerName;
                                        $scope.liability.push(childNode);
                                    });
                                }
                            }
                        });


                        //Asset vs liability 
                        obj5.categoryName = 'ASSETS';
                        obj5.actualAmount = null;
                        obj5.categoryID = '0';
                        obj5.$$treeLevel = 0;
                        $scope.assetLiability.push(obj5);
                        var expList = $scope.assetLiability;

                        var newList = expList.concat($scope.asset);
                        $scope.assetLiability = newList;

                        obj7.categoryName = 'TOTAL';
                        obj7.categoryID = '0';
                        obj7.actualAmount = totalAsset;
                        obj7.$$treeLevel = 0;
                        $scope.assetLiability.push(obj7);

                        obj6.categoryName = 'LIABILITIES';
                        obj6.actualAmount = null;
                        obj6.categoryID = '0';
                        obj6.$$treeLevel = 0;
                        $scope.assetLiability.push(obj6);
                        var expList = $scope.assetLiability;

                        var newList = expList.concat($scope.liability);
                        $scope.assetLiability = newList;

                        obj8.categoryName = 'TOTAL';
                        obj8.categoryID = '0';
                        obj8.actualAmount = totalLiablity;
                        obj8.$$treeLevel = 0;
                        $scope.assetLiability.push(obj8);

                        $scope.AssetLiabilityList.data = $scope.assetLiability;
                       
                    } else {
                        $rootScope.resultModal('3', 'Information', 'No records found ', '', true, false);
                    }
                }).error(function (data, status) {
                    $rootScope.loading = false;
                    $rootScope.errorResponseHandler(status, data.statusCode, data.message);
                });
        }
    };




    //---------------------Cost Center Category Report------------------------------------//


    $scope.IncomeExpenseCategoryWiseList = {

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


        rowTemplate: rowTreeTemplate(),

        onRegisterApi: function (gridApi) {
            $scope.gridApi = gridApi;
            $scope.gridApi.grid.registerDataChangeCallback(function () {
                $scope.gridApi.treeBase.expandAllRows();
            });

        },

        columnDefs: [
            { name: 'categoryID', field: 'categoryID', enableColumnMenu: false, visible: false, enableHiding: false },
            { name: 'Item', field: 'categoryName', enableColumnMenu: false, enableHiding: false },
            { name: 'treeLevel', field: '$$treeLevel', enableColumnMenu: false, enableHiding: false, visible: false },
            { name: '', field: 'actualAmount', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><span ng-if="row.entity.$$treeLevel == 0 || row.entity.categoryName == \'TOTAL\' || row.entity.categoryName==\'Net Loss before tax\' || row.entity.categoryName==\'Net Profit before tax\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>', footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right"><span ng-if="grid.appScope.grandTotal1>0" style="color:green">  {{grid.appScope.grandTotal1| number:2}}</span><span ng-if="grid.appScope.grandTotal1<0" style="color:red">  {{grid.appScope.grandTotal1| number:2}}</span></div>' },
            { name: 'Amount', field: 'actualAmount', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.$$treeLevel != 0"  ng-click="grid.appScope.getViewReportCategoryWiseScreen(row)"  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a></div>' },
            { name: 'groupID', field: 'groupID', enableColumnMenu: false, visible: false, enableHiding: false },
        ]

    };


    $scope.AssetLiabilityCategoryWiseList = {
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


        rowTemplate: rowTreeTemplate(),

        onRegisterApi: function (gridApi) {
            $scope.gridApi = gridApi;
            $scope.gridApi.grid.registerDataChangeCallback(function () {
                $scope.gridApi.treeBase.expandAllRows();
            });

        },

        columnDefs: [
            { name: 'categoryID', field: 'categoryID', enableColumnMenu: false, visible: false, enableHiding: false },
            { name: 'Item', field: 'categoryName', enableColumnMenu: false, enableHiding: false },
            { name: 'treeLevel', field: '$$treeLevel', enableColumnMenu: false, enableHiding: false, visible: false },
            { name: '', field: 'actualAmount', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><span ng-if="row.entity.$$treeLevel == 0 || row.entity.categoryName == \'TOTAL\' || row.entity.categoryName==\'Net Loss before tax\' || row.entity.categoryName==\'Net Profit before tax\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>', footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right"><span ng-if="grid.appScope.grandTotal1>0" style="color:green">  {{grid.appScope.grandTotal1| number:2}}</span><span ng-if="grid.appScope.grandTotal1<0" style="color:red">  {{grid.appScope.grandTotal1| number:2}}</span></div>' },
            { name: 'Amount', field: 'actualAmount', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.$$treeLevel != 0"  ng-click="grid.appScope.getViewReportCategoryWiseScreen(row)"  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a></div>' },
            { name: 'groupID', field: 'groupID', enableColumnMenu: false, visible: false, enableHiding: false },
        ]
    };



    //----------------------------- getViewReportCategoryWiseScreen ---------------------------//
    $scope.getViewReportCategoryWiseScreen = function (row) {
        console.log(row);
        $scope.ledgerID = row.entity.ledgerID;
        $scope.ledgerName = row.entity.ledgerName;

        $scope.fromDate = $rootScope.DateRangeFromDate;
        $scope.toDate =  $rootScope.DateRangeToDate;

        console.log('selected Date cost center',$scope.dateRange.start);

        $scope.ViewmodalInstance = $uibModal.open({
            size: 'lg',
            backdrop: 'static',
            templateUrl: 'components/costCenter/views/ViewCategoryWiseReport.html',
            scope: $scope
        });
    };

    //-----------------------------getViewReportCategoryWise---------------------------//

    $scope.getViewReportCategoryWise = function () {
        $scope.message = '';
        $scope.loaderMessage = 'Fetching Details....';
        $scope.promise = null;
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var requestData = {
            "fromDate": $scope.fromDate,
            "toDate": $scope.toDate,
            "projectCategoryID": $scope.categoryID,
            "orgID": $rootScope.orgID,
            "ledgerID": $scope.ledgerID
        };
        console.log(requestData)
        $scope.promise = CostService.getViewReportCategoryWiseApi(requestData, config)
            .success(function (responseData, status, headers, config) {
                console.log(responseData);
                $scope.ViewledgerDetailList.data = responseData.data;
                console.log($scope.ViewledgerDetailList.data);
                $rootScope.loading = false;
            }).error(function (responseData, status) {
                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, responseData.statusCode, responseData.message);
            });
    };



    $scope.initCostCenterCategory = function () {
        $scope.CategoryTag = { selected: null };
        $scope.getCostCenterCategoryList();
    };


    $scope.getProjectDetailsCategoryWise = function (categoryID, fromDate, toDate) {
        $scope.categoryID = categoryID;
        $scope.message = '';

        $scope.IncomeExpenseCategoryWiseList.data = [];
        $scope.AssetLiabilityCategoryWiseList.data = [];
        $rootScope.grandTotal1 = 0;

        var fromDate = fromDate.format("YYYY-MM-DD");
        var toDate = toDate.format("YYYY-MM-DD");

        $rootScope.DateRangeFromDate = fromDate.format("YYYY-MM-DD");
        $rootScope.DateRangeToDate = toDate.format("YYYY-MM-DD");

        if (categoryID == null || categoryID == "") {
            $scope.IncomeExpenseCategoryWiseList.data = [];
            $scope.AssetLiabilityCategoryWiseList.data = [];
            $rootScope.resultModal('3', 'Information', 'Please select categoryID ', '', true, false);
        } else {

            $scope.loaderMessage = 'Fetching Details....';
            $scope.promise = null;
            var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };

            var requestData = {
                "fromDate": fromDate,
                "toDate": toDate,
                "projectCategoryID": categoryID,
                "orgID": $rootScope.orgID,
            };

            console.log(requestData);

            $scope.promise = CostService.getProjectDetailsCategoryWiseApi(requestData, config)

                .success(function (data, status, headers, config) {
                    console.log(data);

                    if (data.objectList.length != 0) {
                        $scope.incExp = [];
                        $scope.assetLiability = [];
                        $scope.income = [];
                        $scope.expense = [];
                        $scope.asset = [];
                        $scope.liability = [];
                        var totalIncome = 0;
                        var totalExpense = 0;
                        var totalAsset = 0;
                        var totalLiablity = 0;


                        $scope.grandTotal1 = data.actualAmount;
                        totalIncome = data.incomeTotal;
                        totalExpense = data.expenseTotal;
                        totalAsset = data.assetsTotal;
                        totalLiablity = data.liabilityTotal;

                        var obj1 = [], obj2 = [], obj3 = [], obj4 = [], obj5 = [], obj6 = [], obj7 = [], obj8 = [];
                        obj1.categoryName = 'INCOME';
                        obj1.groupID = '0';
                        obj1.actualAmount = null;
                        obj1.$$treeLevel = 0;
                        $scope.incExp.push(obj1);
                        var incList = $scope.incExp;

                        var childArray = data.objectList;
                        var currentLevel = 0;

                        angular.forEach(childArray, function (childNode) {



                            if ((childNode.rootID == '1') && (parseFloat(childNode.actualAmount) != 0)) {
                                console.log('bankCashFilter ' + childNode.groupName);
                                childNode.$$treeLevel = currentLevel;
                                childNode.categoryName = childNode.groupName;

                                if (childNode.objectList != null) {

                                    $scope.income.push(childNode);

                                    //console.log('categoryName: '+childNode.categoryName)
                                    angular.forEach(childNode.objectList, function (childNode) {
                                        childNode.categoryName = childNode.ledgerName;
                                        $scope.income.push(childNode);
                                    });
                                }


                            } else if ((childNode.rootID == '2') && (parseFloat(childNode.actualAmount) != 0)) {

                                childNode.$$treeLevel = currentLevel;
                                childNode.categoryName = childNode.groupName;

                                if (childNode.objectList != null) {
                                    $scope.expense.push(childNode);

                                    //console.log('categoryName: '+childNode.categoryName)
                                    angular.forEach(childNode.objectList, function (childNode) {
                                        childNode.categoryName = childNode.ledgerName;
                                        $scope.expense.push(childNode);
                                    });

                                }
                            } else if ((childNode.rootID == '3') && (parseFloat(childNode.actualAmount) != 0)) {

                                childNode.$$treeLevel = currentLevel;
                                childNode.categoryName = childNode.groupName;
                                // totalExpense=(parseFloat(totalExpense)+parseFloat(childNode.actualAmount)).toFixed(2)		  
                                if (childNode.objectList != null) {
                                    $scope.asset.push(childNode);

                                    //console.log('categoryName: '+childNode.categoryName)
                                    angular.forEach(childNode.objectList, function (childNode) {
                                        childNode.categoryName = childNode.ledgerName;
                                        $scope.asset.push(childNode);
                                    });

                                }
                            } else if ((childNode.rootID == '4') && (parseFloat(childNode.actualAmount) != 0)) {

                                childNode.$$treeLevel = currentLevel;
                                childNode.categoryName = childNode.groupName;
                                // totalExpense=(parseFloat(totalExpense)+parseFloat(childNode.actualAmount)).toFixed(2)		  
                                if (childNode.objectList != null) {
                                    $scope.liability.push(childNode);

                                    //console.log('categoryName: '+childNode.categoryName)
                                    angular.forEach(childNode.objectList, function (childNode) {
                                        childNode.categoryName = childNode.ledgerName;
                                        $scope.liability.push(childNode);
                                    });

                                }
                            }

                        });



                        var newList = incList.concat($scope.income);
                        $scope.incExp = newList;

                        obj2.categoryName = 'TOTAL';
                        obj2.categoryID = '0';
                        obj2.actualAmount = totalIncome;
                        obj2.$$treeLevel = 0;
                        $scope.incExp.push(obj2);

                        obj3.categoryName = 'EXPENSE';
                        obj3.actualAmount = null;
                        obj3.categoryID = '0';
                        obj3.$$treeLevel = 0;
                        $scope.incExp.push(obj3);
                        var expList = $scope.incExp;

                        var newList = expList.concat($scope.expense);
                        $scope.incExp = newList;

                        obj4.categoryName = 'TOTAL';
                        obj4.categoryID = '0';
                        obj4.actualAmount = totalExpense;
                        obj4.$$treeLevel = 0;
                        $scope.incExp.push(obj4);

                        //Asset vs liability 
                        obj5.categoryName = 'ASSETS';
                        obj5.actualAmount = null;
                        obj5.categoryID = '0';
                        obj5.$$treeLevel = 0;
                        $scope.assetLiability.push(obj5);
                        var expList = $scope.assetLiability;

                        var newList = expList.concat($scope.asset);
                        $scope.assetLiability = newList;

                        obj7.categoryName = 'TOTAL';
                        obj7.categoryID = '0';
                        obj7.actualAmount = totalAsset;
                        obj7.$$treeLevel = 0;
                        $scope.assetLiability.push(obj7);

                        obj6.categoryName = 'LIABILITIES';
                        obj6.actualAmount = null;
                        obj6.categoryID = '0';
                        obj6.$$treeLevel = 0;
                        $scope.assetLiability.push(obj6);
                        var expList = $scope.assetLiability;

                        var newList = expList.concat($scope.liability);
                        $scope.assetLiability = newList;

                        obj8.categoryName = 'TOTAL';
                        obj8.categoryID = '0';
                        obj8.actualAmount = totalLiablity;
                        obj8.$$treeLevel = 0;
                        $scope.assetLiability.push(obj8);

                        $scope.IncomeExpenseCategoryWiseList.data = $scope.incExp;
                        $scope.AssetLiabilityCategoryWiseList.data = $scope.assetLiability;

                        //console.log($scope.incExp);
                    } else {
                        $rootScope.resultModal('3', 'Information', 'No records found ', '', true, false);
                    }

                }).error(function (data, status) {
                    $rootScope.loading = false;
                    $rootScope.errorResponseHandler(status, data.statusCode, data.message);
                });
        }
    };






    //------------------------------------------------Cost Center Cash Flow Report------------------------------//

    $scope.initCCCashFlowReport = function () {
        $scope.projectTag = { selected: null };
        var yearData = JSON.parse($window.sessionStorage.getItem('financialYearData'));
        $scope.fyName = {selected:{fyName:yearData[0].fyName}}; 
        $scope.getAllCostCenterList();
    };

    function rowTemplate3() {
        return '<div ng-class="{ \'text-info text-bold\': grid.appScope.rowFormatInc2( row ),\'text-success text-bold\': grid.appScope.rowFormatter4( row ), }">' +
            '  <div ng-if="row.entity.merge">{{row.entity.title}}</div>' +
            '  <div ng-if="!row.entity.merge" ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div>' +
            '</div>';
    };

    // Access outside scope functions from row template
    $scope.rowFormatInc2 = function (row) {
        return row.entity.categoryName === 'CASH IN FLOW' || row.entity.categoryName === 'CASH OUT FLOW' || row.entity.groupName === 'CASH OUT FLOW' || row.entity.groupName === 'CASH IN FLOW';
    };
    $scope.rowFormatter4 = function (row) {
        return row.entity.groupName === 'TOTAL' || row.entity.groupName === 'Net cash out flow' || row.entity.groupName === 'Net cash in flow' || row.entity.groupName === 'TOTAL';
    };


       //cash flow yearly
    $scope.cashFlowCostCenterList = {
        enableColumnResizing: true,
        enableFiltering: false,
        enableSorting: false,
        enableGridMenu: true,
        showGridFooter: false,
        showColumnFooter: true,
        enableColumnMenu: false,
        fastWatch: true,
        multiSelect: false,
        exporterMenuPdf: false,

        rowTemplate: rowTemplate3(),

        onRegisterApi: function (gridApi) {
            $scope.gridApi = gridApi;

        },

        columnDefs: [
            { name: 'groupID', field: 'groupID', enableColumnMenu: false, visible: false, enableHiding: false },
            { name: 'Item', field: 'groupName', enableColumnMenu: false, enableHiding: false },
            { name: 'txType', field: 'txType', enableColumnMenu: false, visible: false, enableHiding: false },
            { name: 'Amount', field: 'totalAmount', width: '200', headerCellClass: 'text-right', enableHiding: false, enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.groupID != \'0\' "  ng-click="grid.appScope.GetCashBasedCostCenterLedgerReport(row) " " uib-tooltip="View details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.groupName == \'TOTAL\' || row.entity.groupName==\'Net cash out flow\' || row.entity.groupName==\'Net cash in flow\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>' },

        ]
    };




    //---------------------- ViewledgerDetailList --------------------------//
    $scope.CostCenterCashFlowLedgerDetailList = {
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
            { name: 'ledgerID', field: 'ledgerID', visible: false },
            { name: 'Group Name', field: 'strAccountPrimaryHead', enableFiltering: false , visible:false },
            { name: 'Accounts', field: 'strAccountHeadName', enableFiltering: false },
	    { name: 'Debit', field: 'drClsBal', width: '150',visible:false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" >{{ row.entity[col.field] | numberOrBlank }}</div>' },
            { name: 'Credit', field: 'crClsBal', width: '150',visible:false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" >{{ row.entity[col.field] | numberOrBlank }}</div>' },
            {
                name: 'amount', field: 'closingBalance', width: 120, enableFiltering: false, headerCellClass: 'text-center',
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.groupID != \'0\' "  ng-click="grid.appScope.getViewCCCashFlowReportScreen(row) " " uib-tooltip="View details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.groupName == \'TOTAL\' || row.entity.groupName==\'Net cash out flow\' || row.entity.groupName==\'Net cash in flow\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>',                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:center">{{grid.appScope.currencyValue}} {{col.getAggregationValue()| number:2}}</div>',
            }
        ]
    };

    //cash flow Quaterly
    $scope.cashFlowQuaterlyCostCenterList = {
        enableColumnResizing: true,
        enableFiltering: false,
        enableSorting: false,
        enableGridMenu: true,
        showGridFooter: false,
        showColumnFooter: true,
        enableColumnMenu: false,
        fastWatch: true,
        multiSelect: false,
        exporterMenuPdf: false,

        rowTemplate: rowTemplate3(),

        onRegisterApi: function (gridApi) {
            $scope.gridApi = gridApi;

        },

        columnDefs: [
            { name: 'groupID', field: 'groupID', enableColumnMenu: false, visible: false, enableHiding: false },
            { name: 'txType', field: 'txType', enableColumnMenu: false, visible: false, enableHiding: false },
            { name: 'Item', field: 'groupName', enableColumnMenu: false, enablePinning: true, pinnedLeft: true, enableHiding: false },
            { name: 'April - June', field: 'q1Amt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.groupID != \'0\' "  ng-click="grid.appScope.getViewCCCashFlowReportScreen(row)" "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.groupName == \'TOTAL\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>' },
            { name: 'July - September', field: 'q2Amt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.groupID != \'0\' "  ng-click="grid.appScope.getViewCCCashFlowReportScreen(row)" "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.groupName == \'TOTAL\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>' },
            { name: 'October - December', field: 'q3Amt', width: '170', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.groupID != \'0\' "  ng-click="grid.appScope.getViewCCCashFlowReportScreen(row)" "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.groupName == \'TOTAL\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>' },
            { name: 'January - March', field: 'q4Amt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.groupID != \'0\' "  ng-click="grid.appScope.getViewCCCashFlowReportScreen(row)" "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.groupName == \'TOTAL\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>' },

        ]
    };

    //Cash flow Monthly
    $scope.cashFlowMonthlyCostCenterList = {
        enableColumnResizing: true,
        enableFiltering: false,
        enableSorting: false,
        enableGridMenu: true,
        showGridFooter: false,
        showColumnFooter: true,
        enableColumnMenu: false,
        fastWatch: true,
        multiSelect: false,
        exporterMenuPdf: false,

        rowTemplate: rowTemplate3(),

        onRegisterApi: function (gridApi) {
            $scope.gridApi = gridApi;

        },

        columnDefs: [
            { name: 'groupID', field: 'groupID', enableColumnMenu: false, visible: false, enableHiding: false },
            { name: 'txType', field: 'txType', enableColumnMenu: false, visible: false, enableHiding: false },
            { name: 'Item', field: 'groupName', enableColumnMenu: false, width: '200', enableHiding: false, enablePinning: true, pinnedLeft: true },
            { name: 'April', field: 'aprAmt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.groupID != \'0\' "  ng-click="grid.appScope.getViewCCCashFlowReportScreen(row)" "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.groupName == \'TOTAL\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>' },
            { name: 'May', field: 'mayAmt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.groupID != \'0\' "  ng-click="grid.appScope.getViewCCCashFlowReportScreen(row)" "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.groupName == \'TOTAL\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>' },
            { name: 'June', field: 'junAmt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.groupID != \'0\' "  ng-click="grid.appScope.getViewCCCashFlowReportScreen(row)" "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.groupName == \'TOTAL\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>' },
            { name: 'July', field: 'julAmt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.groupID != \'0\' "  ng-click="grid.appScope.getViewCCCashFlowReportScreen(row)" "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.groupName == \'TOTAL\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>' },
            { name: 'August', field: 'augAmt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.groupID != \'0\' "  ng-click="grid.appScope.getViewCCCashFlowReportScreen(row)" "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.groupName == \'TOTAL\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>' },
            { name: 'September', field: 'septAmt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.groupID != \'0\' "  ng-click="grid.appScope.getViewCCCashFlowReportScreen(row)" "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.groupName == \'TOTAL\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>' },
            { name: 'October', field: 'octAmt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.groupID != \'0\' "  ng-click="grid.appScope.getViewCCCashFlowReportScreen(row)" "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.groupName == \'TOTAL\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>' },
            { name: 'November', field: 'novAmt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.groupID != \'0\' "  ng-click="grid.appScope.getViewCCCashFlowReportScreen(row)" "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.groupName == \'TOTAL\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>' },
            { name: 'December', field: 'decAmt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.groupID != \'0\' "  ng-click="grid.appScope.getViewCCCashFlowReportScreen(row)" "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.groupName == \'TOTAL\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>' },
            { name: 'January', field: 'janAmt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.groupID != \'0\' "  ng-click="grid.appScope.getViewCCCashFlowReportScreen(row)" "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.groupName == \'TOTAL\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>' },
            { name: 'February', field: 'febAmt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.groupID != \'0\' "  ng-click="grid.appScope.getViewCCCashFlowReportScreen(row)" "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.groupName == \'TOTAL\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>' },
            { name: 'March', field: 'marAmt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.groupID != \'0\' "  ng-click="grid.appScope.getViewCCCashFlowReportScreen(row)" "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.groupName == \'TOTAL\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>' },

        ]
    };




    //----------------------------- getLedgerDetailsScreen ---------------------------//
    $scope.getViewCCCashFlowReportScreen = function (row) {
        console.log(row);
        $scope.ledgerID = row.entity.ledgerID;
        $scope.strAccountHeadName = row.entity.strAccountHeadName;
        $scope.groupID = row.entity.groupID;
        $scope.type = row.entity.txType;
        $scope.fromDate = $scope.fyName.selected.startDate;
        $scope.toDate = $scope.fyName.selected.endDate;
        $scope.ViewmodalInstance = $uibModal.open({
            size: 'lg',
            backdrop: 'static',
            templateUrl: 'components/costCenter/views/ViewCCCashFlow.html',
            scope: $scope
        });
    };



    //----------------------------- getLedgerDetailsScreen ---------------------------//
    $scope.GetCashBasedCostCenterLedgerReport = function (row) {
        console.log(row);
        $scope.groupName = row.entity.groupName;
        $scope.groupID = row.entity.groupID;
        $scope.type = row.entity.txType;
        $scope.fromDate = $scope.fyName.selected.startDate;
        $scope.toDate = $scope.fyName.selected.endDate;

        $scope.getCashFlowCostCenterLedgerReport($scope.groupID , $scope.type , $scope.fromDate ,$scope.toDate);
        $scope.ViewCashBasedmodalInstance = $uibModal.open({
            size: 'lg',
            backdrop: 'static',
            templateUrl: 'components/costCenter/views/Modal-CashBasedCostCenterLedgerReport.html',
            scope: $scope
        });
    };


     
    $scope.closeCashBasedViewModal = function () {
        $scope.ViewCashBasedmodalInstance.close('cancelModal');
    };


    //-----------------------------getViewReport---------------------------//
    //$scope.ledger = { selected: null };
    $scope.getViewCCCashFlowReport = function () {
        $scope.message = '';
        $scope.loaderMessage = 'Fetching Details....';
        $scope.promise = null;
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var requestData = {
            "fromDate": $scope.fromDate,
            "toDate": $scope.toDate,
            "projectAcronyms": $scope.finalTags,
            "orgID": $rootScope.orgID,
            "ledgerID": $scope.ledgerID,
            "groupID": $scope.groupID,
            "type": $scope.type,
        };
        console.log(requestData)
        $scope.promise = CostService.getViewReportTagWiseApi(requestData, config)
            .success(function (responseData, status, headers, config) {
                console.log(responseData);
                $scope.ViewledgerDetailList.data = responseData.data;
                console.log($scope.ViewledgerDetailList.data);
                $rootScope.loading = false;
            }).error(function (responseData, status) {
                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, responseData.statusCode, responseData.message);
            });
    };



    $scope.removeSelectedCCCGroup = function () {
        $scope.cashFlowCostCenterList.data = [];
        $scope.cashFlowQuaterlyCostCenterList.data = [];
        $scope.cashFlowMonthlyCostCenterList.data = [];
    };

    //Get cash flow
    $scope.getCashFlowCostCenter = function (fyName) {
        $scope.message = '';
        $scope.cashFlowCostCenterList.data = [];
        $scope.cashFlowQuaterlyCostCenterList.data = [];
        $scope.cashFlowMonthlyCostCenterList.data = [];

        if (fyName.startDate == null | fyName.startDate == undefined | fyName.endDate == null | fyName.endDate == undefined) {
            fyName.startDate = $rootScope.currentStartDate;
            fyName.endDate = $rootScope.currentendDate;
        }


        if ($scope.projectTag.selected == null || $scope.projectTag.selected == "") {
            $scope.cashFlowCostCenterList.data = [];
            $scope.cashFlowQuaterlyCostCenterList.data = [];
            $scope.cashFlowMonthlyCostCenterList.data = [];
            $rootScope.resultModal('3', 'Information', 'Please select report groups ', '', true, false);
        } else {

            var ledgerTags = ArrayService.createProjectTagStringByArray($scope.projectTag.selected);
            var comments = ledgerTags.replace('#', "");
            $scope.finalTags = comments.replace(new RegExp('#', 'g'), ",");

            $scope.projectAcronyms = $scope.finalTags;

            $scope.promise = null;
            $scope.loaderMessage = 'Fetching cash flow report ....';
            var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };

            var requestData = {
                "fromDate": fyName.startDate,
                "toDate": fyName.endDate,
                "projectAcronyms": $scope.finalTags,
                "orgID": $rootScope.orgID
            };

            console.log(requestData);

            $scope.promise = CostService.getCashFlowCostCenterApi(requestData, config)

                .success(function (data, status, headers, config) {
                    console.log(data);
                    console.log(data.yearObj);
                    console.log(data.monthlyObj);

                    $scope.incExp = [];

                    // $scope.fromDate = data.yearObj.fromDate;
                    // $scope.toDate = data.yearObj.uptDate;

                    //Session data for chart
                    /* $scope.ledgerData={source:'CF',details:data};
                    $window.sessionStorage.setItem('chartData',angular.toJson($scope.ledgerData));	
                    $scope.updateChartData(year,source,'CC');*/



                    if (data.yearObj.incomeTxList.length != 0 || data.yearObj.expenseTxList.length != 0) {

                        var obj1 = [], obj2 = [], obj3 = [], obj4 = [], obj5 = [];
                        obj1.groupName = 'CASH IN FLOW';
                        obj1.groupID = '0';
                        obj1.txType = '0';
                        obj1.totalAmount = null;
                        $scope.incExp.push(obj1);
                        var incList = $scope.incExp;
                        var newList = incList.concat(data.yearObj.incomeTxList);
                        $scope.incExp = newList;
                        obj2.groupName = 'TOTAL';
                        obj2.groupID = '0';
                        obj2.totalAmount = data.yearObj.incomeTotal;
                        obj2.txType = data.yearObj.txType;
                        $scope.incExp.push(obj2);

                        obj3.groupName = 'CASH OUT FLOW';
                        obj3.totalAmount = null;
                        obj3.groupID = '0';
                        $scope.incExp.push(obj3);
                        var expList = $scope.incExp;
                        var newList = expList.concat(data.yearObj.expenseTxList);
                        $scope.incExp = newList;
                        obj4.groupName = 'TOTAL';
                        obj4.groupID = '0';
                        obj4.totalAmount = data.yearObj.expenseTotal;
                        obj4.txType = data.yearObj.txType;
                        $scope.incExp.push(obj4);

                        obj5.groupName = data.yearObj.excessType;
                        obj5.totalAmount = data.yearObj.excessAmount;
                        obj5.groupID = '0';
                        $scope.incExp.push(obj5);

                        $scope.cashFlowCostCenterList.data = $scope.incExp;


                        //***********Quaterly income expense***************
                        $scope.incExpQuaterly = [];
                        $scope.incomeQuaterly = [];
                        $scope.expenseQuaterly = [];

                        var obj1 = [], obj2 = [], obj3 = [], obj4 = [], obj5 = [];
                        obj1.groupName = 'CASH IN FLOW';
                        obj1.groupID = '0';
                        $scope.incExpQuaterly.push(obj1);


                        var expList = $scope.incExpQuaterly;
                        var newList = expList.concat(data.quaterlyObj.incomeTxList);
                        $scope.incExpQuaterly = newList;

                        //Income total & Expense total
                        var q1IncAmt = 0, q2IncAmt = 0, q3IncAmt = 0, q4IncAmt = 0;

                        angular.forEach(data.quaterlyObj.incomeTxList, function (value, key) {

                            q1IncAmt = q1IncAmt + value.q1Amt;
                            q2IncAmt = q2IncAmt + value.q2Amt;
                            q3IncAmt = q3IncAmt + value.q3Amt;
                            q4IncAmt = q4IncAmt + value.q4Amt;

                        });


                        obj2.groupName = 'TOTAL';
                        obj2.groupID = '0';
                        obj2.q1Amt = q1IncAmt;
                        obj2.q2Amt = q2IncAmt;
                        obj2.q3Amt = q3IncAmt;
                        obj2.q4Amt = q4IncAmt;
                        $scope.incExpQuaterly.push(obj2);
                        //console.log('Q1: '+ q1Amt+' Q2: '+q2Amt+' Q3 '+q3Amt+' Q4 '+q4Amt);

                        //Expense
                        obj3.groupName = 'CASH OUT FLOW';
                        obj3.groupID = '0';
                        $scope.incExpQuaterly.push(obj3);

                        var expList = $scope.incExpQuaterly;
                        var newList = expList.concat(data.quaterlyObj.expenseTxList);
                        $scope.incExpQuaterly = newList;

                        //Expese total
                        var q1ExpAmt = 0, q2ExpAmt = 0, q3ExpAmt = 0, q4ExpAmt = 0;

                        angular.forEach(data.quaterlyObj.expenseTxList, function (value, key) {
                            q1ExpAmt = q1ExpAmt + value.q1Amt;
                            q2ExpAmt = q2ExpAmt + value.q2Amt;
                            q3ExpAmt = q3ExpAmt + value.q3Amt;
                            q4ExpAmt = q4ExpAmt + value.q4Amt;

                        });

                        obj4.groupName = 'TOTAL';
                        obj4.groupID = '0';
                        obj4.q1Amt = q1ExpAmt;
                        obj4.q2Amt = q2ExpAmt;
                        obj4.q3Amt = q3ExpAmt;
                        obj4.q4Amt = q4ExpAmt;
                        $scope.incExpQuaterly.push(obj4);

                        $scope.cashFlowQuaterlyCostCenterList.data = $scope.incExpQuaterly;

                        //*********Monthly income expense************
                        $scope.incExpMonthly = [];
                        $scope.incomeMonthly = [];
                        $scope.expenseMonthly = [];

                        var obj6 = [], obj7 = [], obj8 = [], obj9 = [], obj10 = [];
                        obj6.groupName = 'CASH IN FLOW';
                        obj6.groupID = '0';

                        $scope.incExpMonthly.push(obj6);
                        //income										
                        var expList = $scope.incExpMonthly;
                        var newList = expList.concat(data.monthlyObj.incomeTxList);
                        $scope.incExpMonthly = newList;

                        //Income total 
                        var aprIncAmt = 0, mayIncAmt = 0, junIncAmt = 0, julIncAmt = 0, augIncAmt = 0, sepIncAmt = 0,
                            octIncAmt = 0, novIncAmt = 0, decIncAmt = 0, janIncAmt = 0, febIncAmt = 0, marIncAmt = 0;
                        //console.log($scope.incExpQuaterly);

                        angular.forEach(data.monthlyObj.incomeTxList, function (value, key) {
                            //console.log(value.q1Amt+': '+key);					  
                            aprIncAmt = aprIncAmt + value.aprAmt;
                            mayIncAmt = mayIncAmt + value.mayAmt;
                            junIncAmt = junIncAmt + value.junAmt;
                            julIncAmt = julIncAmt + value.julAmt;
                            augIncAmt = augIncAmt + value.augAmt;
                            sepIncAmt = sepIncAmt + value.septAmt;
                            octIncAmt = octIncAmt + value.octAmt;
                            novIncAmt = novIncAmt + value.novAmt;
                            decIncAmt = decIncAmt + value.decAmt;
                            janIncAmt = janIncAmt + value.janAmt;
                            febIncAmt = febIncAmt + value.febAmt;
                            marIncAmt = marIncAmt + value.marAmt;
                        });


                        obj7.groupName = 'TOTAL';
                        obj7.groupID = '0';
                        obj7.aprAmt = aprIncAmt;
                        obj7.mayAmt = mayIncAmt;
                        obj7.junAmt = junIncAmt;
                        obj7.julAmt = julIncAmt;
                        obj7.augAmt = augIncAmt;
                        obj7.septAmt = sepIncAmt;
                        obj7.octAmt = octIncAmt;
                        obj7.novAmt = novIncAmt;
                        obj7.decAmt = decIncAmt;
                        obj7.janAmt = janIncAmt;
                        obj7.febAmt = febIncAmt;
                        obj7.marAmt = marIncAmt;
                        $scope.incExpMonthly.push(obj7);

                        //Expense
                        obj8.groupName = 'CASH OUT FLOW';
                        obj8.groupID = '0';
                        $scope.incExpMonthly.push(obj8);

                        var expList = $scope.incExpMonthly;
                        var newList = expList.concat(data.monthlyObj.expenseTxList);
                        $scope.incExpMonthly = newList;

                        //EXPENSE total
                        var aprExpAmt = 0, mayExpAmt = 0, junExpAmt = 0, julExpAmt = 0, augExpAmt = 0, sepExpAmt = 0,
                            octExpAmt = 0, novExpAmt = 0, decExpAmt = 0, janExpAmt = 0, febExpAmt = 0, marExpAmt = 0;

                        angular.forEach(data.monthlyObj.expenseTxList, function (value, key) {

                            aprExpAmt = aprExpAmt + value.aprAmt;
                            mayExpAmt = mayExpAmt + value.mayAmt;
                            junExpAmt = junExpAmt + value.junAmt;
                            julExpAmt = julExpAmt + value.julAmt;
                            augExpAmt = augExpAmt + value.augAmt;
                            sepExpAmt = sepExpAmt + value.septAmt;
                            octExpAmt = octExpAmt + value.octAmt;
                            novExpAmt = novExpAmt + value.novAmt;
                            decExpAmt = decExpAmt + value.decAmt;
                            janExpAmt = janExpAmt + value.janAmt;
                            febExpAmt = febExpAmt + value.febAmt;
                            marExpAmt = marExpAmt + value.marAmt;


                        });

                        obj9.groupName = 'TOTAL';
                        obj9.groupID = '0';
                        obj9.aprAmt = aprExpAmt;
                        obj9.mayAmt = mayExpAmt;
                        obj9.junAmt = junExpAmt;
                        obj9.julAmt = julExpAmt;
                        obj9.augAmt = augExpAmt;
                        obj9.septAmt = sepExpAmt;
                        obj9.octAmt = octExpAmt;
                        obj9.novAmt = novExpAmt;
                        obj9.decAmt = decExpAmt;
                        obj9.janAmt = janExpAmt;
                        obj9.febAmt = febExpAmt;
                        obj9.marAmt = marExpAmt;
                        $scope.incExpMonthly.push(obj9);

                        $scope.cashFlowMonthlyCostCenterList.data = $scope.incExpMonthly;

                    }

                    $rootScope.loading = false;

                }).error(function (data, status) {
                    $rootScope.loading = false;
                    $rootScope.errorResponseHandler(status, data.statusCode, data.message);
                });

        }
    };


   // getCostCenterApi



    // -----------------------------Get Cost Center List---------------------------//

    $scope.getAllCostCenterList = function () {
        $scope.message = '';
        $scope.loaderMessage = 'Fetching Details....';
        $scope.promise = null;
       // $rootScope.costCenterList =  [];
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var requestData = {};
        $scope.promise = CostService.getAllCostCenterApi(requestData, config)
            .success(function (responseData, status, headers, config) {
                console.log(responseData);
                $scope.projectTags = responseData.data;
                $scope.tags = responseData.data;
                $rootScope.costCenterList.data = responseData.data;
                $rootScope.loading = false;
            }).error(function (responseData, status) {
                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, responseData.status, responseData.message);
            });
    };


  $scope.Summary = {
        selectedIndex: 0 // Default to the first tab
    };

    $scope.ResetTab = function(){
        $scope.Summary= {selectedIndex:0}

    }


    //income Report Details
    $scope.getCostCenterTableFormat = function (fromDate, toDate,rptType) {

        
        $scope.message = '';
        $scope.IncomeExpenseList.data = [];

        var fromDate = fromDate.format("YYYY-MM-DD");
        var toDate = toDate.format("YYYY-MM-DD");

        $rootScope.DateRangeFromDate = fromDate.format("YYYY-MM-DD");
        $rootScope.DateRangeToDate = toDate.format("YYYY-MM-DD");


        if ($scope.projectTag.selected == null || $scope.projectTag.selected == "") {
            $scope.IncomeExpenseList.data = [];
            $rootScope.resultModal('3', 'Information', 'Please select report groups ', '', true, false);
        } else {
            var ledgerTags = ArrayService.createProjectTagStringByArray($scope.projectTag.selected);
            var comments = ledgerTags.replace('#', "");
            $scope.finalTags = comments.replace(new RegExp('#', 'g'), ",");

            $scope.loaderMessage = 'Fetching Details....';
            $scope.promise = null;
            var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };

            var data = {"tagsCsv": $scope.finalTags,"fromDate": fromDate,"toDate": toDate,"rptType": rptType};
            console.log(data);
            $scope.promise = CostService.getCostCenterByReportTypeApi(data, config)
                .success(function (data, status, headers, config) {
                console.log('Cost Center T format', data.data);
                console.log(data);
                $scope.incomeList = data.data.incomeTxList;
                console.log($scope.incomeList);
                $scope.expenseList = data.data.expenseTxList;
                console.log($scope.expenseList);

                $scope.totalIncExpList = data;
                console.log($scope.totalIncExpList);

                $scope.currentInctotal = document.getElementById("total");
                $scope.currentInctotal =data.data.totIncome;

                // $scope.previousInctotal = document.getElementById("prevtotal"); 
                // $scope.previousInctotal =  ($scope.totalIncExpList.prevIncTotal +  $scope.totalIncExpList.prevExpOverInc);

                $scope.currentExptotal = document.getElementById("total1");
                $scope.currentExptotal = data.data.totExpense;

                // $scope.previousExptotal = document.getElementById("prevtotal1"); 
                // $scope.previousExptotal =  ($scope.totalIncExpList.prevExpTotal +  $scope.totalIncExpList.prevIncOverExp);

                    $rootScope.loading = false;
                }).error(function (data, status) {
                    $rootScope.loading = false;
                    $rootScope.errorResponseHandler(status, data.statusCode, data.message);
                });
        };
    }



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


    $scope.CategoryCancel = function () {
        $scope.CategoryModalInstance.close('cancelModal');
    };

    $scope.ViewCategoryDetailsTFormat = function (categoryID, groupName,start,end) {
        console.log(categoryID, groupName);
        $scope.categoryID = categoryID;
        // $scope.type = txType;
        $scope.groupName = groupName;
        $scope.fromDate = start.format("YYYY-MM-DD");
        $scope.toDate = end.format("YYYY-MM-DD");
        $scope.CategoryModalInstance = $uibModal.open({
            size: 'lg',
            backdrop: 'static',
            templateUrl: 'components/costCenter/views/modal-t-format-view.html',
            scope: $scope
        });
    };



    
    $scope.getDetails = function () {
        $scope.message = '';
        $scope.loaderMessage = 'Fetching Details....';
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
        $scope.gridApi = gridApi;
    },

    exporterFieldCallback: function (grid, row, col, value) {
        return grid.getCellDisplayValue(row, col);
    },

    columnDefs: [
        { name: 'ID', field: 'ledgerID', visible: false, width: '80' },
        { name: 'Account Name', field: 'strAccountPrimaryHead', visible: false ,width: '200'},
        { name: 'Group Name', field: 'rootGroupName', visible: false ,width: '200'},
        {
            name: 'Expense ', field: 'ledgerName',
            cellClass: function (grid, row, col, rowRenderIndex, colRenderIndex) {
                return row.entity.ledgerName === "Income Over Expense " ? 'green-cell' : '';
            }
        },
        {
            name: 'Amount',
            field: 'amount',
            width: '170',
            cellFilter: 'numberOrNull',
            headerCellClass: 'text-right',
            cellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right"><a ng-click="grid.appScope.getLedgerDetailsPLScreen(row)">{{row.entity[col.field] | numberOrNull}}</a></div>',
            aggregationType: uiGridConstants.aggregationTypes.sum,
            footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{grid.appScope.currencyValue}} {{col.getAggregationValue() | number:2}}</div>',
            cellClass: function (grid, row, col, rowRenderIndex, colRenderIndex) {
                return row.entity.ledgerName === "Income Over Expense " ? 'green-cell' : '';
            }
        },
{
            name: '%', field: 'percentage', width: '250', enableColumnMenu: false, headerCellClass: 'text-right',
            visible: true,
            //cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">{{row.entity[col.field]}}%</div>',
            cellTemplate: `
                        <div class="ui-grid-cell-contents" style="text-align:center">
                            <div class="progress" style="height: 20px;">
                                <div class="progress-bar progress-bar-striped" 
                                     role="progressbar" 
                                     aria-valuenow="{{row.entity.percentage}}" 
                                     aria-valuemin="0" 
                                     aria-valuemax="100" 
                                     ng-class="bg-primary"
                                     style="width: {{row.entity.percentage}}%;color: black;">
                                    {{row.entity.percentage}}%
                                </div>
                            </div>
                        </div>`,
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
        $scope.gridApi = gridApi;
    },

    exporterFieldCallback: function (grid, row, col, value) {
        return grid.getCellDisplayValue(row, col);
    },

    columnDefs: [
        { name: 'ID', field: 'ledgerID', visible: false, width: '80' },
        { name: 'Account Name', field: 'strAccountPrimaryHead', visible: false ,width: '200'},
        { name: 'Group Name', field: 'rootGroupName', visible: false ,width: '200'},
        {
            name: 'Income', field: 'ledgerName'
           // cellClass: function (grid, row, col, rowRenderIndex, colRenderIndex) {
           //     return row.entity.ledgerID === 0 ? 'red-cell' : '';
           // }
        },
        {
            name: 'Amount',
            field: 'amount',
            width: '170',
            cellFilter: 'numberOrNull',
            headerCellClass: 'text-right',
            cellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right"><a ng-click="grid.appScope.getLedgerDetailsPLScreen(row)">{{row.entity[col.field] | numberOrNull}}</a></div>',
            aggregationType: uiGridConstants.aggregationTypes.sum,
            footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{grid.appScope.currencyValue}} {{col.getAggregationValue() | number:2}}</div>',
           // cellClass: function (grid, row, col, rowRenderIndex, colRenderIndex) {
           //     return row.entity.ledgerID === 0 ? 'red-cell' : '';
           // }
        },
{
            name: '%', field: 'percentage', width: '250', enableColumnMenu: false, headerCellClass: 'text-right',
            visible: true,
           // cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">{{row.entity[col.field]}}%</div>',
           cellTemplate: `
                        <div class="ui-grid-cell-contents" style="text-align:center">
                            <div class="progress" style="height: 20px;">
                                <div class="progress-bar progress-bar-striped" 
                                     role="progressbar" 
                                     aria-valuenow="{{row.entity.percentage}}" 
                                     aria-valuemin="0" 
                                     aria-valuemax="100" 
                                     ng-class="bg-primary"
                                     style="width: {{row.entity.percentage}}%;color: black;">
                                    {{row.entity.percentage}}%
                                </div>
                            </div>
                        </div>`,
            aggregationType: uiGridConstants.aggregationTypes.sum,
            footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">100 %</div>'

       }

    ]
};


//var yearData = JSON.parse($window.sessionStorage.getItem('financialYearData'));
var yearData = JSON.parse($window.sessionStorage.getItem('financialYearData')) == null ? [{orgID: 35, fyName: "FY 24-25", startDate: "2024-04-01", endDate: "2025-03-31", countryCode: "IN"}]:JSON.parse($window.sessionStorage.getItem('financialYearData'));
console.log(JSON.parse($window.sessionStorage.getItem('financialYearData')));
console.log(yearData);

$rootScope.fyName = {selected:{fyName:yearData[0].fyName,startDate:yearData[0].startDate,endDate:yearData[0].endDate}};
$scope.initData = function(){

    $scope.SearchBy = {selected:{ id: 1, SearchBy:'Income'}}
}

    $scope.getCostCenterIncExpSummaryReport = function (start,end) {
        $scope.message = '';
        $scope.loaderMessage = 'Fetching Details....';
        $scope.promise = null;
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        $scope.HorizontalDetailIncomeReportList.data = [];
        $scope.HorizontalDetailExpenseReportList.data = [];
        $scope.fromDate = start.format("YYYY-MM-DD");
        $scope.toDate = end.format("YYYY-MM-DD");
        var data = {
            "fromDate": $scope.fromDate,
            "toDate": $scope.toDate,
        };

        $scope.promise = CostService.getCostCenterIncExpSummaryReportApi(data, config)
            .success(function (data, status, headers, config) {
                console.log(data);
                $scope.HorizontalDetailIncomeReportList.data=data.data.incomeTxList;
                $scope.HorizontalDetailExpenseReportList.data = data.data.expenseTxList;
                $rootScope.loading = false;
            }).error(function (data, status) {
                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, data.statusCode, data.message);
            });
    };


//------------------------ printLedgerStatement ----------------------------------//   
    $scope.printCostCenterForAssetLiability = function (fromDate, toDate) {
            if ($scope.projectTag.selected == null || $scope.projectTag.selected == "") {
                $rootScope.resultModal('3', 'Information', 'Please select report groups ', '', true, false);
            } else {
                //$scope.project=row.entity;
                var ledgerTags = ArrayService.createProjectTagStringByArray($scope.projectTag.selected);
                var comments = ledgerTags.replace('#', "");
                $scope.finalTags = comments.replace(new RegExp('#', 'g'), ",");
            console.log( fromDate, toDate);
            var fromDate = fromDate.format("YYYY-MM-DD");
            var toDate = toDate.format("YYYY-MM-DD");
            console.log(fromDate);
            console.log(toDate);
            $scope.loaderMessage = 'Printing Report....';
            $scope.promise = null;
            var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
            var data = { fromDate: fromDate, toDate: toDate ,projectName :$scope.finalTags,type:'Summary' };
            console.log(data);
            $scope.promise = CostService.getCOstCenterPrintForAssetLiabilityApi(data, config)
                .success(function (data, status, headers, config) {
                    console.log(data.data);
                    $scope.printToStatement(data.data);
                }).error(function (data, status) {
                    $rootScope.errorResponseHandler(status, data.status, data.message);
                    $rootScope.loading = false;
                });
        }
    };

    $scope.printCostCenterForIncomeVsExpense = function (fromDate, toDate) {
            if ($scope.projectTag.selected == null || $scope.projectTag.selected == "") {
                $rootScope.resultModal('3', 'Information', 'Please select report groups ', '', true, false);
            } else {
                //$scope.project=row.entity;
                var ledgerTags = ArrayService.createProjectTagStringByArray($scope.projectTag.selected);
                var comments = ledgerTags.replace('#', "");
                $scope.finalTags = comments.replace(new RegExp('#', 'g'), ",");
            console.log( fromDate, toDate);
            var fromDate = fromDate.format("YYYY-MM-DD");
            var toDate = toDate.format("YYYY-MM-DD");
            console.log(fromDate);
            console.log(toDate);
            $scope.loaderMessage = 'Printing Report....';
            $scope.promise = null;
            var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
            var data = { fromDate: fromDate, toDate: toDate ,projectName :$scope.finalTags,type:'Summary' };
            console.log(data);
            $scope.promise = CostService.getCostCenterPrintForIncomeVsExpenseApi(data, config)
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
        popupWin = window.open();
        popupWin.document.open();
        popupWin.document.write(data);
        return popupWin.document.close();
    };




  $scope.getCashFlowCostCenterLedgerReport = function (groupID,type , fromDate ,toDate) {
        $scope.message = '';
        $scope.loaderMessage = 'Fetching Details....';
        $scope.promise = null;
	$scope.CostCenterCashFlowLedgerDetailList.data = [];
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var requestData = {
            "groupID":groupID,
            "type":type,
            "fromDate": fromDate,
            "toDate": toDate,
            "orgID": $rootScope.orgID,
            "projectAcronyms": $scope.finalTags,
        };
        console.log(requestData)
        $scope.promise = CostService.getCashFlowCostCenterLedgerReportApi(requestData, config)
            .success(function (responseData, status, headers, config) {
                console.log(responseData.objectList);
                $scope.CostCenterCashFlowLedgerDetailList.data = responseData.objectList;
                console.log($scope.CostCenterCashFlowLedgerDetailList.data);
                $rootScope.loading = false;
            }).error(function (responseData, status) {
                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, responseData.statusCode, responseData.message);
            });
    };



//---------------------V2 cost center Report------------------------------//
    

// Add the green-cell style dynamically using JavaScript
var style = document.createElement('style');
style.type = 'text/css';
style.innerHTML = '.red-cell { background-color: red; color: red;font-weight: bold; }';
document.getElementsByTagName('head')[0].appendChild(style);

// Define the CommonReportForIncome grid options
$scope.CommonReportForIncome = {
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
        { name: 'project_id', field: 'project_id', visible: false, width: '80' },
        {
            name: 'project_acronyms', field: 'project_acronyms' , visible:false
           // cellClass: function (grid, row, col, rowRenderIndex, colRenderIndex) {
           //     return row.entity.ledgerID === 0 ? 'red-cell' : '';
           // }
        },
        {
            name: 'Cost Center', field: 'project_name'
           // cellClass: function (grid, row, col, rowRenderIndex, colRenderIndex) {
           //     return row.entity.ledgerID === 0 ? 'red-cell' : '';
           // }
        },
        {
            name: 'Debit Amount',
            field: 'total_debit',
            width: '170',
            cellFilter: 'numberOrNull',
            headerCellClass: 'text-right',
            cellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{row.entity[col.field] | numberOrNull}}</div>',
            aggregationType: uiGridConstants.aggregationTypes.sum,
            footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{grid.appScope.currencyValue}} {{col.getAggregationValue() | number:2}}</div>',
        },
        {
            name: 'Credit Amount',
            field: 'total_credit',
            width: '170',
            cellFilter: 'numberOrNull',
            headerCellClass: 'text-right',
            cellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{row.entity[col.field] | numberOrNull}}</div>',
            aggregationType: uiGridConstants.aggregationTypes.sum,
            footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{grid.appScope.currencyValue}} {{col.getAggregationValue() | number:2}}</div>',
        },
            {
                field: '   ',
                name: '   ',
                category: 'details',
                enableColumnMenu: false,
                enableHiding: false,
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center"><button type="button"  class="btn btn-xs btn-default"  ng-click="grid.appScope.getViewCostCenterDetailModal(row,1)" uib-tooltip="View details" tooltip-append-to-body="true" tooltip-placement="bottom" ><i class="fa fa-info-circle"></i></button></div>',
                width: 50,
                enableHiding: false
            }

    ]
};
// Define the CommonReportForIncome grid options
$scope.CommonReportForExpense = {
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
        { name: 'project_id', field: 'project_id', visible: false, width: '80' },
        {
            name: 'project_acronyms', field: 'project_acronyms' , visible:false
           // cellClass: function (grid, row, col, rowRenderIndex, colRenderIndex) {
           //     return row.entity.ledgerID === 0 ? 'red-cell' : '';
           // }
        },
        {
            name: 'Cost Center', field: 'project_name'
           // cellClass: function (grid, row, col, rowRenderIndex, colRenderIndex) {
           //     return row.entity.ledgerID === 0 ? 'red-cell' : '';
           // }
        },
        {
            name: 'Debit Amount',
            field: 'total_debit',
            width: '170',
            cellFilter: 'numberOrNull',
            headerCellClass: 'text-right',
            cellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{row.entity[col.field] | numberOrNull}}</div>',
            aggregationType: uiGridConstants.aggregationTypes.sum,
            footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{grid.appScope.currencyValue}} {{col.getAggregationValue() | number:2}}</div>',
        },
        {
            name: 'Credit Amount',
            field: 'total_credit',
            width: '170',
            cellFilter: 'numberOrNull',
            headerCellClass: 'text-right',
            cellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{row.entity[col.field] | numberOrNull}}</div>',
            aggregationType: uiGridConstants.aggregationTypes.sum,
            footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{grid.appScope.currencyValue}} {{col.getAggregationValue() | number:2}}</div>',
        },
            {
                field: '   ',
                name: '   ',
                category: 'details',
                enableColumnMenu: false,
                enableHiding: false,
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center"><button type="button"  class="btn btn-xs btn-default"  ng-click="grid.appScope.getViewCostCenterDetailModal(row,2)" uib-tooltip="View details" tooltip-append-to-body="true" tooltip-placement="bottom" ><i class="fa fa-info-circle"></i></button></div>',
                width: 50,
                enableHiding: false
            }

    ]
};


    $scope.getCostCenterCommonReportForAllType = function (start,end , rootID) {
       $scope.getCostCenterCommonReportForIncomeType(start,end , 1)
       $scope.getCostCenterCommonReportForExpenseType(start,end , 2)
    };
    $scope.getCostCenterCommonReportForIncomeType = function (start,end , rootID) {
        $scope.message = '';
        $scope.loaderMessage = 'Fetching Details....';
        $scope.promise = null;
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        $scope.CommonReportForIncome.data = [];
        $scope.fromDate = start.format("YYYY-MM-DD");
        $scope.toDate = end.format("YYYY-MM-DD");

        $rootScope.SelectedFromDate= start.format("YYYY-MM-DD");
        $rootScope.SelectedToDate= end.format("YYYY-MM-DD");
        var data = {
            "fromDate": $scope.fromDate,
            "toDate": $scope.toDate,
            "rootID":rootID,
            "acronyms":'',
            "ledgerID":0
        };

        $scope.promise = CostService.getCostCenterCommonReportForAllTypeApi(data, config)
            .success(function (data, status, headers, config) {
                console.log(data);
                $scope.CommonReportForIncome.data=data.data;
                $rootScope.loading = false;
            }).error(function (data, status) {
                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, data.statusCode, data.message);
            });
    };
    $scope.getCostCenterCommonReportForExpenseType = function (start,end , rootID) {
        $scope.message = '';
        $scope.loaderMessage = 'Fetching Details....';
        $scope.promise = null;
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        $scope.CommonReportForExpense.data = [];
        $scope.fromDate = start.format("YYYY-MM-DD");
        $scope.toDate = end.format("YYYY-MM-DD");

        $rootScope.SelectedFromDate= start.format("YYYY-MM-DD");
        $rootScope.SelectedToDate= end.format("YYYY-MM-DD");
        var data = {
            "fromDate": $scope.fromDate,
            "toDate": $scope.toDate,
            "rootID":rootID,
            "acronyms":'',
            "ledgerID":0
        };

        $scope.promise = CostService.getCostCenterCommonReportForAllTypeApi(data, config)
            .success(function (data, status, headers, config) {
                console.log(data);
                $scope.CommonReportForExpense.data=data.data;
                $rootScope.loading = false;
            }).error(function (data, status) {
                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, data.statusCode, data.message);
            });
    };



    // Define the CommonReportForIncome grid options
$scope.commonCostCenterDetailModalGrid = {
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
        { name: 'project_id', field: 'project_id', visible: false, width: '80' },
        { name: 'ledger_id', field: 'ledger_id', visible: false, width: '80' },
        { name: 'tx_id', field: 'tx_id', visible: false, width: '80' },
        { name:'entry_id', field: 'entry_id', visible: false, width: '80' },
        {name: 'group_name', field: 'group_name' , visible:false},
        {name: 'Account Head', field: 'ledger_name' , visible:true},
        {name: 'project_acronyms', field: 'project_acronyms' , visible:false},
        { name: 'Name', field: 'project_name',visible:false},
        {
            name: 'debit',
            field: 'total_debit',
            width: '170',
            cellFilter: 'numberOrNull',
            headerCellClass: 'text-right',
            cellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{row.entity[col.field] | numberOrNull}}</div>',
            aggregationType: uiGridConstants.aggregationTypes.sum,
            footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{grid.appScope.currencyValue}} {{col.getAggregationValue() | number:2}}</div>',
        },
        {
            name: 'credit',
            field: 'total_credit',
            width: '170',
            cellFilter: 'numberOrNull',
            headerCellClass: 'text-right',
            cellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{row.entity[col.field] | numberOrNull}}</div>',
            aggregationType: uiGridConstants.aggregationTypes.sum,
            footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{grid.appScope.currencyValue}} {{col.getAggregationValue() | number:2}}</div>',
        },
            {
                field: '   ',
                name: '   ',
                category: 'details',
                enableColumnMenu: false,
                enableHiding: false,
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center"><button type="button"  class="btn btn-xs btn-default"  ng-click="grid.appScope.getViewCostCenterLedgerModal(row)" uib-tooltip="View Transaction" tooltip-append-to-body="true" tooltip-placement="bottom" ><i class="fa fa-info-circle"></i></button></div>',
                width: 50,
                enableHiding: false
            }

    ]
};


 $scope.getCostCenterDetailModal = function (start,end , rootID ,acronyms ) {
        $scope.message = '';
        $scope.loaderMessage = 'Fetching Details....';
        $scope.promise = null;
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        $scope.fromDate = start.format("YYYY-MM-DD");
        $scope.toDate = end.format("YYYY-MM-DD");
        $scope.commonCostCenterDetailModalGrid.data =[];
        var data = {
            "fromDate": $scope.fromDate,
            "toDate": $scope.toDate,
            "rootID":rootID,
            "acronyms":acronyms,
            "ledgerID":0
        };

        $scope.promise = CostService.getCostCenterCommonReportForAllTypeApi(data, config)
            .success(function (data, status, headers, config) {
                console.log(data);
             $scope.commonCostCenterDetailModalGrid.data=data.data;
                $rootScope.loading = false;
            }).error(function (data, status) {
                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, data.statusCode, data.message);
            });
    };



// Define the commonCostCenterLedgerModalGrid grid options
$scope.commonCostCenterLedgerModalGrid = {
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
        { name: 'project_id', field: 'project_id', visible: false, width: '80' },
        { name: 'ledger_id', field: 'ledger_id', visible: false, width: '80' },
        { name:'tx_number', field: 'tx_number', visible: true, width: '80' },
        { name:'tx_id', field: 'tx_id', visible: false, width: '80' },
        { name: 'Date', field: 'tx_date', width: 100, enableFiltering: false, cellFilter: 'date:"dd-MMM-yy"', headerCellClass: 'text-center' },
        {name:'entry_id', field: 'entry_id', visible: false, width: '80' },
        {name: 'group_name', field: 'group_name' , visible:false},
        {name: 'Account Head', field: 'ledger_name' , visible:false},
        {name: 'Note', field: 'description' , visible:true},

        {name: 'project_acronyms', field: 'project_acronyms' , visible:false},
        { name: 'Name', field: 'project_name',visible:false},
        {
            name: 'debit',
            field: 'total_debit',
            width: '170',
            cellFilter: 'numberOrNull',
            headerCellClass: 'text-right',
            cellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{row.entity[col.field] | numberOrNull}}</div>',
            aggregationType: uiGridConstants.aggregationTypes.sum,
            footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{grid.appScope.currencyValue}} {{col.getAggregationValue() | number:2}}</div>',
        },
        {
            name: 'credit',
            field: 'total_credit',
            width: '170',
            cellFilter: 'numberOrNull',
            headerCellClass: 'text-right',
            cellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{row.entity[col.field] | numberOrNull}}</div>',
            aggregationType: uiGridConstants.aggregationTypes.sum,
            footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{grid.appScope.currencyValue}} {{col.getAggregationValue() | number:2}}</div>',
        }
        ,
            {
                field: '   ',
                name: '   ',
                category: 'Edit Cost Center',
                enableColumnMenu: false,
                enableHiding: false,
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center"><button type="button"  class="btn btn-xs btn-default"  ng-click="grid.appScope.editReportGroupRow(row)" uib-tooltip="Edit Cost Center" tooltip-append-to-body="true" tooltip-placement="bottom" ><i class="fa fa-edit"></i></button></div>',
                width: 50,
                enableHiding: false
            }
    ]
};

 $scope.getCostCenterLedgerModal = function (start,end , rootID ,acronyms,ledgerID ) {
        $scope.message = '';
        $scope.loaderMessage = 'Fetching Details....';
        $scope.promise = null;
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        $scope.fromDate = start.format("YYYY-MM-DD");
        $scope.toDate = end.format("YYYY-MM-DD");
        $scope.commonCostCenterLedgerModalGrid.data = [];
        var data = {
            "fromDate": $scope.fromDate,
            "toDate": $scope.toDate,
            "rootID":rootID,
            "acronyms":acronyms,
            "ledgerID":ledgerID
        };

        $scope.promise = CostService.getCostCenterCommonReportForAllTypeApi(data, config)
            .success(function (data, status, headers, config) {
                console.log(data);
                $scope.commonCostCenterLedgerModalGrid.data=data.data;
                $rootScope.loading = false;
            }).error(function (data, status) {
                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, data.statusCode, data.message);
            });
    };

     $scope.getViewCostCenterDetailModal = function (row,rootID) {
        console.log('row Details',row);
        console.log('RootID',rootID);

        console.log('Here is Detail Modal Date',  $scope.dateRange)
        $rootScope.rootID = rootID;


        // $scope.fromDate = $scope.dateRange.start.format("YYYY-MM-DD");
        // $scope.toDate = $scope.dateRange.end.format("YYYY-MM-DD");



        $scope.fromDate = $rootScope.SelectedFromDate.format("YYYY-MM-DD");
        $scope.toDate = $rootScope.SelectedToDate.format("YYYY-MM-DD");


        

        
        $scope.costCenterProjectName = row.entity.project_name;
        $scope.getCostCenterDetailModal($scope.fromDate,$scope.toDate , rootID , row.entity.project_acronyms);
        $scope.ViewmodalInstance = $uibModal.open({
            size: 'lg',
            backdrop: 'static',
            templateUrl: 'components/costCenter/views/costCenter-detail-modal.html',
            scope: $scope
        });
    };

    $scope.closeViewModal = function () {
        $scope.ViewmodalInstance.close('cancelModal');
    };


     $scope.getViewCostCenterLedgerModal = function (row) {
        console.log('row Details',row);
        console.log('RootID',$rootScope.rootID);

        // $scope.fromDate = $scope.dateRange.start.format("YYYY-MM-DD");
        // $scope.toDate = $scope.dateRange.end.format("YYYY-MM-DD");


        $scope.fromDate = $rootScope.SelectedFromDate.format("YYYY-MM-DD");
        $scope.toDate = $rootScope.SelectedToDate.format("YYYY-MM-DD");


        $scope.costCenterLedgerName = row.entity.ledger_name;
        $scope.costCenterDetailName = row.entity.project_name;
        $scope.getCostCenterLedgerModal( $scope.fromDate,$scope.toDate , $rootScope.rootID ,row.entity.project_acronyms,row.entity.ledger_id);
        $scope.ViewLegderModalInstance = $uibModal.open({
            size: 'lg',
            backdrop: 'static',
            templateUrl: 'components/costCenter/views/costCenter-ledger-detail.html',
            scope: $scope
        });
    };

    $scope.closeLedgerViewModal = function () {
        $scope.ViewLegderModalInstance.close('cancelModal');
    };

$scope.initAssetLiabilityData = function(){

    $scope.SearchBy = {selected:{ id: 1, SearchBy:'Asset'}}
}


$scope.getCostCenterCommonReportForAssetLiabilityType= function(start,end , rootID){
$scope.getCostCenterCommonReportForAssetType(start,end , 3);
$scope.getCostCenterCommonReportForLiabilityType(start,end , 4);
}





// Define the CommonReportForIncome grid options
$scope.CommonReportForAsset = {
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
        { name: 'project_id', field: 'project_id', visible: false, width: '80' },
        {
            name: 'project_acronyms', field: 'project_acronyms' , visible:false
           // cellClass: function (grid, row, col, rowRenderIndex, colRenderIndex) {
           //     return row.entity.ledgerID === 0 ? 'red-cell' : '';
           // }
        },
        {
            name: 'Cost Center', field: 'project_name'
           // cellClass: function (grid, row, col, rowRenderIndex, colRenderIndex) {
           //     return row.entity.ledgerID === 0 ? 'red-cell' : '';
           // }
        },
        {
            name: 'Debit Amount',
            field: 'total_debit',
            width: '170',
            cellFilter: 'numberOrNull',
            headerCellClass: 'text-right',
            cellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{row.entity[col.field] | numberOrNull}}</div>',
            aggregationType: uiGridConstants.aggregationTypes.sum,
            footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{grid.appScope.currencyValue}} {{col.getAggregationValue() | number:2}}</div>',
        },
        {
            name: 'Credit Amount',
            field: 'total_credit',
            width: '170',
            cellFilter: 'numberOrNull',
            headerCellClass: 'text-right',
            cellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{row.entity[col.field] | numberOrNull}}</div>',
            aggregationType: uiGridConstants.aggregationTypes.sum,
            footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{grid.appScope.currencyValue}} {{col.getAggregationValue() | number:2}}</div>',
        },
            {
                field: '   ',
                name: '   ',
                category: 'details',
                enableColumnMenu: false,
                enableHiding: false,
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center"><button type="button"  class="btn btn-xs btn-default"  ng-click="grid.appScope.getViewCostCenterDetailModal(row,3)" uib-tooltip="View details" tooltip-append-to-body="true" tooltip-placement="bottom" ><i class="fa fa-info-circle"></i></button></div>',
                width: 50,
                enableHiding: false
            }

    ]
};
    $scope.getCostCenterCommonReportForAssetType = function (start,end , rootID) {
        $scope.message = '';
        $scope.loaderMessage = 'Fetching Details....';
        $scope.promise = null;
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        $scope.CommonReportForAsset.data = [];
        $scope.fromDate = start.format("YYYY-MM-DD");
        $scope.toDate = end.format("YYYY-MM-DD");

        $rootScope.SelectedFromDate= start.format("YYYY-MM-DD");
        $rootScope.SelectedToDate= end.format("YYYY-MM-DD");

        var data = {
            "fromDate": $scope.fromDate,
            "toDate": $scope.toDate,
            "rootID":rootID,
            "acronyms":'',
            "ledgerID":0
        };

        $scope.promise = CostService.getCostCenterCommonReportForAllTypeApi(data, config)
            .success(function (data, status, headers, config) {
                console.log(data);
                $scope.CommonReportForAsset.data=data.data;
                $rootScope.loading = false;
            }).error(function (data, status) {
                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, data.statusCode, data.message);
            });
    };



    // Define the CommonReportForIncome grid options
$scope.CommonReportForLiability = {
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
        { name: 'project_id', field: 'project_id', visible: false, width: '80' },
        {
            name: 'project_acronyms', field: 'project_acronyms' , visible:false
           // cellClass: function (grid, row, col, rowRenderIndex, colRenderIndex) {
           //     return row.entity.ledgerID === 0 ? 'red-cell' : '';
           // }
        },
        {
            name: 'Cost Center', field: 'project_name'
           // cellClass: function (grid, row, col, rowRenderIndex, colRenderIndex) {
           //     return row.entity.ledgerID === 0 ? 'red-cell' : '';
           // }
        },
        {
            name: 'Debit Amount',
            field: 'total_debit',
            width: '170',
            cellFilter: 'numberOrNull',
            headerCellClass: 'text-right',
            cellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{row.entity[col.field] | numberOrNull}}</div>',
            aggregationType: uiGridConstants.aggregationTypes.sum,
            footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{grid.appScope.currencyValue}} {{col.getAggregationValue() | number:2}}</div>',
        },
        {
            name: 'Credit Amount',
            field: 'total_credit',
            width: '170',
            cellFilter: 'numberOrNull',
            headerCellClass: 'text-right',
            cellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{row.entity[col.field] | numberOrNull}}</div>',
            aggregationType: uiGridConstants.aggregationTypes.sum,
            footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{grid.appScope.currencyValue}} {{col.getAggregationValue() | number:2}}</div>',
        },
            {
                field: '   ',
                name: '   ',
                category: 'details',
                enableColumnMenu: false,
                enableHiding: false,
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center"><button type="button"  class="btn btn-xs btn-default"  ng-click="grid.appScope.getViewCostCenterDetailModal(row,4)" uib-tooltip="View details" tooltip-append-to-body="true" tooltip-placement="bottom" ><i class="fa fa-info-circle"></i></button></div>',
                width: 50,
                enableHiding: false
            }

    ]
};
    $scope.getCostCenterCommonReportForLiabilityType = function (start,end , rootID) {
        $scope.message = '';
        $scope.loaderMessage = 'Fetching Details....';
        $scope.promise = null;
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        $scope.CommonReportForLiability.data = [];
        $scope.fromDate = start.format("YYYY-MM-DD");
        $scope.toDate = end.format("YYYY-MM-DD");

        $rootScope.SelectedFromDate= start.format("YYYY-MM-DD");
        $rootScope.SelectedToDate= end.format("YYYY-MM-DD");

        var data = {
            "fromDate": $scope.fromDate,
            "toDate": $scope.toDate,
            "rootID":rootID,
            "acronyms":'',
            "ledgerID":0
        };

        $scope.promise = CostService.getCostCenterCommonReportForAllTypeApi(data, config)
            .success(function (data, status, headers, config) {
                console.log(data);
                $scope.CommonReportForLiability.data=data.data;
                $rootScope.loading = false;
            }).error(function (data, status) {
                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, data.statusCode, data.message);
            });
    };



$scope.getCostCenterCommonReportForAllTypePrintApi = function(start,end , FirstRootID, secondRootID , type){

        $scope.message = '';
        $scope.loaderMessage = 'Loading Details....';
        $scope.promise = null;
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        $scope.fromDate = start.format("YYYY-MM-DD");
        $scope.toDate = end.format("YYYY-MM-DD");
        var data = {
            "fromDate": $scope.fromDate,
            "toDate": $scope.toDate,
            "rootID": FirstRootID + ',' + secondRootID
        };

        console.log("Payload", data)

        $scope.promise = CostService.getCostCenterCommonReportForAllTypePrintApi(data, config)
            .success(function (data, status, headers, config) {
                console.log(data);
                $scope.ExportToExcel(data.data ,  $scope.fromDate , $scope.toDate , type)
                $rootScope.loading = false;
            }).error(function (data, status) {
                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, data.statusCode, data.message);
            });
}

    
$scope.ExportToExcel = async function (data , start,end ,type) {

    console.log("Date",start.format("YYYY"),end.format("YYYY"), $rootScope.orgName );
    console.log("Data",data  );
    console.log('Type', type)


    try {
        const columns = [
            { header: "Tx Number", key: "tx_number" },
            { header: "Tx Date", key: "tx_date" },
            { header: "Root Group name", key: "root_group_name" },
            { header: "Group Name", key: "group_name" },
            { header: "Name of the Ledger", key: "ledger_name" },
            { header: "Project name", key: "project_name" },
            { header: "Description", key: "description" },
            { header: "Total Debit", key: "total_debit" },
            { header: "Total Credit", key: "total_credit" },
        ];

        // Validate
        if (!data || !data.length) {
            alert("No data available!");
            return;
        }
    const ExportedExcelName = `${type} ${start.format("YYYY")} - ${end.format("YYYY")}` ;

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

     const totalRow = sheet.addRow(
    columns.map((c, i) => {
        if (i === 0) return "Total";

        // Only sum debit & credit
        if (c.key === "total_debit" || c.key === "total_credit") {
            const sum = data.reduce((acc, r) => {
                const n = parseFloat(r[c.key]);
                return acc + (isNaN(n) ? 0 : n);
            }, 0);
            return sum.toFixed(2);
        }

        return ""; // other columns stay empty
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


    
$scope.ExportCostCenterIncomeExpenseSummaryToExcel = async function (data , start,end , type ) {

    console.log("Date",start.format("YYYY"),end.format("YYYY"), $rootScope.orgName );
    console.log("Data",data  );
    console.log('Type', type)

    try {
        const columns = [
            { header: "Cost Center Name", key: "project_acronyms" },
            { header: "Total Debit", key: "total_debit" },
            { header: "Total Credit", key: "total_credit" },
        ];

        // Validate
        if (!data || !data.length) {
            alert("No data available!");
            return;
        }
    const ExportedExcelName = `${type} ${start.format("YYYY")} - ${end.format("YYYY")}` ;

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

     const totalRow = sheet.addRow(
    columns.map((c, i) => {
        if (i === 0) return "Total";

        // Only sum debit & credit
        if (c.key === "total_debit" || c.key === "total_credit") {
            const sum = data.reduce((acc, r) => {
                const n = parseFloat(r[c.key]);
                return acc + (isNaN(n) ? 0 : n);
            }, 0);
            return sum.toFixed(2);
        }

        return ""; // other columns stay empty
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






   $scope.CostCenterAdvanceSearchList = [
        { id: 1, SearchBy: 'Income' },
        { id: 2, SearchBy: 'Expense' },
        { id: 3, SearchBy: 'Asset' },
        { id: 4, SearchBy: 'Liability' },
    ]

    $scope.SearchBy = { selected: null };


      $scope.SearchByFunction = function (id , start , end) {
        console.log(id);
        if (id == 1 || id == 2) {
            $scope.getCostCenterCommonReportForAllType(start,end);
        } else if (id == 3 || id == 4) {
          $scope.getCostCenterCommonReportForAssetLiabilityType(start,end);
        } else{


        }
    }


    //Update report group grid row 
    $scope.editReportGroupRow = function (row) {
        console.log(row);
            $scope.itemID = row.entity.entry_id;
            $scope.LineItemOrgID = row.entity.org_id;
            $scope.LineItemLedgerID = row.entity.ledger_id;
            $scope.projectAcronyms  = row.entity.project_acronyms;

            $scope.ReportmodalInstance = $uibModal.open({
                size: 'm',
                backdrop: 'static',
                templateUrl: 'components/costCenter/views/updateLineItemTagsModal.html',
                scope: $scope

            });
    };

    $scope.closeReportModal = function () {
        $('body').removeClass('modal-open').css('padding-right', '');
        $scope.ReportmodalInstance.close('cancelModal');
    };


    $scope.lineItemTags = {selected :null};


    //$scope.getCostCenterLedgerModal( $scope.fromDate,$scope.toDate , $rootScope.rootID ,row.entity.project_acronyms,row.entity.ledger_id);


    $scope.updateReportGroupTxLineItem = function () {


        console.log('here is data', $scope.lineItemTags);

        if ($scope.lineItemTags.selected == null || $scope.lineItemTags.selected == '') {
            $scope.lineItemTags = '';
        } else {
            $scope.lineItemTags = ArrayService.createProjectTagStringByArray($scope.lineItemTags.selected);
        }

        $scope.loaderMessage = 'Updating report group ....';
        $scope.promise = null;
        var config = { headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' } };
        var data = {
            "orgID": $scope.LineItemOrgID,
            "invLineItemID": 0,
            "transactionType": '',
            "txLineItemID": $scope.itemID,
            "txTags": $scope.lineItemTags
        };
        console.log(data);
        $scope.promise = AccountService.updateReportGroupTxLineItemApi(data, config)
            .success(function (data, status, headers, config) {
                $scope.closeReportModal();

                 $rootScope.$broadcast('REFRESH_TRANSACTION_VIEW', $scope.fromDate,$scope.toDate , $rootScope.rootID ,$scope.projectAcronyms,$scope.LineItemLedgerID);
                $rootScope.resultModal('1', 'Success', data.message, '', true, false);

                $rootScope.loading = false;
            }).error(function (data, status) {
                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, data.status, data.message);
            });
    }


    $scope.$on('REFRESH_TRANSACTION_VIEW', function (e, fromDate,toDate , rootID ,projectAcronyms,LineItemLedgerID) {
                $scope.getCostCenterLedgerModal(fromDate,toDate , rootID ,projectAcronyms,LineItemLedgerID);  
                $scope.getCostCenterDetailModal(fromDate,toDate , rootID , projectAcronyms);
                $scope.getCostCenterCommonReportForAllType(fromDate,toDate);
                $scope.getCostCenterCommonReportForAssetLiabilityType(fromDate,toDate)
		       
        });


});

