var app = angular.module("Ai-services", [])
app.service('AiService', ['$http', '$rootScope', '$cookies', '$window', '$filter', function ($http, $rootScope, $cookies, $window, $filter) {


	//------------------------- GetAllImportedStatementByAiApi ----------------------//
	this.GetAllImportedStatementByAiApi = function (data, config) {
		return $http.get($rootScope.gatewayRouter + '/finance/importStatement/getAll', data, config);
	};


	//------------------------- GetAllUploadStatementByAiApi ----------------------//
	this.GetUploadImportedStatementByAiApi = function (data, config) {
		return $http.post($rootScope.gatewayRouter + '/finance/importStatement/upload', data, config);
	};

	///finance/importStatement/delete?jobID=f

	this.deleteImportStatementByJobIDApi = function (data, config) {
		return $http.delete($rootScope.gatewayRouter + '/finance/importStatement/delete?jobID=' + data.jobID, data, config);
	};

	//-------------------------- get credential	 -------------------------------//
	this.getCredential = function (data, config) {
		return $http.get($rootScope.gatewayRouter + '/documents/getTempCredential?orgID=' + data.orgID + '&size=' + data.size, data, config);
	};

	//createattachment
	this.createattachment = function (data, config) {
		return $http.post($rootScope.gatewayRouter + '/documents/Create', data, config);
	};

	//-------------------------------- get Subcategory ByCategoryID ---------------------------//
	this.getSubcategoryByCategoryID = function (data, config) {
		return $http.get($rootScope.gatewayRouter + '/documents/subCategory/getByCategoryID?categoryID=' + data.categoryID, data, config);
	};

//------------------------ /finance/importStatement/sendMessage ------------------------//
this.ReImportStatement = function (data,config){
	return $http.post($rootScope.gatewayRouter+'/finance/importStatement/sendMessage?jobID='+data.jobID ,data,config); 
  };


//AI generated Report

this.GetAIReport = function(data, config) {
    return $http.post($rootScope.gatewayRouter + '/finance/ai/analyze/incomeOrExpenseStatement?rootID=' + data.rootID + '&fromDate=' + data.fromDate + '&toDate=' + data.toDate + '&reportType=' + data.reportType + '&prompt=' + encodeURIComponent(data.prompt),
        {
            prompt: data.prompt,
            reportType: 'G' // Setting the reportType directly in the body
        },
        config
    );
};


this.GetAITrialBalanceReport = function(data, config) {
    return $http.post($rootScope.gatewayRouter + '/finance/ai/analyze/trialBalance?fromDate=' + data.fromDate + '&toDate=' + data.toDate + '&reportType=' + data.reportType + '&prompt=' + encodeURIComponent(data.prompt),
        {
            prompt: data.prompt,
            reportType: 'G' // Setting the reportType directly in the body
        },
        config
    );
};

	//download attachment	
	this.downloadattachment = function (data, config) {
		return $http.post($rootScope.gatewayRouter + '/documents/downloadFile?fileID=' + data.fileID, data, config);
	};



	///finance/banks/statementTransactionListByJob?jobID=
	this.statementTransactionListByJobApi = function (data, config) {
		return $http.get($rootScope.gatewayRouter + '/finance/banks/statementTransactionListByJob?jobID=' + data.jobID, data, config);
	};

///finance/banks/approvalStatementTransactionAddForReconcile?jobID=
	this.ApproveUploadedTransactionListApi = function (data, config) {
		return $http.post($rootScope.gatewayRouter + '/finance/banks/approvalStatementTransactionAddForReconcile?jobID=' + data.jobID, data, config);
	};

	
	//finance/banks/updateStatementTransaction?id=1&deposit=0&withdrawal=1
this.updateImportedTransactionDetailApi = function (data, config) {
		return $http.put($rootScope.gatewayRouter + '/finance/banks/updateStatementTransaction' , data, config);
	};


}]);