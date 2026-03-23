// Common services
var app = angular.module("app.services", [])


//Common apis
app.service('AuthService', ['$http', '$rootScope', '$cookies', '$window', '$filter', function ($http, $rootScope, $cookies, $window, $filter) {



    // app Switch
    this.appSwitch = function (data, config) {
        return $http.get($rootScope.gatewayRouter + '/iam/authenticate/switchApp?appID=' + data.appID, data, config);
    };

    // Get Org list
    this.getOrgList = function (data, config) {
        return $http.get($rootScope.gatewayRouter + '/iam/organization/getMyOrgs', data, config);
    };

    // Change org
    this.changeOrg = function (data, config) {
        return $http.get($rootScope.gatewayRouter + '/iam/organization/switchOrg?orgID=' + data.orgID, data, config);

    };

    //------------------------ Get Financial Year List ------------------//
    this.getFinancialYearListApi = function (data, config) {
        return $http.get($rootScope.gatewayRouter + '/finance/year/getFinancialYearList', data, config);
    };

    //------------------------ getLedgerMasterApi ----------------------------//
    this.getLedgerMasterApi = function (data, config) {
        return $http.get($rootScope.gatewayRouter + '/finance/ledgers/masterLedgersList', data, config);
    };

    //------------------------ Group List --------------------------------//  
    this.getGroupList = function (data, config) {
        return $http.get($rootScope.gatewayRouter + '/finance/chartOfAccounts/group', data, config);
    };

    //------------------------ Category List --------------------------------//  
    this.getCategoryListApi = function (data, config) {
        return $http.get($rootScope.gatewayRouter + '/finance/chartOfAccounts/category/getAll', data, config);
    };

    //--------------------------- get project tag list -----------------------------//
    this.getProjectTagList = function (data, config) {
        return $http.get($rootScope.gatewayRouter + '/finance/projects/projectListWithTags', data, config);
    };

    //------------------------  /finance/report/emailFinancialSummaryReport?fromDate=tt&toDate=tt&emailTo=tt&emailCc=tt----------------------------//
this.getSummaryReportViaEmail = function (data, config) {
	return $http.get($rootScope.gatewayRouter + '/finance/report/emailFinancialSummaryReport?fromDate=' + data.fromDate + '&toDate=' + data.toDate + '&emailTo=' + data.emailTo + '&emailCc=' + data.emailCc, data, config);
};

	//------------------------ Get Currency List ------------------//
    this.getAllCurrencyListApi = function (data, config) {
        return $http.get($rootScope.gatewayRouter + '/finance/currency/allCurrencies', data, config);
    };


}]);



// Date service
app.service('DateService', ['$rootScope', '$cookies', function ($rootScope, $cookies) {

    this.compareLockDate = function (lockDate, txDate) {
        var success = false;
        if (lockDate != null || lockDate != '') {
            if (txDate <= lockDate) {
                success = false;
                //    console.log(lockDate+'lck-- '+txDate+' =-- '+success);			  
            } else {
                success = true;
            }

        } else {
            success = true;
        }

        return success;
    };

    this.validateLockDate = function (transactionDate, societyLockDate, memberLockDate) {
        var success = false;
        // console.log('0:Transaction Date: '+transactionDate+' Society Lock Date: '+societyLockDate+' Member Lock Date: '+memberLockDate);
        if (societyLockDate != null || societyLockDate != '') {
            var hasGlobalAccess = this.compareLockDate(societyLockDate, transactionDate);
            var hasLocalAccess = this.compareLockDate(memberLockDate, transactionDate);
            //	 console.log('1: Transaction Date: '+transactionDate+' Society Lock Date: '+societyLockDate+' Member Lock Date: '+memberLockDate);
            if (hasGlobalAccess == true && hasLocalAccess == true) {
                success = true;

            } else {
                success = false;
            }

        } else {
            // console.log('2: Transaction Date: '+transactionDate+' Society Lock Date: '+societyLockDate+' Member Lock Date: '+memberLockDate);
            if (memberLockDate != null || memberLockDate != '') {
                var hasLocalAccess = this.compareLockDate(transactionDate, memberLockDate);

                if (hasLocalAccess == true) {
                    success = true;
                } else {
                    success = false;
                }

            } else {
                success = true;

            }

        }

        return success;


    };

}]);


