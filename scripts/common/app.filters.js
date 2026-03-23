// Common filters
var app = angular.module("app.filters", [])

//Number or null
app.filter('numberOrNull', function ($filter) {
    return function (input) {
        return input == null ? '0.00' : $filter('number')(input, 2);
    };
});

//Number or blank
app.filter('numberOrBlank', function ($filter, $rootScope) {
    return function (input) {
        return input == null ? '  ' : $rootScope.currencyValue + ' ' + $filter('number')(input, 2);
    };
});

// Ledger hide filter 
app.filter('ledgerHideFilter', function ($filter) {
    return function (input) {
        return input == '1' ? 'Yes' : 'No';
    };
});

//Bank and cash ledgerfilter
app.filter('bankCashLedgerFilter', [function ($filter) {
    return function (inputArray) {
        var data = [];
        angular.forEach(inputArray, function (item) {
            if (((item.categoryID == 64) || (item.categoryID == 65) || (item.categoryID == 101)) && (item.isHidden == 0)) {
                //  console.log('bankCashFilter '+item.ledgerID );
                data.push(item);
            } else { }
        });
        return data;
    };
}]);


//ishidden ledgerfilter
app.filter('isHiddenLedgerFilter', [function ($filter) {
    return function (inputArray) {
        var data = [];
        angular.forEach(inputArray, function (item) {
            if ((item.isHidden == 0)) {
                //  console.log('bankCashFilter '+item.ledgerID );
                data.push(item);
            } else { }
        });
        return data;
    };
}]);


//Bank ledgerfilter
app.filter('bankLedgerFilter', [function ($filter) {
    return function (inputArray) {
        var data = [];
        angular.forEach(inputArray, function (item) {
            if ((item.accountGroupID == 4) || (item.categoryID == 101)) {
                //  console.log('bankCashFilter '+item.ledgerID );
                data.push(item);
            } else {

            }
        });
        return data;
    };
}]);


//Bank and cash ledgerfilter MultiCurrencyFilter
app.filter('MultiCurrencyFilter', [function ($filter) {
    return function (inputArray) {
        var data = [];
        angular.forEach(inputArray, function (item) {
            if (((item.categoryID == 64) || (item.categoryID == 65) || (item.categoryID == 101)|| (item.categoryID == 134) || (item.categoryID == 18) || (item.categoryID == 131)|| (item.categoryID == 143)) && (item.isHidden == 0)) {
                //  console.log('bankCashFilter '+item.ledgerID );
                data.push(item);
            } else { }
        });
       // console.log('Multi Currency Legder',data)
        return data;
    };
}]);
//cashLedgerFilter ledgerfilter
app.filter('cashLedgerFilter', [function ($filter) {
    return function (inputArray) {
        var data = [];
        angular.forEach(inputArray, function (item) {
            if ((item.accountGroupID == 5) || (item.categoryID == 65)) {
                //  console.log('bankCashFilter '+item.ledgerID );
                data.push(item);
            } else {

            }
        });
        return data;
    };
}]);



//import statemnt screen filter
app.filter('importTxFilter',[ function($filter) {   
 
     return function(inputArray,txType,rootType){  
	  var data=[];
	   if(txType==1 || txType==2){//Contra
		
		    angular.forEach(inputArray, function(item){             
              if((item.data==txType)  || (item.data=='3') ){				
                 data.push(item);
              }else{				 
			  }
            });      
			
		}if(txType==3){//Contra
		
		    angular.forEach(inputArray, function(item){             
              if((item.data==rootType)  || (item.data=='3') ){				
                 data.push(item);
              }else{				 
			  }
            });      
			
		}
	  return data;
  };
}]);


//suspense A/C filter


//categoryID": 102
//"accountGroupID": 36,
app.filter('SuspenseLedgerFilter', [function ($filter) {
    return function (inputArray) {
        var data = [];
        angular.forEach(inputArray, function (item) {
            if ((item.accountGroupID == 36)) {
                //  console.log('bankCashFilter '+item.ledgerID );
                data.push(item);
            } else {

            }
        });
        return data;
    };
}]);


// Contra ledgerfilter
app.filter('ContraFilter', [function ($filter) {
    return function (inputArray) {
        var data = [];
        angular.forEach(inputArray, function (item) {
            if (((item.categoryID == 64) || (item.categoryID == 65) || (item.categoryID == 101)|| (item.accountGroupID == 36)) && (item.isHidden == 0)) {
                data.push(item);
            } else { }
        });
        return data;
    };
}]);

//grid note filter
app.filter('noteFilter', [function ($filter) {
    return function (notes, creatorName, updatorName) {
        if (updatorName == 0 || updatorName == "" || updatorName == null || updatorName == undefined) {
            updatorName = creatorName;

        }

        var gridNotes = "Note: " + notes + ", Created by: " + creatorName + ", Updated by: " + updatorName;

        return gridNotes;
    };
}]);


//Receipt filter
app.filter('categoryIDFilter', [function ($filter) {
    return function (inputArray, rootID) {
        var data = [];
        //income
        if (rootID == '3') {
            angular.forEach(inputArray, function (item) {
                 if ((item.categoryID == 1)  && (item.isHidden == 0)) {
                    data.push(item);
                }
            });
        } else if (rootID == '1') {
            angular.forEach(inputArray, function (item) {
                if (((item.rootID == 1)|| (item.accountGroupID == 36)) && (item.isHidden == 0)) {
                    data.push(item);
                }
            });
        }
        return data;
    };
}]);


