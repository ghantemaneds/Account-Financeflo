var app = angular.module("dashboard-controller", []);

app.controller('DashboardController', function ($rootScope, $scope, $q, $http, $timeout, $location, $routeParams, $cookies, uiGridConstants, $filter, $window, $uibModal, reportService, ProfitLossService, BalanceService, TrailBalanceService, uiGridValidateService) {



	$scope.dateRange = moment().range(
		moment().startOf("year").add(-1, "year").add(+3, "month").startOf("month"),
		moment().endOf("year").add(-9, "month").endOf("month")
	);



    // Example transaction summary data
    $scope.transactionSummary = [
        { type: 'Sales', count: 150, amount: 50000, lastCreated: '?50,000' },
        { type: 'Receipts', count: 85, amount: 20000, lastCreated: '?20,000' },
        { type: 'Purchases', count: 120, amount: 30000, lastCreated: '?30,000' },
        { type: 'Payments', count: 200, amount: 100000, lastCreated: '?300,000' },
        { type: 'Contra', count: 200, amount: 100000, lastCreated: '?1,000' },
        { type: 'Journal', count: 200, amount: 100000, lastCreated: '?980,000' },
        { type: 'InterCompany', count: 200, amount: 100000, lastCreated: '?80,000' },
        { type: 'Cancelled', count: 200, amount: 100000, lastCreated: '?10,000' },
    ];


	$scope.getProfitLoss = function (fromDate, toDate) {
		$scope.dashboard = {};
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
				$scope.incExp = data;
				console.log($scope.incExp);

				$scope.pieChartDatalabel = [];
				$scope.pieChartIDlabel = [];
				var Expense = data.expenseTxList;
				for (key in Expense) {
					console.log(Expense[key]);
					$scope.pieChartDatalabel.push({ label: Expense[key].groupName, data: Expense[key].totalAmount });
					$scope.pieChartIDlabel.push({ id: Expense[key].groupID, label: Expense[key].groupName });
				};
				console.log($scope.pieChartDatalabel);
				// $window.sessionStorage.setItem('pieData', angular.toJson($scope.pieChartDatalabel));
				pieChartDataAndLabel($scope.pieChartDatalabel, $scope.pieChartIDlabel);

				$scope.dashboard.totalIncome = data.incomeTotal;
				$scope.dashboard.totalExpense = data.expenseTotal;
				
				if (data.excessType == 'Net Profit before tax') {
					$scope.dashboard.excessType = 'NET PROFIT';
					$scope.dashboard.excessAmount = data.excessAmount;
					$scope.dashboard.excessTypeIcon = "fa fa-thumbs-up";
					$scope.dashboard.excessTypeColor = "counter-icon bg-success";
					$scope.dashboard.excessTypeTextColor = "text-success";
				} else {
					$scope.dashboard.excessType = 'NET LOSS';
					$scope.dashboard.excessAmount = data.excessAmount;
					$scope.dashboard.excessTypeIcon = "fa fa-thumbs-down";
					$scope.dashboard.excessTypeColor = "counter-icon bg-danger";
					$scope.dashboard.excessTypeTextColor = "text-danger";
				}

				

				$scope.dashboard.expensePercentage = $filter('percentAmt')($scope.dashboard.totalIncome, $scope.dashboard.totalExpense);

			}).error(function (data, status) {
				$rootScope.loading = false;
				$rootScope.errorResponseHandler(status, data.statusCode, data.message);
			});

	};



	$scope.openModal = function(index){
		// var index = document.getElementById("pie-chart");
		console.log(index);
	};

	// function onClick(e) {
	// 	// triggerClickHoverEvent("plotclick", e);
	// 	console.log('onClick');
	// }

	/**************** Flot Pie Chart *******************/

	$scope.pieChart = {};
	function pieChartDataAndLabel(dataLabel, idLabel) {
		
		$scope.pieChart.data = dataLabel;
		console.log($scope.pieChart.data);

		$scope.pieChart.options = {
			series: {
				pie: {
					show: true,
				}
			},

			// triggerClickHoverEvent: {
			// 	onClick
			// },

			legend: {
				show: true
			},

			grid: {
				hoverable: true,
				clickable: true
			},

			colors: [$scope.color.primary, $scope.color.success, $scope.color.danger, $scope.color.warning, $scope.color.info, $scope.color.dark],
			tooltip: true,
			tooltipOpts: {
				content: "%p.0%, %s",
				defaultTheme: false
			}
		};

		console.log($scope.pieChart.options);

		return $.plot('#pie-chart', $scope.pieChart.data, $scope.pieChart.options);
	};


	//----------------------------getBalanceSheet--------------------------//
	$scope.getBalanceSheet = function (fromDate, toDate) {
		var fromDate = fromDate.format("YYYY-MM-DD");
		var toDate = toDate.format("YYYY-MM-DD");
		console.log(fromDate);
		console.log(toDate);

		$scope.message = '';
		$scope.loaderMessage = 'Fetching trial balance report ....';
		$scope.promise = null;

		var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
		var data = { fromDate: fromDate, toDate: toDate, reportID: 3 };

		$scope.promise = BalanceService.getFinanceBalanceSheet(data, config)
			.success(function (data, status, headers, config) {
				console.log(data);

				$scope.assetList = data.assetsList;
				console.log($scope.assetList);
				var asset = $scope.assetList;
				var details = [];
				for (var i = 0; i < asset.length; i++) {
					for (var key in asset[i]) {
						if (key == 'groupID' && (asset[i][key] == 1 || asset[i][key] == 4 || asset[i][key] == 5)) {
							details.push(asset[i]);
						}
					}
				}
				console.log(details);
				$scope.receivableAmt = details[0];
				$scope.cashAmt = details[1];
				$scope.bankAmt = details[2];

				$scope.LiaList = data.liabilityList;
				console.log($scope.LiaList);
				var liability = $scope.LiaList;
				var liadetails = [];
				for (var i = 0; i < liability.length; i++) {
					for (var key in liability[i]) {
						if (key == 'groupID' && (liability[i][key] == 8)) {
							liadetails.push(liability[i]);
						}
					}
				}
				console.log(liadetails);
				$scope.payableAmt = liadetails[0];

				$scope.totalList = data;
				console.log($scope.totalList);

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
			{ name: 'Accounts', field: 'strAccountHeadName', enableFiltering: false },
			{
				name: 'amount', field: 'closingBalance', width: 120, enableFiltering: false,
				cellTemplate: '<div class="ui-grid-cell-contents" style="text-align:center"><span>{{row.entity.closingBalance}}</span></div>',
				aggregationType: uiGridConstants.aggregationTypes.sum,
				footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:center">{{grid.appScope.currencyValue}} {{col.getAggregationValue()| number:2}}</div>',
			},
			{ name: 'ledgerID', field: 'ledgerID', visible: false }
		]
	};


	$scope.ViewCategoryDetailsTFormat = function (groupID, groupName) {
		console.log(groupID, groupName);
		$scope.groupID = groupID;
		// $scope.type = txType;
		$scope.groupName = groupName;
		$scope.fromDate = $scope.dateRange.start.format("YYYY-MM-DD");
		$scope.toDate = $scope.dateRange.end.format("YYYY-MM-DD");
		$scope.CategoryModalInstance = $uibModal.open({
			size: 'lg',
			backdrop: 'static',
			templateUrl: 'components/BalanceSheet/views/ViewTformat.html',
			scope: $scope
		});
	};


	$scope.CategoryCancel = function () {
		$scope.CategoryModalInstance.close('cancelModal');
	};


	$scope.getDetails = function () {
		$scope.message = '';
		$scope.loaderMessage = 'Fetching Details....';
		$scope.promise = null;
		var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
		var data = {
			"fromDate": $scope.fromDate,
			"toDate": $scope.toDate,
			"groupID": $scope.groupID,
			// "type": $scope.type,
			// "orgID": $rootScope.orgID
		};

		$scope.promise = TrailBalanceService.getTrialBalanceDetail(data, config)
			.success(function (data, status, headers, config) {
				console.log(data.data);
				$scope.categoryDetailsList.data = data.data;
				console.log($scope.categoryDetailsList.data);
				$rootScope.loading = false;
			}).error(function (data, status) {
				$rootScope.loading = false;
				$rootScope.errorResponseHandler(status, data.statusCode, data.message);
			});
	};



	var lineChart1;

	$scope.getCashFlow = function (fromDate, toDate, fyName) {
		console.log(fyName);
		$scope.message = '';
		var fromDate = fromDate.format("YYYY-MM-DD");
		var toDate = toDate.format("YYYY-MM-DD");
		console.log(fromDate);
		console.log(toDate);

		$scope.promise = null;
		$scope.loaderMessage = 'Fetching cash flow report ....';
		var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
		var data = { fromDate: fromDate, toDate: toDate, orgID: $rootScope.orgID };
		console.log(data);
		$scope.promise = reportService.getmonthWiseCashFlowtBreakUpReport(data, config)

			.success(function (data, status, headers, config) {
				console.log(data);
				$scope.chartData = data.chartList;
				console.log($scope.chartData);
				// $window.sessionStorage.setItem('chartData', angular.toJson($scope.chartData));
				fillChartData($scope.chartData);
				$rootScope.loading = false;

			}).error(function (data, status) {
				$rootScope.loading = false;
				$rootScope.errorResponseHandler(status, data.statusCode, data.message);
			});
	};

	// Cash Flow Trend
	lineChart1 = {};
	lineChart1.data1 = [];
	lineChart1.data2 = [];
	$scope.line1 = {};

	function fillChartData(data) {
		// var data = angular.fromJson($window.sessionStorage.getItem('chartData'));
		console.log(data);

		$scope.incExpData = [];
		$scope.incExpData = data;
		var indexI, indexJ;

		for (var i = 0; i < $scope.incExpData.length; i++) {
			//console.log(i+' - '+$scope.incExpData[i].txType);
			if ($scope.incExpData[i].txType == 'C') {
				indexI = i;
			} else if ($scope.incExpData[i].txType == 'D') {
				indexJ = i;
			}
		}


		lineChart1.data1.push([1, $scope.incExpData[indexI].aprAmt]);
		lineChart1.data1.push([2, $scope.incExpData[indexI].mayAmt]);
		lineChart1.data1.push([3, $scope.incExpData[indexI].junAmt]);
		lineChart1.data1.push([4, $scope.incExpData[indexI].julAmt]);
		lineChart1.data1.push([5, $scope.incExpData[indexI].augAmt]);
		lineChart1.data1.push([6, $scope.incExpData[indexI].septAmt]);
		lineChart1.data1.push([7, $scope.incExpData[indexI].octAmt]);
		lineChart1.data1.push([8, $scope.incExpData[indexI].novAmt]);
		lineChart1.data1.push([9, $scope.incExpData[indexI].decAmt]);
		lineChart1.data1.push([10, $scope.incExpData[indexI].janAmt]);
		lineChart1.data1.push([11, $scope.incExpData[indexI].febAmt]);
		lineChart1.data1.push([12, $scope.incExpData[indexI].marAmt]);

		lineChart1.data2.push([1, $scope.incExpData[indexJ].aprAmt]);
		lineChart1.data2.push([2, $scope.incExpData[indexJ].mayAmt]);
		lineChart1.data2.push([3, $scope.incExpData[indexJ].junAmt]);
		lineChart1.data2.push([4, $scope.incExpData[indexJ].julAmt]);
		lineChart1.data2.push([5, $scope.incExpData[indexJ].augAmt]);
		lineChart1.data2.push([6, $scope.incExpData[indexJ].septAmt]);
		lineChart1.data2.push([7, $scope.incExpData[indexJ].octAmt]);
		lineChart1.data2.push([8, $scope.incExpData[indexJ].novAmt]);
		lineChart1.data2.push([9, $scope.incExpData[indexJ].decAmt]);
		lineChart1.data2.push([10, $scope.incExpData[indexJ].janAmt]);
		lineChart1.data2.push([11, $scope.incExpData[indexJ].febAmt]);
		lineChart1.data2.push([12, $scope.incExpData[indexJ].marAmt]);

		// }

		$scope.line1.data = [
			{
				data: lineChart1.data1,
				label: "Cash IN FLOW"
			}, {
				data: lineChart1.data2,
				label: "Cash OUT FLOW"
			}
		];

		$scope.line1.options = {
			series: {
				lines: {
					show: true,
					fill: true,
					lineWidth: 2,
					fillColor: {
						colors: ["rgba(255,255,255,.0)", "rgba(183,236,240,.8)"]
					}
				},
				points: {
					show: true,
					lineWidth: 2,
					fill: true,
					fillColor: "#ffffff",
					symbol: "circle",
					radius: 5
				}
			},
			colors: [$scope.color.info, $scope.color.danger],
			tooltip: true,
			tooltipOpts: {
				defaultTheme: false
			},
			grid: {
				hoverable: true,
				clickable: true,
				tickColor: "#eeeeee",
				borderWidth: 1,
				borderColor: "#eeeeee"
			},
			xaxis: {
				ticks: [[1, "Apr."], [2, "May"], [3, "June"], [4, "July"], [5, "Aug."], [6, "Sept."], [7, "Oct."], [8, "Nov."], [9, "Dec."], [10, "Jan."], [11, "Feb."], [12, "Mar."]]
			}
		};

		return $.plot('#line-chart', $scope.line1.data, $scope.line1.options);

	};


		$scope.reportData = [
		{
		  "section": "Standalone Financials",
		  "title": "Financial reports for stand alone accounts.",
		  "reports": [
			{ "report": "Account Overview Dashboard", "description": "Get Account Overview Report","link":"#/components/dashboard/views/AccountOverView" },
			{ "report": "Profit & Loss", "description": "Income vs Expense standalone statement" ,"link":"#/components/profitLoss/views/profitloss" },
			{ "report": "Balance Sheet", "description": "Asset vs Liability statement","link":"#/components/BalanceSheet/views/balancesheet" },
			{ "report": "Cash Flow", "description": "Cash Flow statement","link":"#/components/report/views/cashFlowTformat" },
			{ "report": "Trial Balance", "description": "Verify all accounts are balanced","link":"#/components/Trialbalance/views/trialbalance" },
			{ "report": "Ledger Statement", "description": "View statement of individual ledger entries","link":"#/components/accountInfo/views/ledger" },
			{ "report": "AI Analysis", "description": "Generate AI analysis report","link":"#/components/AiAssistant/view/AI-Report" },
			//{ "report": "Financial Summary Report", "description": "Get Financial Summary Report via Email" },
		  ]
		},
		{
		  "section": "Transaction Analysis",
		  "title": "Reports to analyze  individual transactions.",
		  "reports": [
			{ "report": "Day Book", "description": "Transactions statement for given period" ,"link":"#/components/accountInfo/views/daybook"},
			{ "report": "Pending Approvals", "description": "Pending Transactions statement for given period" ,"link":"#/components/Transactions/views/transactionApproval"},
			{ "report": "Memo Transaction", "description": "Memo Transactions statement for given period" ,"link":"#/components/Transactions/views/memoTransactions"},
			{ "report": "Monthly Transaction Summary", "description": "Summarize transactions for a month","link":"#/components/accountInfo/views/Ledger-Monthly-Statement" },
			{ "report": "Daily Transaction Summary", "description": "Summarize transactions for a day" ,"link":"#/components/accountInfo/views/ledger"},
			{ "report": "Daily Collection Report", "description":"Get Daily Transaction Report ","link":"#/components/accountInfo/views/dailyCollectionReport"},
			{ "report": "Intercompany Transactions", "description": "Analyze intercompany transactions","link":"#/components/accountInfo/views/InterCompanyTransaction" },

		  ]
		},
		{
		  "section": "Bank And Cash Analysis",
		  "title": "Analyze and manage bank and cash account transactions",
		  "reports": [
			{ "report": "Bank Books", "description": "View book transactions for banks","link":"#/components/BankandCash/views/bankBooks" },
			{ "report": "Cash Books", "description": "View cash book transactions","link":"#/components/BankandCash/views/cashBook" },
			// { "report": "Reconciled Transactions", "description": "Reconciled with bank statements","link":"" },
			{ "report": "Bank Reconciliation", "description": "Transactions pending for reconciliations" ,"link":"#/components/BankandCash/views/combinedScreen-Unrencoilled-bankStatement"},
			{ "report": "Suspense Transactions", "description": "Unknown transactions","link":"#/components/Transactions/views/suspenseTransaction" },
			{ "report": "Bank Statement Import", "description": "Import your bank account statement" ,"link":"#/components/BankandCash/views/bankStatements"},
			{ "report": "AI Bank Statement Import", "description": "Import your bank account statement" ,"link":"#/components/AiAssistant/view/paperDocument"}
		  ]
		},
		{
		  "section": "Account Level Statements",
		  "title": "Reports to analyze  individual transactions.",
		  "reports": [
			{ "report": "Income Statement", "description": "Analyze income across accounts" ,"link":"#/components/Trialbalance/views/IncomeReport"},
			{ "report": "Receivable Statement", "description": "Report for pending receivables from customers" ,"link":"#/components/report/views/receivableReport"},
			{ "report": "Expense Statement", "description": "Expense statement" ,"link":"#/components/Trialbalance/views/ExpenseReport"},
			{ "report": "Payable Statement", "description": "Report for pending payments to suppliers","link":"#/components/report/views/payableReport" },
			{ "report": "Fixed Asset Statement", "description": "Fixed Asset Statements" ,"link":"#/components/report/views/fixedAssetReport"},
			{ "report": "Investment Statement", "description": "Investment assets","link":"#/components/report/views/InvestmentAssetReport" },
			{ "report": "CashFlow Report(Income,Expense)", "description": "Analyze income across accounts" ,"link":"#/components/report/views/cashflowReport-Income-Expense"},

		  ]
		},
		{
		  "section": "Cost Centers",
		  "title": "Manage cost centers and reportings",
		  "reports": [
			{ "report": "Cost Centers", "description": "Manage your cost centers" ,"link":"#/components/costCenter/views/costCenter"},
			//{ "report": "Cost Center Categories", "description": "Manage your cost center categories","link":"#/components/costCenter/views/costCenter" },
			{ "report": "Income vs Expense Report", "description": "Cost center wise Income vs Expense","link":"#/components/costCenter/views/costCenterReport" },
			{ "report": "Cost Center CashFlow Report", "description": "Cost Center CashFlow Report" ,"link":"#/components/costCenter/views/CCCashFlowReport"},
			{ "report": "Asset vs Liability", "description": "Cost center wise Asset vs Liability" ,"link":"#/components/costCenter/views/costCenterAssetVsLiability"},
			{ "report": "Cost Center Transaction Level Report", "description": "Income , Expense , Asset & Liability Report" ,"link":"#/components/costCenter/views/CostCenterTransactionLevelReport"},
			//{ "report": "Income Expense Summary Report", "description": "Cost center Summary Report" ,"link":"#/components/costCenter/views/CostCenterIncomeExpenseSummaryReport"},
			//{ "report": "Asset Liability Summary Report", "description": "Cost center Summary Report" ,"link":"#/components/costCenter/views/CostCenterAssetLiabilitySummaryReport"},


		  ]
		},
		{
		  "section": "Chart of Accounts",
		  "title": "View & Manage all your charts of accounts",
		  "reports": [
			//{ "report": "Account Category", "description": "Manage account categories","link":"#/components/costCenter/views/costCategory" },
			{ "report": "Account Group", "description": "Manage G.L. Accounting groups" ,"link":"#/components/accountInfo/views/chartOfAcc"},
			{ "report": "General Ledger Accounts", "description": "Manage G.L. Accounts","link":"#/components/accountInfo/views/ledgerAcc" },
			//{ "report": "Intercompany Accounts", "description": "Manage intercompany accounts" ,"link":""},
			//{ "report": "Lock Settings", "description": "Manage transaction lock settings for accounts" ,"link":""}
		  ]
		}
//,
//		{
//		  "section": "Consolidated Financial",
//		  "title": "Reports to analyze consolidated financial reports",
//		  "reports": [
//			//{ "report": "Profit & Loss", "description": "Income vs Expense consolidated statement","link":"#/components/report/views/ConsolidatedProfitLoss" },
//			{ "report": "Profit & Loss", "description": "Income vs Expense consolidated statement","link":"#/components/report/views/ConProfitLossTFormat" },
//			{ "report": "Balance Sheet", "description": "Asset vs Liability consolidated statement" ,"link":"#/components/report/views/consolidated-Financial-BalanceSheet"},
//			//{ "report": "Cash Flow", "description": "Cash Flow consolidated statement" ,"link":"#/components/report/views/ConsolidatedCashFlow"},
//			{ "report": "Cash Flow", "description": "Cash Flow consolidated statement" ,"link":"#/components/report/views/ConsCashFlowTFormat"},
//			{ "report": "Trial Balance", "description": "Consolidated Trial Balance" ,"link":"#/components/report/views/consolidated-financial-TrialBalance"},
//			//{ "report": "InterCompany Transactions", "description": "Analyze consolidated intercompany transactions" ,"link":""}
//		  ]
//		}
	  ]

	  var yearData = JSON.parse($window.sessionStorage.getItem('financialYearData')) == null ? [{orgID: 35, fyName: "FY 24-25", startDate: "2024-04-01", endDate: "2025-03-31", countryCode: "IN"}]:JSON.parse($window.sessionStorage.getItem('financialYearData'));
	  console.log(JSON.parse($window.sessionStorage.getItem('financialYearData')));
	  console.log(yearData);
  
	  $rootScope.fyName = {selected:{fyName:yearData[0].fyName,startDate:yearData[0].startDate,endDate:yearData[0].endDate}}; 

  $scope.getDashboardData = function(startDate, endDate){

	// Reset data to trigger loaders

		$scope.getIncomeReportByLedger(startDate, endDate);
		$scope.getExpenseReportByLedger(startDate, endDate);
		$scope.getCashFlowTFormat(startDate, endDate);
		$scope.getBalanceSheetByReportType(startDate, endDate);
		$scope.getBalanceSheetByReportLiability(startDate, endDate);
	  }
	  

	  function handleTotalAmountOfReports(data){

		console.log("Total Amount of Reports:")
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
        $scope.loaderMessage = 'Fetching report ....';
	$scope.IncomeLedgerList = null;
	$scope.IncomeReportByLedgerTotal = 0;  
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
				$scope.IncomeLedgerList = data.data;
                // $scope.trialBalanceListForLedger.data = data.data;
 				var handleIncomeLedgerTotalAmount = handleTotalAmountOfReports(data.data);
                $scope.IncomeReportByLedgerTotal = handleIncomeLedgerTotalAmount;
				//console.log('<>:Income Total',IncomeReportByLedgerTotal);
                $rootScope.loading = false;
            }).error(function (data, status) {
                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, data.statusCode, data.message);
            });
    };
	//Expense Report Details

    $scope.getExpenseReportByLedger = function (start, end) {
        $scope.message = '';
        $scope.loaderMessage = 'Fetching report ....';
	$scope.ExpenseLedgerList = null;
        $scope.promise = null;
	$scope.ExpenseReportByLedgerTotal = 0;
        var fromDate = start.format("YYYY-MM-DD");
        var toDate = end.format("YYYY-MM-DD");
        $rootScope.tbFromDate = fromDate;
        $rootScope.tbToDate = toDate;
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var data = { rootID: 2, fromDate: fromDate, toDate: toDate, reportType: 'L' };
        $scope.promise = TrailBalanceService.getIncomeExpenseReportByTypeApi(data, config)
            .success(function (data, status, headers, config) {
                console.log('<>:Expense Report By Ledger', data.data);
				$scope.ExpenseLedgerList = data.data;
 				var handleExpenseLedgerTotalAmount = handleTotalAmountOfReports(data.data);
                $scope.ExpenseReportByLedgerTotal = handleExpenseLedgerTotalAmount;
				//console.log('<>:Expense Total',ExpenseReportByLedgerTotal);

              //  $scope.trialBalanceListForLedger.data = data.data;
                $rootScope.loading = false;
            }).error(function (data, status) {
                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, data.statusCode, data.message);
            });
    };



	//line chart Creating 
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
	$scope.CashFlowIncomeTotal = 0;
	$scope.CashFlowExpenseTotal = 0;
	$scope.loaderMessage = 'Fetching report ....';

	var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
	var data = { fromDate: fromDate, toDate: toDate,reportType:'G', orgID: $window.sessionStorage.getItem('orgID') };
	console.log(data);
	$scope.promise = reportService.getIncomeExpenseCashFlowReportApi(data, config)
		.success(function (data, status, headers, config) {
			console.log(data);
			// $scope.expenseList = data.data.expenseTxList;
			// $scope.incomeList = data.data.incomeTxList;
			$scope.CashFlowExpenseTotal = data.data.expenseTotal;
			$scope.CashFlowIncomeTotal = data.data.incomeTotal;
			fullChartData(data.data);
			$rootScope.loading = false;
		}).error(function (data, status) {
			$rootScope.loading = false;
			$rootScope.errorResponseHandler(status, data.statusCode, data.message);
		});

};
 $scope.line1 = {};

