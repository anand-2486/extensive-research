export const meta = {
  name: 'dr-familia',
  description: 'Collect evidence from an academic, web or expert source family.',
  phases: [{ title: 'Search' }, { title: 'Captions' }],
}

const { dir, skill_dir, rodada, familia, idiomas, max_videos_por_grupo = 0, modelos = {} } = args
const roles = { academica: 'buscador-academico', web: 'buscador-web', experts: 'buscador-experts' }
if (!Object.keys(roles).includes(familia)) return { erro: 'Unknown source family.' }
const schema = {
  type: 'object',
  properties: { arquivo: { type: 'string' }, n_itens: { type: 'integer' }, nota: { type: 'string' } },
  required: ['arquivo', 'n_itens', 'nota'],
}
const videoSchema = {
  ...schema,
  properties: { ...schema.properties, videos: { type: 'array', items: { type: 'string' } } },
  required: [...schema.required, 'videos'],
}
const prefix = `${dir}/brutos/r${rodada}-${familia}`
const prompt = role => `Use ${skill_dir}/papeis/_formato.md and ${skill_dir}/papeis/${role}.md.
Read ${dir}/briefing.md. Skill directory: ${skill_dir}. Round: ${rodada}.
Return arquivo (requested JSON path), n_itens (count) and nota (coverage, failed channels and missing captions).`
const limit = args.max_itens ? `Limit this report file to its ${args.max_itens} most relevant claims.` : ''
const search = modelos.busca ? { model: modelos.busca } : {}
phase('Search')
let results
let falhas = 0
if (familia === 'experts') {
  const groups = args.grupos_experts.map((names, index) => ({ names, index }))
  const texts = await pipeline(groups, ({ names, index }) => agent(`${prompt(roles.experts)}
Group g${index}: ${names.join(', ')}. Read ${dir}/experts.json. Search languages: ${idiomas.join(', ')}.
Write text evidence to ${prefix}-g${index}.json. ${limit}
Return videos, a list of at most ${max_videos_por_grupo} caption candidates. Return [] if the limit is zero.`,
    { label: `experts:g${index}`, schema: videoSchema, ...search }))
  results = texts.filter(Boolean)
  falhas += groups.length - results.length
  const videos = texts.flatMap((result, index) => result && result.videos.length && max_videos_por_grupo > 0
    ? [{ index, urls: result.videos.slice(0, max_videos_por_grupo) }] : [])
  if (videos.length) {
    phase('Captions')
    const captions = await pipeline(videos, ({ index, urls }) => agent(`${prompt('transcritor')}
Process these video URLs in order: ${urls.join(', ')}. Write ${prefix}-video-g${index}.json. ${limit}`,
      { label: `captions:g${index}`, schema, ...(modelos.extracao && { model: modelos.extracao }) }))
    results.push(...captions.filter(Boolean))
    falhas += captions.filter(item => !item).length
  }
} else {
  const languages = args.dividir_idiomas ? idiomas.map(language => [language]) : [idiomas]
  const tasks = args.angulos.flatMap(angle => languages.map(group => ({ angle, group })))
  results = await pipeline(tasks, ({ angle, group }) => {
    const label = `${angle.id}-${group.join('-').toLowerCase()}`
    return agent(`${prompt(roles[familia])}
Angle ${angle.id}: ${angle.descricao}
Search languages: ${group.join(', ')}. Write ${prefix}-${label}.json. ${limit}`,
      { label: `${familia}:${label}`, schema, ...search })
  })
  falhas = results.filter(item => !item).length
  results = results.filter(Boolean)
}
return { familia, arquivos: results, falhas }
