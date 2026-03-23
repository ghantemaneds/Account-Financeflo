var app = angular.module("report-controller", [])
app.controller('ReportController', function ($rootScope, $scope, $q, $http, $timeout, $location, $routeParams, $cookies, uiGridConstants, $filter, $window, $uibModal, reportService,AccountService, uiGridValidateService) {


	// $scope.getIncomeExpenseScreen = function () {
	// 	$location.path('components/profitLoss/views/profitloss');
	// };

	$scope.getRecieptPaymentScreen = function () {
		$location.path('components/report/views/recieptVspayment');
	};

	$scope.getRecieptPaymentTFormat = function () {
		$location.path('components/report/views/RecieptVsPaymentTformat');
	};

	$scope.getCashFlowScreen = function () {
		$location.path('components/report/views/cashFlow-statement')
	};

	$scope.getCashFlowTformatScreen = function () {
		$location.path('components/report/views/cashFlowTformat')
	};

	$scope.getProfitLossScreen = function () {
		$location.path('components/profitLoss/views/profitloss');
	};

	$scope.getProfitLossTFormat = function () {
		$location.path('components/profitLoss/views/profitlossTformat');
	};

	$scope.getBalanceSheetScreen = function () {
		$location.path('components/BalanceSheet/views/balancesheet');
	};

	// $scope.getBalanceSheetTformatScreen = function () {
	// 	$location.path('components/BalanceSheet/views/balanceSheetTformat');
	// };

	$scope.TformatScreen = function () {
		$location.path('components/BalanceSheet/views/Tformat');
	};

	$scope.getTrialBalanceScreen = function () {
		$location.path('components/Trialbalance/views/trialbalance')
	};

	$scope.getConsolidatedProfitLossScreen = function () {
		$location.path('components/report/views/ConsolidatedProfitLoss');
	};

	$scope.getConProfitLossTformat = function () {
		$location.path('components/report/views/ConProfitLossTFormat');
	};

	$scope.getConsolidatedBalanceSheetScreen = function () {
		$location.path('components/report/views/ConsolidatedBalanceSheet');
	};

	$scope.getConsBalanceSheetTformat = function () {
		$location.path('components/report/views/ConBalanceSheetTFormat');
	};

	$scope.getConsolidatedTrialBalanceScreen = function () {
		$location.path('components/report/views/ConsolidatedTrialBalance')
	};

	$scope.getConsolidatedCashFlowScreen = function () {
		$location.path('components/report/views/ConsolidatedCashFlow')
	};

	$scope.getConsolidatedCashFlowTformat = function () {
		$location.path('components/report/views/ConsCashFlowTFormat')
	};


$scope.getConsolidatedFinancialBalanceSheetReport = function () {
		$location.path('components/report/views/consolidated-Financial-BalanceSheet')
	};
	$scope.getConsolidatedFinancialTrailBalanceReport = function () {
		$location.path('components/report/views/consolidated-financial-TrialBalance')
	};

	$scope.AdvanceSearchTypeList = [
        //{ id: 1, SearchBy: 'Ind AS Format' },
        { id: 3, SearchBy: 'Horizontal Format' },
        { id: 4, SearchBy: 'Vertical Format' },
    ]



$scope.dateRange = moment().range(
                       moment().startOf("year").add(0, "year").add(+3, "month").startOf("month"),
                      moment().endOf("year").add(3, "month").endOf("month")
                   )


	$scope.AdvanceSearchList = [
		{ id: 1, SearchBy:'Standard Report'},
		{id: 3, SearchBy:'T Format Report'},
	]

	$scope.ReportTypeList = [
		{ id: 1, SearchBy:'Income '},
		{id: 2, SearchBy:'Expense '},
	]

	$scope.SearchBy ={selected:null}
// 	1) Group Standard Format
// 2) Ledger Standard Format
// 3) Group T Format 
// 4) Ledger T Format

	//----------------------------- getFormatModal ---------------------------//
	$scope.getFormatModal = function () {
		$scope.modalInstance = $uibModal.open({
			size: 'lg',
			backdrop: 'static',
			templateUrl: 'components/report/views/formatModal.html',
			scope: $scope
		});
	};

	//----------------------------- getIncomeExpenseFormatModal ---------------------------//
	$scope.getIncomeExpenseFormatModal = function () {
		$scope.modalInstance = $uibModal.open({
			size: 'lg',
			backdrop: 'static',
			templateUrl: 'components/report/views/IncomeExpenseformatModal.html',
			scope: $scope
		});
	};

	//----------------------------- getFormatModal ---------------------------//
	$scope.getRecieptVsPaymentFormatModal = function () {
		$scope.modalInstance = $uibModal.open({
			size: 'lg',
			backdrop: 'static',
			templateUrl: 'components/report/views/RecieptVsPaymentFormatModal.html',
			scope: $scope
		});
	};

	//----------------------------- getFormatModal ---------------------------//
	$scope.getCashFlowFormatModal = function () {
		$scope.modalInstance = $uibModal.open({
			size: 'lg',
			backdrop: 'static',
			templateUrl: 'components/report/views/CashFlowFormatModal.html',
			scope: $scope
		});
	};

	//----------------------------- getBalanceSheetFormatModal ---------------------------//
	$scope.getBalanceSheetFormatModal = function () {
		$scope.modalInstance = $uibModal.open({
			size: 'lg',
			backdrop: 'static',
			templateUrl: 'components/report/views/balanceSheetFormatModal.html',
			scope: $scope
		});
	};

	//----------------------------- getConsolidatedProfitLossFormatModal ---------------------------//
	$scope.getConsolidatedProfitLossFormatModal = function () {
		$scope.modalInstance = $uibModal.open({
			size: 'lg',
			backdrop: 'static',
			templateUrl: 'components/report/views/ConsolidatedProfitLossFormatModal.html',
			scope: $scope
		});
	};

	//----------------------------- getConsBalanceSheetFormatModal ---------------------------//
	$scope.getConsBalanceSheetFormatModal = function () {
		$scope.modalInstance = $uibModal.open({
			size: 'lg',
			backdrop: 'static',
			templateUrl: 'components/report/views/ConBalancesheetFormatModal.html',
			scope: $scope
		});
	};

	//----------------------------- getConsCashFlowFormatModal ---------------------------//
	$scope.getConsCashFlowFormatModal = function () {
		$scope.modalInstance = $uibModal.open({
			size: 'lg',
			backdrop: 'static',
			templateUrl: 'components/report/views/ConCashFlowFormatModal.html',
			scope: $scope
		});
	};


	$scope.closeModal = function () {
		$scope.modalInstance.close('cancelModal');
	};

	//RecieptVsPayment		  
	$scope.RecieptVsPaymentList = {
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

		rowTemplate: rowTemplateA(),

		onRegisterApi: function (gridApi) {
			$scope.gridApi = gridApi;

		},

		columnDefs: [
			{ name: 'groupID', field: 'groupID', enableColumnMenu: false, visible: false, enableHiding: false },
			{ name: 'Item', field: 'groupName', enableColumnMenu: false, enableHiding: false },
			{ name: 'txType', field: 'txType', enableColumnMenu: false, visible: false, enableHiding: false },
			{ name: 'Amount', field: 'totalAmount', width: '200', headerCellClass: 'text-right', enableHiding: false, enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.groupID != \'0\' "  ng-click="grid.appScope.ViewCategoryDetailsScreen(row)" "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.groupName == \'TOTAL\' || row.entity.groupName==\'Excess of Receipt Over Payment\' || row.entity.groupName==\'Excess of Payment Over Receipt\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>' },
		]
	};


	//RecieptVsPayment Quaterly
	$scope.RecieptVsPaymentQuaterlyList = {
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

		rowTemplate: rowTemplateA(),

		onRegisterApi: function (gridApi) {
			$scope.gridApi = gridApi;

		},
		columnDefs: [
			{ name: 'groupID', field: 'groupID', enableColumnMenu: false, visible: false, enableHiding: false },
			{ name: 'txType', field: 'txType', enableColumnMenu: false, visible: false, enableHiding: false },
			{ name: 'Item', field: 'groupName', enableColumnMenu: false, enablePinning: true, pinnedLeft: true, enableHiding: false },
			{ name: 'April - June', field: 'q1Amt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.groupID != \'0\' "  ng-click="grid.appScope.ViewCategoryDetailsScreen(row)" "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.groupName == \'TOTAL\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>' },
			{ name: 'July - September', field: 'q2Amt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.groupID != \'0\' "  ng-click="grid.appScope.ViewCategoryDetailsScreen(row)" "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.groupName == \'TOTAL\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>' },
			{ name: 'October - December', field: 'q3Amt', width: '170', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.groupID != \'0\' "  ng-click="grid.appScope.ViewCategoryDetailsScreen(row)" "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.groupName == \'TOTAL\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>' },
			{ name: 'January - March', field: 'q4Amt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.groupID != \'0\' "  ng-click="grid.appScope.ViewCategoryDetailsScreen(row)" "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.groupName == \'TOTAL\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>' },
		]
	};

	//RecieptVsPayment Monthly
	$scope.RecieptVsPaymentMonthlyList = {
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

		rowTemplate: rowTemplateA(),

		onRegisterApi: function (gridApi) {
			$scope.gridApi = gridApi;
		},

		columnDefs: [
			{ name: 'groupID', field: 'groupID', enableColumnMenu: false, visible: false, enableHiding: false },
			{ name: 'txType', field: 'txType', enableColumnMenu: false, visible: false, enableHiding: false },
			{ name: 'Item', field: 'groupName', enableColumnMenu: false, width: '200', enableHiding: false, enablePinning: true, pinnedLeft: true },
			{ name: 'April', field: 'aprAmt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.groupID != \'0\' "  ng-click="grid.appScope.ViewCategoryDetailsScreen(row)" "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.groupName == \'TOTAL\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>' },
			{ name: 'May', field: 'mayAmt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.groupID != \'0\' "  ng-click="grid.appScope.ViewCategoryDetailsScreen(row)" "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.groupName == \'TOTAL\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>' },
			{ name: 'June', field: 'junAmt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.groupID != \'0\' "  ng-click="grid.appScope.ViewCategoryDetailsScreen(row)" "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.groupName == \'TOTAL\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>' },
			{ name: 'July', field: 'julAmt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.groupID != \'0\' "  ng-click="grid.appScope.ViewCategoryDetailsScreen(row)" "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.groupName == \'TOTAL\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>' },
			{ name: 'August', field: 'augAmt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.groupID != \'0\' "  ng-click="grid.appScope.ViewCategoryDetailsScreen(row)" "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.groupName == \'TOTAL\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>' },
			{ name: 'September', field: 'septAmt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.groupID != \'0\' "  ng-click="grid.appScope.ViewCategoryDetailsScreen(row)" "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.groupName == \'TOTAL\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>' },
			{ name: 'October', field: 'octAmt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.groupID != \'0\' "  ng-click="grid.appScope.ViewCategoryDetailsScreen(row)" "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.groupName == \'TOTAL\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>' },
			{ name: 'November', field: 'novAmt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.groupID != \'0\' "  ng-click="grid.appScope.ViewCategoryDetailsScreen(row)" "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.groupName == \'TOTAL\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>' },
			{ name: 'December', field: 'decAmt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.groupID != \'0\' "  ng-click="grid.appScope.ViewCategoryDetailsScreen(row)" "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.groupName == \'TOTAL\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>' },
			{ name: 'January', field: 'janAmt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.groupID != \'0\' "  ng-click="grid.appScope.ViewCategoryDetailsScreen(row)" "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.groupName == \'TOTAL\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>' },
			{ name: 'February', field: 'febAmt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.groupID != \'0\' "  ng-click="grid.appScope.ViewCategoryDetailsScreen(row)" "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.groupName == \'TOTAL\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>' },
			{ name: 'March', field: 'marAmt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.groupID != \'0\' "  ng-click="grid.appScope.ViewCategoryDetailsScreen(row)" "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.groupName == \'TOTAL\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>' },
		]
	};

	function rowTemplateA() {
		return '<div ng-class="{ \'text-info text-bold\': grid.appScope.rowFormatIncA( row ),\'text-success text-bold\': grid.appScope.rowFormatterA( row ), }">' +
			'  <div ng-if="row.entity.merge">{{row.entity.title}}</div>' +
			'  <div ng-if="!row.entity.merge" ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div>' +
			'</div>';
	};

	// Access outside scope functions from row template
	$scope.rowFormatIncA = function (row) {
		return row.entity.groupName === 'RECEIPT' || row.entity.groupName === 'PAYMENT' || row.entity.categoryName === 'CASH IN FLOW' || row.entity.categoryName === 'CASH OUT FLOW' || row.entity.groupName === 'CASH OUT FLOW' || row.entity.groupName === 'CASH IN FLOW';
	};
	$scope.rowFormatterA = function (row) {
		return row.entity.groupName === 'TOTAL' || row.entity.groupName === 'Excess of Receipt Over Payment' || row.entity.groupName === 'Excess of Payment Over Receipt' || row.entity.groupName === 'Net cash out flow' || row.entity.groupName === 'Net cash in flow';
	};




	//----------------------- Receivable List --------------------------//
	$scope.receivableList = {
		enableColumnResizing:true,
		enableFiltering:true,
		enableSorting:true,
		enableGridMenu:true,
		showGridFooter:true,
		showColumnFooter:true,
		fastWatch:true,
		multiSelect:true,
		enableCellEditOnFocus:true,
		exporterMenuPdf: false,
		enableColumnMenus: false,
	
		onRegisterApi: function (gridApi) {
		  $scope.gridApi = gridApi;
		},
	
		columnDefs: [
		  { name: 'ID' , field:'ledger_id',visible:false},
		  { name: 'Name', field: 'ledgerName', width: '50%'},
		  {
			name: 'Closing Balance', field: 'closingBalance', width:'12%',cellFilter:'numberOrNull',width: '50%',headerCellClass: 'highlightFilteredHeader text-left', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:left">{{row.entity[col.field] | numberOrNull}}</div>',
			filterHeaderTemplate: '<div class="ui-grid-filter-container" style="font-size:11px" ng-repeat="colFilter in col.filters" ng-change="grid.appScope.changedValue(colFilter.term)" ><div my-custom-dropdown></div></div>', 
					 filter: { 
			   term: 1,
					  //type: uiGridConstants.filter.SELECT,
			  options: [ {id: 1, value: 'Amount greater than 0'}, {id: 2, value: 'Amount less than 0'}, {id: 3, value: 'Amount is 0'}, {id: 4, value: 'All'}],   
					  condition: function (searchTerm, cellValue) {
			  return searchTerm == 0 || searchTerm == null || (searchTerm == 1 && cellValue > 0) || (searchTerm == 2 &&  cellValue < 0) || (searchTerm == 3 && (cellValue == 0)) || (searchTerm == 4 );
					  }
			 },
		   aggregationType:uiGridConstants.aggregationTypes.sum,footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:left"><i class="fa fa-rupee-sign"></i> {{col.getAggregationValue()| number:2}} <span ng-show="false">{{grid.appScope.totalReceAmt=col.getAggregationValue()}}</span></div>' },		
		  // { name: 'Closing Balance', field: 'closing_balance', enableFiltering:false, width: '50%',enablePinning:true,pinnedLeft:true,headerCellClass: 'text-left', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:left">{{row.entity[col.field] | numberOrNull}}</div>'
		  // ,aggregationType:uiGridConstants.aggregationTypes.sum,footerCellTemplate: '<div class="ui-grid-cell-contents" style=";color: black;text-align:left">{{grid.appScope.currencyValue}} {{col.getAggregationValue()| number:2}}</div>'},	
		  { name: 'SubGroup id', field: 'sub_group_id', width: '25%' , visible: false},
		  { name: 'IsDetected', field: 'is_deleted', width: '15%', visible: false },
		  { name: 'Sum Credit', field: 'sumCredit', width: '15%', visible: false },
		  { name: 'Sum Debit', field: 'sumDebit', width: '15%', visible: false },
		 
		]
	  };

	  //----------------------- Bill List --------------------------//
  $scope.payableList = {
    enableColumnResizing:true,
    enableFiltering:true,
    enableSorting:true,
    enableGridMenu:true,
    showGridFooter:true,
    showColumnFooter:true,
    fastWatch:true,
    multiSelect:true,
    enableCellEditOnFocus:true,
    exporterMenuPdf: false,
    enableColumnMenus: false,

    onRegisterApi: function (gridApi) {
      $scope.gridApi = gridApi;
    },

    columnDefs: [
      { name: 'ID' , field:'ledger_id',visible:false},
      { name: 'Name', field: 'ledgerName', width: '50%'},
      {
        name: 'Closing Balance', field: 'closingBalance', width:'12%',cellFilter:'numberOrNull',width: '50%',headerCellClass: 'highlightFilteredHeader text-left', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:left">{{row.entity[col.field] | numberOrNull}}</div>',
        filterHeaderTemplate: '<div class="ui-grid-filter-container" style="font-size:11px" ng-repeat="colFilter in col.filters" ng-change="grid.appScope.changedValue(colFilter.term)" ><div my-custom-dropdown></div></div>', 
                 filter: { 
           term: 1,
                  //type: uiGridConstants.filter.SELECT,
          options: [ {id: 1, value: 'Amount greater than 0'}, {id: 2, value: 'Amount less than 0'}, {id: 3, value: 'Amount is 0'}, {id: 4, value: 'All'}],   
                  condition: function (searchTerm, cellValue) {
          return searchTerm == 0 || searchTerm == null || (searchTerm == 1 && cellValue > 0) || (searchTerm == 2 &&  cellValue < 0) || (searchTerm == 3 && (cellValue == 0)) || (searchTerm == 4 );
                  }
         },
       aggregationType:uiGridConstants.aggregationTypes.sum,footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:left"><i class="fa fa-rupee-sign"></i> {{col.getAggregationValue()| number:2}} <span ng-show="false">{{grid.appScope.totalReceAmt=col.getAggregationValue()}}</span></div>' },		
      // { name: 'Closing Balance', field: 'closing_balance', enableFiltering:false, width: '50%',enablePinning:true,pinnedLeft:true,headerCellClass: 'text-left', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:left">{{row.entity[col.field] | numberOrNull}}</div>'
      // ,aggregationType:uiGridConstants.aggregationTypes.sum,footerCellTemplate: '<div class="ui-grid-cell-contents" style=";color: black;text-align:left">{{grid.appScope.currencyValue}} {{col.getAggregationValue()| number:2}}</div>'},	
      { name: 'SubGroup id', field: 'sub_group_id', width: '25%' , visible: false},
      { name: 'IsDetected', field: 'is_deleted', width: '15%', visible: false },
      { name: 'Sum Credit', field: 'sumCredit', width: '15%', visible: false },
      { name: 'Sum Debit', field: 'sumDebit', width: '15%', visible: false },
     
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
            { name: 'Note', field: 'description', visible: false },
            {
                name: 'debit (?)',
                field: 'debitAmt',
                width: 110,
                cellTemplate: '<div class="ui-grid-cell-contents" ><span ng-if="row.entity.debitAmt == null ">0</span><span ng-if="row.entity.debitAmt !==\'0\'">{{row.entity.debitAmt}}</span></div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:left">  {{col.getAggregationValue()| number:2}}</div>',
            },
            {
                name: 'credit (?)',
                field: 'creditAmt',
                width: 110,
                cellTemplate: '<div class="ui-grid-cell-contents" ><span ng-if="row.entity.creditAmt == null ">0</span><span ng-if="row.entity.creditAmt !==\'0\'">{{row.entity.creditAmt}}</span></div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:left">  {{col.getAggregationValue()| number:2}}</div>',
            },
            { name: 'balance (?)', field: 'balance', width: 130, width: 80, visible: false },

        ]
    };


//---------------------- Cash Flow ledgerList --------------------------//
    $scope.CashFlowLedgerDetailsList = {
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
            { name: 'Id', field: 'ledgerID', width: 80, visible: false },
            { name: 'RootGroup ID', field: 'rootGroupID', width: 80, visible: false },
            {
                name: 'ledgerName',
                field: 'ledgerName',
            },
            {
                name: 'Group name',
                field: 'groupName',
		visible:false
            },
            { name: 'Amount', field: 'totalAmount', width: 130, width: 100, visible: true, 
		aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:left">  {{col.getAggregationValue()| number:2}}</div>',
	    },

        ]
    };
    //---------------------- ledgerList --------------------------//
    $scope.ConsolidatedLedgerDetailList = {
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
            { name: 'Id', field: 'ledgerID', width: 80, visible: false },
            // { name: 'Date', field: 'transactionDate', width: 100, cellFilter: "date:'dd-MMM-yy'" },
            {
                name: 'ledgerName',
                field: 'ledgerName',
            },
			{
                name: 'debit (?)',
                field: 'drClsBal',
                width: 150,
				visible: true, 
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">  {{row.entity[col.field] | numberOrNull}}</div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">  {{col.getAggregationValue()| number:2}}</div>',
            },
            {
                name: 'credit (?)',
                field: 'crClsBal',
                width: 150,
				visible: true, 
				cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">  {{row.entity[col.field] | numberOrNull}}</div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">  {{col.getAggregationValue()| number:2}}</div>',
            },
            { name: 'Balance ', field: 'amount',
				cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">  {{row.entity[col.field] | numberOrNull}}</div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">  {{col.getAggregationValue()| number:2}}</div>',
				width:200, visible: false},

        ]
    };


   $scope.ConsolidatedCashFlowLedgerDetailList = {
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
            { name: 'Id', field: 'ledgerID', width: 80, visible: false },
            // { name: 'Date', field: 'transactionDate', width: 100, cellFilter: "date:'dd-MMM-yy'" },
            {
                name: 'ledgerName',
                field: 'ledgerName',
            },
			{
                name: 'debit (?)',
                field: 'drClsBal',
                width: 150,
				visible: false, 
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">  {{row.entity[col.field] | numberOrNull}}</div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">  {{col.getAggregationValue()| number:2}}</div>',
            },
            {
                name: 'credit (?)',
                field: 'crClsBal',
                width: 150,
				visible: false, 
				cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">  {{row.entity[col.field] | numberOrNull}}</div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">  {{col.getAggregationValue()| number:2}}</div>',
            },
            { name: 'Balance ', field: 'amount',
				cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">  {{row.entity[col.field] | numberOrNull}}</div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">  {{col.getAggregationValue()| number:2}}</div>',
				width:200, visible: true},

        ]
    };




  //--------------------------------NEW REPORT GRID----------------------------------------------//


		$scope.HorizontalAssetReportList = {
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
					cellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right"><a ng-click="grid.appScope.showConsolidatedBalanceSheetReportByGroupName(row)">{{row.entity[col.field] | numberOrNull}}</a></div>',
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
					cellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right"><a ng-click="grid.appScope.showConsolidatedBalanceSheetReportByGroupName(row)">{{row.entity[col.field] | numberOrNull}}</a></div>',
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
					cellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right"  ng-class="{\'bold\': row.entity.rootGroupName=== \'DIFF IN OPENING BALANCE\' || row.entity.rootGroupName=== \'Excess of Income over expenditure\'}"><a ng-click="grid.appScope.showConsolidatedBalanceSheetReportByGroupName(row)">{{COL_FIELD CUSTOM_FILTERS | numberOrNull}}</a></div>',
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
	





	//var yearData = JSON.parse($window.sessionStorage.getItem('financialYearData'));
	var yearData = JSON.parse($window.sessionStorage.getItem('financialYearData')) == null ? [{orgID: 35, fyName: "FY 24-25", startDate: "2024-04-01", endDate: "2025-03-31", countryCode: "IN"}]:JSON.parse($window.sessionStorage.getItem('financialYearData'));
	console.log(JSON.parse($window.sessionStorage.getItem('financialYearData')));
	console.log(yearData);

	$rootScope.fyName = {selected:{fyName:yearData[0].fyName,startDate:yearData[0].startDate,endDate:yearData[0].endDate}}; 




	//Get cash flow
	$scope.getRecieptVsPayment = function (fyName) {
		$scope.message = '';
		$scope.RecieptVsPaymentList.data = [];
		$scope.RecieptVsPaymentQuaterlyList.data = [];
		$scope.RecieptVsPaymentMonthlyList.data = [];

		if (fyName.startDate == null | fyName.startDate == undefined | fyName.endDate == null | fyName.endDate == undefined) {
			fyName.startDate = $rootScope.currentStartDate;
			fyName.endDate = $rootScope.currentendDate;
		};

		$scope.promise = null;
		$scope.loaderMessage = 'Fetching Reciept Vs Payment report ....';

		var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
		var data = { fromDate: fyName.startDate, toDate: fyName.endDate, orgID: $rootScope.orgID };

		$scope.promise = reportService.getmonthWiseReceiptPaymentBreakUpReport(data, config)

			.success(function (data, status, headers, config) {
				$scope.incExp = [];

				$scope.fromDate = data.yearObj.fromDate;
				$scope.toDate = data.yearObj.uptDate;
				if (data.yearObj.incomeTxList.length != 0 || data.yearObj.expenseTxList.length != 0) {

					var obj1 = [], obj2 = [], obj3 = [], obj4 = [], obj5 = [];
					obj1.groupName = 'RECEIPT';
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

					obj3.groupName = 'PAYMENT';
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

					$scope.RecieptVsPaymentList.data = $scope.incExp;

					//***********Quaterly income expense***************
					$scope.incExpQuaterly = [];
					$scope.incomeQuaterly = [];
					$scope.expenseQuaterly = [];

					var obj1 = [], obj2 = [], obj3 = [], obj4 = [], obj5 = [];
					obj1.groupName = 'RECEIPT';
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
					obj3.groupName = 'PAYMENT';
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

					$scope.RecieptVsPaymentQuaterlyList.data = $scope.incExpQuaterly;

					//*********Monthly income expense************
					$scope.incExpMonthly = [];
					$scope.incomeMonthly = [];
					$scope.expenseMonthly = [];

					var obj6 = [], obj7 = [], obj8 = [], obj9 = [], obj10 = [];
					obj6.groupName = 'RECEIPT';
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
					obj8.groupName = 'PAYMENT';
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

					$scope.RecieptVsPaymentMonthlyList.data = $scope.incExpMonthly;
				}
				$rootScope.loading = false;
			}).error(function (data, status) {
				$rootScope.loading = false;
				$rootScope.errorResponseHandler(status, data.statusCode, data.message);
			});
	};



	// $scope.getInitFyname = function () {
	// 	$scope.getRecieptVsPaymentTFormat();
	// };

	//Get cash flow
	$scope.getRecieptVsPaymentTFormat = function (fyName) {
		$scope.message = '';
		console.log(fyName);
		if (fyName.startDate == null | fyName.startDate == undefined | fyName.endDate == null | fyName.endDate == undefined) {
			fyName.startDate = $rootScope.currentStartDate;
			fyName.endDate = $rootScope.currentendDate;
		};

		$scope.promise = null;
		$scope.loaderMessage = 'Fetching Reciept Vs Payment report ....';

		var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
		var data = { fromDate: fyName.startDate, toDate: fyName.endDate, orgID: $rootScope.orgID };
		console.log(data);
		$scope.promise = reportService.getmonthWiseReceiptPaymentBreakUpReport(data, config)
			.success(function (data, status, headers, config) {
				console.log(data);

				$scope.incomeList = data.yearObj.incomeTxList;
				console.log($scope.incomeList);
				$scope.expenseList = data.yearObj.expenseTxList;
				console.log($scope.expenseList);

				$scope.totalIncExpList = data.yearObj;
				console.log($scope.totalIncExpList);

				$scope.currentInctotal = document.getElementById("total");
				$scope.currentInctotal = ($scope.totalIncExpList.incomeTotal + $scope.totalIncExpList.expOverInc);

				// $scope.previousInctotal = document.getElementById("prevtotal"); 
				// $scope.previousInctotal =  ($scope.totalIncExpList.prevIncTotal +  $scope.totalIncExpList.prevExpOverInc);

				$scope.currentExptotal = document.getElementById("total1");
				$scope.currentExptotal = ($scope.totalIncExpList.expenseTotal + $scope.totalIncExpList.incOverExp);

				// $scope.previousExptotal = document.getElementById("prevtotal1"); 
				// $scope.previousExptotal =  ($scope.totalIncExpList.prevExpTotal +  $scope.totalIncExpList.prevIncOverExp);


				$rootScope.loading = false;
			}).error(function (data, status) {
				$rootScope.loading = false;
				$rootScope.errorResponseHandler(status, data.statusCode, data.message);
			});

	};


	// print 
	$scope.printTableRVsP = function () {
		var originalContents, popupWin, printContents;
		originalContents = void 0;
		popupWin = void 0;
		printContents = void 0;
		printContents = document.getElementById("report").innerHTML;

		originalContents = document.body.innerHTML;
		popupWin = window.open();
		popupWin.document.open();

		popupWin.document.write("<html><head><div style=\" text-align: center;\"><h4><strong style=\"background-color:DodgerBlue;\">" + $rootScope.orgName + "</strong></h4>" +
			"<h5 ><strong style=\"background-color:DodgerBlue;\">  Reciept Vs Payment Report </strong></h5></div>" +
			"<link rel=\"stylesheet\" type=\"text/css\" href=\"/commonlib/styles/main.css\" /><link rel=\"stylesheet\" type=\"text/css\" href=\"/commonlib/styles/bootstrap.css\" /></head> <hr >" +
			"<body  onload=\"window.print()\">" + printContents + "</html>");

		return popupWin.document.close();

	};


	//Cash flow report		  
	$scope.cashFlowList = {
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
			{ name: 'Amount', field: 'totalAmount', width: '200', headerCellClass: 'text-right', enableHiding: false, enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.groupID != \'0\' "  ng-click="grid.appScope.ViewCategoryDetailsScreen(row)" "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.groupName == \'TOTAL\' || row.entity.groupName==\'Net cash out flow\' || row.entity.groupName==\'Net cash in flow\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>' },

		]
	};

	function rowTemplate3() {
		return '<div ng-class="{ \'text-info text-bold\': grid.appScope.rowFormatInc3( row ),\'text-success text-bold\': grid.appScope.rowFormatter5( row ), }">' +
			'  <div ng-if="row.entity.merge">{{row.entity.title}}</div>' +
			'  <div ng-if="!row.entity.merge" ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div>' +
			'</div>';
	};



	// Access outside scope functions from row template
	$scope.rowFormatInc3 = function (row) {
		return row.entity.categoryName === 'CASH IN FLOW' || row.entity.categoryName === 'CASH OUT FLOW' || row.entity.groupName === 'CASH OUT FLOW' || row.entity.groupName === 'CASH IN FLOW';
	};
	$scope.rowFormatter5 = function (row) {
		return row.entity.groupName === 'TOTAL' || row.entity.groupName === 'Net cash out flow' || row.entity.groupName === 'Net cash in flow' || row.entity.groupName === 'TOTAL';
	};

	//Cash flow report		  
	$scope.cashFlowListLedger = {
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

		rowTemplate: rowTemplate4(),

		onRegisterApi: function (gridApi) {
			$scope.gridApi = gridApi;

		},

		columnDefs: [
			{ name: 'groupID', field: 'groupID', enableColumnMenu: false, visible: false, enableHiding: false },
			{ name: 'Ledger Name', field: 'ledgerName', enableColumnMenu: false, enableHiding: false },
			{ name: 'txType', field: 'txType', enableColumnMenu: false, visible: false, enableHiding: false },
			{ name: 'Amount', field: 'totalAmount', width: '200', headerCellClass: 'text-right', enableHiding: false, enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.ledgerID != \'0\' "  ng-click="grid.appScope.ViewLedgerStatementDetailsScreen(row)" "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.ledgerName == \'TOTAL\' || row.entity.ledgerName==\'Net cash out flow\' || row.entity.ledgerName==\'Net cash in flow\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>' },

		]
	};

		$scope.AnnualCashFlowIncomeListLedger = {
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

		rowTemplate: rowTemplate4(),

		onRegisterApi: function (gridApi) {
			$scope.gridApi = gridApi;

		},

		columnDefs: [
			{ name: 'groupID', field: 'groupID', enableColumnMenu: false, visible: false, enableHiding: false },
			{ name: 'Account Name', field: 'ledgerName', enableColumnMenu: false, enableHiding: false,cellTemplate: `<div class="ui-grid-cell-contents" style="font-weight: {{ row.entity.ledgerName === 'Net Cash In/Out Flow' ? 'bold' : 'normal' }};">{{ row.entity[col.field] }}</div>` },
			{ name: 'txType', field: 'txType', enableColumnMenu: false, visible: false, enableHiding: false },
			{ name: 'Amount', field: 'totalAmount', width: '200', headerCellClass: 'text-right', enableHiding: false, enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs "  ng-click="grid.appScope.ViewLedgerStatementDetailsScreen(row)" "  uib-tooltip="View Account details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | number:2 }}</a></div>' },
		]
	};
	$scope.AnnualCashFlowExpenseListLedger = {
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

		rowTemplate: rowTemplate4(),

		onRegisterApi: function (gridApi) {
			$scope.gridApi = gridApi;

		},

		columnDefs: [
			{ name: 'groupID', field: 'groupID', enableColumnMenu: false, visible: false, enableHiding: false },
			{ name: 'Account Name', field: 'ledgerName', enableColumnMenu: false, enableHiding: false ,cellTemplate: `<div class="ui-grid-cell-contents" style="font-weight: {{ row.entity.ledgerName === 'Net Cash In/Out Flow' ? 'bold' : 'normal' }};">{{ row.entity[col.field] }}</div>`},
			{ name: 'txType', field: 'txType', enableColumnMenu: false, visible: false, enableHiding: false },
			{ name: 'Amount', field: 'totalAmount', width: '200', headerCellClass: 'text-right', enableHiding: false, enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs "  ng-click="grid.appScope.ViewLedgerStatementDetailsScreen(row)" "  uib-tooltip="View Account details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | number:2 }}</a></div>' },

		]
	};

	function rowTemplate4() {
		return '<div ng-class="{ \'text-info text-bold\': grid.appScope.rowFormatInc2( row ),\'text-success text-bold\': grid.appScope.rowFormatter4( row ), }">' +
			'  <div ng-if="row.entity.merge">{{row.entity.title}}</div>' +
			'  <div ng-if="!row.entity.merge" ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div>' +
			'</div>';
	};



	// Access outside scope functions from row template
	$scope.rowFormatInc2 = function (row) {
		return row.entity.categoryName === 'CASH IN FLOW' || row.entity.categoryName === 'CASH OUT FLOW' || row.entity.ledgerName === 'CASH OUT FLOW' || row.entity.ledgerName === 'CASH IN FLOW';
	};
	$scope.rowFormatter4 = function (row) {
		return row.entity.ledgerName === 'TOTAL' || row.entity.ledgerName === 'Net cash out flow' || row.entity.ledgerName === 'Net cash in flow' || row.entity.ledgerName === 'TOTAL';
	};

	//cash flow Quaterly
	$scope.cashFlowQuaterlyList = {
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
			{ name: 'April - June', field: 'q1Amt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.groupID != \'0\' "  ng-click="grid.appScope.ViewCategoryDetailsScreen(row)" "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.groupName == \'TOTAL\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>' },
			{ name: 'July - September', field: 'q2Amt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.groupID != \'0\' "  ng-click="grid.appScope.ViewCategoryDetailsScreen(row)" "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.groupName == \'TOTAL\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>' },
			{ name: 'October - December', field: 'q3Amt', width: '170', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.groupID != \'0\' "  ng-click="grid.appScope.ViewCategoryDetailsScreen(row)" "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.groupName == \'TOTAL\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>' },
			{ name: 'January - March', field: 'q4Amt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.groupID != \'0\' "  ng-click="grid.appScope.ViewCategoryDetailsScreen(row)" "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.groupName == \'TOTAL\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>' },

		]
	};

//cash flow Quaterly
	$scope.cashFlowExpenseQuaterlyList = {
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
			{ name: 'Account Name', field: 'ledgerName', enableColumnMenu: false, enablePinning: true, pinnedLeft: true, enableHiding: false ,cellTemplate: `<div class="ui-grid-cell-contents" style="font-weight: {{ row.entity.ledgerName === 'Net Cash In/Out Flow' ? 'bold' : 'normal' }};">{{ row.entity[col.field] }}</div>`},
			{ name: 'April - June', field: 'q1Amt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs "  ng-click="grid.appScope.ViewCategoryDetailsScreen(row)" "  uib-tooltip="View Account details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | number:2 }}</a></div>' },
			{ name: 'July - September', field: 'q2Amt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false,  cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs "  ng-click="grid.appScope.ViewCategoryDetailsScreen(row)" "  uib-tooltip="View Account details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | number:2 }}</a></div>' },
			{ name: 'October - December', field: 'q3Amt', width: '170', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false,  cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs "  ng-click="grid.appScope.ViewCategoryDetailsScreen(row)" "  uib-tooltip="View Account details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | number:2 }}</a></div>' },
			{ name: 'January - March', field: 'q4Amt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false,  cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs "  ng-click="grid.appScope.ViewCategoryDetailsScreen(row)" "  uib-tooltip="View Account details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | number:2 }}</a></div>' },

		]
	};
	//cash flow Quaterly
	$scope.cashFlowIncomeQuaterlyList = {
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
			{ name: 'Account Name', field: 'ledgerName', enableColumnMenu: false, enablePinning: true, pinnedLeft: true, enableHiding: false,cellTemplate: `<div class="ui-grid-cell-contents" style="font-weight: {{ row.entity.ledgerName === 'Net Cash In/Out Flow' ? 'bold' : 'normal' }};">{{ row.entity[col.field] }}</div>` },
			{ name: 'April - June', field: 'q1Amt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs "  ng-click="grid.appScope.ViewCategoryDetailsScreen(row)" "  uib-tooltip="View Account details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | number:2 }}</a></div>' },
			{ name: 'July - September', field: 'q2Amt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false,  cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs "  ng-click="grid.appScope.ViewCategoryDetailsScreen(row)" "  uib-tooltip="View Account details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | number:2 }}</a></div>' },
			{ name: 'October - December', field: 'q3Amt', width: '170', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false,  cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs "  ng-click="grid.appScope.ViewCategoryDetailsScreen(row)" "  uib-tooltip="View Account details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | number:2 }}</a></div>' },
			{ name: 'January - March', field: 'q4Amt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false,  cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs "  ng-click="grid.appScope.ViewCategoryDetailsScreen(row)" "  uib-tooltip="View Account details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | number:2 }}</a></div>' },

		]
	};


	//Cash flow Monthly
	$scope.cashFlowMonthlyList = {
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
			{ name: 'April', field: 'aprAmt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.groupID != \'0\' "  ng-click="grid.appScope.ViewCategoryDetailsScreen(row)" "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.groupName == \'TOTAL\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>' },
			{ name: 'May', field: 'mayAmt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.groupID != \'0\' "  ng-click="grid.appScope.ViewCategoryDetailsScreen(row)" "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.groupName == \'TOTAL\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>' },
			{ name: 'June', field: 'junAmt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.groupID != \'0\' "  ng-click="grid.appScope.ViewCategoryDetailsScreen(row)" "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.groupName == \'TOTAL\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>' },
			{ name: 'July', field: 'julAmt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.groupID != \'0\' "  ng-click="grid.appScope.ViewCategoryDetailsScreen(row)" "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.groupName == \'TOTAL\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>' },
			{ name: 'August', field: 'augAmt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.groupID != \'0\' "  ng-click="grid.appScope.ViewCategoryDetailsScreen(row)" "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.groupName == \'TOTAL\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>' },
			{ name: 'September', field: 'septAmt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.groupID != \'0\' "  ng-click="grid.appScope.ViewCategoryDetailsScreen(row)" "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.groupName == \'TOTAL\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>' },
			{ name: 'October', field: 'octAmt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.groupID != \'0\' "  ng-click="grid.appScope.ViewCategoryDetailsScreen(row)" "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.groupName == \'TOTAL\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>' },
			{ name: 'November', field: 'novAmt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.groupID != \'0\' "  ng-click="grid.appScope.ViewCategoryDetailsScreen(row)" "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.groupName == \'TOTAL\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>' },
			{ name: 'December', field: 'decAmt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.groupID != \'0\' "  ng-click="grid.appScope.ViewCategoryDetailsScreen(row)" "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.groupName == \'TOTAL\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>' },
			{ name: 'January', field: 'janAmt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.groupID != \'0\' "  ng-click="grid.appScope.ViewCategoryDetailsScreen(row)" "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.groupName == \'TOTAL\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>' },
			{ name: 'February', field: 'febAmt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.groupID != \'0\' "  ng-click="grid.appScope.ViewCategoryDetailsScreen(row)" "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.groupName == \'TOTAL\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>' },
			{ name: 'March', field: 'marAmt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.groupID != \'0\' "  ng-click="grid.appScope.ViewCategoryDetailsScreen(row)" "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.groupName == \'TOTAL\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>' },

		]
	};

//Cash flow Monthly
	$scope.cashFlowIncomeMonthlyList = {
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
			{ name: 'Account Name', field: 'ledgerName', enableColumnMenu: false, width: '200', enableHiding: false, enablePinning: true, pinnedLeft: true ,cellTemplate: `<div class="ui-grid-cell-contents" style="font-weight: {{ row.entity.ledgerName === 'Net Cash In/Out Flow' ? 'bold' : 'normal' }};">{{ row.entity[col.field] }}</div>`},
			{ name: 'April', field: 'aprAmt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs "  ng-click="grid.appScope.ViewCategoryDetailsScreen(row)" "  uib-tooltip="View Account details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | number:2 }}</a></div>' },
			{ name: 'May', field: 'mayAmt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs "  ng-click="grid.appScope.ViewCategoryDetailsScreen(row)" "  uib-tooltip="View Account details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | number:2 }}</a></div>' },
			{ name: 'June', field: 'junAmt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs "  ng-click="grid.appScope.ViewCategoryDetailsScreen(row)" "  uib-tooltip="View Account details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | number:2 }}</a></div>' },
			{ name: 'July', field: 'julAmt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs "  ng-click="grid.appScope.ViewCategoryDetailsScreen(row)" "  uib-tooltip="View Account details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | number:2 }}</a></div>' },
			{ name: 'August', field: 'augAmt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs "  ng-click="grid.appScope.ViewCategoryDetailsScreen(row)" "  uib-tooltip="View Account details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | number:2 }}</a></div>' },
			{ name: 'September', field: 'septAmt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs "  ng-click="grid.appScope.ViewCategoryDetailsScreen(row)" "  uib-tooltip="View Account details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | number:2 }}</a></div>' },
			{ name: 'October', field: 'octAmt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs "  ng-click="grid.appScope.ViewCategoryDetailsScreen(row)" "  uib-tooltip="View Account details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | number:2 }}</a></div>' },
			{ name: 'November', field: 'novAmt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs "  ng-click="grid.appScope.ViewCategoryDetailsScreen(row)" "  uib-tooltip="View Account details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | number:2 }}</a></div>' },
			{ name: 'December', field: 'decAmt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs "  ng-click="grid.appScope.ViewCategoryDetailsScreen(row)" "  uib-tooltip="View Account details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | number:2 }}</a></div>' },
			{ name: 'January', field: 'janAmt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs "  ng-click="grid.appScope.ViewCategoryDetailsScreen(row)" "  uib-tooltip="View Account details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | number:2 }}</a></div>' },
			{ name: 'February', field: 'febAmt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false,cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs "  ng-click="grid.appScope.ViewCategoryDetailsScreen(row)" "  uib-tooltip="View Account details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | number:2 }}</a></div>' },
			{ name: 'March', field: 'marAmt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs "  ng-click="grid.appScope.ViewCategoryDetailsScreen(row)" "  uib-tooltip="View Account details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | number:2 }}</a></div>' },

		]
	};
	//Cash flow Monthly
	$scope.cashFlowExpenseMonthlyList = {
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
			{ name: 'Account Name', field: 'ledgerName', enableColumnMenu: false, width: '200', enableHiding: false, enablePinning: true, pinnedLeft: true ,cellTemplate: `<div class="ui-grid-cell-contents" style="font-weight: {{ row.entity.ledgerName === 'Net Cash In/Out Flow' ? 'bold' : 'normal' }};">{{ row.entity[col.field] }}</div>`},
			{ name: 'April', field: 'aprAmt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs "  ng-click="grid.appScope.ViewCategoryDetailsScreen(row)" "  uib-tooltip="View Account details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | number:2 }}</a></div>' },
			{ name: 'May', field: 'mayAmt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs "  ng-click="grid.appScope.ViewCategoryDetailsScreen(row)" "  uib-tooltip="View Account details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | number:2 }}</a></div>' },
			{ name: 'June', field: 'junAmt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs "  ng-click="grid.appScope.ViewCategoryDetailsScreen(row)" "  uib-tooltip="View Account details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | number:2 }}</a></div>' },
			{ name: 'July', field: 'julAmt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs "  ng-click="grid.appScope.ViewCategoryDetailsScreen(row)" "  uib-tooltip="View Account details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | number:2 }}</a></div>' },
			{ name: 'August', field: 'augAmt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs "  ng-click="grid.appScope.ViewCategoryDetailsScreen(row)" "  uib-tooltip="View Account details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | number:2 }}</a></div>' },
			{ name: 'September', field: 'septAmt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs "  ng-click="grid.appScope.ViewCategoryDetailsScreen(row)" "  uib-tooltip="View Account details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | number:2 }}</a></div>' },
			{ name: 'October', field: 'octAmt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs "  ng-click="grid.appScope.ViewCategoryDetailsScreen(row)" "  uib-tooltip="View Account details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | number:2 }}</a></div>' },
			{ name: 'November', field: 'novAmt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs "  ng-click="grid.appScope.ViewCategoryDetailsScreen(row)" "  uib-tooltip="View Account details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | number:2 }}</a></div>' },
			{ name: 'December', field: 'decAmt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs "  ng-click="grid.appScope.ViewCategoryDetailsScreen(row)" "  uib-tooltip="View Account details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | number:2 }}</a></div>' },
			{ name: 'January', field: 'janAmt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs "  ng-click="grid.appScope.ViewCategoryDetailsScreen(row)" "  uib-tooltip="View Account details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | number:2 }}</a></div>' },
			{ name: 'February', field: 'febAmt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false,cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs "  ng-click="grid.appScope.ViewCategoryDetailsScreen(row)" "  uib-tooltip="View Account details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | number:2 }}</a></div>' },
			{ name: 'March', field: 'marAmt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs "  ng-click="grid.appScope.ViewCategoryDetailsScreen(row)" "  uib-tooltip="View Account details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | number:2 }}</a></div>' },

		]
	};


	//Get cash flow
	
	//Get cash flow
	$scope.getCashFlow = function (startDate,endDate) {
		// console.log(startDate);
		// console.log(endDate);
		// console.log(fyName);
		$scope.message = '';
		$scope.cashFlowList.data = [];
		$scope.cashFlowListLedger.data = [];
		$scope.cashFlowQuaterlyList.data = [];
		$scope.cashFlowMonthlyList.data = [];
		// if (fyName.startDate == null | fyName.startDate == undefined | fyName.endDate == null | fyName.endDate == undefined) {
		// 	fyName.startDate = $rootScope.currentStartDate;
		// 	fyName.endDate = $rootScope.currentendDate;
		// };
		$scope.Tab = { selectedIndex: 1 };
		var fromDate = startDate.format("YYYY-MM-DD");
        var toDate = endDate.format("YYYY-MM-DD");
		$scope.promise = null;
		$scope.loaderMessage = 'Fetching cash flow report ....';
		var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
		var data = { fromDate: fromDate, toDate: toDate, orgID: $window.sessionStorage.getItem('orgID') };
		$scope.promise = reportService.getmonthWiseCashFlowtBreakUpReport(data, config)
			.success(function (data, status, headers, config) {
				console.log(data);
$scope.incExp = [];
				$scope.fromDate = data.yearObj.fromDate;
				$scope.toDate = data.yearObj.uptDate;
			
				// Cash in flow section
				var objCashInFlowTotal = {
					groupName: 'CASH IN FLOW',
					groupID: '0',
					txType: '0',
					totalAmount: null
				};
				$scope.incExp.push(objCashInFlowTotal);
				var incList = $scope.incExp.concat(data.yearObj.incomeTxList);
				$scope.incExp = incList;
			
				// Net cash out flow
				var objNetCashOutFlow;
				if (data.yearObj.excessType === "Net cash out flow") {
					objNetCashOutFlow = {
						groupName: 'Net cash out flow',
						totalAmount: calculateNetCashOutFlow(data.yearObj.incomeTotal, data.yearObj.expenseTotal),
						groupID: '0'
					};
					$scope.incExp.push(objNetCashOutFlow);
				}
			
				var objCashInFlowTotal = {
					groupName: 'TOTAL',
					groupID: '0',
					totalAmount: data.yearObj.excessType === "Net cash out flow" ? data.yearObj.incomeTotal + calculateNetCashOutFlow(data.yearObj.incomeTotal, data.yearObj.expenseTotal):data.yearObj.incomeTotal ,
					txType: data.yearObj.txType
				};
				$scope.incExp.push(objCashInFlowTotal);
			
				// Cash out flow section
				var objCashOutFlowTotal = {
					groupName: 'CASH OUT FLOW',
					totalAmount: null,
					groupID: '0'
				};
				$scope.incExp.push(objCashOutFlowTotal);
				var expList = $scope.incExp.concat(data.yearObj.expenseTxList);
				$scope.incExp = expList;
			
				// Net cash in flow
				var objNetCashInFlow;
				if (data.yearObj.excessType === "Net cash in flow") {
					objNetCashInFlow = {
						groupName: 'Net cash in flow',
						totalAmount: calculateNetCashInFlow(data.yearObj.incomeTotal, data.yearObj.expenseTotal),
						groupID: '0'
					};
					$scope.incExp.push(objNetCashInFlow);
				}
			
				var objCashOutFlowTotal = {
					groupName: 'TOTAL',
					groupID: '0',
					totalAmount: data.yearObj.excessType === "Net cash in flow" ? data.yearObj.expenseTotal + calculateNetCashInFlow(data.yearObj.incomeTotal, data.yearObj.expenseTotal):data.yearObj.expenseTotal,
					txType: data.yearObj.txType
				};
				$scope.incExp.push(objCashOutFlowTotal);
			
				$scope.cashFlowList.data = $scope.incExp;
				console.log(data.yearObj.incomeDetailsTxList);
			
				//-----------------for ledger---------------------------//
			
				$scope.LedgerIncExp = [];
			
				// Cash in flow section
				var objCashInFlowTotal = {
					ledgerName: 'CASH IN FLOW',
					ledgerID: '0',
					txType: '0',
					totalAmount: null
				};
				$scope.LedgerIncExp.push(objCashInFlowTotal);
				var incList = $scope.LedgerIncExp.concat(data.yearObj.incomeDetailsTxList);
				$scope.LedgerIncExp = incList;
			
				// Net cash out flow
				if (data.yearObj.excessType === "Net cash out flow") {
					objNetCashOutFlow = {
						ledgerName: 'Net cash out flow',
						totalAmount: calculateNetCashOutFlow(data.yearObj.incomeTotal, data.yearObj.expenseTotal),
						ledgerID: '0'
					};
					
					$scope.LedgerIncExp.push(objNetCashOutFlow);
				}
			
				var objCashInFlowTotal = {
					ledgerName: 'TOTAL',
					ledgerID: '0',
					totalAmount: data.yearObj.excessType === "Net cash out flow" ? data.yearObj.incomeTotal + calculateNetCashOutFlow(data.yearObj.incomeTotal, data.yearObj.expenseTotal):data.yearObj.incomeTotal,
					txType: data.yearObj.txType
				};
				$scope.LedgerIncExp.push(objCashInFlowTotal);
			
				// Cash out flow section
				var objCashOutFlowTotal = {
					ledgerName: 'CASH OUT FLOW',
					totalAmount: null,
					ledgerID: '0'
				};
				$scope.LedgerIncExp.push(objCashOutFlowTotal);
				var expList = $scope.LedgerIncExp.concat(data.yearObj.expenseDetailsTxList);
				$scope.LedgerIncExp = expList;
			
				// Net cash in flow
				if (data.yearObj.excessType === "Net cash in flow") {
					objNetCashInFlow = {
						ledgerName: 'Net cash in flow',
						totalAmount: calculateNetCashInFlow(data.yearObj.incomeTotal, data.yearObj.expenseTotal),
						ledgerID: '0'
					};
					$scope.LedgerIncExp.push(objNetCashInFlow);
				}
			
				var objCashOutFlowTotal = {
					ledgerName: 'TOTAL',
					ledgerID: '0',
					totalAmount: data.yearObj.excessType === "Net cash in flow"? data.yearObj.expenseTotal + calculateNetCashInFlow(data.yearObj.incomeTotal, data.yearObj.expenseTotal):data.yearObj.expenseTotal,
					txType: data.yearObj.txType
				};
				$scope.LedgerIncExp.push(objCashOutFlowTotal);
			
				console.log('', $scope.LedgerIncExp);
				$scope.cashFlowListLedger.data = $scope.LedgerIncExp;
					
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

					$scope.cashFlowQuaterlyList.data = $scope.incExpQuaterly;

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
					$scope.cashFlowMonthlyList.data = $scope.incExpMonthly;

				//----------------------Table formate for Group---------------//
				$scope.incomeList = data.yearObj.incomeTxList;
				console.log($scope.incomeList);
				$scope.expenseList = data.yearObj.expenseTxList;
				console.log($scope.expenseList);
				$scope.totalIncExpList = data.yearObj;
				console.log($scope.totalIncExpList);
				$scope.currentInctotal = document.getElementById("total");
				$scope.currentInctotal = ($scope.totalIncExpList.incomeTotal + $scope.totalIncExpList.expOverInc);
				$scope.currentExptotal = document.getElementById("total1");
				$scope.currentExptotal = ($scope.totalIncExpList.expenseTotal + $scope.totalIncExpList.incOverExp);
				//----------------------Table formate for Ledger---------------//

				$scope.incomeLedgerList = data.yearObj.incomeDetailsTxList;
				console.log($scope.incomeLedgerList);
				$scope.expenseLedgerList = data.yearObj.expenseDetailsTxList;
				console.log($scope.expenseLedgerList);
				$scope.totalIncExpList = data.yearObj;
				console.log($scope.totalIncExpList);
				$scope.currentInctotal = document.getElementById("total");
				$scope.currentInctotal = ($scope.totalIncExpList.incomeTotal + $scope.totalIncExpList.expOverInc);
				$scope.currentExptotal = document.getElementById("total1");
				$scope.currentExptotal = ($scope.totalIncExpList.expenseTotal + $scope.totalIncExpList.incOverExp);

				$rootScope.loading = false;

			}).error(function (data, status) {
				$rootScope.loading = false;
				$rootScope.errorResponseHandler(status, data.statusCode, data.message);
			});

	};

	// Function to calculate net cash out flow
	function calculateNetCashOutFlow(incomeTotal, expenseTotal) {
		return Math.abs(incomeTotal - expenseTotal);
	}

	// Function to calculate net cash in flow
	function calculateNetCashInFlow(incomeTotal, expenseTotal) {
		return Math.abs(expenseTotal - incomeTotal);
	}

	//Get cash flow
	$scope.getCashFlowTFormat = function (startDate,endDate) {
		$scope.message = '';
		//console.log(fyName);
		//if (fyName.startDate == null | fyName.startDate == undefined | fyName.endDate == null | fyName.endDate == undefined) {
		//	fyName.startDate = $rootScope.currentStartDate;
		//	fyName.endDate = $rootScope.currentendDate;
		//};
		var fromDate = startDate.format("YYYY-MM-DD");
		var toDate = endDate.format("YYYY-MM-DD");
		$scope.promise = null;
		$scope.loaderMessage = 'Fetching report ....';

		var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
		var data = { fromDate: fromDate, toDate: toDate,reportType:'G', orgID: $window.sessionStorage.getItem('orgID') };
		console.log(data);
		$scope.promise = reportService.getIncomeExpenseCashFlowReportApi(data, config)
			.success(function (data, status, headers, config) {
				console.log(data);
				$scope.incomeList = data.data.incomeTxList;
				console.log($scope.incomeList);
				$scope.expenseList = data.data.expenseTxList;
				console.log($scope.expenseList);
				$scope.CashFlowExpenseTotal = data.data.expenseTotal;
				$scope.CashFlowIncomeTotal = data.data.incomeTotal;
				$rootScope.loading = false;
			}).error(function (data, status) {
				$rootScope.loading = false;
				$rootScope.errorResponseHandler(status, data.statusCode, data.message);
			});

	};



	// print 
	$scope.printTableCashFlow = function () {
		var originalContents, popupWin, printContents;
		originalContents = void 0;
		popupWin = void 0;
		printContents = void 0;
		printContents = document.getElementById("report").innerHTML;

		originalContents = document.body.innerHTML;
		popupWin = window.open();
		popupWin.document.open();

		popupWin.document.write("<html><head><div style=\" text-align: center;\"><h4><strong style=\"background-color:DodgerBlue;\">" + $rootScope.orgName + "</strong></h4>" +
			"<h5 ><strong style=\"background-color:DodgerBlue;\"> Cash Flow Report </strong></h5></div>" +
			"<link rel=\"stylesheet\" type=\"text/css\" href=\"/commonlib/styles/main.css\" /><link rel=\"stylesheet\" type=\"text/css\" href=\"/commonlib/styles/bootstrap.css\" /></head> <hr >" +
			"<body  onload=\"window.print()\">" + printContents + "</html>");

		return popupWin.document.close();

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
			{ name: 'Accounts', field: 'strAccountHeadName', enableFiltering: false },
			{
				name: 'Amounts', field: 'closingBalance', width: 120, enableFiltering: false, headerCellClass: 'text-center',
				cellTemplate: '<div class="ui-grid-cell-contents" style="text-align:center"><span>{{row.entity.closingBalance}}</span></div>',
				aggregationType: uiGridConstants.aggregationTypes.sum,
				footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:center">{{grid.appScope.currencyValue}} {{col.getAggregationValue()| number:2}}</div>',
			},
			{ name: 'ledgerID', field: 'ledgerID', visible: false }
		]
	};


	$scope.ViewCategoryDetailsScreen = function (row) {
		console.log(row);
		$scope.groupID = row.entity.groupID;
		$scope.type = row.entity.txType;
		$scope.groupName = row.entity.groupName;
		// $scope.rptFromDate =$scope.dateRange.start.format("YYYY-MM-DD");
        // $scope.rptToDate = $scope.dateRange.end.format("YYYY-MM-DD");
		$scope.fromDate =$scope.fyName.selected.startDate;
		 $scope.toDate = $scope.fyName.selected.endDate;
		// $scope.fromDate = $scope.dateRange.start.format("YYYY-MM-DD");
		//  $scope.toDate = $scope.dateRange.end.format("YYYY-MM-DD");
		$scope.getCashBasedLedgerDetails($scope.fromDate,$scope.toDate,$scope.groupID,$scope.type);
		// $scope.rptFromDate =$scope.fyName.selected.startDate;
        	// $scope.rptToDate = $scope.fyName.selected.endDate;
		$scope.CategoryModalInstance = $uibModal.open({
			size: 'lg',
			backdrop: 'static',
			templateUrl: 'components/report/views/modal-category-details.html',
			scope: $scope
		});
	};
	$scope.ViewLedgerStatementDetailsScreen = function (row) {
		console.log(row);
		if(row.entity == null || row.entity == undefined )
		{
		
		$scope.ledgerName = row.ledgerName;
        $scope.rptFromDate =$scope.dateRange.start.format("YYYY-MM-DD");
        $scope.rptToDate = $scope.dateRange.end.format("YYYY-MM-DD");
		console.log('From Date',$scope.rptFromDate);
		console.log('To Date',$scope.rptToDate);
        // $scope.rptFromDate =$scope.fyName.selected.startDate;
        // $scope.rptToDate = $scope.fyName.selected.endDate;
        $scope.categoryName = row.categoryName;
        $scope.LedgerID = row.ledgerID;
		}else{
		//console.log($scope.dateRange.start);
		$scope.ledgerName = row.entity.ledgerName;
		// $scope.rptFromDate =$scope.fyName.selected.startDate;
        // $scope.rptToDate = $scope.fyName.selected.endDate;
		$scope.rptFromDate =$scope.dateRange.start.format("YYYY-MM-DD");
        $scope.rptToDate = $scope.dateRange.end.format("YYYY-MM-DD");
		console.log('From Date',$scope.rptFromDate);
		console.log('To Date',$scope.rptToDate);
        $scope.categoryName = row.entity.categoryName;
        $scope.LedgerID = row.entity.ledgerID;
		}

		$scope.CategoryModalInstance = $uibModal.open({
			size: 'lg',
			backdrop: 'static',
			templateUrl: 'components/report/views/modal-ledeger-statement-details.html',
			scope: $scope
		});
	};



	$scope.ViewConsolidatedLedgerStatementDetailsScreen = function (row) {
		console.log(row);
		if(row.entity == null || row.entity == undefined )
		{
		console.log($scope.dateRange.start);
		$scope.ledgerName = row.ledgerName;
        $scope.rptFromDate =$scope.fyName.selected.startDate;
        $scope.rptToDate = $scope.fyName.selected.endDate;
        $scope.categoryName = row.categoryName;
        $scope.LedgerID = row.ledgerID;
		}else{
		console.log($scope.dateRange.start);
		$scope.ledgerName = row.entity.ledgerName;
		$scope.rptFromDate =$scope.fyName.selected.startDate;
        $scope.rptToDate = $scope.fyName.selected.endDate;
        $scope.categoryName = row.entity.categoryName;
        $scope.LedgerID = row.entity.ledgerID;
        $scope.ConsolidatedOrgName = row.entity.societyName;
        $scope.COnsolidatedGroupName = row.entity.groupName;
        $scope.ConsolidatedOrgID = row.entity.orgID;
		}
		$('body').removeClass('modal-open').css('padding-right', '');

		$scope.ConsolidatedModalInstance = $uibModal.open({
			size: 'lg',
			backdrop: 'static',
			templateUrl: 'components/report/views/modal-Consolidated-trialBalanceLedger.html',
			scope: $scope
		});
	};



	$scope.ViewConsolidatedLedgerStatementForBalanceSheetScreen = function (row) {
		console.log(row);
		if(row.entity == null || row.entity == undefined )
		{
		console.log($scope.dateRange.start);
		$scope.ledgerName = row.ledgerName;
        $scope.rptFromDate =$scope.fyName.selected.startDate;
        $scope.rptToDate = $scope.fyName.selected.endDate;
        $scope.categoryName = row.categoryName;
        $scope.LedgerID = row.ledgerID;
		}else{
		console.log($scope.dateRange.start);
		$scope.ledgerName = row.entity.ledgerName;
		$scope.rptFromDate =$scope.fyName.selected.startDate;
        $scope.rptToDate = $scope.fyName.selected.endDate;
        $scope.categoryName = row.entity.categoryName;
        $scope.LedgerID = row.entity.ledgerID;
        $scope.ConsolidatedOrgName = row.entity.societyName;
        $scope.COnsolidatedGroupName = row.entity.groupName;
        $scope.ConsolidatedOrgID = row.entity.orgID;
		}
		$('body').removeClass('modal-open').css('padding-right', '');

		$scope.ConsolidatedModalInstance = $uibModal.open({
			size: 'lg',
			backdrop: 'static',
			templateUrl: 'components/report/views/modal-Consolidated-BalanceSheetLedger.html',
			scope: $scope
		});
	};



	

	$scope.ViewCategoryDetailsTFormat = function (groupID, groupName, txType) {
		console.log(groupID, groupName, txType);
		$scope.groupID = groupID;
		$scope.type = txType;
		$scope.groupName = groupName;
		$scope.fromDate = $scope.dateRange.start.format("YYYY-MM-DD");
		$scope.toDate = $scope.dateRange.end.format("YYYY-MM-DD");
		$scope.CategoryModalInstance = $uibModal.open({
			size: 'lg',
			backdrop: 'static',
			templateUrl: 'components/report/views/modal-category-details.html',
			scope: $scope
		});
	};


	$scope.ViewCashFlowCategoryDetailsTFormat = function (groupID, groupName, txType) {
		console.log(groupID, groupName, txType);
		$scope.groupID = groupID;
		$scope.type = txType;
		$scope.groupName = groupName;

		//console.log('Selected FY Name',$scope.fyName.selected)
		 $scope.fromDate = $scope.dateRange.start.format("YYYY-MM-DD");
		 $scope.toDate = $scope.dateRange.end.format("YYYY-MM-DD");
		 $scope.getCashBasedLedgerDetails($scope.fromDate,$scope.toDate,$scope.groupID,$scope.type);
		//$scope.fromDate = $scope.fyName.selected.startDate;
		//$scope.toDate = $scope.fyName.selected.endDate;
		$scope.CategoryModalInstance = $uibModal.open({
			size: 'lg',
			backdrop: 'static',
			templateUrl: 'components/report/views/modal-category-details.html',
			scope: $scope
		});
	};

