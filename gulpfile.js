var gulp = require('gulp');
var webserver = require('gulp-webserver');
var rsync = require('gulp-rsync');
var jshint = require('gulp-jshint');
var sass = require('gulp-sass');
var concat = require('gulp-concat');
var uglify = require('gulp-uglify');
var rename = require('gulp-rename');

// Lint Task
gulp.task('lint', function() {
	return gulp.src('app/scripts/*.js')
		.pipe(jshint())
		.pipe(jshint.reporter('default'));
});

// Concatenate & Minify JS
gulp.task('scripts', function() {
	return gulp.src('app/scripts/*.js')
		.pipe(concat('all.min.js'))
		.pipe(uglify())
		.pipe(gulp.dest('dist'));
});

gulp.task('serve', function() {
	gulp.src('app')
		.pipe(webserver({
			host: '0.0.0.0',
			livereload: true,
			fallback: 'index.html',
			open: true
		}));
});