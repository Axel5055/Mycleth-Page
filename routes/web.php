<?php

use Illuminate\Support\Facades\Route;

Route::inertia('/', 'welcome')->name('home');

Route::inertia('/aviso-de-privacidad', 'legal/privacy')->name('privacy');
Route::inertia('/terminos-y-condiciones', 'legal/terms')->name('terms');
Route::inertia('/politica-de-cookies', 'legal/cookies')->name('cookies');
