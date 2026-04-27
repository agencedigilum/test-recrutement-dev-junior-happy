<?php

/**
 * The above PHP code defines functions for handling HTTP responses, reading and writing tasks to a
 * JSON file, getting the request body, and retrieving an ID parameter from the request.
 * 
 * @param data The `data` parameter in the `response` function is the data that you want to send back
 * as a response. It can be an array, object, or any other data type that you want to encode as JSON
 * and send back to the client.
 * @param status The `status` parameter in the `response` function is used to specify the HTTP status
 * code of the response. By default, it is set to `200` which corresponds to "OK". However, you can
 * provide a different status code when calling the `response` function to indicate the success or
 */
function response($data, $status = 200)
{
    http_response_code($status);
    header("Content-Type: application/json");
    echo json_encode($data);
    exit;
}

function getBody()
{
    return json_decode(file_get_contents("php://input"), true);
}

function readTasks()
{
    if (!file_exists("tasks.json")) return [];
    return json_decode(file_get_contents("tasks.json"), true);
}

function writeTasks($tasks)
{
    file_put_contents("tasks.json", json_encode($tasks, JSON_PRETTY_PRINT));
}

function getId()
{
    $id = $_GET["id"] ?? null;

    if (!$id) {
        response([
            "error" => true,
            "message" => "ID requis"
        ], 404);
    }

    return $id;
}
