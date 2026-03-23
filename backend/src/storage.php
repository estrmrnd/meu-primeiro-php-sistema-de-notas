<?php

define('ALUNOS_FILE', __DIR__ . '/../alunos.json');

function carregarAlunos() {
    if (!file_exists(ALUNOS_FILE)) file_put_contents(ALUNOS_FILE, json_encode([]));
    $json = file_get_contents(ALUNOS_FILE);
    return json_decode($json, true) ?: [];
}

function salvarAlunos($alunos) {
    file_put_contents(ALUNOS_FILE, json_encode($alunos, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));
}