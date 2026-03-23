<?php

function calcularEstatisticas($alunos){

    if (count($alunos) === 0) {
        return [
            "mediaGeral" => 0,
            "maior" => 0,
            "menor" => 0,
            "melhorAluno" => ""
        ];
    }

    $soma = 0;
    $maior = $alunos[0]["media"];
    $menor = $alunos[0]["media"];
    $melhorAluno = $alunos[0]["nome"];


    foreach ($alunos as $aluno) {
        $media = $aluno["media"];

        $soma += $media;

        if($media > $maior){
            $maior = $media;
            $melhorAluno = $aluno["nome"];
        }

        if($media < $menor){
            $menor = $media;
        }
   
    }
        $mediaGeral = $soma / count($alunos);

        return [
            "mediaGeral" => $mediaGeral,
            "maior" => $maior,
            "menor" => $menor,
            "melhorAluno" => $melhorAluno
        ];
}
    
function lerNotas($quantidade){
    
    $notas = [];
    
    for ($i = 1; $i <= $quantidade; $i++) {
        $valida = false;
            while(!$valida) {
                $entrada = readline("Digite a nota $i (0 a 10): ");
                $entrada = str_replace("," , ".", $entrada);
        
                if(!is_numeric($entrada)){
                    echo "Digite um número válido!\n";
                    continue;
                }
        
                $nota = (float) $entrada;
        
                if($nota < 0 || $nota > 10) {
                    echo "Nota inválida! Digite um valor entre 0 e 10.\n";
                } else {
                    $valida = true;
                    $notas[] = $nota;
                }
    
            }
    
        }
        return $notas;       
    
    }
    
function calcularMedia($notas) {
    $notas = array_map('floatval', $notas);
    return count($notas) ? array_sum($notas) / count($notas) : 0;
}

// Gera ID único incremental
function gerarId($alunos) {
    $ids = array_column($alunos, 'id');
    return $ids ? max($ids) + 1 : 1;
}
    
function mostrarResultado($nome, $notas, $media) {
    echo "\nAluno(a): $nome\n";
    echo "Notas: " . implode(", ", $notas) . "\n";
    echo "Média: " . number_format($media, 2) . "\n";

    if ($media >= 9) {
        echo "Status: Aprovado com excelência! :D\n";
    } elseif ($media >= 7) {
        echo "Status: Aprovado(a) :)\n";
    } elseif ($media >= 5) {
        echo "Status: Recuperação :'(\n";
    } else {
        echo "Status: Reprovado(a) :(\n";
    }
}

function mostrarRelatorioFinal($alunos) {
    echo "\n===== RELATÓRIO FINAL =====\n";

    foreach ($alunos as $aluno) {
        echo "Aluno(a): " . $aluno["nome"] .
             " | Média: " . number_format($aluno["media"], 2) . "\n";
    }

    $estatisticas = calcularEstatisticas($alunos);
        echo "\n===== ESTATÍSTICAS =====\n";
        echo "Média da turma: " . number_format($estatisticas["mediaGeral"], 2) . "\n";
        echo "Maior média: " . number_format($estatisticas["maior"], 2) . "\n";
        echo "Menor média: " . number_format($estatisticas["menor"], 2) . "\n";
        echo "🏆 Melhor aluno: " . $estatisticas["melhorAluno"] . " (" . number_format($estatisticas["maior"], 2) . ")\n"; 
}