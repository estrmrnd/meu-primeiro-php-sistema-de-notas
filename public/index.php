<?php

require_once __DIR__ . "/../src/storage.php";
require_once __DIR__ . "/../src/functions.php";

$alunos = carregarAlunos();
$estatisticas = calcularEstatisticas($alunos);


if(isset($_GET["delete"])) {
    $index = $_GET["delete"];

    if(isset($alunos[$index])) {
        unset($alunos[$index]);
        $alunos = array_values($alunos);

        salvarAlunos($alunos);

        header("Location: index.php");
        exit;
    }
}

if($_SERVER["REQUEST_METHOD"] == "POST") {
    $nome = $_POST["nome"];
    $notas = $_POST["notas"];

    $notasArray = explode(",", $notas);
    $notasFormatadas = [];

    foreach ($notasArray as $nota) {
        $nota = (float) str_replace(",", ".", trim($nota));
        $notasFormatadas[] = $nota;
    }

    $media = calcularMedia($notasFormatadas);

    $alunos[] = [
        "nome" => $nome,
        "media" => $media
    ];

    salvarAlunos($alunos);
}

?>

<!DOCTYPE html>
<html>
<head>
    <title>Sistema de Notas</title>
</head>
<body>

<h1>Sistema de Notas</h1>

<form method="POST">
    <input type="text" name="nome" placeholder="Nome" required><br><br>

    <input type="text" name="notas" placeholder="Ex: 7,8,9" required><br><br>

    <button type="submit">Salvar</button>
</form>

<hr>

<h2>Alunos cadastrados</h2>

<?php foreach ($alunos as $aluno): ?>
    <p>
        <?= $aluno["nome"] ?> - Média: <?= number_format($aluno["media"], 2) ?>
    </p>
<?php endforeach; ?>

<hr>

<h2>Estatísticas</h2>

<p>Média da turma: <?= number_format($estatisticas["mediaGeral"], 2) ?></p>
<p>Maior média: <?= number_format($estatisticas["maior"], 2) ?></p>
<p>Menor média: <?= number_format($estatisticas["menor"], 2) ?></p>
<p>🏆 Melhor aluno: <?= $estatisticas["melhorAluno"] ?></p>


<?php foreach ($alunos as $index => $aluno): ?>
    <p>
        <?= $aluno["nome"] ?> - Média: <?= number_format($aluno["media"], 2) ?>

        <a href="?delete=<?= $index ?>" 
           onclick="return confirm('Tem certeza que deseja excluir?')">
           ❌ Excluir
        </a>
    </p>
<?php endforeach; ?>

</body>
</html>