// Get finanical year dates
app.factory('getFinacialYearDates', function ($filter) {


    var getDates = function (check, month, year) {
        //  console.log('month: '+month+' year: '+year+' check: '+check);
        var fromDate, toDate;

        if (check == 1) {
            fromDate = year + "-04-01";
            toDate = (parseInt(year) + 1) + "-03-31";

        } else if (check == 2) {
            var nextMonth = parseInt(month) + 2;
            var endDate = new Date(year, nextMonth, 0);
            console.log('next  ' + nextMonth);
            var lastDay = $filter('date')(endDate, 'dd');
            var lastMonth = $filter('date')(endDate, 'MM');
            if (month.toString().length == 1) {
                month = "0" + month;
            }
            fromDate = year + "-" + month + "-01";
            toDate = year + "-" + lastMonth + "-" + lastDay;

            //  console.log('From Date: '+fromDate+' To date: '+toDate);

        } else if (check == 3) {
            var lastDate = new Date(year, month, 0);
            var lastDay = $filter('date')(lastDate, 'dd');
            var lastMonth = $filter('date')(lastDate, 'MM');
            if (month.toString().length == 1) {
                month = "0" + month;
            }
            fromDate = year + "-" + month + "-01";
            toDate = year + "-" + lastMonth + "-" + lastDay;

        } else if (check == 4) { //half year		    
            if (month == 1) {
                fromDate = year + "-04-01";
                toDate = year + "-09-30";
            } else if (month == 2) {
                fromDate = year + "-10-01";
                toDate = (parseInt(year) + 1) + "-03-31";
            }

        }
        //  console.log('FromDate '+fromDate+' ToDate: '+toDate);
        var obj = [];
        obj.fromDate = fromDate;
        obj.toDate = toDate;
        return obj;
    };



    //Get Previous year dates	
    var getPreviouseDates = function (newFromDate, newToDate) {

        console.log('getPreviouseDates: FromDate: ' + newFromDate + ' ToDate: ' + newToDate);
        var fromDate, toDate;
        var preFromDate = new Date(newFromDate);
        var preToDate = new Date(newToDate);

        //Check type of month,year,Quarter		
        var monthFrmDt = preFromDate.getMonth();
        var yearFrmDt = preFromDate.getYear();

        var monthToDt = preToDate.getMonth();
        var yearToDt = preToDate.getYear();

        var monthResult = (monthToDt + 1) - monthFrmDt;
        var yearResult = yearToDt - yearFrmDt;
        // console.log("Month Result:"+monthResult+" Year Result: "+yearResult);

        if (monthResult == 1 && yearResult == 0) { //month

            var first_day = new Date(preFromDate.getFullYear(), preFromDate.getMonth() - 1, 1);
            var last_day = new Date(first_day.getFullYear(), first_day.getMonth() + 1, 0);
            fromDate = $filter('date')(first_day, 'yyyy-MM-dd');
            toDate = $filter('date')(last_day, 'yyyy-MM-dd');

        } else if (monthResult == 3) { //Quarter
            var quarter = Math.floor((preFromDate.getMonth() / 3));
            var startFullQuarter = new Date(preFromDate.getFullYear(), parseInt(quarter * 3 - 3), 1);
            var endFullQuarter = new Date(startFullQuarter.getFullYear(), startFullQuarter.getMonth() + 3, 0);

            // console.log(quarter+" Quarter From Result:"+startFullQuarter+" Quarter To Result: "+endFullQuarter);

            fromDate = $filter('date')(startFullQuarter, 'yyyy-MM-dd');
            toDate = $filter('date')(endFullQuarter, 'yyyy-MM-dd');

        } else if (monthResult == 6 || monthResult == -6) { //half year
            var halfYear = Math.floor((preFromDate.getMonth() / 6));
            var minusMonth = 3;
            if (monthResult == -6) {
                minusMonth = 6;
            }
            var startHalfYear = new Date(preFromDate.getFullYear(), parseInt(halfYear * 6 - 3), 1);
            var endHalfYear = new Date(startHalfYear.getFullYear(), startHalfYear.getMonth() + minusMonth, 0);

            //console.log(halfYear+" HalfYear From Result:"+startHalfYear+" HalfYear To Result: "+endHalfYear);

            fromDate = $filter('date')(startHalfYear, 'yyyy-MM-dd');
            toDate = $filter('date')(endHalfYear, 'yyyy-MM-dd');

        } else if (yearResult == 1) { // year	
            var yearFrmDt1 = preFromDate.getFullYear();
            var yearToDt1 = preToDate.getFullYear();

            fromDate = (parseInt(yearFrmDt1) - 1) + "-04-01";
            toDate = (parseInt(yearToDt1) - 1) + "-03-31";
        }

        console.log('preFromDate: ' + fromDate + ' preToDate: ' + toDate);

        var obj = [];
        obj.fromDate = fromDate;
        obj.toDate = toDate;
        return obj;

    };



    //Get Agewise dates	
    var getAgewiseReportDates = function (entityType, dateRangeType) {

        //  console.log('getAgewiseReportDates: entityType: '+entityType+' dateRangeType: '+dateRangeType);
        var fromDate, toDate, plusOrMinusDates;

        // console.log("Month Result:"+monthResult+" Year Result: "+yearResult);

        if (dateRangeType == 1) { //0-30 
            var myNewDate = new Date();
            if (entityType == 'C') {
                myNewDate.setDate(myNewDate.getDate() - 30);
                fromDate = $filter('date')(myNewDate, 'yyyy-MM-dd');
                toDate = $filter('date')(new Date(), 'yyyy-MM-dd');
            } else {
                myNewDate.setDate(myNewDate.getDate() + 30);
                fromDate = $filter('date')(new Date(), 'yyyy-MM-dd');
                toDate = $filter('date')(myNewDate, 'yyyy-MM-dd');
            }

            console.log($filter('date')(myNewDate, 'yyyy-MM-dd'));

        } else if (dateRangeType == 2) { //31-60
            var myNewFromDate = new Date();
            var myNewToDate = new Date();
            if (entityType == 'C') {
                myNewFromDate.setDate(myNewFromDate.getDate() - 60);
                myNewToDate.setDate(myNewToDate.getDate() - 31);
                fromDate = $filter('date')(myNewFromDate, 'yyyy-MM-dd');
                toDate = $filter('date')(myNewToDate, 'yyyy-MM-dd');
            } else {
                myNewFromDate.setDate(myNewFromDate.getDate() + 60);
                myNewToDate.setDate(myNewToDate.getDate() + 31);

                fromDate = $filter('date')(myNewToDate, 'yyyy-MM-dd');
                toDate = $filter('date')(myNewFromDate, 'yyyy-MM-dd');
            }


        } else if (dateRangeType == 3) { //61-90
            var myNewFromDate = new Date();
            var myNewToDate = new Date();
            if (entityType == 'C') {
                myNewFromDate.setDate(myNewFromDate.getDate() - 90);
                myNewToDate.setDate(myNewToDate.getDate() - 61);

                fromDate = $filter('date')(myNewFromDate, 'yyyy-MM-dd');
                toDate = $filter('date')(myNewToDate, 'yyyy-MM-dd');
            } else {
                myNewFromDate.setDate(myNewFromDate.getDate() + 90);
                myNewToDate.setDate(myNewToDate.getDate() + 61);

                fromDate = $filter('date')(myNewToDate, 'yyyy-MM-dd');
                toDate = $filter('date')(myNewFromDate, 'yyyy-MM-dd');
            }


        } else if (dateRangeType == 4) { //91+
            var myNewFromDate = new Date();
            var myNewToDate = new Date();
            if (entityType == 'C') {
                myNewFromDate.setDate(myNewFromDate.getDate() - 365);
                myNewToDate.setDate(myNewToDate.getDate() - 91);
                fromDate = $filter('date')(myNewFromDate, 'yyyy-MM-dd');
                toDate = $filter('date')(myNewToDate, 'yyyy-MM-dd');
            } else {
                myNewFromDate.setDate(myNewFromDate.getDate() + 91);
                myNewToDate.setDate(myNewToDate.getDate() + 365);
                fromDate = $filter('date')(myNewFromDate, 'yyyy-MM-dd');
                toDate = $filter('date')(myNewToDate, 'yyyy-MM-dd');
            }

        } else if (dateRangeType == 5) { //overdue
            var myNewFromDate = new Date();
            var myNewToDate = new Date();
            if (entityType == 'V') {

                myNewFromDate.setDate(myNewFromDate.getDate() - 365);
                myNewToDate.setDate(myNewToDate.getDate());
                fromDate = $filter('date')(myNewFromDate, 'yyyy-MM-dd');
                toDate = $filter('date')(myNewToDate, 'yyyy-MM-dd');
            }

        }

        console.log('agewise FromDate: ' + fromDate + ' ToDate: ' + toDate);

        var obj = [];
        obj.fromDate = fromDate;
        obj.toDate = toDate;
        return obj;

    };



    return {
        getDates: getDates,
        getPreviouseDates: getPreviouseDates,
        getAgewiseReportDates: getAgewiseReportDates
    };
});


