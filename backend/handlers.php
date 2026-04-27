<?php

require_once "functions.php";


/**
 * The function `getTasks` returns a successful response with data obtained from reading tasks.
 */
function getTasks()
{
    response([
        "success" => true,
        "data" => readTasks()
    ]);
}


/**
 * The function `createTask` creates a new task with a unique ID, validates the task title, checks for
 * duplicates, and writes the task to a list of tasks.
 */
function createTask()
{
    $data = getBody();
    $title = trim($data["title"] ?? "");

    if ($title === "") {
        response([
            "success" => false,
            "message" => "Le titre est obligatoire"
        ], 400);
    }

    if (strlen($title) < 3) {
        response([
            "success" => false,
            "message" => "Minimum 3 caractères"
        ], 400);
    }

    $tasks = readTasks();

    // anti-doublon
    foreach ($tasks as $t) {
        if (strtolower($t["title"]) === strtolower($title)) {
            response([
                "success" => false,
                "message" => "Tâche déjà existante"
            ], 400);
        }
    }

    // ID plus safe
    $ids = array_column($tasks, "id");
    $newId = empty($ids) ? 1 : max($ids) + 1;

    $newTask = [
        "id" => $newId,
        "title" => $title,
        "status" => false
    ];

    $tasks[] = $newTask;

    writeTasks($tasks);

    response([
        "success" => true,
        "data" => $newTask
    ], 201);
}

/**
 * The function `updateTask` in PHP updates a task's title and status based on provided data and
 * returns a success message or an error if the task is not found.
 */
function updateTask()
{
    $id = getId();
    $data = getBody();

    $tasks = readTasks();
    $found = false;

    foreach ($tasks as &$task) {
        if ($task["id"] == $id) {

            if (isset($data["title"])) {
                $task["title"] = trim($data["title"]);
            }

            if (isset($data["status"])) {
                $task["status"] = (bool)$data["status"];
            }

            $found = true;
            break;
        }
    }

    if (!$found) {
        response([
            "success" => false,
            "message" => "Tâche introuvable"
        ], 404);
    }

    writeTasks($tasks);

    response([
        "success" => true,
        "data" => $task
    ]);
}

/**
 * The function `deleteTask` deletes a task from a list of tasks based on its ID and returns a success
 * message if the task is deleted successfully.
 */
function deleteTask()
{
    $id = getId();

    $tasks = readTasks();
    $initial = count($tasks);

    $tasks = array_filter($tasks, fn($t) => $t["id"] != $id);

    if (count($tasks) === $initial) {
        response([
            "success" => false,
            "message" => "Tâche introuvable"
        ], 404);
    }

    writeTasks(array_values($tasks));

    response([
        "success" => true,
        "message" => "Tâche supprimée"
    ]);
}