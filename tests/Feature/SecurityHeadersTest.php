<?php

it('sends hardening headers on every page', function (string $routeName) {
    $this->get(route($routeName))
        ->assertOk()
        ->assertHeader('X-Content-Type-Options', 'nosniff')
        ->assertHeader('X-Frame-Options', 'DENY')
        ->assertHeader('Referrer-Policy', 'strict-origin-when-cross-origin')
        ->assertHeader('Content-Security-Policy');
})->with(['home', 'privacy', 'terms', 'cookies']);

it('does not set any cookie, as the cookie policy promises', function () {
    $this->get(route('home'))->assertOk()->assertCookieMissing('XSRF-TOKEN');

    expect($this->get(route('home'))->headers->getCookies())->toBeEmpty();
});