// Array service
app.service('ArrayService', ['$rootScope', '$cookies', function ($rootScope, $cookies) {

    //--------------------- Project tag strings ---------------------------//
    this.createProjectTagStringByArray = function (array) {
        //console.log('Admin User-->'+array);
        var output = '';
        angular.forEach(array, function (object) {
            angular.forEach(object, function (value, key) {
                if (key == 'projectAcronyms') {
                    output += '#' + value;
                }
                //console.log(key + ': ' + value);		
            });
        });
        // console.log(output);
        return output;

    }

    //array from Project tag strings
    this.createArrayByProjectTagString = function (array, hashString) {
        var availableComments = [];
        var firstString = "#";
        var comments = hashString.replace(firstString, "");
        var comments1 = comments.replace(new RegExp('#', 'g'), ",");
        var comments2 = comments1.split(",");

        angular.forEach(comments2, function (value, key) {
            //console.log(key + ': ' + value);			 
            angular.forEach(array, function (value1, key1) {
                //console.log("---"+value1.label+"----");
                if (value1.projectAcronyms == value) {
                    var selected = [];
                    var obj = {
                        projectID: value1.projectID,
                        projectName: value1.projectName,
                        projectAcronyms: value1.projectAcronyms

                    };
                    //console.log(key+' ---> '+value1.label + ': ' + value+' --> '+value1.data);
                    availableComments.push(obj);
                }
            });
        });
        availableComments['selected'] = availableComments;
        var output = availableComments;
        return output;
    }


}]);