$scope.ViewCashFlowGroupDetailModal = function (groupID, groupName, txType) {
		console.log("Modal For CashFlow Group Detail");
		console.log(groupID, groupName, txType);
		$scope.groupID = groupID;
		$scope.type = txType;
		$scope.groupName = groupName;
		console.log('Selected FY Name',$scope.fyName.selected);
		$scope.fromDate = $scope.fyName.selected.startDate;
		$scope.toDate = $scope.fyName.selected.endDate;
		$scope.getCashFlowGroupDetail($scope.fromDate,$scope.toDate,$scope.groupID,$scope.type);
		$scope.CategoryModalInstance = $uibModal.open({
			size: 'lg',
			backdrop: 'static',
			templateUrl: 'components/report/views/modal-CashFlow-Ledger-details.html',
			scope: $scope
		});
	};


	$scope.CategoryCancel = function () {
		$('body').removeClass('modal-open').css('padding-right', '');
		$scope.CategoryModalInstance.close('cancelModal');
	};

	
	$scope.ConsolidatedCancel = function () {
		$('body').removeClass('modal-open').css('padding-right', '');
		$scope.ConsolidatedModalInstance.close('cancelModal');
	};



	// ViewLedgerStatementDetailsScreen

	$scope.getCashBasedLedgerDetails = function () {
		$scope.message = '';
		$scope.categoryDetailsList.data =[];
		$scope.loaderMessage = 'Fetching Details....';
		$scope.promise = null;
		var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
		var requestData = {
			"fromDate": $scope.fromDate,
			"toDate": $scope.toDate,
			"groupID": $scope.groupID,
			"type": $scope.type,
			"orgID": $rootScope.orgID
		};
		console.log(requestData)
		$scope.promise = reportService.getCashBasedLedgerReportApi(requestData, config)
			.success(function (responseData, status, headers, config) {
				console.log(responseData);
				$scope.categoryDetailsList.data = responseData.data;
				console.log($scope.categoryDetailsList.data);
				$rootScope.loading = false;
			}).error(function (responseData, status) {
				$rootScope.loading = false;
				$rootScope.errorResponseHandler(status, responseData.statusCode, responseData.message);
			});
	};

