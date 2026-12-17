export const meta = {
  name: 'dr-experts',
  description: 'Build a cross-referenced map of experts in the requested languages.',
  phases: [{ title: 'Discover' }, { title: 'Curate' }],
}

const { dir, skill_dir, idiomas, modelos = {} } = args
const schema = {
  type: 'object',
  properties: { arquivo: { type: 'string' }, n: { type: 'integer' }, nota: { type: 'string' } },
  required: ['arquivo', 'n', 'nota'],
}
const instructions = `Read ${dir}/briefing.md, ${skill_dir}/papeis/_formato.md and ${skill_dir}/papeis/mapa-experts.md.
Use the output language from the briefing. Return arquivo (path), n (number of names) and nota (coverage or failure).`
phase('Discover')
const results = await pipeline(idiomas.map((language, index) => ({ language, index })), ({ language, index }) =>
  agent(`${instructions}
Run the levantar (discover) step in ${language}. Write ${dir}/experts-candidatos-${index}.json.`,
    { label: `discover:${language}`, schema, ...(modelos.busca && { model: modelos.busca }) }))
const files = results.filter(Boolean).map(item => item.arquivo)
const falhas = results.length - files.length
if (!files.length) return { erro: 'Expert discovery returned no files.', falhas }

phase('Curate')
const curated = await agent(`${instructions}
Run the curar (curate) step using these files and the names suggested in the brief.
Inputs: ${files.join(', ')}
Write ${dir}/experts.json.`,
  { label: 'curate', schema, ...(modelos.julgamento && { model: modelos.julgamento }) })
return curated ? { experts: curated.n, arquivo: curated.arquivo, nota: curated.nota, falhas }
  : { erro: 'Expert curation failed.', falhas: falhas + 1 }
