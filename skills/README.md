# Скилы

Рабочие скилы Claude для текстов Flow Lab. На сайт не публикуются (исключены в `_config.yml`).

- `tekst-bez-ii/` убирает приметы ИИ из русских текстов Феди: посты, письма, КП. Короткий, самодостаточный, с правилами голоса Феди. Пример «было → стало»: `tekst-bez-ii/primer_itogi_nedeli.md`.
- `humanizer-ru/` полная версия открытого скила humanizer-ru (Ilya Utov, MIT): каталог из 67 паттернов, сканер, режим аудита. Правила Феди дописаны в `edit-log.md`. Откуда и как обновить: `humanizer-ru/UPSTREAM.md`.

Как подключить в Claude Code: скопировать папку в `~/.claude/skills/` (Windows: `C:\Users\<имя>\.claude\skills\`).
