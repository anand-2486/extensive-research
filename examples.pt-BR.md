# Dois exemplos de entrega

*Read in [English](examples.md).*

Os recortes abaixo ilustram a leitura de um resultado. Foram preparados a partir das referências citadas e representam apenas parte dos arquivos de uma execução.

## Relatório sobre interoperabilidade JSON

**Briefing.** Responder para quem implementa uma API: qual codificação usar quando sistemas independentes trocam documentos JSON? Esforço rápido, fonte normativa, saída em português.

**Trecho de relatorio.md.** Para a troca de JSON entre sistemas fora de um ecossistema fechado, a RFC 8259 exige UTF-8. O emissor deve enviar o texto sem a marca de ordem de bytes (BOM). O receptor pode ignorar uma BOM recebida para melhorar a interoperabilidade. [RFC 8259, seção 8.1](https://www.rfc-editor.org/rfc/rfc8259.html#section-8.1)

**Limite.** A norma resolve a pergunta sobre conformidade. Para saber se uma biblioteca específica aceita mensagens com BOM, vale uma rodada focada na documentação ou em testes daquela implementação.

## Censo de módulos do Python 3.11

**Briefing.** Inventariar os módulos da biblioteca padrão destinados a ler documentos JSON ou TOML. Uma linha por módulo. Registrar o formato, a leitura, a escrita e a fonte oficial.

| Módulo | Formato | Leitura | Escrita | Fonte |
|---|---|---|---|---|
| json | JSON | Sim | Sim | [Documentação do Python 3.11](https://docs.python.org/3.11/library/json.html) |
| tomllib | TOML | Sim | Não | [Documentação do Python 3.11](https://docs.python.org/3.11/library/tomllib.html) |

Para manipular os resultados, abra `linhas.csv` em uma planilha ou leia `linhas.json` para obter os vereditos e as fontes de cada entidade. Se o escopo passar a cobrir pacotes de terceiros, registre a mudança no briefing antes da busca adicional.
