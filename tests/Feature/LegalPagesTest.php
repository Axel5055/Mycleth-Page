<?php

use Inertia\Testing\AssertableInertia as Assert;

it('renders each legal page', function (string $routeName, string $component) {
    $this->get(route($routeName))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->component($component));
})->with([
    'privacy notice' => ['privacy', 'legal/privacy'],
    'terms and conditions' => ['terms', 'legal/terms'],
    'cookie policy' => ['cookies', 'legal/cookies'],
]);