// getCashFlowGroupDetailApi

	$scope.getCashFlowGroupDetail = function (fromDate,toDate,groupID,type) {
		$scope.message = '';
		$scope.CashFlowLedgerDetailsList.data =[];
		$scope.loaderMessage = 'Fetching Details....';
		$scope.promise = null;
		var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
		var requestData = {
			"fromDate": fromDate,
			"toDate": toDate,
			"groupID": groupID,
			"reportType": type,
			"orgID": $rootScope.orgID
		};
		console.log(requestData)
		$scope.promise = reportService.getCashFlowGroupDetailApi(requestData, config)
			.success(function (responseData, status, headers, config) {
				console.log(responseData);
				$scope.CashFlowLedgerDetailsList.data = responseData.data;
				console.log($scope.CashFlowLedgerDetailsList.data);
				$rootScope.loading = false;
			}).error(function (responseData, status) {
				$rootScope.loading = false;
				$rootScope.errorResponseHandler(status, responseData.statusCode, responseData.message);
			});
	};









	//----------------------------------------------Consolidated Reports-------------------------------------------//


	//Profit Loss report	
	$scope.consolidatedProfitLossList = {
		enableColumnResizing: true,
		enableFiltering: false,
		enableSorting: false,
		enableGridMenu: true,
		showGridFooter: false,
		showColumnFooter: true,
		enableColumnMenu: true,
		fastWatch: true,
		multiSelect: false,
		exporterMenuPdf: false,
		showTreeExpandNoChildren: false,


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
			{ name: '', field: 'totalAmount', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><span ng-if="row.entity.$$treeLevel == 0 || row.entity.categoryName == \'TOTAL\' || row.entity.categoryName==\'Net Loss before tax\' || row.entity.categoryName==\'Net Profit before tax\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>' },
			{ name: 'Amount', field: 'totalAmount', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.$$treeLevel != 0"  ng-click="grid.appScope.getViewTrialDetailsScreen(row)" "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a></div>' },
			{ name: 'groupID', field: 'groupID', enableColumnMenu: false, visible: false, enableHiding: false },
		]
	};


	function rowTreeTemplate() {

		return '<div  ng-class="{ \'text-info text-bold\': grid.appScope.rowLevel( row )}">' +
			'<div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name"' +
			'class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }" ui-grid-cell>' +
			'</div>' +
			'</div>';
	};



	$scope.rowLevel = function (row) {
		var cls = '';
		//console.log('row');
		if (row.treeLevel != void 0) {
			cls = 'rowLevel-' + row.treeLevel;
		}
		return row.entity.categoryName === 'INCOME' || row.entity.categoryName === 'EXPENSE' || row.entity.categoryName === 'LIABILITIES' || row.entity.categoryName === 'ASSETS';
	};



	$scope.getConsolidatedProftLossReport = function (fromDate, toDate) {

		var fromDate = fromDate.format("YYYY-MM-DD");
		var toDate = toDate.format("YYYY-MM-DD");
		console.log(fromDate);
		console.log(toDate);

		$scope.message = '';
		$scope.consolidatedProfitLossList.data = [];

		$scope.loaderMessage = 'Fetching Details....';
		$scope.promise = null;
		var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };

		var requestData = {
			"fromDate": fromDate,
			"toDate": toDate,
		};

		console.log(requestData);

		$scope.promise = reportService.getConsolidatedProftLossReportApi(requestData, config)

			.success(function (data, status, headers, config) {
				console.log(data);

				if (data.incomeTxList.length != 0 || data.expenseTxList.length != 0) {
					$scope.incExp = [];
					var obj1 = [], obj2 = [], obj3 = [], obj4 = [], obj5 = [];
					obj1.categoryName = 'INCOME';
					obj1.groupID = '0';
					obj1.totalAmount = null;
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
						dataArray.push(childNode);
						if (childNode.objectList != null) {
							//console.log('categoryName: '+childNode.categoryName)
							angular.forEach(childNode.objectList, function (childNode) {
								childNode.categoryName = childNode.groupName;
								dataArray.push(childNode);
							});

						}
					});


					var newList = incList.concat(dataArray);
					$scope.incExp = newList;

					obj2.categoryName = 'TOTAL';
					obj2.categoryID = '0';
					obj2.totalAmount = data.incomeTotal;
					obj2.$$treeLevel = 0;
					$scope.incExp.push(obj2);

					obj3.categoryName = 'EXPENSE';
					obj3.totalAmount = null;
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
						dataArray.push(childNode);
						if (childNode.objectList != null) {
							//console.log('categoryName: '+childNode.categoryName)
							angular.forEach(childNode.objectList, function (childNode) {
								childNode.categoryName = childNode.groupName;
								dataArray.push(childNode);
							});

						}
					});

					var newList = expList.concat(dataArray);
					$scope.incExp = newList;

					obj4.categoryName = 'TOTAL';
					obj4.categoryID = '0';
					obj4.totalAmount = data.expenseTotal;
					obj4.$$treeLevel = 0;
					$scope.incExp.push(obj4);


					obj5.categoryName = data.excessType;
					obj5.categoryID = '0';
					obj5.$$treeLevel = 0;
					obj5.totalAmount = data.excessAmount;

					$scope.incExp.push(obj5);


					$scope.consolidatedProfitLossList.data = $scope.incExp;
					//console.log($scope.incExp);
				}

			}).error(function (data, status) {
				$rootScope.loading = false;
				$rootScope.errorResponseHandler(status, data.statusCode, data.message);
			});

	};