//Payment filter
app.filter('categoryFilterByID', [function ($filter) {
    return function (inputArray, rootID) {
        var data = [];
        //income
        if (rootID == '4') {
            angular.forEach(inputArray, function (item) {
                if ((item.categoryID == 96) && (item.isHidden == 0)

                ) {
                    data.push(item);
                }
            });
        } else if (rootID == '2') {
            angular.forEach(inputArray, function (item) {
                if ((item.rootID == 2)||  (item.accountGroupID == 36) && (item.isHidden == 0)) {
                    data.push(item);
                }
            });
        }
        return data;
    };
}]);


//bank Statement import filter
app.filter('BankStatementCategoryFilterByID', [function ($filter) {
    return function (inputArray, rootID) {
        var data = [];
        //income
        if (rootID == '4') {
            angular.forEach(inputArray, function (item) {
                if ((item.categoryID == 96) && (item.isHidden == 0)

                ) {
                    data.push(item);
                }
            });
        } else if (rootID == '3') {
            angular.forEach(inputArray, function (item) {
                 if ((item.categoryID == 1)  && (item.isHidden == 0)) {
                    data.push(item);
                }
            });
        } else if (rootID == '2') {
            angular.forEach(inputArray, function (item) {
                if ((item.rootID == 2)||  (item.accountGroupID == 36) && (item.isHidden == 0)) {
                    data.push(item);
                }
            });
        }else if (rootID == '1') {
            angular.forEach(inputArray, function (item) {
                if (((item.rootID == 1)||(item.rootID == 2)|| (item.accountGroupID == 36)) && (item.isHidden == 0)) {
                    data.push(item);
                }
            });
        }
        return data;
    };
}]);


//AddGroup filter by rootID
app.filter('categoryFilterByRoot', [function ($filter) {

    return function (inputArray, rootID) {
        console.log(rootID);
        var data = [];
        angular.forEach(inputArray, function (item) {
            if ((item.rootID == rootID)) {
                data.push(item);
            } else {
            }
        });
        return data;
    };
}]);

//Percentage two no.
app.filter('percentAmt', function ($filter) {
    return function (firstAmt, secondAmt) {
        //console.log('receiptAmount: '+receiptAmount+' invoiceAmount: '+invoiceAmount)
        var percentAmt;

        if ((firstAmt == undefined) || isNaN(firstAmt) || (firstAmt == '')) {
            receiptAmount = 0;
        }
        if ((secondAmt == undefined) || isNaN(secondAmt) || (secondAmt == '')) {
            secondAmt = 0;
        }

        percentAmt = (secondAmt / firstAmt) * 100;
        // console.log('final receiptAmount: '+receiptAmount)
        return parseInt(percentAmt);
    };
});

//Percentage two no.
app.filter('percentAmtIndAs', function ($filter) {
    return function (firstAmt, secondAmt) {

        var percentAmt;
        var average;
        var diff;

        if ((firstAmt == undefined) || isNaN(firstAmt) || (firstAmt == '')) {
            firstAmt = 0;
        }
        if ((secondAmt == undefined) || isNaN(secondAmt) || (secondAmt == '')) {
            secondAmt = 0;
        }
        //percent
        if (firstAmt == 0 || secondAmt == 0) {
            percentAmt = 100;
        } else {
            average = parseInt((firstAmt + secondAmt) / 2);
            diff = firstAmt - secondAmt;
            percentAmt = ((diff / average) * 100);
            console.log('average' + average + ' diif ' + diff);

        }
        //console.log('final percentAmtIndAs: '+percentAmt)
        return Math.abs(parseInt(percentAmt));
    };
});

//indAsAmountShowIcon
app.filter('indAsAmountShowIcon', function ($filter) {
    return function (firstAmt, secondAmt, type) {


        var icon;
        var color;

        if ((firstAmt == undefined) || isNaN(firstAmt) || (firstAmt == '')) {
            firstAmt = 0;
        }
        if ((secondAmt == undefined) || isNaN(secondAmt) || (secondAmt == '')) {
            secondAmt = 0;
        }
        if (type == 'I' || type == 'N') { //normal or income
            if (firstAmt > secondAmt) {
                icon = 'fa fa-caret-up'
                color = 'color:green;'
            } else if (firstAmt < secondAmt) {
                icon = 'fa fa-caret-down'
                color = 'color:red;'
            }
        } else if (type == 'E') {
            if (firstAmt > secondAmt) { //expense	
                icon = 'fa fa-caret-up'
                color = 'color:red;'
            } else if (firstAmt < secondAmt) {
                icon = 'fa fa-caret-down'
                color = 'color:green;'
            }

        }
        var obj = { icon: icon, color: color };
        //console.log('indAsAmountShowIcon obj: '+obj.icon)
        return obj;
    };
});



//Number or NAN
app.filter('numberOrNaN', function ($filter) {
    return function (input) {
        return input == null || NaN ? 0 : parseFloat(input);
    };
});

//data or null
app.filter('dataOrBlank', function ($filter) {
    return function (input) {
        return input == null ? '' : input;
    };
});

// if empty default value
app.filter('ifEmpty', function () {
    return function (input, defaultValue) {
        if (angular.isUndefined(input) || input === null || input === '') {
            return defaultValue;
        }

        return input;
    }
});