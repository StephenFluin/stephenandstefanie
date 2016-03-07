var app = angular.module("S2Wedding", ["ui.router"]);

// Routes and URLs for the site
app.config( function($stateProvider, $urlRouterProvider, $locationProvider) {
  $locationProvider.html5Mode(true);
  $stateProvider
  .state('home', {
    url: '/',
    templateUrl: 'templates/home.html',
    controller: 'HomeCtrl'
  })
  .state('rsvp', {
    url: '/rsvp',
    templateUrl: 'templates/rsvp.html',
    controller: 'RSVPCtrl'
  })
  .state('view-rsvps', {
    url: '/view-rsvps',
    templateUrl: 'templates/view-rsvps.html',
    controller: 'ViewRSVPCtrl'
  })
  .state('song', {
    url: '/song',
    templateUrl: 'templates/song.html',
    controller: 'SongCtrl'
  })
  .state('ceremony', {
    url: '/ceremony',
    templateUrl: 'templates/ceremony.html'
  })
    .state('ceremony.venue', {
      url: '/venue',
      templateUrl: 'templates/venue.html'
    })

    .state('ceremony.guest-list', {
      url: '/guest-list',
      templateUrl: 'templates/guest-list.html'
    })

    .state('ceremony.schedule', {
      url: '/schedule',
      templateUrl: 'templates/schedule.html'
    })

    .state('ceremony.information', {
      url: '/information',
      templateUrl: 'templates/information.html'
    })
  .state('reception', {
    url: '/reception',
    templateUrl: 'templates/reception.html'
  })
  .state('party', {
    url: '/party',
    templateUrl: 'templates/party.html'
  });
  $urlRouterProvider.otherwise("/");
});

// Track all pageviews with Google Analytics
app.run(function ($rootScope, $location, $state, $templateCache, $http) {
    $rootScope.$on('$routeChangeSuccess', function(){
        ga('send', 'pageview', $location.path());
    });

  var url;
  var states = $state.get();
  for (var i in states) {
    if (!states[i].noPreload && states[i].templateUrl) {
      url = states[i].templateUrl;
      $http.get(url, { cache: $templateCache });
    }
  }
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

app.controller('NavigationCtrl', function($scope, $state) {
  $scope.navClass = function(page) {
    if($state.current &&
      $state.current.name &&
      $state.current.name.startsWith &&
      $state.current.name.startsWith(page)) {
      return "active";
    }

  };
});

app.controller("HomeCtrl", function($scope) {
});

// Global URLs for data
var host = 'https://stephen-and-stefanie.firebaseio.com';
var songHost = host + '/songs.json';
var rsvpHost = host + '/rsvps.json';

app.controller("RSVPCtrl", function($scope, $http) {
  $scope.rsvp = {};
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
