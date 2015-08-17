var app = angular.module("S2Wedding", ["ngRoute"]);

// Routes and URLs for the site
app.config(['$routeProvider', '$locationProvider',
  function($routeProvider, $locationProvider) {
    $routeProvider.
      when('/', {
        templateUrl: 'templates/home.html',
        controller: 'HomeCtrl'
      }).
      when('/rsvp', {
        templateUrl: 'templates/rsvp.html',
        controller: 'RSVPCtrl'
      }).
      when('/view-rsvps', {
        templateUrl: 'templates/view-rsvps.html',
        controller: 'ViewRSVPCtrl'
      }).
      when('/story', {
        templateUrl: 'templates/story.html',
        controller: 'StoryCtrl'
      }).
      when('/song', {
        templateUrl: 'templates/song.html',
        controller: 'SongCtrl'
      }).
      when('/ceremony', {
        templateUrl: 'templates/ceremony.html'
      }).
      when('/reception', {
        templateUrl: 'templates/reception.html'
      }).
      when('/party', {
        templateUrl: 'templates/party.html'
      }).
      otherwise({
        redirectTo: '/'
      });
      $locationProvider.html5Mode(true);
  }]);

// Track all pageviews with Google Analytics
app.run(function ($rootScope, $location) {
    $rootScope.$on('$routeChangeSuccess', function(){
        ga('send', 'pageview', $location.path());
    });
});

// Use this for the home / header navigation with the picture of the two of us
app.controller("BooCtrl", function($scope) {
  if(window.location.hostname == "stephenandstefanie.com") {
    $scope.names = "Stephen & Stefanie";
    
  } else {
    $scope.names = "Stefanie & Stephen";
    $scope.shouldFlip = "flip";
  }
});

app.controller("HomeCtrl", function($scope) {
});

// Global URLs for data
var host = 'https://stephen-and-stefanie.firebaseio.com';
var songHost = host + '/songs.json';
var rsvpHost = host + '/rsvps.json';

app.controller("RSVPCtrl", function($scope, $http) {
  $scope.rsvp = {};
  $scope.rsvp.guests = 0;
  $scope.rsvp.arrival = new Date("2016-03-11 CST");
  $scope.rsvp.departure = new Date("2016-03-13 CST");
  $scope.rsvp.timestamp = Date.now();

  $scope.submit = function() {
    $http.post(rsvpHost, $scope.rsvp)
      .success(function(result) {
        $scope.done = true;
      });
  };
});

app.controller("ViewRSVPCtrl", function($scope, $http) {
  $http.get(rsvpHost).success(function(data) {
    $scope.rsvps = data;
  });
});

app.controller("StoryCtrl", function($scope, $http) {
});

app.controller("SongCtrl", function($scope ,$http) {
	$scope.song = {};
	$scope.song.timestamp = Date.now();

    $scope.submit = function() {
    $http.post(songHost, $scope.song)
      .success(function(result) {
        $scope.done = true;
      });
  };
});