$scope.getConProftLossTformatReport = function (fromDate, toDate) {
		var fromDate = fromDate.format("YYYY-MM-DD");
		var toDate = toDate.format("YYYY-MM-DD");
		console.log(fromDate);
		console.log(toDate);

		$scope.message = '';
		$scope.loaderMessage = 'Fetching Details....';
		$scope.promise = null;
		var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };

		var requestData = {
			"fromDate": fromDate,
			"toDate": toDate,
			"type": 'G'
		};
		console.log(requestData);
		$scope.promise = reportService.getConsolidatedProfitLossReportByTypeApi(requestData, config)
			.success(function (data, status, headers, config) {
				console.log(data);
				$scope.incomeList = data.data.incomeTxList;
				console.log($scope.incomeList);
				$scope.expenseList = data.data.expenseTxList;
				console.log($scope.expenseList);

				// $scope.totalIncExpList = data;
				// console.log($scope.totalIncExpList);

				// $scope.currentInctotal = document.getElementById("total");
				 $scope.currentInctotal = data.data.totIncome;

				// $scope.previousInctotal = document.getElementById("prevtotal"); 
				// $scope.previousInctotal =  ($scope.totalIncExpList.prevIncTotal +  $scope.totalIncExpList.prevExpOverInc);

				// $scope.currentExptotal = document.getElementById("total1");
				$scope.currentExptotal =data.data.totExpense;

				// $scope.previousExptotal = document.getElementById("prevtotal1"); 
				// $scope.previousExptotal =  ($scope.totalIncExpList.prevExpTotal +  $scope.totalIncExpList.prevIncOverExp);

				$rootScope.loading = false;
			}).error(function (data, status) {
				$rootScope.loading = false;
				$rootScope.errorResponseHandler(status, data.statusCode, data.message);
			});
	};



	// print 
	$scope.printTableConProfitLoss = function () {
		var originalContents, popupWin, printContents;
		originalContents = void 0;
		popupWin = void 0;
		printContents = void 0;
		printContents = document.getElementById("report").innerHTML;

		originalContents = document.body.innerHTML;
		popupWin = window.open();
		popupWin.document.open();

		popupWin.document.write("<html><head><div style=\" text-align: center;\"><h4><strong style=\"background-color:DodgerBlue;\">" + $rootScope.orgName + "</strong></h4>" +
			"<h5 ><strong style=\"background-color:DodgerBlue;\">Consolidated Profit Loss Report</strong></h5></div>" +
			"<link rel=\"stylesheet\" type=\"text/css\" href=\"/commonlib/styles/main.css\" /><link rel=\"stylesheet\" type=\"text/css\" href=\"/commonlib/styles/bootstrap.css\" /></head> <hr >" +
			"<body  onload=\"window.print()\">" + printContents + "</html>");

		return popupWin.document.close();

	};



	//--------------------------View Details--------------------------------//

	$scope.closeViewModal = function () {
		$scope.ViewmodalInstance.close('cancelModal');
	};

	//Details list	  
	$scope.ViewTrialDetailsList = {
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
			{ name: 'Accounts', field: 'strAccountHeadName', enableFiltering: false },
			{
				name: 'Amounts', field: 'closingBalance', width: 120, enableFiltering: false, headerCellClass: 'text-center',
				cellTemplate: '<div class="ui-grid-cell-contents" style="text-align:center"><span>{{row.entity.closingBalance}}</span></div>',
				aggregationType: uiGridConstants.aggregationTypes.sum,
				footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:center">{{grid.appScope.currencyValue}} {{col.getAggregationValue()| number:2}}</div>',
			},
			{ name: 'ledgerID', field: 'ledgerID', visible: false }
		]
	};

	//----------------------------- getViewTrialDetailsScreen ---------------------------//
	$scope.getViewTrialDetailsScreen = function (row) {
		console.log(row);

		$scope.categoryName = row.entity.categoryName;

		$scope.groupID = row.entity.groupID;
		$scope.type = row.entity.txType;
		$scope.fromDate = $scope.dateRange.start.format("YYYY-MM-DD");
		$scope.toDate = $scope.dateRange.end.format("YYYY-MM-DD");

		$scope.ViewmodalInstance = $uibModal.open({
			size: 'lg',
			backdrop: 'static',
			templateUrl: 'components/report/views/ViewTrialDetails.html',
			scope: $scope
		});
	};


	//----------------------------- getViewConsolidatedprofitloss ---------------------------//
	$scope.getViewConsolidatedprofitloss = function (groupID, categoryName, txType) {
		console.log(groupID, categoryName, txType);
		$scope.categoryName = categoryName;
		$scope.groupID = groupID;
		$scope.type = txType;
		$scope.fromDate = $scope.dateRange.start.format("YYYY-MM-DD");
		$scope.toDate = $scope.dateRange.end.format("YYYY-MM-DD");

		$scope.ViewmodalInstance = $uibModal.open({
			size: 'lg',
			backdrop: 'static',
			templateUrl: 'components/report/views/ViewTrialDetails.html',
			scope: $scope
		});
	};

//----------------------------- GET CONSOLIDATED CASHFLOW T FROMAT ---------------------------//
	$scope.getViewConsolidatedCashFlowTFormat = function (groupID, groupName, txType,date) {
		console.log(groupID, groupName, txType,date);

		$scope.groupName = groupName;
		$scope.groupID = groupID;
		$scope.type = txType;
		$scope.date= date;
		$scope.getConsolidatedCashFlowReportByGroupIDReport(date.startDate,date.endDate,groupName,txType);
		$scope.ViewmodalInstance = $uibModal.open({
			size: 'lg',
			backdrop: 'static',
			templateUrl: 'components/report/views/Consolidate-CashflowByGroupDI-modal.html',
			scope: $scope
		});
	};

//----------------------------- GET CONSOLIDATED CASHFLOW T FROMAT for org Ledger---------------------------//
	$scope.showConsolidatedCashFlowForLedger = function (row) {
		console.log('Here is the row data for org ledger: ',row);
		console.log($scope.date);
		 $scope.orgName = row.entity.societyName;
		 $scope.ConsolidatedOrgID = row.entity.orgID;
		// $scope.groupID = groupID;
		// $scope.type = txType;
		// $scope.date= date;
		$scope.getConsolidatedCashFlowReportByOrgIDForLedger(row.entity.orgID,$scope.date.startDate,$scope.date.endDate,row.entity.groupName,$scope.type);
		$('body').removeClass('modal-open').css('padding-right', '');
		$scope.CategoryModalInstance = $uibModal.open({
			size: 'lg',
			backdrop: 'static',
			templateUrl: 'components/report/views/Modal-Consolidate-CashflowForLedger.html',
			scope: $scope
		});
	};

//----------------------------- GET CONSOLIDATED ProfitLoss T FROMAT ---------------------------//
	$scope.getViewConsolidatedProfitLossTFormat = function (groupName,StartDate,endDate) {
		console.log( groupName,StartDate,endDate);

		$scope.groupName = groupName;
		// $scope.date = date;
		$scope.fromDate = StartDate.format("YYYY-MM-DD");
		$scope.toDate = endDate.format("YYYY-MM-DD");
		$scope.getConsolidatedProfitLossReportByGroupNameReport($scope.fromDate,$scope.toDate,groupName);
		$scope.ViewmodalInstance = $uibModal.open({
			size: 'lg',
			backdrop: 'static',
			templateUrl: 'components/report/views/Consolidated-ProfitLossByGroupName-modal.html',
			scope: $scope
		});
	};

	//-----------------------------getViewTrialBalanceDetails---------------------------//
	$scope.getViewTrialBalanceDetails = function () {
		$scope.message = '';
		$scope.loaderMessage = 'Fetching Details....';
		$scope.promise = null;
		var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
		var requestData = {
			"fromDate": $scope.fromDate,
			"toDate": $scope.toDate,
			"groupID": $scope.groupID,
			"orgID": $rootScope.orgID
		};
		console.log(requestData)
		$scope.promise = reportService.getViewTrialBalanceDetailsApi(requestData, config)
			.success(function (responseData, status, headers, config) {
				console.log(responseData);
				$scope.ViewTrialDetailsList.data = responseData.data;
				console.log($scope.ViewTrialDetailsList.data);
				$rootScope.loading = false;
			}).error(function (responseData, status) {
				$rootScope.loading = false;
				$rootScope.errorResponseHandler(status, responseData.statusCode, responseData.message);
			});
	};




	//Details list	  
	$scope.ViewConsoldaitedProfitLossDetailsList = {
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
			{ name: 'Org ID', field: 'orgID', visible: false },
			{ name: 'Account Group ID', field: 'accountGroupID', visible: false },

			{ name: 'Accounts', field: 'societyName', enableFiltering: false },
			{
				name: 'Amounts', field: 'amount', width: 120, enableFiltering: false, headerCellClass: 'text-center',
				cellTemplate: '<div class="ui-grid-cell-contents" style="text-align:center"><span>{{row.entity.amount}}</span></div>',
				aggregationType: uiGridConstants.aggregationTypes.sum,
				footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:center">{{grid.appScope.currencyValue}} {{col.getAggregationValue()| number:2}}</div>',
			}
		]
	};

	//----------------------------- GET CONSOLIDATED ProfitLoss By Name T FROMAT---------------------------//
	$scope.getConsolidatedProfitLossReportByGroupNameReport = function (startDate,endDate,groupName) {
		$scope.message = '';
		$scope.loaderMessage = 'Fetching Details....';
		$scope.ViewConsoldaitedProfitLossDetailsList.data = [];
		$scope.promise = null;
		var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
		var requestData = {
			"fromDate": startDate,
			"toDate": endDate,
			"groupName": groupName,
		};
		console.log(requestData)
		$scope.promise = reportService.getConsolidatedProfitLossReportByGroupNameApi(requestData, config)
			.success(function (responseData, status, headers, config) {
				console.log(responseData);
				$scope.ViewConsoldaitedProfitLossDetailsList.data = responseData.data;
				console.log($scope.ViewConsoldaitedProfitLossDetailsList.data);
				$rootScope.loading = false;
			}).error(function (responseData, status) {
				$rootScope.loading = false;
				$rootScope.errorResponseHandler(status, responseData.statusCode, responseData.message);
			});
	};





