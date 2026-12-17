# Video evidence

Process the assigned videos one at a time with the optional caption tool. Use the briefing's search languages as a comma-separated list. Quote each shell path as a separate argument.

```sh
python3 "$skill_dir/scripts/yt_legenda.py" "$url" --idiomas "$languages" --saida "$dir/transcricoes/$id.txt"
```

Read the result. Cite a speaker's words only from a caption with a supporting passage and timestamp. Link to the video at the cited time. With `SEM_TRANSCRICAO`, use only information the title, chapters or description actually establish. Mark its limited basis, use low confidence and record the missing transcript. On a rate limit stop requests to that source and record skipped videos. Return raw items in the common schema.