function fullChartData(responseData) {
    console.log("Cash Flow Monthly Report ExpenseList", responseData.expenseTxList);
    console.log("Cash Flow Monthly Report IncomeList", responseData.incomeTxList);

    let expenseData = [];
    let incomeData = [];

	let Entry = [];
    // Assigning month indexes (used for x-axis)
    const monthMap = {
        Jan: 10, Feb: 11, Mar: 12,
        Apr: 1, May: 2, Jun: 3, 
        Jul: 4, Aug: 5, Sep: 6, 
        Oct: 7, Nov: 8, Dec: 9
    };

    // Process Expense Data (Taking totalAmount instead of month-wise amounts)
    responseData.expenseTxList.forEach((item, index) => {
        expenseData.push([index + 1, item.totalAmount || 0]); // x = index, y = totalAmount
    });

    // Process Income Data (Taking totalAmount instead of month-wise amounts)
    responseData.incomeTxList.forEach((item, index) => {
        incomeData.push([index + 1, item.totalAmount || 0]); // x = index, y = totalAmount
    });

    console.log("Processed Expense Data:", expenseData);
    console.log("Processed Income Data:", incomeData);

    // Define chart data
    $scope.line1 = {
        data: [
            {
                data: expenseData, // Expense Data
                label: "Cash Out"
            },
            {
                data: incomeData, // Income Data
                label: "Cash In"
            }
        ],
        options: {
            series: {
                lines: {
                    show: true,
                    fill: true,
                    lineWidth: 2,
                    fillColor: {
                        colors: ["rgba(255,255,255,.0)", "rgba(183,236,240,.8)"]
                    }
                },
                points: {
                    show: true,
                    lineWidth: 2,
                    fill: true,
                    fillColor: "#ffffff",
                    symbol: "circle",
                    radius: 5
                }
            },
            colors: [$scope.color.danger, $scope.color.success], // Expense in red, Income in green
            tooltip: true,
            tooltipOpts: {
                defaultTheme: false
            },
            grid: {
                hoverable: true,
                clickable: true,
                tickColor: "#eeeeee",
                borderWidth: 1,
                borderColor: "#eeeeee"
            },
            xaxis: {
                ticks: expenseData.map(([index], i) => [index, `Entry ${i + 1}`]) // Generic x-axis labels
            }
        }
    };

    // Render the chart using Flot
    return $.plot('#line-chart', $scope.line1.data, $scope.line1.options);
}






