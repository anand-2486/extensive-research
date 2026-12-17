# Extensive Research

Pesquisa profunda com múltiplos agentes e verificação independente, empacotada como [Agent Skill](https://agentskills.io) para Claude Code, OpenAI Codex, OpenCode e qualquer harness com acesso a arquivos.

*Read in [English](README.md).*

Use a skill para responder uma pergunta com evidências (modo **relatório**) ou montar um censo de entidades (modo **censo**). Um agente busca, outro abre as fontes e verifica os achados, e uma revisão adversarial procura contraevidências. O relatório indica o que foi confirmado, onde as fontes divergem e quais lacunas ficaram abertas. Você pode retomar a pesquisa em outra sessão.

> **Custo.** Cada execução dispara muitas chamadas de agentes: cerca de 10 no esforço rápido, 25–40 no padrão e possivelmente mais de 100 no exaustivo. O agente mostra a estimativa no briefing e espera sua confirmação antes de buscar.

## Instalar

### Claude Code (plugin)

```text
/plugin marketplace add gsouza0/extensive-research
/plugin install extensive-research@gsouza0
```

Instalada como plugin, a skill é chamada como `/extensive-research:extensive-research`. Sem chave SSH no GitHub, defina `CLAUDE_CODE_PLUGIN_PREFER_HTTPS=1` antes de adicionar o marketplace.

### Claude Code, Codex e OpenCode (link para um clone)

```sh
git clone https://github.com/gsouza0/extensive-research.git
cd extensive-research
mkdir -p "$HOME/.agents/skills" "$HOME/.claude/skills"
ln -s "$PWD/skills/extensive-research" "$HOME/.agents/skills/extensive-research"
ln -s "$PWD/skills/extensive-research" "$HOME/.claude/skills/extensive-research"
```

O Codex e o OpenCode leem `~/.agents/skills`; o Claude Code e o OpenCode leem `~/.claude/skills`. Mantenha o clone no lugar e atualize com `git pull --ff-only`. Abra uma nova sessão após instalar.

### Sem git

Baixe o ZIP da release e copie a pasta `skills/extensive-research` inteira para `~/.agents/skills/` ou `~/.claude/skills/` (no Windows, `%USERPROFILE%\.agents\skills\` ou `%USERPROFILE%\.claude\skills\`), incluindo `scripts/` e `fluxos/`.

## Primeiro uso

| Cliente | Como abrir a ajuda no chat |
|---|---|
| Claude Code (link) | `/extensive-research ajuda` |
| Claude Code (plugin) | `/extensive-research:extensive-research ajuda` |
| Codex | `$extensive-research ajuda` |
| OpenCode | `Carregue a skill extensive-research e mostre a ajuda.` |
| Outro harness com acesso a arquivos | `Leia skills/extensive-research/SKILL.md e mostre a ajuda.` |

A ajuda funciona antes de qualquer busca. Para experimentar os dois modos:

- **Relatório.** “Use extensive-research em modo relatório, esforço rápido. Como a RFC 8259 orienta a codificação de JSON entre sistemas?”
- **Censo.** “Use extensive-research em modo censo. Catalogue os módulos da biblioteca padrão do Python 3.11 que leem JSON ou TOML. Inclua formato, leitura, escrita e documentação oficial.”
- **Retomada.** “Use extensive-research continuar research/formatos-python.” O agente lê os arquivos, informa onde parou e propõe a continuação.

| Esforço | Quando escolher | Estimativa por execução |
|---|---|---|
| Rápido | Pergunta delimitada ou primeiro teste | Uma rodada, cerca de 10 chamadas de agentes |
| Padrão | Incluir especialistas e investigar lacunas relevantes | Até duas rodadas, cerca de 25–40 chamadas |
| Exaustivo | Cobertura ampla, vários ângulos e buscas separadas por idioma | Até quatro rodadas, pode passar de 100 chamadas |

Antes de começar, o agente propõe um briefing. Você ajusta pergunta ou universo do censo, critérios, colunas, fontes, idiomas, janela de tempo, limites de execução e pasta de saída. Os limites e as estimativas completas estão no [guia do briefing](skills/extensive-research/references/briefing.md).

## Resultados e requisitos

Em `research/<tema>/`, abra `relatorio.md` para a resposta, `fontes.md` para as referências e `canais.md` para a cobertura. O modo relatório entrega também `claims.json`. O censo entrega `linhas.csv` e `linhas.json`. A pasta contém o briefing, os arquivos de rodada e os vereditos necessários à retomada. [Exemplos de leitura das saídas](examples.pt-BR.md)

**Execução real (em inglês):** [prática espaçada para vocabulário de língua estrangeira](examples/spaced-practice-vocabulary/relatorio.md), um relatório de esforço rápido com 37 afirmações candidatas, verificação independente em 2 lotes e 1 revisão adversarial: 26 confirmadas e 10 plausíveis no relatório final. A [pasta](examples/spaced-practice-vocabulary) traz todos os arquivos intermediários.

O conteúdo para o usuário sai no idioma escolhido no briefing. Nomes internos de arquivos, pastas e chaves JSON ficam em português em qualquer idioma; o [README em inglês](README.md#outputs) traz um glossário deles.

Requisitos: Python 3.10 ou mais recente (só biblioteca padrão) e um cliente que leia as fontes autorizadas, grave na pasta de saída e execute Python. A verificação independente usa um segundo contexto; se o cliente só oferecer um, a skill apresenta essa limitação antes de prosseguir. O [`yt-dlp`](https://github.com/yt-dlp/yt-dlp) é opcional, para legendas de vídeos na família de especialistas. Vídeo vem **desligado por padrão**; ligue no briefing só onde os termos da plataforma permitirem baixar legendas. Os `fluxos/*.js` são para a ferramenta Workflow do Claude Code; outros harnesses seguem os [adaptadores](skills/extensive-research/adaptadores).

## Uso responsável

Você escolhe modelos, provedores e fontes de cada execução e responde pelo respeito aos termos de uso dos sites e serviços que os agentes leem. A verificação reduz erros, mas não os elimina: confira as fontes citadas antes de se apoiar numa conclusão.

## Contribuir e segurança

Veja [CONTRIBUTING.md](CONTRIBUTING.md) e [SECURITY.md](SECURITY.md).

## Licença

Copyright 2026 gsouza0 e contribuidores. Licenciado sob a [Apache License 2.0](LICENSE).
