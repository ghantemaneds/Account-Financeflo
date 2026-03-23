var app = angular.module("Ai-controller", [])
app.controller('AiController', function ($rootScope, $scope, $q, $http, $timeout, $location, $routeParams, $cookies, uiGridConstants, $document, $filter, $window, $uibModal,$sce, AiService, uiGridValidateService, ArrayService, DateService) {

  $scope.paperDocumentList = {
        enableColumnResizing: true,
        enableFiltering: true,
        enableSorting: true,
        enableGridMenu: true,
        showGridFooter: true,
        showColumnFooter: true,
        fastWatch: true,
        multiSelect: true,
        enableCellEditOnFocus: true,
        exporterMenuPdf: false,
        enableColumnMenus: false,

        onRegisterApi: function (gridApi) {
            $scope.gridApi = gridApi;
        },

        exporterFieldCallback: function (grid, row, col, value) {
            return grid.getCellDisplayValue(row, col);
        },


        //orgID,JobID, From Date , To Date, Transaction Count, uploaded on, uploaded By, Status

        columnDefs: [
            { name: 'orgID', field: 'orgID', width: '5%', visible: false },

            { name: 'JobID', field: 'jobID', width: '7%', visible: false },
            { name: 'Bank Name', field: 'bankLedgerName' },
            {
                name: 'From Date', field: 'fromDate', width: '8%', cellFilter: "date:'dd-MMM-yy'", cellTemplate: '<div class="ui-grid-cell-contents" ><span ng-if="row.entity.fromDate == string" style="color:red"> Processing </span>' +
                    '<span ng-if="row.entity.fromDate != null">{{row.entity.fromDate}}</span></div>'
            },
            {
                name: 'To Date', field: 'toDate', width: '8%', cellFilter: "date:'dd-MMM-yy'", cellTemplate: '<div class="ui-grid-cell-contents" ><span ng-if="row.entity.toDate == string" style="color:red"> Processing </span>' +
                    '<span ng-if="row.entity.toDate != null">{{row.entity.toDate}}</span></div>'
            },
            {
                name: 'File Name', field: 'fileName', visible: false, cellTemplate: '<div class="ui-grid-cell-contents" ><span ng-if="row.entity.fileName == null" style="color:red"> Processing </span>' +
                    '<span ng-if="row.entity.fileName != null">{{row.entity.fileName}}</span></div>'
            },
            { name: 'Note', field: 'notes', visible: true },


            { name: 'Transaction Count', field: 'transactionCount', width: '12%', visible: true },

            { name: 'response', field: 'response', width: '35%', visible: false },

            { name: 'Uploaded By', field: 'creatorName', width: '15%' },
            {
                name: 'Import Status',
                field: 'status',
                width: '9%',
                enableFiltering: false,
                cellTemplate: `
                    <div class="ui-grid-cell-contents" 
                    style="color: 
                    {{row.entity.status === 'Completed' ? 'green' : 
                    (row.entity.status === 'Failed' ? 'red' : 
                    (row.entity.status === 'Pending_Review' || row.entity.status === 'Pending' ? 'grey' : 'inherit'))}};
                    font-weight: bold;">
                    {{row.entity.status}}
                    </div>`
            },
            { name: 'updatedBy', field: 'updatedBy', width: '15%', visible: false },
            { name: 'Created On', field: 'createdOn', width: '12%', visible: false },
            { name: 'Updated On', field: 'updatedOn', width: '10%', visible: false, cellFilter: "date:'dd-MMM-yy'" },
            // {
            //     field: '  ',
            //     name: '   ',
            //     // cellTemplate: '<div class="btn-group" uib-dropdown dropdown-append-to-body is-open="row.status.isOpen9"><button data-hover = "dropdown" uib-dropdown-toggle class="sm-btn btn-secondary dropdown-toggle" type="button"> Action <span class="caret"></span></button>' +
            //     //     '<ul class="dropleft-menu dropdown-menu-right" uib-dropdown-menu role="menu" style="max-height: 100px; overflow-y: auto;">' +
            //     //     '<li role="menuitem"><a href="" ng-click="grid.appScope.getViewPaperInvoiceScreen(row)"><i class="fa fa-trash mr-10"></i>Delete Doc</a></li></ul></div>'+                   
            //     //     '<li role="menuitem"><a href="" ng-click="grid.appScope.getDeleteScreen(row)"><i class="fa fa-eye mr-10"></i>Delete Doc</a></li></ul></div>',
            //     cellTemplate: ' <div class="btn-group" uib-dropdown dropdown-append-to-body is-open="status.isopen3">' +
            //         '<button  uib-dropdown-toggle class="sm-btn btn-secondary dropdown-toggle" type="button"> Action <span class="caret"></span></button>' +
            //         '<ul class="dropleft-menu dropdown-menu-right" uib-dropdown-menu role="menu">' +
            //         '<li role="menuitem"><a href="" ng-click="grid.appScope.getViewPaperInvoiceScreen(row)"><i class="fa fa-eye mr-10"></i>View Detail</a></li>' +
            //         // '<li role="menuitem" ng-show="row.entity.processStatus === \'Failed\'"  ><a href="" ng-click="grid.appScope.ReImportInvoices(row)"><i class="fa fa-file-import mr-10"></i>Re-Import</a></li>' +
            //         '<li role="menuitem" ><a href="" ng-click="grid.appScope.DownloadUploadedFile(row)"><i class="fa fa-download mr-10"></i>Download file</a></li>' +
            //         '<li role="menuitem" ><a href="" ng-click="grid.appScope.ReImportInvoices(row)"><i class="fa fa-file-import mr-10"></i>Re-Import</a></li>' +
            //         '<li role="menuitem"><a href="" ng-click="grid.appScope.getDeleteScreen(row)"><i class="fa fa-trash-alt mr-10"></i>Delete Doc</a></li></ul></div>',
            //     enableFiltering: false,
            //     width: '5%',
            // },

            {
    name: 'Actions',
    width: 120,
    enableFiltering: false,
    enableSorting: false,
    enableColumnMenus: false,
    enableHiding: false,
    cellTemplate: `
    <div class="ui-grid-cell-contents text-center">
        <!-- First two buttons -->
        <button type="button" class="btn btn-xs btn-default" 
                ng-click="grid.appScope.getViewPaperInvoiceScreen(row)" 
                uib-tooltip="View Details" tooltip-append-to-body="true">
            <i class="fa fa-eye"></i>
        </button>
        <button type="button" class="btn btn-xs btn-default" 
                ng-click="grid.appScope.DownloadUploadedFile(row)" 
                uib-tooltip="Download File" tooltip-append-to-body="true">
            <i class="fa fa-download"></i>
        </button>

        <!-- More dropdown -->
        <div class="btn-group" uib-dropdown dropdown-append-to-body>
        <button class="btn btn-xs btn-default dropdown-toggle" uib-dropdown-toggle uib-tooltip="More Actions" tooltip-append-to-body="true">
            <i class="fa fa-ellipsis-h"></i>
        </button>
        <ul class="dropdown-menu dropdown-menu-right" uib-dropdown-menu role="menu">
              <li role="menuitem">
            <a href="" ng-click="grid.appScope.ReImportInvoices(row)">
                <i class="fa fa-file-import text-primary"></i> Re-Import
            </a>
            </li>

            <li role="menuitem">
            <a href="" ng-click="grid.appScope.getDeleteScreen(row)">
                <i class="fa fa-trash text-danger"></i> Delete
            </a>
            </li>
        </ul>
        </div>
    </div>
    `
    }
        ]
    };


    //---------------------Modal -------------------------------------//


    //-------------------------------- Upload paper document Invoice Screen --------------------------------//
    $scope.uploadPaperInvoiceScreen = function () {
        // console.log(invoice,"Upload-file-modal"); 
        $scope.ledger = {};  // Reset ledger object
        $scope.doc = { category: {} };  // Reset doc object with nested category
        $scope.paperFile = null;  // Reset file input

        //$scope.getSubcategoryByCategoryID();
        $scope.uploadPaperDocumentModal = $uibModal.open({
            size: 'm',
            backdrop: 'static',
            templateUrl: 'components/AiAssistant/view/uploadDocument-Modal.html',
            scope: $scope
        });
    };

    $scope.cancelUploadPaperDocumentModal = function () {
        $scope.uploadPaperDocumentModal.close('cancelModal');
    };

    //---------------------------------------- delete document ---------------------------------------------//
    $scope.getDeleteScreen = function (row) {
        console.log(row.entity);
        $scope.deleteDocument = row.entity;

        $scope.deleteDocumentModal = $uibModal.open({
            size: 'm',
            backdrop: 'static',
            templateUrl: 'components/AiAssistant/view/confirmationDeleteDocumnet.html',
            scope: $scope
        });
    }

    //------------------ cancel modal -----------------------//  
    $scope.cancelDeleteDocumentModal = function () {
        $scope.deleteDocumentModal.close('cancel');
    };
    //---------------------Modal -------------------------------------//


    //-------------------------------- papaer document function --------------------------------//
    $scope.GetAllImportedStatement = function () {
        $scope.loaderMessage = 'Fetching Imported Statement List.....';
        $scope.promise = null;

        $scope.paperDocumentList.data = [];

        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
        var data = {};
        $scope.promise = AiService.GetAllImportedStatementByAiApi(data, config)
            .success(function (data, status, headers, config) {

                console.log("List", data);
                $scope.paperDocumentList.data = data.data;

                $rootScope.loading = false;
            }).error(function (data, status) {
                $rootScope.errorResponseHandler(status, data.status, data.message);
                $rootScope.loading = false;
            });
    }




    //--------------------------------------- Delete Paper document --------------------------------------//  
    $scope.deleteImportedDocument = function (deleteDocument) {
        console.log(deleteDocument);

        $scope.message = '';

        $scope.loaderMessage = 'Deleting File....';
        $scope.promise = null;

        var config = { headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' } };
        var data = { jobID: deleteDocument.jobID };
        console.log("request data afte calling API....", data);

        $scope.promise = AiService.deleteImportStatementByJobIDApi(data, config)

            .success(function (data, status, headers, config) {
                console.log("After API CAlling", data);

                $scope.cancelDeleteDocumentModal();
                $scope.GetAllImportedStatement();
                $rootScope.resultModal('1', 'Success', data.message, '', true, false);

                $rootScope.loading = false;
            }).error(function (data, status) {
                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, data.status, data.message);
            });
    };


    /**************************** Subcategory by CategoryID ************************************/
    $scope.getSubcategoryByCategoryID = function () {
        $scope.message = '';

      //  $scope.loaderMessage = 'SubCategories ....';
        $scope.promise = null;

        var config = { headers: { 'Accept': 'application/json;odata=verbose' } };
        var data = { categoryID: 8 };

        $scope.promise = AiService.getSubcategoryByCategoryID(data, config)
            .success(function (data, status, headers, config) {
                console.log("Sub category List", data);
                $scope.subCategoryList = data.data;
            }).error(function (data, status) {
                $rootScope.errorResponseHandler(status, data.status, data.message);
            });
    };


    $scope.ledger = { selected: null };
    $scope.doc = { selected: null };


    //Document Upload 
    $scope.uploadFileDocument = function (doc, paperFile, ledgerDetail) {
        console.log(doc, paperFile);

        $scope.promise = null;

        $scope.incomplete = false;
        $scope.name = 'Statement';
        $scope.category =  'Transaction Statement';
        $scope.subCategoryName = 'Bank Statement';
        $scope.subCategoryID = 32;
        $scope.relatedTo = "supportdrive"
        console.log(paperFile);
        for (var i = 0; i < paperFile.length; i++) {
            var filename = paperFile[i].name;
        }
        var file = paperFile;
        console.log(file);

        if ($scope.name == undefined || $scope.name == null && paperFile == undefined || paperFile == null && $scope.category == undefined || $scope.category == null) {
            $rootScope.resultModal('3', 'Info', 'Please select required Field', '', true, false);
        } else {

            $scope.Upload(doc, file, ledgerDetail);
            paperFile = null;
            // $scope.cancelModal();
        }
    };



    $scope.Upload = function (doc, ledgerDetail, file) {
        console.log('Doc Detail', doc);
        console.log('Ledger Detail', ledgerDetail);
        console.log('File Detail', file);
        $scope.loaderMessage = 'Uploading File....';
        $scope.promise = null;

        var accessKeyId;
        var secretAccessKey;
        var token;
        var orgID = $rootScope.orgID;
        var BucketName;
        var path;
        var config = { transformRequest: angular.identity, headers: { 'Content-Type': undefined } }
        var data = { orgID: orgID, size: file.size };
        console.log(data);
        // $scope.promise = $http.post('http://137.184.27.92:8080/documents/getTempCredential', data,config)
        $scope.promise = AiService.getCredential(data, config)
            .success(function (data, status, headers, config) {
                console.log("Credentials are Here....", data);
                $scope.loaderModal();
                if (data.message == 'Drive capacity is full') {
                    $rootScope.resultModal('3', 'Info', 'Drive Memory reach maximum limitation', '', true, false);
                    // $rootScope.Ui.turnOff('uploadloader'); 
                } else {
                    accessKeyId = data.sessionCredentials.accessKeyId;
                    secretAccessKey = data.sessionCredentials.secretAccessKey;
                    token = data.sessionCredentials.sessionToken;
                    path = data.path;
                    BucketName = data.bucketName;
                    AWS.config.region = 'ap-south-1';
                    AWS.config.update({ accessKeyId: accessKeyId, secretAccessKey: secretAccessKey, sessionToken: token });
                    var bucket = new AWS.S3({ params: { Bucket: BucketName, maxRetries: 10 }, httpOptions: { timeout: 360000 } });

                    var Progress = null;
                    var deferred = $q.defer();
                    var filename = file.name;
                    filename = filename.replace(/[&\/\\#,+()$~%'":*?<>{}]/g, "_");
                    filename = filename.replace(" ", "_");
                    filename = filename.replace(/\s/g, '-');
                    var keyname = new Date().valueOf() + "-" + filename;
                    //console.log(keyname);

                    var params = { Bucket: BucketName, Key: path + '/' + keyname, ContentType: file.type, Body: file };
                    var options = {
                        // Part Size of 10mb
                        partSize: 10 * 1024 * 1024,
                        queueSize: 1,
                        // Give the owner of the bucket full control
                        ACL: 'bucket-owner-full-control'
                    };
                    var uploader = bucket.upload(params, options, function (err, data) {
                        console.log(data);
                        if (data) {

                            $scope.createattachment(doc, data, file, ledgerDetail);
                        }
                        if (err) {
			   console.log(err);
                             // $rootScope.Ui.turnOff('uploadloader');
                            alert("Error in file uploading,please try again?");
                            $rootScope.loading = false;  // Hide loader on error
                            $scope.cancelLoaderModal();                        }
                    });
                }
            }).error(function (data, status, headers, config) {
                $rootScope.resultModal('3', 'Info', 'Drive not configured', '', true, false);
                $scope.cancelLoaderModal();

            });
    };

    //--------------------------------- Create Attachment --------------------------------------//
    $scope.createattachment = function (doc, CredData, file, ledgerDetail) {
        console.log(doc, CredData, file);
        console.log('Legder Detail', ledgerDetail);

        $scope.loaderMessage = 'Uploading File....';
        $scope.promise = null;

        var attachment = new Object();

        var startIndex = (CredData.Location.indexOf('\\') >= 0 ? CredData.Location.lastIndexOf('\\') : CredData.Location.lastIndexOf('/'));
        var filename = CredData.Location.substring(startIndex);

        if (filename.indexOf('\\') === 0 || filename.indexOf('/') === 0) {
            filename = filename.substring(1);
            var id = filename.lastIndexOf('.');
            var icon = filename.substring(id + 1);
            filename = filename.split('.').slice(0, -1).join('.');
            var filename1 = filename;

            if (icon == "pdf" || icon == "PDF") {
                $scope.documentType = "fa fa-file-pdf-o";

            }
            if (icon == "rtf" || icon == "docx" || icon == "doc") {
                $scope.documentType = "fa fa-file-word-o";

            }
            if (icon == "txt") {
                $scope.documentType = "fa fa-file-text-o";

            }
            if (icon == "zip" || icon == "rar") {
                $scope.documentType = "fa fa-file-zip-o";

            } if (icon == "xls" || icon == "csv" || icon == "xlsx") {
                $scope.documentType = "fa fa-file-excel-o ";


            } if (icon == "png" || icon == "PNG" || icon == "jpg" || icon == "JPG" || icon == "jpeg" || icon == "JPEG") {
                $scope.documentType = "fa fa-file-image-o";
            }
        }
        attachment.url = CredData.Location;
        attachment.orgID = $rootScope.orgID;
        attachment.type = icon;
        attachment.relatedTo = doc.relatedTo;
        var filename2 = filename + "." + icon;
        attachment.fname = filename2;
        var attachment = {
            "appID": $rootScope.appID,
            "createdBy": $rootScope.userName,
            "description": doc.docName,
            "externalFileID": CredData.key,
            "fileExtension": icon,
            "fileName": filename2,
            "icon": $scope.documentType,
            "isDeleted": false, //integer value = 0;
            "orgID": $rootScope.orgID,
            "size": file.size,
            "subCategoryID": 32,
            "subCategoryName":'Bank Statement',
            "profileID": 0,
            "profileType": "Vendor",
            "transactionID": 0,
            "transactionType": "Bank Statement",
            "updatedBy": $rootScope.userName,
            "url": CredData.Location
        }
        console.log(attachment);

        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;', 'X-orgID': $rootScope.orgID, 'X-UserID': $rootScope.userID } };
        var data = attachment;

        $scope.promise = AiService.createattachment(data, config)

            .success(function (data, status, headers, config) {
                console.log("ResponseData after create attachments", data);
                $scope.cancelLoaderModal();
                $scope.cancelUploadPaperDocumentModal();
                $scope.uploadStatement(data.data, ledgerDetail);
                //$rootScope.resultModal('1','Success','File has been Uploaded Successfully.','',true,false);

            }).error(function (data, status) {
                $scope.cancelLoaderModal();
                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, data.status, data.message);
            });
    };

    //--------------------------------- Create Attachment --------------------------------------//
    $scope.uploadStatement = function (Data, ledgerDetail) {
        console.log(Data);
        console.log('Ledger Details', ledgerDetail);

        $scope.loaderMessage = 'Uploading Bank Statement....';
        $scope.promise = null;

        if(Data.fileExtension == 'xlsx' || Data.fileExtension =='xls' || Data.fileExtension =='csv'){
            $scope.DocType = "BankStatementExcel";
        }else{
             $scope.DocType = "BankStatement";
        }
        var statementJobVO = {
            "docType": $scope.DocType ,
            "description": Data.description,
            "driveID": Data.fileID,
            "fileName": Data.fileName,
            "fileFormat": Data.fileExtension,
            "status": "Queued",
            "source": "Drive",
            // "subCategoryID": Data.subCategoryID,
            "orgID": Data.orgID,
            "bankLedgerID": ledgerDetail.selected.ledgerID
        }
        console.log(statementJobVO);
        var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;', 'X-orgID': $rootScope.orgID, 'X-UserID': $rootScope.userID } };
        var data = statementJobVO;
        console.log(data);

        $scope.promise = AiService.GetUploadImportedStatementByAiApi(data, config)

            .success(function (data, status, headers, config) {
                console.log("ResponseData after Upload paper Invoice", data);
                $scope.GetAllImportedStatement();
                $rootScope.resultModal('1', 'Success', 'File has been Uploaded Successfully.', '', true, false);


            }).error(function (data, status) {
                $rootScope.loading = false;
                $rootScope.errorResponseHandler(status, data.status, data.message);
            });
    };



    $scope.loaderModal = function () {
        $scope.loaderModals = $uibModal.open({
            size: 'm',
            backdrop: 'static',
            templateUrl: 'components/AiAssistant/view/loader-modal.html',
            scope: $scope
        });
    };

    $scope.cancelLoaderModal = function () {
        // Ensure that the modal instance is properly referenced and closed
        if ($scope.loaderModals) {
            $scope.loaderModals.close('cancelModal');
        }
    };

 $scope.getViewPaperInvoiceScreen = function(row){
        console.log(row.entity);
        $scope.PaperDetails = row.entity;
        $rootScope.updateDocSummaryResponse = row.entity.summaryResponse;
        $rootScope.updateDocTransactionResponse = row.entity.transactionResponse;
        $rootScope.BankLedgerName = row.entity.bankLedgerName;    
        $rootScope.updateDocID = row.entity.id;  
        $rootScope.RowJobID = row.entity.jobID;  
        $scope.StatementTransactionListByJob(row.entity.jobID);

                  
    $scope.txTab = {
    selectedIndex: 0
};
        $scope.AIDetailsModal = $uibModal.open({
            size:'m', 
            backdrop: 'static', 
            templateUrl: 'components/AiAssistant/view/AIDetails-Modal.html',
            scope:$scope
            });
        // $rootScope.invoiceID = row.entity.invoiceNumber;
      }

    
      $scope.cancelAIDetailsModal = function(){
        $scope.AIDetailsModal.close('cancelModal');
       };  


   //-------------------------------------------- Reimport Invoices ----------------------------------------//
    $scope.ReImportInvoices = function(row){
        console.log(row.entity);

        $scope.loaderMessage = 'Re-Import Statement.....';
        $scope.promise = null;
      
        var config = {headers: {'Accept': 'application/json;','Content-Type':'application/json;'}};
        var data = {jobID : row.entity.jobID};
        console.log(data);
        $scope.promise = AiService.ReImportStatement(data,config)  
        .success(function(data, status, headers, config) {
         console.log("Re-Import Statement API Calling",data.data);

         $rootScope.resultModal('1','Success',data.message,'',true,false);
    
        $rootScope.loading = false;	
        }).error(function(data,status) {
        $rootScope.errorResponseHandler(status,data.status,data.message);
        $rootScope.loading = false;
        });
     }



//fy year 
//var yearData = JSON.parse($window.sessionStorage.getItem('financialYearData'));
var yearData = JSON.parse($window.sessionStorage.getItem('financialYearData')) == null ? [{orgID: 35, fyName: "FY 24-25", startDate: "2024-04-01", endDate: "2025-03-31", countryCode: "IN"}]:JSON.parse($window.sessionStorage.getItem('financialYearData'));
console.log(JSON.parse($window.sessionStorage.getItem('financialYearData')));
console.log(yearData);

$rootScope.fyName = {selected:{fyName:yearData[0].fyName,startDate:yearData[0].startDate,endDate:yearData[0].endDate}}; 

    //AI generated Report


    $scope.activeTab = 'Income';
    $scope.isLoading = false;
    
    $scope.setActiveTab = function(tab) {
      $scope.activeTab = tab;
    };



    function savePreviousChatMessage(prompt){
        // $window.sessionStorage.setItem('roleName', data.role.roleName);
        $scope.chatMessages.push({responseText:prompt , AIresponse:$scope.AIGeneratedReport});
    }
    // $scope.prompt = '';
    // $scope.AIGeneratedReport = '';
    // $scope.isLoading = false;





    // $scope.GetAIGeneratedReport = function (rootID, fromDate, toDate, prompt) {
    //     $scope.AIGeneratedReport = '';
    //     $scope.isLoading = true; // Start loader
    //    // $scope.chatMessages.push({responseText:prompt});
    //     if (fromDate == null || fromDate == undefined) {
    //         var fromDate = $scope.dateRange.start;
    //         var toDate = $scope.dateRange.end;
    //     }
    //     var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
    //     var data = {
    //         rootID: rootID,
    //         fromDate: fromDate.format("YYYY-MM-DD"),
    //         toDate: toDate.format("YYYY-MM-DD"),
    //         reportType: 'G',
    //         prompt: prompt
    //     };
        
    //     console.log(data);
    //     $scope.promise = AiService.GetAIReport(data, config)
    //         .success(function (response) {
    //             console.log('Inside Success API call');
    //             $scope.AIGeneratedReport = $sce.trustAsHtml(response.data);
    //             $scope.chatMessages.push({responseText:prompt , AIresponse:$scope.AIGeneratedReport});
    //             console.log('Generated Report:', $scope.AIGeneratedReport);
    //             $scope.isLoading = false; // Stop loader
    //         })
    //         .error(function (data, status) {
    //             $rootScope.errorResponseHandler(status, data.status, data.message);
    //             $scope.isLoading = false; // Stop loader on error
    //         });
    // };

//Income Report Function Calls
    $scope.prompt = '';
    $scope.AIGeneratedReport = '';
    $scope.isLoading = false;
    $scope.chatIncomeMessages = JSON.parse($window.sessionStorage.getItem('chatIncomeMessages')) || [];

    $scope.GetAIGeneratedIncomeReport = function (rootID, fromDate, toDate, prompt) {
    //if (prompt.trim() === '') return;
      $scope.AIGeneratedReport = '';
      $scope.isLoading = true;

    //   if (!fromDate || !toDate) {
    //     fromDate = $scope.dateRange.start;
    //     toDate = $scope.dateRange.end;
    //   }

      var config = {
        headers: {
          'Accept': 'application/json;',
          'Content-Type': 'application/json;'
        }
      };

      var data = {
        rootID: rootID,
        fromDate: fromDate.format("YYYY-MM-DD"),
        toDate: toDate.format("YYYY-MM-DD"),
        reportType: 'G',
        prompt: prompt
      };

      // Push prompt to chatIncomeMessages with placeholder response
      $scope.chatIncomeMessages.push({ responseText: prompt, AIresponse: 'AI Accountant analyzing your data...' });
      $window.sessionStorage.setItem('chatIncomeMessages', JSON.stringify($scope.chatIncomeMessages));

      $scope.prompt = '';

      $scope.promise = AiService.GetAIReport(data, config)
        .success(function (response) {
          $scope.AIGeneratedReport = $sce.trustAsHtml(response.data);
          // Update the last message with the AI response
          $scope.chatIncomeMessages[$scope.chatIncomeMessages.length - 1].AIresponse = response.data;
          $window.sessionStorage.setItem('chatIncomeMessages', JSON.stringify($scope.chatIncomeMessages));

           // Forcefully clear prompt using ID
           document.getElementById('chat-message').value = '';
           $scope.prompt = ''; // Also clear AngularJS model for consistency

          $scope.isLoading = false;
        })
        .error(function (data, status) {
          $rootScope.errorResponseHandler(status, data.status, data.message);
          $scope.isLoading = false;
        });
    };


    $scope.chatExpenseMessages = JSON.parse($window.sessionStorage.getItem('chatExpenseMessages')) || [];

    $scope.GetAIGeneratedExpenseReport = function (rootID, fromDate, toDate, prompt) {
      $scope.AIGeneratedReport = '';
      $scope.isLoading = true;

    //   if (!fromDate || !toDate) {
    //     fromDate = $scope.dateRange.start;
    //     toDate = $scope.dateRange.end;
    //   }

      var config = {
        headers: {
          'Accept': 'application/json;',
          'Content-Type': 'application/json;'
        }
      };

      var data = {
        rootID: rootID,
        fromDate: fromDate.format("YYYY-MM-DD"),
        toDate: toDate.format("YYYY-MM-DD"),
        reportType: 'G',
        prompt: prompt + "Amount Provided is in INR.Response should be in professional HTML Layout that can be easily understood by non-accounting person. Highlight potential issues in Red. Do not wrap the response inside ```html or other markdown formats."
      };

      // Push prompt to chatExpenseMessages with placeholder response
      $scope.chatExpenseMessages.push({ responseText: prompt, AIresponse: 'AI Accountant analyzing your data...' });
      $window.sessionStorage.setItem('chatExpenseMessages', JSON.stringify($scope.chatExpenseMessages));
      $scope.promise = AiService.GetAIReport(data, config)
        .success(function (response) {
          $scope.AIGeneratedReport = $sce.trustAsHtml(response.data);
          // Update the last message with the AI response
          $scope.chatExpenseMessages[$scope.chatExpenseMessages.length - 1].AIresponse = response.data;
          $window.sessionStorage.setItem('chatExpenseMessages', JSON.stringify($scope.chatExpenseMessages));

          // Forcefully clear prompt using ID
          document.getElementById('chat-message').value = '';
          $scope.prompt = ''; // Also clear AngularJS model for consistency

          $scope.isLoading = false;
        })
        .error(function (data, status) {
          $rootScope.errorResponseHandler(status, data.status, data.message);
          $scope.isLoading = false;
        });
    };



    $scope.chatTrialBalanceMessages = JSON.parse($window.sessionStorage.getItem('chatTrialBalanceMessages')) || [];


         $scope.GetAIGeneratedTrailBalanceReport = function (fromDate,toDate,prompt) {
         // $scope.loaderMessage = 'Generating Statement Analysis';
         $scope.AIGeneratedReport = '';
         $scope.isLoading = true;  // Show loader when the report is being generated

          $scope.promise = null;
          var config = { headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' } };
          var data = {fromDate:fromDate.format("YYYY-MM-DD") ,toDate:toDate.format("YYYY-MM-DD"),reportType: 'G',prompt: prompt + "Amount Provided is in INR.Response should be in professional HTML Layout that can be easily understood by non-accounting person. Highlight potential issues in Red. Do not wrap the response inside ```html or other markdown formats."};

          // Push prompt to chatExpenseMessages with placeholder response
          $scope.chatTrialBalanceMessages.push({ responseText: prompt, AIresponse: 'AI Accountant analyzing your data...' });
          $window.sessionStorage.setItem('chatTrialBalanceMessages', JSON.stringify($scope.chatTrialBalanceMessages));

          console.log(data);
          $scope.promise = AiService.GetAITrialBalanceReport(data, config)
              .success(function (response, status, headers, config) {
                  console.log('Inside Success api call');
                  $scope.AIGeneratedReport = $sce.trustAsHtml(response.data);

                  // Update the last message with the AI response
                  $scope.chatTrialBalanceMessages[$scope.chatTrialBalanceMessages.length - 1].AIresponse = response.data;
                  $window.sessionStorage.setItem('chatTrialBalanceMessages', JSON.stringify($scope.chatTrialBalanceMessages));

                   // Forcefully clear prompt using ID
                  document.getElementById('chat-message').value = '';
                  $scope.prompt = ''; // Also clear AngularJS model for consistency

                  console.log('here is data',$scope.AIGeneratedReport);
                  $scope.isLoading = false;
              }).error(function (data, status) {
                  $rootScope.errorResponseHandler(status, data.status, data.message);
                  $rootScope.loading = false;
              });
      }


  //controller for download file		
    $scope.DownloadUploadedFile = function (Data) {
        console.log("download file", Data);
        var fileID = Data.entity.driveID;
        $scope.loaderMessage = 'Downloading File....';
        $scope.promise = null;
        var config = {
            transformRequest: angular.identity,
            transformResponse: angular.identity,
            data: data,
            headers: { 'Accept': 'application/json;', 'Content-Type': 'application/json;' }
        };
        var data = { fileID: fileID };
        $scope.promise = AiService.downloadattachment(data, config)
            .success(function (data, status, headers, config) {
                console.log(data);
                $window.open(data, '_blank');
            }).error(function (data, headers, config) {
                $rootScope.errorResponseHandler(data.statusCode, data.message);
            });
    };



 //Bank statement
    $scope.bankStatementListByJob = {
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
        enableCellEdit: true,          // <-- ADD THIS

        onRegisterApi: function (gridApi) {
            $scope.gridApi = gridApi;
            // When a cell enters edit mode
            gridApi.edit.on.beginCellEdit($scope, function (rowEntity) {
                $scope.activeEditRow = rowEntity;
            });

            // When value changes
            gridApi.edit.on.afterCellEdit($scope, function (rowEntity, colDef, newValue, oldValue) {
                if (newValue !== oldValue) {
                    rowEntity._edited = true;
                }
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
            { name: 'Date', field: 'transactionDate', width: '100', cellFilter: 'date:"dd-MMM-yy"', enableFiltering: false },
            {
                name: 'Particulars',
                field: 'description',
                enableColumnMenus: true,
                enableCellEdit: false,
                cellTemplate: '<div class="ui-grid-cell-contents"  ><div style="text-align:left;float:left" >{{row.entity[col.field]}}</div>  </div></div>'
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
                enableCellEdit: false,
                // editableCellTemplate:
                //     '<input type="number" class="ui-grid-cell-contents form-control input-sm text-right" ' +
                //     'ng-model="MODEL_COL_FIELD" style="text-align:right" />',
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
                enableCellEdit: false,
                // editableCellTemplate:
                //     '<input type="number" class="ui-grid-cell-contents form-control input-sm text-right" ' +
                //     'ng-model="MODEL_COL_FIELD" style="text-align:right" />',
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
                enableCellEdit: false,
                // editableCellTemplate:
                //     '<input type="number" class="ui-grid-cell-contents form-control input-sm text-right" ' +
                //     'ng-model="MODEL_COL_FIELD" style="text-align:right" />',
                cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:right">{{row.entity[col.field] | numberOrNull}}</div>',
                aggregationType: uiGridConstants.aggregationTypes.sum,
                footerCellTemplate: '<div class="ui-grid-cell-contents" style="text-align:right">{{grid.appScope.currencyValue}} {{col.getAggregationValue()| number:2}}</div>'
            },
            { name: 'Transaction id', field: 'txID', width: '50', enableFiltering: false, visible: false },
            { name: 'Created Date', field: 'createDate', width: '120', cellFilter: "date:'dd-MMM-yy hh:mm:a'", visible: false, enableFiltering: false },
            { name: 'Updated Date', field: 'updatedDate', width: '120', cellFilter: "date:'dd-MMM-yy hh:mm:a'", visible: false, enableFiltering: false },
            // {
            //     field: '                   ',
            //     name: ' ',
            //     width: 50,
            //     enableSorting: false,
            //     enableFiltering: false,
            //     enableColumnMenus: false,
            //     enableCellEdit: false,   // <-- IMPORTANT
            //     cellTemplate:
            //         '<div class="ui-grid-cell-contents text-center">' +
            //         '  <button class="btn btn-xs btn-success" ' +
            //         '    ng-if="row.entity === grid.appScope.activeEditRow" ' +
            //         '    ng-click="grid.appScope.saveRow(row.entity)">' +
            //         '    <i class="fa fa-check"></i>' +
            //         '  </button>' +
            //         '</div>'
            // }


            { field: '    ', name: '   ', width: '50', enableFiltering: false,enableCellEdit: false,visible: true, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center"><button type="button"  class="btn btn-xs btn-default"  ng-click="grid.appScope.getUpdateImportedTransaction(row)" uib-tooltip="Edit Details" tooltip-append-to-body="true" tooltip-placement="bottom"><i class="fa fa-edit"></i></button></div>' },

            //     //{ field: '                   ', name: '                    ', width: '50', enableFiltering: false, visible: true, cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center"><button type="button"  class="btn btn-xs btn-default" ng-show="row.entity.txID>0" ng-click="grid.appScope.getViewTransactionModal(row)" uib-tooltip="View transaction" tooltip-append-to-body="true" tooltip-placement="bottom"><i class="fa fa-eye"></i></button></div>' },
            //     { field: '    ', name: '   ', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center"><button type="button"  class="btn btn-xs btn-default"  ng-click="grid.appScope.getUpdateBankSuspenseScreen(row, \'/bank-cash/bank-statement\')" uib-tooltip="Import transaction" tooltip-append-to-body="true" tooltip-placement="bottom" ng-show="row.entity.txID==0"><i class="fa fa-plus" style="color: red;"></i></button><button type="button"  class="btn btn-xs btn-default"   uib-tooltip="View imported Transaction" tooltip-append-to-body="true" tooltip-placement="bottom" ng-show="row.entity.txID>0" ng-click="grid.appScope.getViewTransactionModal(row)" ><i class="fa fa-check" style="color: green;"></i></button> </div>', width:'50', enableFiltering: false, enableSorting: false, enableColumnMenus: false, enableHiding: false },
            // { field: '      ', name: '    ',width: '15', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center"><button type="button"  class="btn btn-xs btn-default" ng-show="row.entity.txID==0"  ng-click="grid.appScope.ReconcileBankImportedStatement(row)" uib-tooltip="Reconcile" tooltip-append-to-body="true" tooltip-placement="bottom"><i class="fa fa-sync text-success"></i></button><button type="button"  class="btn btn-xs btn-default"  ng-show="row.entity.txID > 0" ng-click="grid.appScope.getUnReconcilledBankStatementConfirm(row)" uib-tooltip="UnReconcile" tooltip-append-to-body="true" tooltip-placement="bottom"><i class="fa fa-redo text-primary"></i></button></div>', width: 38, enableFiltering: false, enableSorting: false, enableColumnMenus: false, enableHiding: false },
            //     // { field: '        ', name: '      ',width: '15', cellTemplate: '<div class="ui-grid-cell-contents " style="text-align:center"><button type="button"  class="btn btn-xs btn-default"  ng-show="row.entity.txID > 0" ng-click="grid.appScope.getReconcileBankStatementConfirm(row)" uib-tooltip="UnReconcile" tooltip-append-to-body="true" tooltip-placement="bottom"><i class="fa fa-undo text-danger"></i></button></div>', width: 38, enableFiltering: false, enableSorting: false, enableColumnMenus: false, enableHiding: false },

        ]


    };



  //controller for download file		
    $scope.StatementTransactionListByJob = function (id) {
        $scope.loaderMessage = 'Loading Data....';
        $scope.bankStatementListByJob.data = [];
        $scope.promise = null;
        var config = {
        headers: {
          'Accept': 'application/json;',
          'Content-Type': 'application/json;'
        }
      };
        var data = { jobID : id };
        $scope.promise = AiService.statementTransactionListByJobApi(data, config)
            .success(function (data, status, headers, config) {
                console.log(data);
                $scope.bankStatementListByJob.data = data.data;
            }).error(function (data, headers, config) {
                $rootScope.errorResponseHandler(data.statusCode, data.message);
            });
    };





    $scope.getConfirmTransactionModal = function(row){
        console.log(row);
        $scope.ApprovalJobID = row.jobID;
        $scope.LedgerNameForApproval = row.bankLedgerName;
        $scope.ApprovedtransactionCount = row.transactionCount;

        $scope.ConfirmModal = $uibModal.open({
            size: 'm',
            backdrop: 'static',
            templateUrl: 'components/AiAssistant/view/ConfirmTrasanction-modal.html',
            scope: $scope
        });

}
    $scope.cancelConfirmModal = function () {
        $scope.ConfirmModal.close('cancelModal');
    };



    //ApproveUploadedTransactionList


  
     $scope.ApproveUploadedTransactionList = function (id) {
        $scope.loaderMessage = 'Loading....';
        $scope.promise = null;
        var config = {
        headers: {
          'Accept': 'application/json;',
          'Content-Type': 'application/json;'
        }
      };
        var data = { jobID : id };
        console.log("job Id", id)
        $scope.promise = AiService.ApproveUploadedTransactionListApi(data, config)
            .success(function (data, status, headers, config) {
                console.log(data);
                 $scope.cancelConfirmModal();
                 $scope.GetAllImportedStatement();
                $rootScope.resultModal('1', 'Success', data.message, '', true, false);
            }).error(function (data, headers, config) {
                $rootScope.errorResponseHandler(data.statusCode, data.message);
            });
    };



    $scope.saveRow = function (row) {
        console.log('Saving row:', row);

        $scope.loaderMessage = 'Updating Detail....';
        $scope.promise = null;
        var config = {
            headers: {
                'Accept': 'application/json;',
                'Content-Type': 'application/json;'
            }
        };

        $scope.bankStatementListByJob.data = [];
        var data = { id: row.id, deposit: row.deposit ? row.deposit: 0.00 , withdrawal: row.withdrawal ? row.withdrawal :0.00 };
        console.log("Updated Transaction Details", data)
        $scope.promise = AiService.updateImportedTransactionDetailApi(data, config)
            .success(function (data, status, headers, config) {
                console.log(data);

                $scope.StatementTransactionListByJob($rootScope.RowJobID);
                row._edited = false;

                // Exit ui-grid edit mode
                if ($scope.gridApi && $scope.gridApi.edit) {
                    $scope.gridApi.edit.raise.cancelCellEdit();
                }

                // Force focus out of the input so ui-grid doesn't reopen it
                if (document.activeElement) {
                    document.activeElement.blur();
                }

                $scope.activeEditRow = null;

                $rootScope.resultModal('1', 'Success', data.message, '', true, false);
            }).error(function (data, headers, config) {
                $rootScope.errorResponseHandler(data.statusCode, data.message);
            });
    };





//Update-Imported-Transaction-modal


 $scope.date1 = {
        opened: false
    };
    $scope.date1 = function () {
        return $scope.date1.opened = true;
    };
    $scope.getUpdateImportedTransaction = function (row) {
        console.log(row);
        $scope.transaction = {};
        $scope.transaction.transactionDate = new Date(row.entity.txDate);
        $scope.transaction.Withdrawal = row.entity.withdrawal;
        $scope.transaction.amount = row.entity.amount;
        $scope.transaction.Deposit = row.entity.deposit
        $scope.transaction.balance = row.entity.balance
        $scope.transaction.refNumber = row.entity.referenceNumber
        $scope.transaction.description = row.entity.description;
        $scope.transaction.orgID = row.entity.orgID;
        $scope.transaction.id = row.entity.id;
        $scope.TransactionModal = $uibModal.open({
            size: 'm',
            backdrop: 'static',
            templateUrl: 'components/AiAssistant/view/Update-Imported-Transaction-modal.html',
            scope: $scope
        });

    }

     $scope.cancelImportedModal = function () {
        $scope.TransactionModal.close('cancelModal');
    };


     $scope.SaveUpdatedTransactionDetail = function (Details) {
        console.log('Saving row:', Details);

        $scope.loaderMessage = 'Updating Detail....';
        $scope.promise = null;
        var config = {
            headers: {
                'Accept': 'application/json;',
                'Content-Type': 'application/json;'
            }
        };

        $scope.bankStatementListByJob.data = [];
        var data = { 
                     "amount": Details?.amount,
                     "balance": Details?.balance,
                     "deposit": Details?.Deposit,
                     "description": Details?.description,
                     "id": Details?.id,
                     "orgID": Details?.orgID,
                     "referenceNumber": Details?.refNumber,
                     "txDate": $filter('date')(Details.transactionDate, 'yyyy-MM-dd'),
                     "withdrawal": Details?.Withdrawal
                  }
         console.log("Updated Transaction Details", data)
        $scope.promise = AiService.updateImportedTransactionDetailApi(data, config)
            .success(function (data, status, headers, config) {
                console.log(data);
                 $scope.cancelImportedModal();
                $scope.StatementTransactionListByJob($rootScope.RowJobID);
                $rootScope.resultModal('1', 'Success', data.message, '', true, false);
            }).error(function (data, headers, config) {
                $rootScope.errorResponseHandler(data.statusCode, data.message);
            });
    };

});
