<?php

/* This PHP code snippet is defining an associative array that maps HTTP request methods and URIs to
corresponding controller methods. */
return [
    "GET /tasks"    => "getTasks",
    "POST /tasks"   => "createTask",
    "PUT /tasks"    => "updateTask",
    "DELETE /tasks" => "deleteTask",
];