//balanceSheet

function AssetData(data){
	console.log(data);
	let assetFilteredList = []
	for(let i = 0;i<data.length;i++){
		if (data[i].categoryID === 64 || data[i].categoryID === 65) {
            assetFilteredList.push(data[i]);
        }
	}
	return assetFilteredList;
}
$scope.getBalanceSheetByReportType = function (fromDate, toDate, reportType) {
	// window.location.reload();
	var fromDate = fromDate.format("YYYY-MM-DD");
	var toDate = toDate.format("YYYY-MM-DD");
	console.log(fromDate);
	console.log(toDate);
	$scope.message = '';
	$scope.loaderMessage = 'Fetching report ....';
	$scope.assetList = null;

	$scope.promise = null;

	var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
	var data = { fromDate: fromDate, toDate: toDate, rptType: 'L' };

	$scope.promise = BalanceService.getBalanceSheetReportByLedgerApi(data, config)
		.success(function (data, status, headers, config) {
			console.log(data);

			//$scope.assetList = data.data.assetsTxList;
			$scope.assetList = AssetData(data.data.assetsTxList);
			$scope.assetTotalAmount = data.data.totAssets;
			console.log('Here is sorted Data',$scope.assetList);
			$rootScope.loading = false;

		}).error(function (data, status) {
			$rootScope.loading = false;
			$rootScope.errorResponseHandler(status, data.statusCode, data.message);
		});
};
$scope.getBalanceSheetByReportLiability = function (fromDate, toDate, reportType) {
	// window.location.reload();
	var fromDate = fromDate.format("YYYY-MM-DD");
	var toDate = toDate.format("YYYY-MM-DD");
	console.log(fromDate);
	console.log(toDate);
	$scope.message = '';
	$scope.liabilityList = null;

	$scope.loaderMessage = 'Fetching report ....';
	$scope.promise = null;

	var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
	var data = { fromDate: fromDate, toDate: toDate, rptType: 'G' };

	$scope.promise = BalanceService.getBalanceSheetReportByLedgerApi(data, config)
		.success(function (data, status, headers, config) {
			console.log(data);
			$scope.liabilityList = data.data.liabilityTxList;			
			$scope.liabilityTotalAmount = data.data.totLiability;			
			$rootScope.loading = false;

		}).error(function (data, status) {
			$rootScope.loading = false;
			$rootScope.errorResponseHandler(status, data.statusCode, data.message);
		});
};
	  	
});


