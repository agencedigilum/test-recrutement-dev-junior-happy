<?php

/* The code `require "handlers.php";  = require "routes.php";` is including two external PHP
files into the current script. */
require "handlers.php";
$routes = require "routes.php";


/* These lines of code are setting HTTP response headers for CORS (Cross-Origin Resource Sharing) and
specifying the content type of the response. */
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");


/* This block of code is checking if the HTTP request method is 'OPTIONS'. In the context of CORS
(Cross-Origin Resource Sharing), the 'OPTIONS' method is often used for preflight requests to
determine whether a cross-origin request is safe to send. */
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}


/* This block of code is checking the HTTP request method obtained from `['REQUEST_METHOD']` to
ensure that it is one of the allowed methods: 'GET', 'POST', 'PUT', or 'DELETE'. */
$method = $_SERVER['REQUEST_METHOD'];
if (!in_array($method, ['GET', 'POST', 'PUT', 'DELETE'])) {
    response([
        "success" => false,
        "message" => "Méthode non autorisée"
    ], 405);
}


/* This block of code is responsible for extracting and formatting the path from the current request
URI. Here's a breakdown of each step: */
$path = rtrim(parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH), '/');
$path = $path === '' ? '/' : $path;
$key = $method . " " . $path;

/* This block of code is implementing error handling and routing logic for the PHP script. Here's a
breakdown of what it does: */
try {

    if (isset($routes[$key])) {
        $handler = $routes[$key];
        $handler();
        exit;
    }

    response([
        "success" => false,
        "message" => "Route not found"
    ], 404);
} catch (Exception $e) {

    response([
        "success" => false,
        "message" => "Erreur serveur",
        "error" => $e->getMessage()
    ], 500);
}