//module for context menu
//https://github.com/Templarian/ui.bootstrap.contextMenu
angular.module('ui.bootstrap.contextMenu', [])


    .directive('contextMenu', ["$parse", "$q", "CustomService", "$sce", function ($parse, $q, custom, $sce) {

        var contextMenus = [];
        var $currentContextMenu = null;
        var defaultItemText = "New Item";

        var removeContextMenus = function (level) {
            /// <summary>Remove context menu.</summary>
            while (contextMenus.length && (!level || contextMenus.length > level)) {
                contextMenus.pop().remove();
            }
            if (contextMenus.length == 0 && $currentContextMenu) {
                $currentContextMenu.remove();
            }
        };


        var processTextItem = function ($scope, item, text, event, model, $promises, nestedMenu, $) {
            "use strict";

            var $a = $('<a>');
            $a.css("padding-right", "8px");
            $a.attr({ tabindex: '-1', href: '#' });

            if (typeof item[0] === 'string') {
                text = item[0];
            } else if (typeof item[0] === "function") {
                text = item[0].call($scope, $scope, event, model);
            } else if (typeof item.text !== "undefined") {
                text = item.text;
            }

            var $promise = $q.when(text);
            $promises.push($promise);
            $promise.then(function (text) {
                if (nestedMenu) {
                    $a.css("cursor", "default");
                    $a.append($('<strong style="font-family:monospace;font-weight:bold;float:right;">&gt;</strong>'));
                }
                $a.append(text);
            });

            return $a;

        };

        var processItem = function ($scope, event, model, item, $ul, $li, $promises, $q, $, level) {
            /// <summary>Process individual item</summary>
            "use strict";
            // nestedMenu is either an Array or a Promise that will return that array.
            var nestedMenu = angular.isArray(item[1]) || (item[1] && angular.isFunction(item[1].then)) ?
                item[1] : angular.isArray(item[2]) || (item[2] && angular.isFunction(item[2].then)) ?
                    item[2] : angular.isArray(item[3]) || (item[3] && angular.isFunction(item[3].then)) ?
                        item[3] : null;

            // if html property is not defined, fallback to text, otherwise use default text
            // if first item in the item array is a function then invoke .call()
            // if first item is a string, then text should be the string.

            var text = defaultItemText;
            if (typeof item[0] === 'function' || typeof item[0] === 'string' || typeof item.text !== "undefined") {
                text = processTextItem($scope, item, text, event, model, $promises, nestedMenu, $);
            } else if (typeof item.html === 'function') {
                // leave styling open to dev
                text = item.html($scope);
            } else if (typeof item.html !== "undefined") {
                // leave styling open to dev
                text = item.html;
            }

            $li.append(text);




            // if item is object, and has enabled prop invoke the prop
            // els if fallback to item[2]

            var isEnabled = function () {
                if (typeof item.enabled !== "undefined") {
                    return item.enabled.call($scope, $scope, event, model, text);
                } else if (typeof item[2] === "function") {
                    return item[2].call($scope, $scope, event, model, text);
                } else {
                    return true;
                }
            };

            registerEnabledEvents($scope, isEnabled(), item, $ul, $li, nestedMenu, model, text, event, $, level);
        };

        var handlePromises = function ($ul, level, event, $promises) {
            /// <summary>
            /// calculate if drop down menu would go out of screen at left or bottom
            /// calculation need to be done after element has been added (and all texts are set; thus thepromises)
            /// to the DOM the get the actual height
            /// </summary>
            "use strict";
            $q.all($promises).then(function () {
                var topCoordinate = event.pageY;
                var menuHeight = angular.element($ul[0]).prop('offsetHeight');
                var winHeight = event.view.innerHeight;
                if (topCoordinate > menuHeight && winHeight - topCoordinate < menuHeight) {
                    topCoordinate = event.pageY - menuHeight;
                } else if (winHeight <= menuHeight) {
                    // If it really can't fit, reset the height of the menu to one that will fit
                    angular.element($ul[0]).css({ "height": winHeight - 5, "overflow-y": "scroll" });
                    // ...then set the topCoordinate height to 0 so the menu starts from the top
                    topCoordinate = 0;
                } else if (winHeight - topCoordinate < menuHeight) {
                    var reduceThreshold = 5;
                    if (topCoordinate < reduceThreshold) {
                        reduceThreshold = topCoordinate;
                    }
                    topCoordinate = winHeight - menuHeight - reduceThreshold;
                }

                var leftCoordinate = event.pageX;
                var menuWidth = angular.element($ul[0]).prop('offsetWidth');
                var winWidth = event.view.innerWidth;
                var rightPadding = 5;
                if (leftCoordinate > menuWidth && winWidth - leftCoordinate - rightPadding < menuWidth) {
                    leftCoordinate = winWidth - menuWidth - rightPadding;
                } else if (winWidth - leftCoordinate < menuWidth) {
                    var reduceThreshold = 5;
                    if (leftCoordinate < reduceThreshold + rightPadding) {
                        reduceThreshold = leftCoordinate + rightPadding;
                    }
                    leftCoordinate = winWidth - menuWidth - reduceThreshold - rightPadding;
                }

                $ul.css({
                    display: 'block',
                    position: 'absolute',
                    left: leftCoordinate + 'px',
                    top: topCoordinate + 'px'
                });
            });

        };

        var registerEnabledEvents = function ($scope, enabled, item, $ul, $li, nestedMenu, model, text, event, $, level) {
            /// <summary>If item is enabled, register various mouse events.</summary>
            if (enabled) {
                var openNestedMenu = function ($event) {
                    removeContextMenus(level + 1);
                    /*
                     * The object here needs to be constructed and filled with data
                     * on an "as needed" basis. Copying the data from event directly
                     * or cloning the event results in unpredictable behavior.
                     */
                    var ev = {
                        pageX: event.pageX + $ul[0].offsetWidth - 1,
                        pageY: $ul[0].offsetTop + $li[0].offsetTop - 3,
                        view: event.view || window
                    };

                    /*
                     * At this point, nestedMenu can only either be an Array or a promise.
                     * Regardless, passing them to when makes the implementation singular.
                     */
                    $q.when(nestedMenu).then(function (promisedNestedMenu) {
                        renderContextMenu($scope, ev, promisedNestedMenu, model, level + 1);
                    });
                };

                $li.on('click', function ($event) {
                    $event.preventDefault();
                    $scope.$apply(function () {
                        if (nestedMenu) {
                            openNestedMenu($event);
                        } else {
                            $(event.currentTarget).removeClass('context');
                            removeContextMenus();

                            if (angular.isFunction(item[1])) {
                                item[1].call($scope, $scope, event, model, text)
                            } else {
                                item.click.call($scope, $scope, event, model, text);
                            }
                        }
                    });
                });

                $li.on('mouseover', function ($event) {
                    $scope.$apply(function () {
                        if (nestedMenu) {
                            openNestedMenu($event);
                        }
                    });
                });
            } else {
                $li.on('click', function ($event) {
                    $event.preventDefault();
                });
                $li.addClass('disabled');
            }

        };


        var renderContextMenu = function ($scope, event, options, model, level, customClass) {
            /// <summary>Render context menu recursively.</summary>
            if (!level) { level = 0; }
            if (!$) { var $ = angular.element; }
            $(event.currentTarget).addClass('context');
            var $contextMenu = $('<div>');
            if ($currentContextMenu) {
                $contextMenu = $currentContextMenu;
            } else {
                $currentContextMenu = $contextMenu;
                $contextMenu.addClass('angular-bootstrap-contextmenu dropdown clearfix');
            }
            if (customClass) {
                $contextMenu.addClass(customClass);
            }
            var $ul = $('<ul>');
            $ul.addClass('dropdown-menu');
            $ul.attr({ 'role': 'menu' });
            $ul.css({
                display: 'block',
                position: 'absolute',
                left: event.pageX + 'px',
                top: event.pageY + 'px',
                "z-index": 10000
            });

            var $promises = [];

            angular.forEach(options, function (item) {

                var $li = $('<li>');
                if (item === null) {
                    $li.addClass('divider');
                } else if (typeof item[0] === "object") {
                    custom.initialize($li, item);
                } else {
                    processItem($scope, event, model, item, $ul, $li, $promises, $q, $, level);
                }
                $ul.append($li);
            });
            $contextMenu.append($ul);
            var height = Math.max(
                document.body.scrollHeight, document.documentElement.scrollHeight,
                document.body.offsetHeight, document.documentElement.offsetHeight,
                document.body.clientHeight, document.documentElement.clientHeight
            );
            $contextMenu.css({
                width: '100%',
                height: height + 'px',
                position: 'absolute',
                top: 0,
                left: 0,
                zIndex: 9999,
                "max-height": window.innerHeight - 3,
            });
            $(document).find('body').append($contextMenu);

            handlePromises($ul, level, event, $promises);

            $contextMenu.on("mousedown", function (e) {
                if ($(e.target).hasClass('dropdown')) {
                    $(event.currentTarget).removeClass('context');
                    removeContextMenus();
                }
            }).on('contextmenu', function (event) {
                $(event.currentTarget).removeClass('context');
                event.preventDefault();
                removeContextMenus(level);
            });

            $scope.$on("$destroy", function () {
                removeContextMenus();
            });

            contextMenus.push($ul);
        };

        function isTouchDevice() {
            return 'ontouchstart' in window // works on most browsers
                ||
                navigator.maxTouchPoints; // works on IE10/11 and Surface
        };

        return function ($scope, element, attrs) {
            var openMenuEvent = "contextmenu";
            if (attrs.contextMenuOn && typeof (attrs.contextMenuOn) === "string") {
                openMenuEvent = attrs.contextMenuOn;
            }
            element.on(openMenuEvent, function (event) {
                event.stopPropagation();
                event.preventDefault();

                // Don't show context menu if on touch device and element is draggable
                if (isTouchDevice() && element.attr('draggable') === 'true') {
                    return false;
                }

                $scope.$apply(function () {
                    var options = $scope.$eval(attrs.contextMenu);
                    var customClass = attrs.contextMenuClass;
                    var model = $scope.$eval(attrs.model);
                    if (options instanceof Array) {
                        if (options.length === 0) { return; }
                        renderContextMenu($scope, event, options, model, undefined, customClass);
                    } else {
                        throw '"' + attrs.contextMenu + '" not an array';
                    }
                });
            });
        };
    }]);