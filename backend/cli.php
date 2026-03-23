<?php

// ISSO É TUDO TERMINAL!!!


// if(count($alunos) > 0) {
//     echo "Bem vindo(a)!\n Já existem " . count($alunos) . " aluno(s) cadastrado(s):\n";

//     foreach ($alunos as $aluno) {
//         echo "- " . $aluno["nome"] .
//         " (" . number_format($aluno["media"], 2) . ")\n";
//     }

//     echo "\n";
// }

// do{

//     $nome = readline("Digite o nome do(a) aluno(a):");
//     $quantidade = (int) readline("Quantas notas deseja inserir? ");
    
//     if($quantidade <= 0){
//         echo "Quantidade inválida. Digite um número maior que 0.\n";
//         continue;
//     }
    
//     $notas = lerNotas($quantidade);
//     $media = calcularMedia($notas);
    
//     mostrarResultado($nome, $notas, $media);

//     $alunos[] = [
//         "nome" => $nome,
//         "media" => $media
//     ];

//     $continuar = readline("Deseja cadastrar outro aluno? (s/n): ");
// } while (strtolower($continuar) === "s");

// mostrarRelatorioFinal($alunos);