//Details list	  
$scope.ViewConsoldaitedCashFlowDetailsList = {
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
		{ name: 'Org ID', field: 'orgID', width: 80, visible: false },
		{ name: 'Date', field: 'transactionDate', width: 100, cellFilter: "date:'dd-MMM-yy'",visible: false, 
		},
 		{
			name: 'Org Name',
			field: 'societyName',
		},
		{
			name: 'Group Name',
			field: 'rootGroupName',
			visible: false,
			width: 200,

		},
		{
			name: 'Account Name',
			field: 'ledgerName',
			visible: false,
		},
		// { field: 'description', name: '', enableColumnMenus: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center"><button type="button"  class="btn btn-xs btn-default" uib-tooltip="Description : {{row.entity.description}}" tooltip-append-to-body="true" tooltip-placement="bottom"><i class="fa fa-info"></i></button></div>', width: 34, enableFiltering: false, enableSorting: false, enableColumnMenus: false, enableHiding: false },
		{
			name: 'debit (?)',
			field: 'drClsBal',
			width: 150,
			visible: false, 
			cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">  {{row.entity[col.field] | numberOrNull}}</div>',
			aggregationType: uiGridConstants.aggregationTypes.sum,
			footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">  {{col.getAggregationValue()| number:2}}</div>',
		},
		{
			name: 'credit (?)',
			field: 'crClsBal',
			width: 150,
			visible: false, 
			cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">  {{row.entity[col.field] | numberOrNull}}</div>',
			aggregationType: uiGridConstants.aggregationTypes.sum,
			footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">  {{col.getAggregationValue()| number:2}}</div>',
		},
		{ name: 'Amount ', field: 'amount',
			cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">  {{row.entity[col.field] | numberOrNull}}</div>',
			aggregationType: uiGridConstants.aggregationTypes.sum,
			footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">  {{col.getAggregationValue()| number:2}}</div>',
			width:200, visible: true},
		{ field: 'description', name: '', enableColumnMenus: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center"><button type="button" ng-click="grid.appScope.showConsolidatedCashFlowForLedger(row)"  class="btn btn-xs btn-default" uib-tooltip="View Ledger Detail" tooltip-append-to-body="true" tooltip-placement="bottom"><i class="fa fa-eye"></i></button></div>', width: 34, enableFiltering: false, enableSorting: false, enableColumnMenus: false, enableHiding: false },


	]
};


	//----------------------------- GET CONSOLIDATED CASHFLOW T FROMAT---------------------------//
	$scope.getConsolidatedCashFlowReportByGroupIDReport = function (startDate,endDate,groupName,txType) {
		$scope.message = '';
		$scope.loaderMessage = 'Fetching Details....';
		$scope.ViewConsoldaitedCashFlowDetailsList.data = [];
		$scope.promise = null;
		var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
		var requestData = {
			"fromDate": startDate,
			"toDate": endDate,
			"groupName": groupName,
			"type": txType

		};
		console.log(requestData)
		$scope.promise = reportService.getConsolidatedCashFlowReportByGroupIDApi(requestData, config)
			.success(function (responseData, status, headers, config) {
				console.log(responseData);
				$scope.ViewConsoldaitedCashFlowDetailsList.data = responseData.data;
				console.log($scope.ViewConsoldaitedCashFlowDetailsList.data);
				$rootScope.loading = false;
			}).error(function (responseData, status) {
				$rootScope.loading = false;
				$rootScope.errorResponseHandler(status, responseData.statusCode, responseData.message);
			});
	};

