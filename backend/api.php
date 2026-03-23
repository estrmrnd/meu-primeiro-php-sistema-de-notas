<?php
require_once __DIR__ . "/src/storage.php";
require_once __DIR__ . "/src/functions.php";

// Permissões CORS
header("Access-Control-Allow-Origin: *"); // ou coloque localhost:5173 para maior segurança
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') exit(0);

header('Content-Type: application/json');

$method = $_SERVER['REQUEST_METHOD'];
$alunos = carregarAlunos();

switch($method) {

    // LISTAR ALUNOS
    case 'GET':
        echo json_encode($alunos);
        break;

    // ADICIONAR ALUNO
    case 'POST':
        $data = json_decode(file_get_contents("php://input"), true);
        $nome = $data['nome'] ?? '';
        $notas = $data['notas'] ?? [];

        if (!$nome || !is_array($notas)) {
            http_response_code(400);
            echo json_encode(['error' => 'Nome ou notas inválidos']);
            exit;
        }

        $alunos[] = [
            'id' => gerarId($alunos),
            'nome' => $nome,
            'notas' => $notas,
            'media' => calcularMedia($notas)
        ];

        salvarAlunos($alunos);
        echo json_encode($alunos);
        break;

    // EDITAR ALUNO
    case 'PUT':
        $data = json_decode(file_get_contents("php://input"), true);
        $id = $data['id'] ?? null;
        $nome = $data['nome'] ?? null;
        $notas = $data['notas'] ?? null;

        if (!$id) {
            http_response_code(400);
            echo json_encode(['error' => 'ID obrigatório']);
            exit;
        }

        foreach ($alunos as &$aluno) {
            if ($aluno['id'] == $id) {
                if ($nome !== null) $aluno['nome'] = $nome;
                if (is_array($notas)) {
                    $aluno['notas'] = $notas;
                    $aluno['media'] = calcularMedia($notas);
                }
                break;
            }
        }

        salvarAlunos($alunos);
        echo json_encode($alunos);
        break;

    // DELETAR ALUNO
    case 'DELETE':
        $data = json_decode(file_get_contents("php://input"), true);
        $id = $data['id'] ?? null;

        if (!$id) {
            http_response_code(400);
            echo json_encode(['error' => 'ID obrigatório']);
            exit;
        }

        $alunos = array_filter($alunos, fn($a) => $a['id'] != $id);
        $alunos = array_values($alunos); // reindexa array

        salvarAlunos($alunos);
        echo json_encode($alunos);
        break;

    default:
        http_response_code(405);
        echo json_encode(['error' => 'Método não permitido']);
}