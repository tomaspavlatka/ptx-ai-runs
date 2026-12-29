# AI runs

The files behind the "AI in daily work" articles on [pavlatka.cz](https://pavlatka.cz). Each article takes one
question about AI tools and answers it with a real run. Here is what you need to repeat it.

| Folder | Question | Article |
|---|---|---|
| `harness/` | Who read my code, the model or the harness? | [Where the model ends and the harness begins](https://pavlatka.cz/posts/2026/20261229-where-the-model-ends-and-the-harness-begins/), 2026-12-29 |

## harness

`harness/repo/` has four small TypeScript files with a permission check. They come from the
[snippets](https://pavlatka.cz/snippets/) on the same site.

You need [Claude Code](https://code.claude.com/docs/en/overview), Git and `jq`. The run uses your own Claude account.

1. Copy the files out of this repository, so that Claude Code sees only them:

   ```sh
   git clone https://github.com/tomaspavlatka/ptx-ai-runs.git
   cp -R ptx-ai-runs/harness harness-run
   cd harness-run/repo
   git init
   git add .
   git commit -m "init"
   ```

2. Run the prompt. It prints nothing until it ends:

   ```sh
   claude -p "Find the permission check in this repo. Is there a case it misses? Do not change any files." \
     --model claude-opus-5-5 \
     --safe-mode \
     --permission-mode manual \
     --output-format stream-json \
     --verbose > ../run.jsonl
   ```

   - `-p` runs one prompt without a chat window, so there is nobody to approve a command.
   - `--model` picks the model from the article. Without it, you get your default one.
   - `--safe-mode` leaves out your own settings, such as `CLAUDE.md`, skills and hooks.
   - `--permission-mode manual` keeps the permission checks on.

3. Show who did what, the model or the harness:

   ```sh
   ../show.sh ../run.jsonl
   ```

The run in the article is from 26 December 2026, with Claude Code 2.1.323 and the model Opus 5.5. It is one run. Yours
can take other steps and give another answer.

A log contains paths from your computer. Look through it before you share it.

## License

[MIT](LICENSE)