//----------------------------- GET CONSOLIDATED CASHFLOW T FROMAT for Ledger---------------------------//
	$scope.getConsolidatedCashFlowReportByOrgIDForLedger = function (orgID,startDate,endDate,groupName,txType) {
		$scope.message = '';
		$scope.loaderMessage = 'Fetching Details....';
		$scope.ConsolidatedCashFlowLedgerDetailList.data = [];
		$scope.promise = null;
		var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
		var requestData = {
			"orgID":orgID,
			"fromDate": startDate,
			"toDate": endDate,
			"groupName": groupName,
			"type": txType

		};
		console.log(requestData)
		$scope.promise = reportService.getConsolidatedCashFlowReportForLedgerByOrgIDApi(requestData, config)
			.success(function (responseData, status, headers, config) {
				console.log(responseData);
				$scope.ConsolidatedCashFlowLedgerDetailList.data = responseData.data;
				console.log($scope.ConsolidatedCashFlowLedgerDetailList.data);
				$rootScope.loading = false;
			}).error(function (responseData, status) {
				$rootScope.loading = false;
				$rootScope.errorResponseHandler(status, responseData.statusCode, responseData.message);
			});
	};





	//------------------------------------consolidated Balance Sheet------------------------------------//

	$scope.consolidatedBalanceSheetList = {
		enableColumnResizing: true,
		enableFiltering: false,
		enableSorting: false,
		enableGridMenu: true,
		showGridFooter: false,
		showColumnFooter: false,
		fastWatch: true,
		multiSelect: false,
		showTreeExpandNoChildren: false,

		rowTemplate: rowTreeTemplate(),//rowTemplate: rowTemplate(),

		onRegisterApi: function (gridApi) {
			$scope.gridApi = gridApi;
			$scope.gridApi.grid.registerDataChangeCallback(function () {
				$scope.gridApi.treeBase.expandAllRows();
			});
		},

		columnDefs: [
			{ name: 'Particulars', field: 'categoryName', enableColumnMenu: false },
			{ name: 'categoryID', field: 'categoryID', enableColumnMenu: false, visible: false },
			{ name: 'treeLevel', field: '$$treeLevel', enableColumnMenu: false, enableHiding: false, visible: false },
			{ name: 'Current', field: 'closingBalance', width: '200', enableColumnMenu: false, headerCellClass: 'text-right', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs "  ng-if="row.entity.groupID>\'0\'"   ng-click="grid.appScope.getViewTrialScreen(row,\'balancesheet\')" "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.groupID==\'0\'">{{ row.entity[col.field] | numberOrBlank }} </span></div>' },
			{ name: 'Previous', field: 'openingBalance', width: '200', enableColumnMenu: false, headerCellClass: 'text-right', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">{{row.entity[col.field] | numberOrBlank }}</div>' },
			{ field: 'groupID ', name: 'groupID', visible: false, enableHiding: false }
		]
	};


	$scope.getConsolidatedBalanceSheetReport = function (fromDate, toDate) {

		var fromDate = fromDate.format("YYYY-MM-DD");
		var toDate = toDate.format("YYYY-MM-DD");
		console.log(fromDate);
		console.log(toDate);

		$scope.message = '';
		$scope.consolidatedBalanceSheetList.data = [];
		$scope.loaderMessage = 'Fetching Details....';
		$scope.promise = null;
		var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };

		var requestData = {
			"fromDate": fromDate,
			"toDate": toDate,
		};

		console.log(requestData);
		$scope.promise = reportService.getConsolidatedBalanceSheetReportApi(requestData, config)
			.success(function (data, status, headers, config) {
				console.log(data);
				if (data.balanceSheetList.length != 0 || data.balanceSheetList != null) {
					$scope.incExp = [];
					var obj1 = [], obj2 = [], obj3 = [], obj4 = [], obj5 = [];

					var incList = $scope.incExp;

					var childArray = data.liabilityList;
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
								childNode.categoryName = childNode.categoryName;
								dataArray.push(childNode);
							});
						}
					});

					var newList = incList.concat(dataArray);
					$scope.incExp = newList;
					var expList = $scope.incExp;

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

					$scope.consolidatedBalanceSheetList.data = $scope.incExp;
				}
				$rootScope.loading = false;

			}).error(function (data, status) {
				$rootScope.loading = false;
				$rootScope.errorResponseHandler(status, data.statusCode, data.message);
			});

	};


	$scope.getConsolidatedBalanceSheetTformatReport = function (fromDate, toDate) {

		var fromDate = fromDate.format("YYYY-MM-DD");
		var toDate = toDate.format("YYYY-MM-DD");
		console.log(fromDate);
		console.log(toDate);

		$scope.message = '';
		$scope.consolidatedBalanceSheetList.data = [];
		$scope.loaderMessage = 'Fetching Details....';
		$scope.promise = null;
		var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };

		var requestData = {
			"fromDate": fromDate,
			"toDate": toDate,
		};

		console.log(requestData);
		$scope.promise = reportService.getConsolidatedBalanceSheetReportApi(requestData, config)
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

	// print 
	$scope.printTableConBalanceSheet = function () {
		var originalContents, popupWin, printContents;
		originalContents = void 0;
		popupWin = void 0;
		printContents = void 0;
		printContents = document.getElementById("report").innerHTML;

		originalContents = document.body.innerHTML;
		popupWin = window.open();
		popupWin.document.open();

		popupWin.document.write("<html><head><div style=\" text-align: center;\"><h4><strong style=\"background-color:DodgerBlue;\">" + $rootScope.orgName + "</strong></h4>" +
			"<h5 ><strong style=\"background-color:DodgerBlue;\">Consolidated Balance Sheet Report</strong></h5></div>" +
			"<link rel=\"stylesheet\" type=\"text/css\" href=\"/commonlib/styles/main.css\" /><link rel=\"stylesheet\" type=\"text/css\" href=\"/commonlib/styles/bootstrap.css\" /></head> <hr >" +
			"<body  onload=\"window.print()\">" + printContents + "</html>");

		return popupWin.document.close();

	};


	//--------------------------------------------consolidated Trial Balance----------------------------------------//

	$scope.consolidatedTrialBalanceList = {
		enableColumnResizing: true,
		enableFiltering: true,
		enableSorting: true,
		enableGridMenu: true,
		showGridFooter: true,
		showColumnFooter: true,
		fastWatch: true,
		multiSelect: true,
		exporterMenuPdf: false,


		headerTemplate: 'components/report/views/header-template.html',
		category: [{ name: 'Root', visible: true }, { name: 'Group Name', visible: true }, { name: 'Opening Balance', visible: true }, { name: 'Closing Balance', visible: true }, { name: 'details', visible: false }],


		onRegisterApi: function (gridApi) {
			$scope.gridApi = gridApi;

		},
		//	 gridFooterTemplate:'<div class="ui-grid-cell-contents" style="text-align:right">Total: $scope.gridApi.grid.options.totalItems Closing Balance: {{currencyValue}} {{drClsBal|number:2}}  | {{currencyValue}} {{drOpnBal|number:2}} </div>',
		columnDefs: [
			{ name: '', category: 'Root', field: 'rootGroupName', enableColumnMenu: false, width: '70', enableHiding: false },
			{ name: 'accountGroupID', field: 'accountGroupID', enableColumnMenu: false, visible: false, enableHiding: false },
			{ name: '  ', category: 'Group Name', field: 'strAccountPrimaryHead', enableColumnMenu: false, enableHiding: false },
			{
				name: 'Debit ', category: 'Opening Balance', field: 'drOpnBal', enableHiding: false, enableFiltering: false, cellFilter: 'numberOrNull', width: '200', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">{{grid.appScope.currencyValue}} {{row.entity[col.field] | numberOrNull}}</div>',
				aggregationType: uiGridConstants.aggregationTypes.sum, footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right"> {{grid.appScope.currencyValue}} {{col.getAggregationValue()| number:2}}</div>', enableColumnMenu: false
			},
			{
				name: 'Credit ', category: 'Opening Balance', field: 'crOpnBal', enableHiding: false, enableFiltering: false, cellFilter: 'numberOrNull', width: '200', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">{{grid.appScope.currencyValue}} {{row.entity[col.field] | numberOrNull}}</div>'
				, aggregationType: uiGridConstants.aggregationTypes.sum, footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right"> {{grid.appScope.currencyValue}} {{col.getAggregationValue()| number:2}}</div>', enableColumnMenu: false
			},
			{
				name: 'Debit', category: 'Closing Balance', field: 'drClsBal', enableHiding: false, enableFiltering: false, cellFilter: 'numberOrNull', width: '200', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">{{grid.appScope.currencyValue}} {{row.entity[col.field] | numberOrNull}}</div>',
				aggregationType: uiGridConstants.aggregationTypes.sum, footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{grid.appScope.currencyValue}} {{col.getAggregationValue()| number:2}}</div>', enableColumnMenu: false
			},
			{
				name: 'Credit', category: 'Closing Balance', field: 'crClsBal', enableHiding: false, enableFiltering: false, cellFilter: 'numberOrNull', width: '200', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">{{grid.appScope.currencyValue}} {{row.entity[col.field] | numberOrNull}}</div>'
				, aggregationType: uiGridConstants.aggregationTypes.sum, footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right"> {{grid.appScope.currencyValue}} {{col.getAggregationValue()| number:2}}</div>', enableColumnMenu: false
			},
			{
				field: '   ', name: '   ', category: 'details', enableColumnMenu: false, enableHiding: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center"><button type="button"  class="btn btn-xs btn-default"  ng-click="grid.appScope.getViewTrialScreen(row,\'trialbalance\')" uib-tooltip="Click to view category details" tooltip-append-to-body="true" tooltip-placement="bottom" ><i class="fa fa-info-circle"></i></button></div>'
				, width: 34, enableHiding: false
			}
		]

	};



	$scope.getConsolidatedTrialBalanceReport = function (fromDate, toDate) {

		var fromDate = fromDate.format("YYYY-MM-DD");
		var toDate = toDate.format("YYYY-MM-DD");
		console.log(fromDate);
		console.log(toDate);

		$scope.message = '';
		$scope.consolidatedTrialBalanceList.data = [];

		$scope.loaderMessage = 'Fetching Details....';
		$scope.promise = null;
		var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };

		var requestData = {
			"fromDate": fromDate,
			"toDate": toDate,
		};

		console.log(requestData);

		$scope.promise = reportService.getConsolidatedTrialBalanceReportApi(requestData, config)

			.success(function (data, status, headers, config) {
				console.log(data.data);
				if (data.data.length != 0 || data.data != null) {
					$scope.consolidatedTrialBalanceList.data = data.data;
				}
				$rootScope.loading = false;

			}).error(function (data, status) {
				$rootScope.loading = false;
				$rootScope.errorResponseHandler(status, data.statusCode, data.message);
			});

	};



	//--------------------------View Details--------------------------------//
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
		headerTemplate: 'components/report/views/header-template.html',
		category: [{ name: 'Ledger Name', visible: true, width: '180' }, { name: 'Opening Balance', visible: true, width: '200' }, { name: 'Closing Balance', visible: true, width: '200' }],


		onRegisterApi: function (gridApi) {
			$scope.gridApi = gridApi;

		},

		columnDefs: [
			{ name: '  ', category: 'Ledger Name', field: 'strAccountHeadName', enableColumnMenu: false, enableHiding: false },
			{
				name: 'Debit ', category: 'Opening Balance', field: 'drOpnBal', headerCellClass: 'text-right', enableHiding: false, enableFiltering: false, cellFilter: 'numberOrNull', width: '150', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right"> {{row.entity[col.field] | numberOrNull}}</div>',
				aggregationType: uiGridConstants.aggregationTypes.sum, footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right"> {{grid.appScope.currencyValue}} {{col.getAggregationValue()| number:2}}</div>', enableColumnMenu: false
			},
			{
				name: 'Credit ', category: 'Opening Balance', field: 'crOpnBal', enableFiltering: false, enableHiding: false, cellFilter: 'numberOrNull', width: '150', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right"> {{row.entity[col.field] | numberOrNull}}</div>'
				, aggregationType: uiGridConstants.aggregationTypes.sum, footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right"> {{grid.appScope.currencyValue}}  {{col.getAggregationValue()| number:2}}</div>', enableColumnMenu: false
			},
			{
				name: 'Debit', category: 'Closing Balance', field: 'drClsBal', enableFiltering: false, enableHiding: false, cellFilter: 'numberOrNull', width: '150', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right"> {{row.entity[col.field] | numberOrNull}}</div>',
				aggregationType: uiGridConstants.aggregationTypes.sum, footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right"> {{grid.appScope.currencyValue}} {{col.getAggregationValue()| number:2}}</div>', enableColumnMenu: false
			},
			{
				name: 'Credit', category: 'Closing Balance', field: 'crClsBal', enableFiltering: false, enableHiding: false, cellFilter: 'numberOrNull', width: '150', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right"> {{row.entity[col.field] | numberOrNull}}</div>'
				, aggregationType: uiGridConstants.aggregationTypes.sum, footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right"> {{grid.appScope.currencyValue}}  {{col.getAggregationValue()| number:2}}</div>', enableColumnMenu: false
			},

		]


	};

	//----------------------------- getViewTrialScreen ---------------------------//
	$scope.getViewTrialScreen = function (row, screenType) {
		console.log(row);

		if (screenType == 'balancesheet') {
			$scope.categoryName = row.entity.categoryName;
			$scope.groupID = row.entity.groupID;
			$scope.type = row.entity.txType;
			$scope.fromDate =$scope.fyName.selected.startDate;
			$scope.toDate = $scope.fyName.selected.endDate;
			$scope.ViewmodalInstance = $uibModal.open({
				size: 'lg',
				backdrop: 'static',
				templateUrl: 'components/report/views/ViewTrial.html',
				scope: $scope
			});

		} else if (screenType == 'trialbalance') {

			$scope.categoryName = row.entity.strAccountPrimaryHead;

			$scope.groupID = row.entity.accountGroupID;
			$scope.type = row.entity.txType;
			$scope.fromDate = $scope.dateRange.start.format("YYYY-MM-DD");
			$scope.toDate = $scope.dateRange.end.format("YYYY-MM-DD");

			$scope.ViewmodalInstance = $uibModal.open({
				size: 'lg',
				backdrop: 'static',
				templateUrl: 'components/report/views/ViewTrial.html',
				scope: $scope
			});
		}
	};


	//----------------------------- getViewTFormatbalanceSheetScreen ---------------------------//
	$scope.getViewTFormatbalanceSheetScreen = function (groupID, categoryName, txType) {
		console.log(groupID, categoryName, txType);
		$scope.categoryName = categoryName;
		$scope.groupID = groupID;
		$scope.type = txType;
		$scope.fromDate =$scope.fyName.selected.startDate;
		$scope.toDate = $scope.fyName.selected.endDate;
		$scope.ViewmodalInstance = $uibModal.open({
			size: 'lg',
			backdrop: 'static',
			templateUrl: 'components/report/views/ViewTrial.html',
			scope: $scope
		});
	};

	//-----------------------------getViewTrial---------------------------//
	$scope.getViewTrial = function () {
		$scope.message = '';
		$scope.loaderMessage = 'Fetching Details....';
		$scope.promise = null;
		var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
		var requestData = {
			"fromDate": $scope.fromDate,
			"toDate": $scope.toDate,
			"groupID": $scope.groupID,
			"orgID": $rootScope.orgID
		};
		console.log(requestData)
		$scope.promise = reportService.getViewTrialBalanceDetailsApi(requestData, config)
			.success(function (responseData, status, headers, config) {
				console.log(responseData);
				$scope.trialBalanceDetailsList.data = responseData.data;
				console.log($scope.trialBalanceDetailsList.data);
				$rootScope.loading = false;
			}).error(function (responseData, status) {
				$rootScope.loading = false;
				$rootScope.errorResponseHandler(status, responseData.statusCode, responseData.message);
			});
	};




	/***************************consolidated cash Flow******************/

	//Cash flow report		  
	$scope.consolidatedCashFlowList = {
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

		rowTemplate: rowTemplateB(),

		onRegisterApi: function (gridApi) {
			$scope.gridApi = gridApi;

		},

		columnDefs: [
			{ name: 'groupID', field: 'groupID', enableColumnMenu: false, visible: false, enableHiding: false },
			{ name: 'Item', field: 'groupName', enableColumnMenu: false, enableHiding: false },
			{ name: 'txType', field: 'txType', enableColumnMenu: false, visible: false, enableHiding: false },
			{ name: 'Amount', field: 'totalAmount', width: '200', headerCellClass: 'text-right', enableHiding: false, enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.groupID != \'0\' "  ng-click="grid.appScope.getCashBasedLedgerReportScreen(row)" "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.groupName == \'TOTAL\' || row.entity.groupName==\'Net cash out flow\' || row.entity.groupName==\'Net cash in flow\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>' },

		]
	};

	function rowTemplateB() {
		return '<div ng-class="{ \'text-info text-bold\': grid.appScope.rowFormatIncB( row ),\'text-success text-bold\': grid.appScope.rowFormatterB( row ), }">' +
			'  <div ng-if="row.entity.merge">{{row.entity.title}}</div>' +
			'  <div ng-if="!row.entity.merge" ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div>' +
			'</div>';
	};

	// Access outside scope functions from row template
	$scope.rowFormatIncB = function (row) {
		return row.entity.categoryName === 'CASH IN FLOW' || row.entity.categoryName === 'CASH OUT FLOW' || row.entity.groupName === 'CASH OUT FLOW' || row.entity.groupName === 'CASH IN FLOW';
	};
	$scope.rowFormatterB = function (row) {
		return row.entity.groupName === 'TOTAL' || row.entity.groupName === 'Net cash out flow' || row.entity.groupName === 'Net cash in flow' || row.entity.groupName === 'TOTAL';
	};


	//cash flow Quaterly
	$scope.consolidatedCashFlowQuaterlyList = {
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

		rowTemplate: rowTemplateB(),

		onRegisterApi: function (gridApi) {
			$scope.gridApi = gridApi;

		},

		columnDefs: [
			{ name: 'groupID', field: 'groupID', enableColumnMenu: false, visible: false, enableHiding: false },
			{ name: 'txType', field: 'txType', enableColumnMenu: false, visible: false, enableHiding: false },
			{ name: 'Item', field: 'groupName', enableColumnMenu: false, enablePinning: true, pinnedLeft: true, enableHiding: false },
			{ name: 'April - June', field: 'q1Amt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.groupID != \'0\' "  ng-click="grid.appScope.getCashBasedLedgerReportScreen(row)" "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.groupName == \'TOTAL\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>' },
			{ name: 'July - September', field: 'q2Amt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.groupID != \'0\' "  ng-click="grid.appScope.getCashBasedLedgerReportScreen(row)" "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.groupName == \'TOTAL\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>' },
			{ name: 'October - December', field: 'q3Amt', width: '170', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.groupID != \'0\' "  ng-click="grid.appScope.getCashBasedLedgerReportScreen(row)" "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.groupName == \'TOTAL\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>' },
			{ name: 'January - March', field: 'q4Amt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.groupID != \'0\' "  ng-click="grid.appScope.getCashBasedLedgerReportScreen(row)" "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.groupName == \'TOTAL\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>' },

		]
	};

	//Cash flow Monthly
	$scope.consolidatedCashFlowMonthlyList = {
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

		rowTemplate: rowTemplateB(),

		onRegisterApi: function (gridApi) {
			$scope.gridApi = gridApi;

		},

		columnDefs: [
			{ name: 'groupID', field: 'groupID', enableColumnMenu: false, visible: false, enableHiding: false },
			{ name: 'txType', field: 'txType', enableColumnMenu: false, visible: false, enableHiding: false },
			{ name: 'Item', field: 'groupName', enableColumnMenu: false, width: '200', enableHiding: false, enablePinning: true, pinnedLeft: true },
			{ name: 'April', field: 'aprAmt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.groupID != \'0\' "  ng-click="grid.appScope.getCashBasedLedgerReportScreen(row)" "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.groupName == \'TOTAL\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>' },
			{ name: 'May', field: 'mayAmt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.groupID != \'0\' "  ng-click="grid.appScope.getCashBasedLedgerReportScreen(row)" "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.groupName == \'TOTAL\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>' },
			{ name: 'June', field: 'junAmt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.groupID != \'0\' "  ng-click="grid.appScope.getCashBasedLedgerReportScreen(row)" "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.groupName == \'TOTAL\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>' },
			{ name: 'July', field: 'julAmt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.groupID != \'0\' "  ng-click="grid.appScope.getCashBasedLedgerReportScreen(row)" "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.groupName == \'TOTAL\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>' },
			{ name: 'August', field: 'augAmt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.groupID != \'0\' "  ng-click="grid.appScope.getCashBasedLedgerReportScreen(row)" "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.groupName == \'TOTAL\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>' },
			{ name: 'September', field: 'septAmt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.groupID != \'0\' "  ng-click="grid.appScope.getCashBasedLedgerReportScreen(row)" "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.groupName == \'TOTAL\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>' },
			{ name: 'October', field: 'octAmt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.groupID != \'0\' "  ng-click="grid.appScope.getCashBasedLedgerReportScreen(row)" "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.groupName == \'TOTAL\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>' },
			{ name: 'November', field: 'novAmt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.groupID != \'0\' "  ng-click="grid.appScope.getCashBasedLedgerReportScreen(row)" "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.groupName == \'TOTAL\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>' },
			{ name: 'December', field: 'decAmt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.groupID != \'0\' "  ng-click="grid.appScope.getCashBasedLedgerReportScreen(row)" "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.groupName == \'TOTAL\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>' },
			{ name: 'January', field: 'janAmt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.groupID != \'0\' "  ng-click="grid.appScope.getCashBasedLedgerReportScreen(row)" "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.groupName == \'TOTAL\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>' },
			{ name: 'February', field: 'febAmt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.groupID != \'0\' "  ng-click="grid.appScope.getCashBasedLedgerReportScreen(row)" "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.groupName == \'TOTAL\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>' },
			{ name: 'March', field: 'marAmt', width: '150', enableHiding: false, headerCellClass: 'text-right', enableColumnMenu: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right" ><a type="button"  class="btn btn-xs " ng-if="row.entity.groupID != \'0\' "  ng-click="grid.appScope.getCashBasedLedgerReportScreen(row)" "  uib-tooltip="View category details" tooltip-append-to-body="true" tooltip-placement="bottom">{{ row.entity[col.field] | numberOrBlank }}</a><span ng-if="row.entity.groupName == \'TOTAL\' ">{{ row.entity[col.field] | numberOrBlank }}</span></div>' },
		]
	};

	// $scope.fyName = {selected:null};
	// $scope.initConsolidatedCashFlow = function (fyName) {
	// 	console.log(fyName);

	// 	$scope.getConsolidatedCashFlowReport(fyName);
	// };

	$scope.getConsolidatedCashFlowReport = function (fyName) {
		console.log(fyName);
		$scope.message = '';
		$scope.consolidatedCashFlowList.data = [];
		$scope.consolidatedCashFlowQuaterlyList.data = [];
		$scope.consolidatedCashFlowMonthlyList.data = [];

		if (fyName.startDate == null | fyName.startDate == undefined | fyName.endDate == null | fyName.endDate == undefined) {
			fyName.startDate = $rootScope.currentStartDate;
			fyName.endDate = $rootScope.currentendDate;
		};

		$scope.loaderMessage = 'Fetching Details....';
		$scope.promise = null;
		var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };

		var requestData = {
			"fromDate": fyName.startDate,
			"toDate": fyName.endDate,
		};

		console.log(requestData);

		$scope.promise = reportService.getConsolidatedCashFlowReportApi(requestData, config)

			.success(function (data, status, headers, config) {
				console.log(data.data);

				$scope.incExp = [];

				if (data.data.yearObj.incomeTxList.length != 0 || data.data.yearObj.expenseTxList.length != 0) {

					var obj1 = [], obj2 = [], obj3 = [], obj4 = [], obj5 = [];
					obj1.groupName = 'CASH IN FLOW';
					obj1.groupID = '0';
					obj1.txType = '0';
					obj1.totalAmount = null;
					$scope.incExp.push(obj1);
					var incList = $scope.incExp;
					var newList = incList.concat(data.data.yearObj.incomeTxList);
					$scope.incExp = newList;
					obj2.groupName = 'TOTAL';
					obj2.groupID = '0';
					obj2.totalAmount = data.data.yearObj.incomeTotal;
					obj2.txType = data.data.yearObj.txType;
					$scope.incExp.push(obj2);

					obj3.groupName = 'CASH OUT FLOW';
					obj3.totalAmount = null;
					obj3.groupID = '0';
					$scope.incExp.push(obj3);
					var expList = $scope.incExp;
					var newList = expList.concat(data.data.yearObj.expenseTxList);
					$scope.incExp = newList;
					obj4.groupName = 'TOTAL';
					obj4.groupID = '0';
					obj4.totalAmount = data.data.yearObj.expenseTotal;
					obj4.txType = data.data.yearObj.txType;
					$scope.incExp.push(obj4);

					obj5.groupName = data.data.yearObj.excessType;
					obj5.totalAmount = data.data.yearObj.excessAmount;
					obj5.groupID = '0';
					$scope.incExp.push(obj5);

					$scope.consolidatedCashFlowList.data = $scope.incExp;


					//***********Quaterly income expense***************
					$scope.incExpQuaterly = [];
					$scope.incomeQuaterly = [];
					$scope.expenseQuaterly = [];

					var obj1 = [], obj2 = [], obj3 = [], obj4 = [], obj5 = [];
					obj1.groupName = 'CASH IN FLOW';
					obj1.groupID = '0';
					$scope.incExpQuaterly.push(obj1);

					var expList = $scope.incExpQuaterly;
					var newList = expList.concat(data.data.quaterlyObj.incomeTxList);
					$scope.incExpQuaterly = newList;

					//Income total & Expense total
					var q1IncAmt = 0, q2IncAmt = 0, q3IncAmt = 0, q4IncAmt = 0;

					angular.forEach(data.data.quaterlyObj.incomeTxList, function (value, key) {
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
					var newList = expList.concat(data.data.quaterlyObj.expenseTxList);
					$scope.incExpQuaterly = newList;

					//Expese total
					var q1ExpAmt = 0, q2ExpAmt = 0, q3ExpAmt = 0, q4ExpAmt = 0;

					angular.forEach(data.data.quaterlyObj.expenseTxList, function (value, key) {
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

					$scope.consolidatedCashFlowQuaterlyList.data = $scope.incExpQuaterly;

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
					var newList = expList.concat(data.data.monthlyObj.incomeTxList);
					$scope.incExpMonthly = newList;

					//Income total 
					var aprIncAmt = 0, mayIncAmt = 0, junIncAmt = 0, julIncAmt = 0, augIncAmt = 0, sepIncAmt = 0,
						octIncAmt = 0, novIncAmt = 0, decIncAmt = 0, janIncAmt = 0, febIncAmt = 0, marIncAmt = 0;
					//console.log($scope.incExpQuaterly);

					angular.forEach(data.data.monthlyObj.incomeTxList, function (value, key) {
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
					var newList = expList.concat(data.data.monthlyObj.expenseTxList);
					$scope.incExpMonthly = newList;

					//EXPENSE total
					var aprExpAmt = 0, mayExpAmt = 0, junExpAmt = 0, julExpAmt = 0, augExpAmt = 0, sepExpAmt = 0,
						octExpAmt = 0, novExpAmt = 0, decExpAmt = 0, janExpAmt = 0, febExpAmt = 0, marExpAmt = 0;

					angular.forEach(data.data.monthlyObj.expenseTxList, function (value, key) {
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

					$scope.consolidatedCashFlowMonthlyList.data = $scope.incExpMonthly;
				}
				$rootScope.loading = false;

			}).error(function (data, status) {
				$rootScope.loading = false;
				$rootScope.errorResponseHandler(status, data.statusCode, data.message);
			});

	};



	$scope.getConsolidatedCashFlowTFormatReport = function (fyName) {
		console.log(fyName);
		$scope.message = '';
		if (fyName.startDate == null | fyName.startDate == undefined | fyName.endDate == null | fyName.endDate == undefined) {
			fyName.startDate = $rootScope.currentStartDate;
			fyName.endDate = $rootScope.currentendDate;
		};

		$scope.loaderMessage = 'Fetching Details....';
		$scope.promise = null;
		var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
		$scope.incomeList = [];
		$scope.expenseList = [];
		var requestData = {
			"fromDate": fyName.startDate,
			"toDate": fyName.endDate,
		};

		console.log(requestData);
		$scope.promise = reportService.getConsolidatedCashFlowGroupReportApi(requestData, config)
			.success(function (data, status, headers, config) {
				console.log(data.data);
				$scope.incomeList = data.data.incomeTxList;
				console.log($scope.incomeList);
				$scope.expenseList = data.data.expenseTxList;
				console.log($scope.expenseList);

				$scope.TotalIncome = getTotalAmount(data.data.incomeTxList);
				console.log($scope.TotalIncome);
				$scope.TotalExpense = getTotalAmount(data.data.expenseTxList);
				console.log($scope.TotalExpense);
				// $scope.totalIncExpList = data.data.yearObj;
				// console.log($scope.totalIncExpList);

				// $scope.currentInctotal = document.getElementById("total");
				// $scope.currentInctotal = ($scope.totalIncExpList.incomeTotal + $scope.totalIncExpList.expOverInc);

				// $scope.currentExptotal = document.getElementById("total1");
				// $scope.currentExptotal = ($scope.totalIncExpList.expenseTotal + $scope.totalIncExpList.incOverExp);

				$rootScope.loading = false;
			}).error(function (data, status) {
				$rootScope.loading = false;
				$rootScope.errorResponseHandler(status, data.statusCode, data.message);
			});

	};

	function getTotalAmount(data){
		console.log(' Data',data)
		let Total = 0;
		for(let i = 0; i< data.length; i++){
			Total += data[i].totalAmount;
		}
		return Total;
	}
	// print 
	$scope.printTableConCashFlow = function () {
		var originalContents, popupWin, printContents;
		originalContents = void 0;
		popupWin = void 0;
		printContents = void 0;
		printContents = document.getElementById("report").innerHTML;

		originalContents = document.body.innerHTML;
		popupWin = window.open();
		popupWin.document.open();

		popupWin.document.write("<html><head><div style=\" text-align: center;\"><h4><strong style=\"background-color:DodgerBlue;\">" + $rootScope.orgName + "</strong></h4>" +
			"<h5 ><strong style=\"background-color:DodgerBlue;\">Consolidated Cash Flow Report</strong></h5></div>" +
			"<link rel=\"stylesheet\" type=\"text/css\" href=\"/commonlib/styles/main.css\" /><link rel=\"stylesheet\" type=\"text/css\" href=\"/commonlib/styles/bootstrap.css\" /></head> <hr >" +
			"<body  onload=\"window.print()\">" + printContents + "</html>");

		return popupWin.document.close();

	};


	//----------------------------- getCashBasedLedgerReportScreen ---------------------------//
	$scope.getCashBasedLedgerReportScreen = function (row) {
		console.log(row);

		$scope.groupName = row.entity.groupName;
		$scope.groupID = row.entity.groupID;
		$scope.type = row.entity.txType;
		$scope.fromDate = $scope.dateRange.start.format("YYYY-MM-DD");
		$scope.toDate = $scope.dateRange.end.format("YYYY-MM-DD");

		$scope.ViewmodalInstance = $uibModal.open({
			size: 'lg',
			backdrop: 'static',
			templateUrl: 'components/report/views/CashBasedLedgerReport.html',
			scope: $scope
		});
	};

	//----------------------------- getViewCashFlowTformat ---------------------------//
	$scope.getViewCashFlowTformat = function (groupID, groupName, txType) {
		console.log(groupID, groupName, txType);

		$scope.groupName = groupName;
		$scope.groupID = groupID;
		$scope.type = txType;
		$scope.fromDate = $scope.dateRange.start.format("YYYY-MM-DD");
		$scope.toDate = $scope.dateRange.end.format("YYYY-MM-DD");

		$scope.ViewmodalInstance = $uibModal.open({
			size: 'lg',
			backdrop: 'static',
			templateUrl: 'components/report/views/CashBasedLedgerReport.html',
			scope: $scope
		});
	};


	//-----------------------------getConsolidatedCashBasedLedgerReport---------------------------//
	$scope.getConsolidatedCashBasedLedgerReport = function () {
		$scope.message = '';
		$scope.loaderMessage = 'Fetching Details....';
		$scope.promise = null;
		var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
		var requestData = {
			"fromDate": $scope.fromDate,
			"toDate": $scope.toDate,
			"groupID": $scope.groupID,
			"type": $scope.type,
			"orgID": $rootScope.orgID
		};
		console.log(requestData)
		$scope.promise = reportService.getConsolidatedCashBasedLedgerReportApi(requestData, config)
			.success(function (responseData, status, headers, config) {
				console.log(responseData);
				$scope.ViewTrialDetailsList.data = responseData.data;
				console.log($scope.ViewTrialDetailsList.data);
				$rootScope.loading = false;
			}).error(function (responseData, status) {
				$rootScope.loading = false;
				$rootScope.errorResponseHandler(status, responseData.statusCode, responseData.message);
			});
	};



//--------------------------------- Receivable Report ------------------------------------//
	$rootScope.getReceivable = function (fyName) {
    
		console.log(fyName);
		if(fyName.startDate == null | fyName.startDate == undefined | fyName.endDate == null | fyName.endDate == undefined){
		  fyName.startDate = $rootScope.currentStartDate;
		  fyName.endDate = $rootScope.currentendDate;
		}
		$scope.loaderMessage = 'Fetching Receivable List.....';
		$scope.promise = null;
	
		var config = {headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
		var data = {fromDate:fyName.startDate,toDate:fyName.endDate,categoryID:1};
	 
		  $scope.promise = reportService.getReceivable(data, config)
		  .success(function (data, status, headers, config) {
		   console.log("Receivable Report",data.data);
		   $scope.receivableList.data = data.data;
	
			// console.log(data.data[0].objectList[0].objectList);
			// $scope.receivableList.data = data.data[0].objectList[0].objectList + data.data[0].objectList[1].objectList;
			// console.log($scope.receivableList.data);
	
		  //  $scope.recvData.selected = { id: '3', label: 'All' };
			//$scope.getReceivableReportDetails(3, $scope.receivableList);
			$rootScope.loading = false;
			}).error(function (data, status) {
			$rootScope.errorResponseHandler(status, data.status, data.message);
			$rootScope.loading = false;
		  });
		};
	
		$rootScope.receivableTableListData = [
		  { id: '0',  label: 'Amount greater than 0' },
		  { id: '1',   label: 'Amount less than 0' },
		  { id: '2', label: 'Amount is 0' },
		  { id: '3', label: 'All' },
	  ];
	
//--------------------- Bill List ------------------------//
$scope.getPayableReports = function (fyName) {
    console.log(fyName);
    if(fyName.startDate == null | fyName.startDate == undefined | fyName.endDate == null | fyName.endDate == undefined){
      fyName.startDate = $rootScope.currentStartDate;
      fyName.endDate = $rootScope.currentendDate;
    }
    $scope.loaderMessage = 'Fetching Payable List.....';
    $scope.promise = null;

    var config = {headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
    var data = {fromDate:fyName.startDate,toDate:fyName.endDate,categoryID:96};
    console.log(data);
 
      $scope.promise = reportService.getPayableReports(data, config)
      .success(function (data, status, headers, config) {
       console.log(data);
        console.log("Payable Report",data.data);
        // $scope.payableList.data = data.data[0].objectList[0].objectList;
           $scope.payableList.data = data.data;
        
        $rootScope.loading = false;
        }).error(function (data, status) {
        $rootScope.errorResponseHandler(status, data.status, data.message);
        $rootScope.loading = false;
      });
    };

	$scope.initCashFlowAllReport = function () {
		// getCashFlow(fyName.selected)  id: 3, SearchBy:'T Format Report'
		$scope.SearchBy = {selected:{ id: 3, SearchBy:'T Format Report'}}
	}




	//getStatement
	$scope.getStatement = function (ledgerID, fromDate, toDate) {
		console.log(fromDate, toDate);
        if (ledgerID == null || ledgerID == undefined) {
            $rootScope.resultModal('3', 'Information', 'Please select a ledger', '', true, false)

        } else {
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
					$scope.ledgerDetail = responseData.data;
                    $rootScope.loading = false;
                }).error(function (responseData, status) {
                    $rootScope.loading = false;
                    $rootScope.errorResponseHandler(status, responseData.statusCode, responseData.message);
                });
        }

    };

//------------------------------------ Fixed Asset Report --------------------------------//
//Profit Loss report	
$scope.assetStandardList = {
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
	//rowTemplate: rowTreeTemplate(),
	onRegisterApi: function (gridApi) {
		$scope.gridApi = gridApi;
		/* $scope.gridApi.grid.registerDataChangeCallback(function() {
		  //  $scope.gridApi.treeBase.expandAllRows();
		  });*/

	},

	columnDefs: [
		{ name: 'categoryID', field: 'categoryID', enableColumnMenu: false, visible: false, enableHiding: false },
		{
			name: 'Account Name',
			field: 'rootGroupName',
			enableColumnMenu: false,
			enableHiding: false,
			width:'35%'
		},
		{ name: 'id', field: 'id', enableColumnMenu: false, visible: false, enableHiding: false },
		{ name: 'ledgerID', field: 'ledgerID', enableColumnMenu: false, visible: false, enableHiding: false },
		{ name: 'ledgerName', field: 'ledgerName', enableColumnMenu: false, visible: false, enableHiding: false },
		
		{ name: 'openingBalance', field:'openingBalance', width: '15%',type:'number',enablePinning:true,pinnedLeft:true,headerCellClass: 'text-right', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">{{row.entity[col.field] | numberOrNull}}</div>'
		,aggregationType:uiGridConstants.aggregationTypes.sum,footerCellTemplate: '<div class="ui-grid-cell-contents" style=";color: black;text-align:right">{{grid.appScope.currencyValue}} {{col.getAggregationValue()| number:2}}</div>'},
		
		{ name: 'Addition', field:'drTxBal', width: '15%',type:'number',enablePinning:true,pinnedLeft:true,headerCellClass: 'text-right', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">{{row.entity[col.field] | numberOrNull}}</div>'
		,aggregationType:uiGridConstants.aggregationTypes.sum,footerCellTemplate: '<div class="ui-grid-cell-contents" style=";color: black;text-align:right">{{grid.appScope.currencyValue}} {{col.getAggregationValue()| number:2}}</div>'},

		{ name: 'deduction', field:'crTxBal', width: '15%',type:'number',enablePinning:true,pinnedLeft:true,headerCellClass: 'text-right', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">{{row.entity[col.field] | numberOrNull}}</div>'
		,aggregationType:uiGridConstants.aggregationTypes.sum,footerCellTemplate: '<div class="ui-grid-cell-contents" style=";color: black;text-align:right">{{grid.appScope.currencyValue}} {{col.getAggregationValue()| number:2}}</div>'},

		{ name: 'closingBalance', field:'closingBalance',type:'number',enablePinning:true,pinnedLeft:true, cellFilter:'numberOrNull',width: '20%',headerCellClass: 'text-right', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">{{row.entity[col.field] | numberOrNull}}</div>'
		,aggregationType:uiGridConstants.aggregationTypes.sum,footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{grid.appScope.currencyValue}} {{col.getAggregationValue()| number:2}}</div>',visible:true },

	// 	{
	// 		name: 'closingBalance', field: 'closingBalance', width: '200', enableColumnMenu: false, headerCellClass: 'text-right',
	// 		visible: true,
	// 		cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">{{row.entity[col.field]}}%</div>',
	// 		aggregationType: uiGridConstants.aggregationTypes.sum,
	// 		footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">Total- 100 %</div>'

	//    }
	]
};


//----------------------------------------- assetStandardLedgerList -----------------------------//	
$scope.assetStandardLedgerList = {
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
	//rowTemplate: rowTreeTemplate(),
	onRegisterApi: function (gridApi) {
		$scope.gridApi = gridApi;
		/* $scope.gridApi.grid.registerDataChangeCallback(function() {
		  //  $scope.gridApi.treeBase.expandAllRows();
		  });*/

	},

	columnDefs: [
		{ name: 'categoryID', field: 'categoryID', enableColumnMenu: false, visible: false, enableHiding: false },
		{
			name: 'Account Name',
			field: 'ledgerName',
			enableColumnMenu: false,
			enableHiding: false,
		},
		{
			name: 'description',
			field: 'description',
			enableColumnMenu: false,
			enableHiding: false,
		},

		{ name: 'id', field: 'id', enableColumnMenu: false, visible: false, enableHiding: false },
		{ name: 'ledgerID', field: 'ledgerID', enableColumnMenu: false, visible: false, enableHiding: false },
		{ name: 'ledgerName', field: 'ledgerName', enableColumnMenu: false, visible: false, enableHiding: false },
		
		{ name: 'openingBalance', field:'openingBalance', width: '15%',enablePinning:true,pinnedLeft:true,headerCellClass: 'text-right', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">{{row.entity[col.field] | numberOrNull}}</div>'
		,aggregationType:uiGridConstants.aggregationTypes.sum,footerCellTemplate: '<div class="ui-grid-cell-contents" style=";color: black;text-align:right">{{grid.appScope.currencyValue}} {{col.getAggregationValue()| number:2}}</div>'},
		
		{ name: 'Addition', field:'drTxBal', width: '15%',type:'number',enablePinning:true,pinnedLeft:true,headerCellClass: 'text-right', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">{{row.entity[col.field] | numberOrNull}}</div>'
		,aggregationType:uiGridConstants.aggregationTypes.sum,footerCellTemplate: '<div class="ui-grid-cell-contents" style=";color: black;text-align:right">{{grid.appScope.currencyValue}} {{col.getAggregationValue()| number:2}}</div>'},

		{ name: 'deduction', field:'crTxBal', width: '15%',type:'number',enablePinning:true,pinnedLeft:true,headerCellClass: 'text-right', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">{{row.entity[col.field] | numberOrNull}}</div>'
		,aggregationType:uiGridConstants.aggregationTypes.sum,footerCellTemplate: '<div class="ui-grid-cell-contents" style=";color: black;text-align:right">{{grid.appScope.currencyValue}} {{col.getAggregationValue()| number:2}}</div>'},

		{ name: 'closingBalance', field:'closingBalance',type:'number',enablePinning:true,pinnedLeft:true, cellFilter:'numberOrNull',width: '20%',headerCellClass: 'text-right', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">{{row.entity[col.field] | numberOrNull}}</div>'
		,aggregationType:uiGridConstants.aggregationTypes.sum,footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{grid.appScope.currencyValue}} {{col.getAggregationValue()| number:2}}</div>',visible:true },

	// 	{
	// 		name: 'closingBalance', field: 'closingBalance', width: '200', enableColumnMenu: false, headerCellClass: 'text-right',
	// 		visible: true,
	// 		cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">{{row.entity[col.field]}}%</div>',
	// 		aggregationType: uiGridConstants.aggregationTypes.sum,
	// 		footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">Total- 100 %</div>'

	//    }
	]
};

//--------------- fixedAssetCategories -------------------------//
    $rootScope.fixedAssetCategories = 
    [4,5,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,156];

$scope.InitAssetReport = function (fyName) {
	// $scope.getTrialBalanceByLedger(start, end);
	console.log($rootScope.fixedAssetCategories);
	$scope.assetSummaryTab = { selectedIndex: 1 };
	$scope.getAssetStandardList(fyName);
}


//--------------------------------- Fixed Asset Reports ----------------------------------//
$scope.getAssetStandardList = function (fyName) {
	console.log(fyName);
	console.log($rootScope.fixedAssetCategories);

	if (fyName.startDate == null | fyName.startDate == undefined | fyName.endDate == null | fyName.endDate == undefined) {
        fyName.startDate = $rootScope.currentStartDate;
        fyName.endDate = $rootScope.currentendDate;
    }

	$scope.message = '';
	$scope.assetStandardList.data = [];
	$scope.loaderMessage = 'Fetching report  ....';
	$scope.promise = null;

	// var fromDate = start.format("YYYY-MM-DD");
	// var toDate = end.format("YYYY-MM-DD");
	// $rootScope.tbFromDate = fromDate;
	// $rootScope.tbToDate = toDate;

	var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
	var data = { fromDate: fyName.startDate, toDate: fyName.endDate, categoryCSV : $rootScope.fixedAssetCategories , reportType: 'G' };
	console.log(data);

	$scope.promise = reportService.getFixedAssetReport(data, config)
		.success(function (data, status, headers, config) {
			console.log('fixed Asset report Data', data.data);
			//$scope.trialBalanceListForGroup.data = data.data;
			$scope.assetStandardList.data = data.data;
			//var handleIncomeGroupTotalAmount = handleTotalAmountOfReports(data.data);
			//$scope.IncomeReportByLedgerTotal = handleIncomeGroupTotalAmount;
			$rootScope.loading = false;
		}).error(function (data, status) {
			$rootScope.loading = false;
			$rootScope.errorResponseHandler(status, data.statusCode, data.message);
		});
};

//--------------------------------- Fixed Asset Reports ----------------------------------//
$scope.getAssetStandardLedgerList = function (fyName) {
	console.log(fyName);
	console.log($rootScope.fixedAssetCategories);

	if (fyName.startDate == null | fyName.startDate == undefined | fyName.endDate == null | fyName.endDate == undefined) {
        fyName.startDate = $rootScope.currentStartDate;
        fyName.endDate = $rootScope.currentendDate;
    }

	$scope.message = '';
	$scope.assetStandardLedgerList.data = [];
	$scope.loaderMessage = 'Fetching report  ....';
	$scope.promise = null;

	// var fromDate = start.format("YYYY-MM-DD");
	// var toDate = end.format("YYYY-MM-DD");
	// $rootScope.tbFromDate = fromDate;
	// $rootScope.tbToDate = toDate;

	var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
	var data = { fromDate: fyName.startDate, toDate: fyName.endDate, categoryCSV : $rootScope.fixedAssetCategories , reportType: 'L' };
	console.log(data);

	$scope.promise = reportService.getFixedAssetReport(data, config)
		.success(function (data, status, headers, config) {
			console.log('fixed Asset standard ledgerList report Data', data.data);

			$scope.assetStandardLedgerList.data = data.data;
			
			$rootScope.loading = false;
		}).error(function (data, status) {
			$rootScope.loading = false;
			$rootScope.errorResponseHandler(status, data.statusCode, data.message);
		});
};


//--------------- Investment AssetCategories -------------------------//
    $rootScope.InvestmentsCategories  = [46,47,48,60,61,62]; 

$scope.InitAssetInvestmentReport = function (fyName) {
	console.log($rootScope.InvestmentsCategories);
	$scope.assetSummaryTab = { selectedIndex: 1 };
	$scope.getInvestmentAssetStandardList(fyName);
}


//--------------------------------- Investment Asset Reports ----------------------------------//
$scope.getInvestmentAssetStandardList = function (fyName) {
	console.log(fyName);
	console.log($rootScope.fixedAssetCategories);

	if (fyName.startDate == null | fyName.startDate == undefined | fyName.endDate == null | fyName.endDate == undefined) {
        fyName.startDate = $rootScope.currentStartDate;
        fyName.endDate = $rootScope.currentendDate;
    }

	$scope.message = '';
	$scope.assetStandardList.data = [];
	$scope.loaderMessage = 'Fetching report  ....';
	$scope.promise = null;

	// var fromDate = start.format("YYYY-MM-DD");
	// var toDate = end.format("YYYY-MM-DD");
	// $rootScope.tbFromDate = fromDate;
	// $rootScope.tbToDate = toDate;

	var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
	var data = { fromDate: fyName.startDate, toDate: fyName.endDate, categoryCSV : $rootScope.InvestmentsCategories , reportType: 'G' };
	console.log(data);

	$scope.promise = reportService.getFixedAssetReport(data, config)
		.success(function (data, status, headers, config) {
			console.log('fixed Asset report Data', data.data);
			//$scope.trialBalanceListForGroup.data = data.data;
			$scope.assetStandardList.data = data.data;
			//var handleIncomeGroupTotalAmount = handleTotalAmountOfReports(data.data);
			//$scope.IncomeReportByLedgerTotal = handleIncomeGroupTotalAmount;
			$rootScope.loading = false;
		}).error(function (data, status) {
			$rootScope.loading = false;
			$rootScope.errorResponseHandler(status, data.statusCode, data.message);
		});
};

//--------------------------------- Fixed Asset Reports ----------------------------------//
$scope.getInvestmentAssetStandardLedgerList = function (fyName) {
	console.log(fyName);
	console.log($rootScope.fixedAssetCategories);

	if (fyName.startDate == null | fyName.startDate == undefined | fyName.endDate == null | fyName.endDate == undefined) {
        fyName.startDate = $rootScope.currentStartDate;
        fyName.endDate = $rootScope.currentendDate;
    }

	$scope.message = '';
	$scope.assetStandardLedgerList.data = [];
	$scope.loaderMessage = 'Fetching report  ....';
	$scope.promise = null;

	// var fromDate = start.format("YYYY-MM-DD");
	// var toDate = end.format("YYYY-MM-DD");
	// $rootScope.tbFromDate = fromDate;
	// $rootScope.tbToDate = toDate;

	var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
	var data = { fromDate: fyName.startDate, toDate: fyName.endDate, categoryCSV : $rootScope.InvestmentsCategories , reportType: 'L' };
	console.log(data);

	$scope.promise = reportService.getFixedAssetReport(data, config)
		.success(function (data, status, headers, config) {
			console.log('fixed Asset standard ledgerList report Data', data.data);

			$scope.assetStandardLedgerList.data = data.data;
			
			$rootScope.loading = false;
		}).error(function (data, status) {
			$rootScope.loading = false;
			$rootScope.errorResponseHandler(status, data.statusCode, data.message);
		});
};



function handleTotalAmountOfReports(data){
	var value = 0;
   for(let i= 0;i<data.length;i++){
		value = value + data[i].totalAmount;
   }
	return value;
}



   //-------------Print Fixed Asset report--------------------------//
   $scope.PrintFixedAssetReport = function(FYYear,rpType){
    $scope.loaderMessage = 'Getting your Report....';
    $scope.promise = null;
    var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
    var data = {fromDate:FYYear.startDate ,uptoDate:FYYear.endDate,rpType:rpType,subType:'FA',categoryCSV:$rootScope.fixedAssetCategories};
    console.log(data);
            $scope.promise = reportService.getDownloadFixedAssetReportApi(data, config)
            .success(function (data, status, headers, config) {
            console.log(data);
            $scope.printToShareRegister(data.data);
        }).error(function (data, status) {
            $rootScope.errorResponseHandler(status, data.statusCode, data.message);
            $rootScope.loading = false;
        });
}


   //-------------Print Investment Asset report--------------------------//
   $scope.PrintInvestmentAssetReport = function(FYYear,rpType){
	console.log('Data Investment Asset Report',FYYear);
    $scope.loaderMessage = 'Getting your Report....';
    $scope.promise = null;
    var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
    var data = {fromDate:FYYear.startDate ,uptoDate:FYYear.endDate,rpType:rpType,subType:'IA',categoryCSV:$rootScope.InvestmentsCategories};
    console.log(data);
            $scope.promise = reportService.getDownloadInvestmentAssetReportApi(data, config)
            .success(function (data, status, headers, config) {
            console.log(data);
            $scope.printToShareRegister(data.data);
        }).error(function (data, status) {
            $rootScope.errorResponseHandler(status, data.statusCode, data.message);
            $rootScope.loading = false;
        });
}



	//-------------Print Payable report--------------------------//
	$scope.PrintPayableStatementReport = function (fyName) {
		$scope.loaderMessage = 'Getting your Report....';
		$scope.promise = null;
if (fyName.startDate == null | fyName.startDate == undefined | fyName.endDate == null | fyName.endDate == undefined) {
        fyName.startDate = $rootScope.currentStartDate;
        fyName.endDate = $rootScope.currentendDate;
    }


		var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
		var data = { fromDate:fyName.startDate,toDate:fyName.endDate, categoryID: 96 , rptType: 'Payable'};
		console.log(data);
		$scope.promise = reportService.getDownloadPayableAndReceivableReportApi(data, config)
			.success(function (data, status, headers, config) {
				console.log(data);
				// $scope.closePrintModal();
				$scope.printToShareRegister(data.data);
				$rootScope.loading = false;

			}).error(function (data, status) {
				$rootScope.errorResponseHandler(status, data.statusCode, data.message);
				$rootScope.loading = false;
			});
	}


	//-------------Print Payable report--------------------------//
	$scope.PrintReceivableStatementReport = function (fyName) {
		$scope.loaderMessage = 'Getting your Report....';
		$scope.promise = null;

if (fyName.startDate == null | fyName.startDate == undefined | fyName.endDate == null | fyName.endDate == undefined) {
        fyName.startDate = $rootScope.currentStartDate;
        fyName.endDate = $rootScope.currentendDate;
    }


		var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
		var data = { fromDate:fyName.startDate,toDate:fyName.endDate, categoryID: 1 , rptType: 'Receivable'};
		console.log(data);
		$scope.promise = reportService.getDownloadPayableAndReceivableReportApi(data, config)
			.success(function (data, status, headers, config) {
				console.log(data);
				// $scope.closePrintModal();
				$scope.printToShareRegister(data.data);
				$rootScope.loading = false;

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


$scope.initAllConsolidatedReport = function () {
        $scope.SearchBy = { selected: { id: 3, SearchBy: 'Horizontal Format' } }
        $scope.BalanceSheetSummaryTab = { selectedIndex: 1 };
		$scope.getConsolidatedBalanceSheetByType($scope.dateRange.start, $scope.dateRange.end, 'G')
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

	$scope.SearchBy = {selected : null}
    $scope.SearchByFunction = function(id) {


        console.log(id);
        if (id == 1) {
			$scope.getConsolidatedBalanceSheetReport($scope.dateRange.start,$scope.dateRange.end);
		    } else if (id == 3) {
            $scope.getConsolidatedBalanceSheetByType($scope.dateRange.start, $scope.dateRange.end, 'G');
        } else if (id == 4) {
            $scope.getConsolidatedBalanceSheetByType($scope.dateRange.start, $scope.dateRange.end, 'G');
        }
    };


	$scope.getConsolidatedBalanceSheetByType = function (fromDate, toDate, reportType) {
        // window.location.reload();

		console.log(fromDate, toDate, reportType);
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
        var data = { fromDate: fromDate, toDate: toDate, type: reportType };


		console.log(data)

        $scope.promise = reportService.getConsolidatedBalanceSheetReportByTypeApi(data, config)
            .success(function (data, status, headers, config) {
                console.log('response data',data.data);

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

                //-----------to Find Excess Filed in Income and Expense List------//


                //    var handleSummaryIncomeTotal = TotalSummaryResultAmount(data?.data?.assetsTxList);
                //    var handleSummaryExpenseTotal = TotalSummaryResultAmount(data?.data?.liabilityTxList);

                //    console.log('Value here')
                   var handleIncomeTotal = data?.data?.totAssets;
                   console.log('Value here', handleIncomeTotal) 

                   var handleExpenseTotal = data?.data?.totLiability;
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
   
                       "ledgerName": "LIABILITY",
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
        category: [{ name: 'Root', visible: true }, { name: 'Group Name', visible: true }, { name: 'Opening Balance', visible: true }, { name: 'Transaction', visible: true }, { name: 'Closing Balance', visible: true }, { name: 'details', visible: false }],
        // , { name: 'details', visible: false }


        onRegisterApi: function(gridApi) {
            $scope.gridApi = gridApi;

        },
        //	 gridFooterTemplate:'<div class="ui-grid-cell-contents" style="text-align:right">Total: $scope.gridApi.grid.options.totalItems Closing Balance: {{currencyValue}} {{drClsBal|number:2}}  | {{currencyValue}} {{drOpnBal|number:2}} </div>',
        columnDefs: [
            { name: '', category: 'Root', field: 'strAccountPrimaryHead', enableColumnMenu: false, width: '70', enableHiding: false, visible: true },
            { name: 'accountGroupID', field: 'accountGroupID', enableColumnMenu: false, visible: false, enableHiding: false },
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
            },
            {
                field: '   ',
                name: '   ',
                category: 'details',
                enableColumnMenu: false,
                enableHiding: false,
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center"><button type="button"  class="btn btn-xs btn-default"  ng-click="grid.appScope.showConsolidatedTrialBalanceScreen(row)" uib-tooltip="View Group details" tooltip-append-to-body="true" tooltip-placement="bottom" ><i class="fa fa-info-circle"></i></button></div>',
                width: 34,
                visible:true
            }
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
        category: [{ name: 'Root', visible: true }, {name: 'Group Name', visible: true }, { name: 'Ledger Name', visible: true }, { name: 'Opening Balance', visible: true }, { name: 'Transaction', visible: true }, { name: 'Closing Balance', visible: true }, { name: 'details', visible: false }],
        //, { name: 'details', visible: false }


        onRegisterApi: function(gridApi) {
            $scope.gridApi = gridApi;

        },
        //	 gridFooterTemplate:'<div class="ui-grid-cell-contents" style="text-align:right">Total: $scope.gridApi.grid.options.totalItems Closing Balance: {{currencyValue}} {{drClsBal|number:2}}  | {{currencyValue}} {{drOpnBal|number:2}} </div>',
        columnDefs: [
            { name: '', category: 'Root', field: 'strAccountPrimaryHead', enableColumnMenu: false, width: '70', enableHiding: false, visible: true },
            { name: 'accountGroupID', field: 'accountGroupID', enableColumnMenu: false, visible: false, enableHiding: false },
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



	//showConsolidatedTrialBalanceScreen


	$scope.showConsolidatedTrialBalanceScreen = function(row){

		console.log(row);
		console.log('Start Date  End Date',$scope.dateRange.end);
		// $scope.groupID = row.entity.groupID;
		// $scope.type = row.entity.txType;
		//$scope.groupName = row.entity.rootGroupName;
		$scope.groupName = row.entity.groupName;
		$scope.Soociety_Name = row.entity.societyName;


		$scope.ConsolidateFromDate = $scope.dateRange.start.format("YYYY-MM-DD");
        $scope.ConsolidateEndDate = $scope.dateRange.end.format("YYYY-MM-DD");
		$scope.getConsolidatedTrailBalanceReportForSummaryModal($scope.ConsolidateFromDate,$scope.ConsolidateEndDate,row.entity.groupName);
		$scope.CategoryModalInstance = $uibModal.open({
			size: 'lg',
			backdrop: 'static',
			templateUrl: 'components/report/views/modal-TrialBalanceConsolidated-view.html',
			scope: $scope
		});
	}



	//show Consolidated BalanceSheet Modal Report By Group Name


	$scope.showConsolidatedBalanceSheetReportByGroupName = function(row){
		console.log("showConsolidatedBalanceSheetReportByGroupName")
		console.log(row);
		console.log('Start Date  End Date',$scope.dateRange.end);
		// $scope.groupID = row.entity.groupID;
		// $scope.type = row.entity.txType;
		//$scope.groupName = row.entity.rootGroupName;
		$scope.groupName = row.entity.groupName;
		$scope.Soociety_Name = row.entity.societyName;


		$scope.ConsolidateFromDate = $scope.dateRange.start.format("YYYY-MM-DD");
        $scope.ConsolidateEndDate = $scope.dateRange.end.format("YYYY-MM-DD");
		$scope.getConsolidatedBalanceSheetForSummaryModalByGroupName($scope.ConsolidateFromDate,$scope.ConsolidateEndDate,row.entity.groupName);
		$scope.CategoryModalInstance = $uibModal.open({
			size: 'lg',
			backdrop: 'static',
			templateUrl: 'components/report/views/modal-BalanceSheet-consolidated-view.html',
			scope: $scope
		});
	}

	
    $scope.InitTrialBalanceByType = function(start, end) {

        // $scope.getTrialBalanceByLedger(start, end);
        $scope.TrailBalanceTab = { selectedIndex: 1 };
        $scope.getConsolidatedTrialBalanceByType(start, end,'G');
    }


        //Get Trial Balance By Ledger
    $scope.getConsolidatedTrialBalanceByType = function(start, end,reportType) {
        $scope.message = '';
        $scope.trialBalanceListForLedger.data = [];
        $scope.trialBalanceListForGroup.data  = [];
        $scope.loaderMessage = 'Fetching trial balance report ....';
        $scope.promise = null;
        var fromDate = start.format("YYYY-MM-DD");
        var toDate = end.format("YYYY-MM-DD");
        $rootScope.tbFromDate = fromDate;
        $rootScope.tbToDate = toDate;
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var data = { fromDate: fromDate, toDate: toDate, type: reportType };
        $scope.promise = reportService.getConsolidatedTrailBalanceReportByTypeApi(data, config)
            .success(function(data, status, headers, config) {
                console.log('<>:Ledger',data.data.accountHeadVO);  
				if(reportType == "G"){
					$scope.trialBalanceListForGroup.data = data.data.accountHeadVO;
				}else{
					$scope.trialBalanceListForLedger.data = data.data.accountHeadVO;
				}
                $rootScope.loading = false;
            }).error(function(data, status) {
                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, data.statusCode, data.message);
            });
    };



	//Consolidated Trail Balance Report fo summary Modal Grid


	$scope.ConsolidatedTrialBalanceListForSummary = {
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
            { name: 'Org ID', field: 'orgID', width: 80, visible: false },
            { name: 'Date', field: 'transactionDate', width: 100, cellFilter: "date:'dd-MMM-yy'",				 visible: false, 
			},
 	{
                name: 'Org Name',
                field: 'societyName',
            },
            {
                name: 'Group Name',
                field: 'rootGroupName',
		visible: false,
		width: 200,

            },
            {
                name: 'Account Name',
                field: 'ledgerName',
				visible: false,
            },

            // { field: 'description', name: '', enableColumnMenus: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center"><button type="button"  class="btn btn-xs btn-default" uib-tooltip="Description : {{row.entity.description}}" tooltip-append-to-body="true" tooltip-placement="bottom"><i class="fa fa-info"></i></button></div>', width: 34, enableFiltering: false, enableSorting: false, enableColumnMenus: false, enableHiding: false },
            {
                name: 'debit (?)',
                field: 'drClsBal',
                width: 150,
				visible: true, 
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">  {{row.entity[col.field] | numberOrNull}}</div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">  {{col.getAggregationValue()| number:2}}</div>',
            },
            {
                name: 'credit (?)',
                field: 'crClsBal',
                width: 150,
				visible: true, 
				cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">  {{row.entity[col.field] | numberOrNull}}</div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">  {{col.getAggregationValue()| number:2}}</div>',
            },
            { name: 'Balance ', field: 'amount',
				cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">  {{row.entity[col.field] | numberOrNull}}</div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">  {{col.getAggregationValue()| number:2}}</div>',
				width:200, visible: false},
			{ field: 'description', name: '', enableColumnMenus: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center"><button type="button" ng-click="grid.appScope.ViewConsolidatedLedgerStatementDetailsScreen(row)"  class="btn btn-xs btn-default" uib-tooltip="View Ledger Detail" tooltip-append-to-body="true" tooltip-placement="bottom"><i class="fa fa-eye"></i></button></div>', width: 34, enableFiltering: false, enableSorting: false, enableColumnMenus: false, enableHiding: false },


        ]
    };
	//Consolidated Trail Balance Report fo summary Modal Grid


	$scope.ConsolidatedBalanceSheetListForSummary = {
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
            { name: 'Org ID', field: 'orgID', width: 80, visible: false },
            { name: 'Date', field: 'transactionDate', width: 100, cellFilter: "date:'dd-MMM-yy'",				 visible: false, 
			},
 	{
                name: 'Org Name',
                field: 'societyName',
            },
            {
                name: 'Group Name',
                field: 'rootGroupName',
		visible: false,
		width: 200,

            },
            {
                name: 'Account Name',
                field: 'ledgerName',
				visible: false,
            },
            // { field: 'description', name: '', enableColumnMenus: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center"><button type="button"  class="btn btn-xs btn-default" uib-tooltip="Description : {{row.entity.description}}" tooltip-append-to-body="true" tooltip-placement="bottom"><i class="fa fa-info"></i></button></div>', width: 34, enableFiltering: false, enableSorting: false, enableColumnMenus: false, enableHiding: false },
            {
                name: 'debit (?)',
                field: 'drClsBal',
                width: 150,
				visible: true, 
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">  {{row.entity[col.field] | numberOrNull}}</div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">  {{col.getAggregationValue()| number:2}}</div>',
            },
            {
                name: 'credit (?)',
                field: 'crClsBal',
                width: 150,
				visible: true, 
				cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">  {{row.entity[col.field] | numberOrNull}}</div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">  {{col.getAggregationValue()| number:2}}</div>',
            },
            { name: 'Balance ', field: 'amount',
				cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">  {{row.entity[col.field] | numberOrNull}}</div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">  {{col.getAggregationValue()| number:2}}</div>',
				width:200, visible: false},
			{ field: 'description', name: '', enableColumnMenus: false, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center"><button type="button" ng-click="grid.appScope.ViewConsolidatedLedgerStatementForBalanceSheetScreen(row)"  class="btn btn-xs btn-default" uib-tooltip="View Ledger Detail" tooltip-append-to-body="true" tooltip-placement="bottom"><i class="fa fa-eye"></i></button></div>', width: 34, enableFiltering: false, enableSorting: false, enableColumnMenus: false, enableHiding: false },


        ]
    };

    $scope.getConsolidatedTrailBalanceReportForSummaryModal = function(start, end,groupName) {
        $scope.message = '';
       $scope.ConsolidatedTrialBalanceListForSummary.data = [];
        $scope.loaderMessage = 'Fetching trial balance report ....';
        $scope.promise = null;
        // var fromDate = start.format("YYYY-MM-DD");
        // var toDate = end.format("YYYY-MM-DD");
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var data = { fromDate: start, toDate: end, groupName: groupName};
        $scope.promise = reportService.getConsolidatedTrailBalanceReportForSummaryModalApi(data, config)
            .success(function(data, status, headers, config) {
                console.log('<>:Ledger',data);  
				$scope.ConsolidatedTrialBalanceListForSummary.data= data.data;
				
                $rootScope.loading = false;
            }).error(function(data, status) {
                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, data.statusCode, data.message);
            });
    };



    $scope.getConsolidatedTrailBalanceReportForLedgerByOrgIDModal = function(orgID,start, end,groupName) {
        $scope.message = '';
       $scope.ConsolidatedLedgerDetailList.data = [];
        $scope.loaderMessage = 'Fetching report ....';
        $scope.promise = null;
        // var fromDate = start.format("YYYY-MM-DD");
        // var toDate = end.format("YYYY-MM-DD");
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var data = { orgID:orgID,fromDate: start, toDate: end, groupName: groupName};
        $scope.promise = reportService.getConsolidatedTrialBalanceLedgersByOrgIDModalApi(data, config)
            .success(function(data, status, headers, config) {
                console.log('<>:Consolidated Org report',data);  
				$scope.ConsolidatedLedgerDetailList.data= data.data;
				
                $rootScope.loading = false;
            }).error(function(data, status) {
                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, data.statusCode, data.message);
            });
    };


    $scope.getConsolidatedTrailBalanceSheetReportForSummaryModal = function(start, end,AccountGrpID) {
        $scope.message = '';
       $scope.ConsolidatedBalanceSheetListForSummary.data = [];
        $scope.loaderMessage = 'Fetching trial balance report ....';
        $scope.promise = null;
        // var fromDate = start.format("YYYY-MM-DD");
        // var toDate = end.format("YYYY-MM-DD");
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var data = { fromDate: start, toDate: end, groupID: AccountGrpID };
        $scope.promise = reportService.getConsolidatedBalanceSheetReportForSummaryModalApi(data, config)
            .success(function(data, status, headers, config) {
                console.log('<>:By GroupName',data);  
				$scope.ConsolidatedBalanceSheetListForSummary.data= data.data;
				
                $rootScope.loading = false;
            }).error(function(data, status) {
                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, data.statusCode, data.message);
            });
    };



	//getConsolidatedTrailBalanceReportForSummaryModal


	$scope.getConsolidatedBalanceSheetForSummaryModalByGroupName = function(start, end,groupName) {
        $scope.message = '';

		console.log('Here is console');
       $scope.ConsolidatedTrialBalanceListForSummary.data = [];
        $scope.loaderMessage = 'Fetching trial balance report ....';
        $scope.promise = null;
        // var fromDate = start.format("YYYY-MM-DD");
        // var toDate = end.format("YYYY-MM-DD");
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var data = { fromDate: start, toDate: end, groupName: groupName};
        $scope.promise = reportService.getConsolidatedBalanceSheetReportForByGroupNameModalApi(data, config)
            .success(function(data, status, headers, config) {
                console.log('<>:By Group Name',data);  
				$scope.ConsolidatedBalanceSheetListForSummary.data = data.data;
                $rootScope.loading = false;
            }).error(function(data, status) {
                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, data.statusCode, data.message);
            });
    };



	//getConsolidatedBalanceSheetLedgersByOrgIDModalApi


	
    $scope.getConsolidatedBalanceSheetReportForLedgerByOrgIDModal = function(orgID,start, end,groupName) {
        $scope.message = '';
       $scope.ConsolidatedLedgerDetailList.data = [];
        $scope.loaderMessage = 'Fetching report ....';
        $scope.promise = null;
        // var fromDate = start.format("YYYY-MM-DD");
        // var toDate = end.format("YYYY-MM-DD");
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var data = { orgID:orgID,fromDate: start, toDate: end, groupName: groupName};
        $scope.promise = reportService.getConsolidatedBalanceSheetLedgersByOrgIDModalApi(data, config)
            .success(function(data, status, headers, config) {
                console.log('<>:Consolidated Org report',data);  
				$scope.ConsolidatedLedgerDetailList.data= data.data;
				
                $rootScope.loading = false;
            }).error(function(data, status) {
                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, data.statusCode, data.message);
            });
    };


//cash flow report for Income and Expense


$scope.initCashFlowIncomeExpenseReport = function () {
    // getCashFlow(fyName.selected)  id: 3, SearchBy:'T Format Report'
    $scope.SearchBy = {selected:{ id: 1, SearchBy:'Income'}}
}





$scope.getIncomeExpenseCashFlow = function (startDate,endDate,type) {
	// console.log(startDate);
	// console.log(endDate);
	// console.log(fyName);
	console.log(type);
	$scope.message = '';
	//---Income-----//
	$scope.AnnualCashFlowIncomeListLedger.data = []
	$scope.cashFlowIncomeQuaterlyList.data = []
	$scope.cashFlowIncomeMonthlyList.data = []
	//---Expense-----//
	$scope.AnnualCashFlowExpenseListLedger.data = []
	$scope.cashFlowExpenseQuaterlyList.data = []
	$scope.cashFlowExpenseMonthlyList.data = []
	$scope.Tab = { selectedIndex: 1 };
	var fromDate = startDate.format("YYYY-MM-DD");
	var toDate = endDate.format("YYYY-MM-DD");
	$scope.promise = null;
	$scope.loaderMessage = 'Fetching I/E cash flow report ....';
	var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
	var data = { fromDate: fromDate, toDate: toDate,reportType:'L', orgID: $window.sessionStorage.getItem('orgID') };
	$scope.promise = reportService.getIncomeExpenseCashFlowReportApi(data, config)
		.success(function (data, status, headers, config) {
			console.log(data.data);

			//income Grid
			$scope.AnnualCashFlowIncomeListLedger.data = data.data.incomeTxList;
			$scope.cashFlowIncomeQuaterlyList.data = data.data.incomeTxList;
			$scope.cashFlowIncomeMonthlyList.data = data.data.incomeTxList;

			//Expense Grid
			$scope.AnnualCashFlowExpenseListLedger.data = data.data.expenseTxList;
			$scope.cashFlowExpenseQuaterlyList.data =  data.data.expenseTxList;
			$scope.cashFlowExpenseMonthlyList.data = data.data.expenseTxList;
			$rootScope.loading = false;

		}).error(function (data, status) {
			$rootScope.loading = false;
			$rootScope.errorResponseHandler(status, data.statusCode, data.message);
		});

};



//PrintStandAloneCashFlowReport
$scope.PrintStandAloneCashFlowReport = function(startDate,endDate){

		console.log('Here is FyName',startDate,endDate)
		$scope.loaderMessage = 'Getting your Report....';
		$scope.promise = null;

		var fromDate = startDate.format("YYYY-MM-DD");
		var toDate = endDate.format("YYYY-MM-DD");
		var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
		var data = { fromDate:fromDate,toDate:toDate, type: 'G'};
		console.log(data);
		$scope.promise = reportService.getStandAloneCashFlowPrintReportApi(data, config)
			.success(function (data, status, headers, config) {
				console.log(data);
				$scope.printToStandAloneCashFlow(data.data);
				$rootScope.loading = false;

			}).error(function (data, status) {
				$rootScope.errorResponseHandler(status, data.statusCode, data.message);
				$rootScope.loading = false;
			});
}



$scope.printToStandAloneCashFlow = function(data) {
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




$scope.ExportCashFlowToExcel = async function (expenseList, incomeList, start, end) {

    if ((!expenseList || !expenseList.length) && (!incomeList || !incomeList.length)) {
        alert("No data available!");
        return;
    }

    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet("Cash Flow Report");

    const ExportedExcelName =
        `CashFlow_${moment(start).format("YYYY")} - ${moment(end).format("YYYY")}`;

    // ===== COMMON HEADER STYLE =====
    function addTitleRow(title) {
        const row = sheet.addRow([title]);
        sheet.mergeCells(`A${row.number}:B${row.number}`);
        row.font = { bold: true, size: 14 };
        row.alignment = { horizontal: "center" };
        row.fill = {
            type: "pattern",
            pattern: "solid",
            fgColor: { argb: "D9E1F2" }
        };
        sheet.addRow([]);
    }

    function addHeader() {
        const header = sheet.addRow(["Group Name", "Amount"]);
        header.eachCell(cell => {
            cell.font = { bold: true };
            cell.alignment = { horizontal: "center" };
            cell.fill = {
                type: "pattern",
                pattern: "solid",
                fgColor: { argb: "0078FF" }
            };
            cell.font = { bold: true, color: { argb: "FFFFFFFF" } };
            cell.border = {
                top: { style: "thin" },
                left: { style: "thin" },
                bottom: { style: "thin" },
                right: { style: "thin" }
            };
        });
    }

    function addData(list) {
        let total = 0;

        list.forEach(item => {
            total += parseFloat(item.totalAmount || 0);

            const row = sheet.addRow([
                item.groupName,
                item.totalAmount
            ]);

            row.getCell(2).numFmt = "#,##0.00";
            row.getCell(2).alignment = { horizontal: "right" };
        });

        const totalRow = sheet.addRow(["Total", total]);
        totalRow.font = { bold: true };
        totalRow.getCell(2).numFmt = "#,##0.00";
        totalRow.getCell(2).alignment = { horizontal: "right" };

        sheet.addRow([]);
    }

    sheet.columns = [
        { width: 40 },
        { width: 20 }
    ];

    // ===== CASH OUT FLOW =====
    if (expenseList && expenseList.length) {
        addTitleRow("CASH OUT FLOW");
        addHeader();
        addData(expenseList);
    }

    // ===== CASH IN FLOW =====
    if (incomeList && incomeList.length) {
        addTitleRow("CASH IN FLOW");
        addHeader();
        addData(incomeList);
    }

    // ===== DOWNLOAD =====
    const buffer = await workbook.xlsx.writeBuffer();
    const blob = new Blob([buffer], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    });

    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `${ExportedExcelName}.xlsx`;
    link.click();
};





$scope.ExportReceivableToExcel = async function (data , start,end ,type) {

      console.log("Data",data  );


    try {
        const columns = [
            { header: "Account Name", key: "strAccountHeadName" },
            { header: "Closing Balance", key: "closingBalance" },
        ];

        // Validate
        if (!data || !data.length) {
            alert("No data available!");
            return;
        }
    const ExportedExcelName = `${type}  ${start.format("YYYY")} - ${end.format("YYYY")}` ;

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