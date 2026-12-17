export const meta = {
  name: 'dr-sintese',
  description: 'Independently verify findings, challenge them, assess gaps and write the deliverables.',
  phases: [{ title: 'Verify' }, { title: 'Challenge' }, { title: 'Coverage' }, { title: 'Write' }],
}

const { dir, skill_dir, rodada, modo, etapas, lotes = [], modelos = {} } = args
const judgment = modelos.julgamento ? { model: modelos.julgamento } : {}
const result = {}
const string = { type: 'string' }
const count = { type: 'integer' }
const object = properties => ({ type: 'object', properties, required: Object.keys(properties) })
const header = role => `Read ${skill_dir}/papeis/_formato.md, ${skill_dir}/papeis/${role}.md and ${dir}/briefing.md.
Skill directory: ${skill_dir}. Run directory: ${dir}. Mode: ${modo}. Round: ${rodada}.`
if (etapas.includes('verificar')) {
  if (!lotes.length) return { erro: 'Empty verification plan. Omit verificar and adversarial when the round has no new batches.' }
  phase('Verify')
  const batches = lotes.map((ids, index) => ({ ids, index }))
  const verified = await pipeline(batches, ({ ids, index }) => agent(`${header('verificador')}
Open the primary sources independently. Verify exactly these IDs from candidatos.json: ${ids.join(', ')}.
Write ${dir}/verificacao/r${rodada}-lote-${index}.json. Return path, status counts and a short note.`,
    { label: `verify:${index}`, schema: object({ arquivo: string, confirmadas: count, plausiveis: count, refutadas: count, nao_verificadas: count, nota: string }),
      ...(modelos.verificacao && { model: modelos.verificacao }) }))
  const ok = verified.filter(Boolean)
  result.verificacao = {
    lotes: batches.length, lotes_ok: ok.length,
    confirmadas: ok.reduce((total, v) => total + v.confirmadas, 0),
    plausiveis: ok.reduce((total, v) => total + v.plausiveis, 0),
    refutadas: ok.reduce((total, v) => total + v.refutadas, 0),
    nao_verificadas: ok.reduce((total, v) => total + v.nao_verificadas, 0),
  }
  if (ok.length < batches.length) return { ...result, erro: 'Incomplete verification batches.' }
}
if (etapas.includes('adversarial') && lotes.length) {
  phase('Challenge')
  const n = Math.min(Math.max(1, args.n_adversarios || 1), lotes.length)
  const slices = Array.from({ length: n }, (_, index) => ({
    index, ids: lotes.filter((_, i) => i % n === index).flat(),
  }))
  const challenged = await pipeline(slices, ({ ids, index }) => agent(`${header('adversarial')}
Read current verifier findings. Seek counterevidence for ${ids.join(', ')}.
Write ${dir}/verificacao/adv-r${rodada}-${index}.json. Return path, counts and a short note.`,
    { label: `challenge:${index}`, schema: object({ arquivo: string, rebaixados: count, faltando: count, nota: string }), ...judgment }))
  const ok = challenged.filter(Boolean)
  result.adversarial = { agentes: n, ok: ok.length }
  if (ok.length < n) return { ...result, erro: 'Incomplete challenge batches.' }
}
if (etapas.includes('critico')) {
  phase('Coverage')
  result.critico = await agent(`${header('critico')}
Assess the coverage against the brief. Write ${dir}/lacunas-r${rodada}.json and return the summary.`,
    { label: 'coverage', schema: object({ arquivo: string, saturado: { type: 'boolean' }, comentario: string,
      lacunas: { type: 'array', items: object({ familia: { type: 'string', enum: ['academica', 'web', 'experts'] }, descricao: string }) } }), ...judgment })
  if (!result.critico) return { ...result, erro: 'Coverage review failed.' }
}
if (etapas.includes('escrever')) {
  phase('Write')
  result.escrita = await agent(`${header('sintetizador')}
Apply the verdicts and write the deliverables. Return the report path, final item count and a three-sentence answer.`,
    { label: 'write', schema: object({ relatorio: string, itens_finais: count, resumo: string }), ...judgment })
  if (!result.escrita) return { ...result, erro: 'Final writing failed.' }
}
return result
