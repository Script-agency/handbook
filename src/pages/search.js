import React, {useEffect, useMemo, useState} from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './search.module.css';

function makeExcerpt(content, query) {
  const normalized = content || '';
  const firstTerm = query.toLocaleLowerCase('ru').split(/\s+/).find(Boolean);
  const index = firstTerm ? normalized.toLocaleLowerCase('ru').indexOf(firstTerm) : -1;
  if (index < 0) return normalized.slice(0, 190) + (normalized.length > 190 ? '…' : '');
  const start = Math.max(0, index - 65);
  const end = Math.min(normalized.length, index + 145);
  return `${start > 0 ? '…' : ''}${normalized.slice(start, end)}${end < normalized.length ? '…' : ''}`;
}

export default function SearchPage() {
  const indexUrl = useBaseUrl('search-index.json');
  const [query, setQuery] = useState('');
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;
    fetch(indexUrl)
      .then((response) => {
        if (!response.ok) throw new Error('Search index unavailable');
        return response.json();
      })
      .then((items) => { if (active) setDocuments(items); })
      .catch(() => { if (active) setError(true); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [indexUrl]);

  const results = useMemo(() => {
    const terms = query.trim().toLocaleLowerCase('ru').split(/\s+/).filter(Boolean);
    if (!terms.length) return [];
    return documents
      .map((document) => {
        const title = document.title.toLocaleLowerCase('ru');
        const content = document.content.toLocaleLowerCase('ru');
        const score = terms.reduce((total, term) => total + (title.includes(term) ? 8 : 0) + (content.includes(term) ? 1 : 0), 0);
        return {...document, score};
      })
      .filter((document) => document.score > 0)
      .sort((a, b) => b.score - a.score || a.title.localeCompare(b.title, 'ru'))
      .slice(0, 30);
  }, [documents, query]);

  return (
    <Layout title="Поиск" description="Поиск по документам Script Agency Handbook.">
      <main className={styles.searchPage}>
        <div className="container">
          <div className={styles.heading}>
            <div className={styles.kicker}>SCRIPT AGENCY / HANDBOOK</div>
            <h1>Найти документ<span>.</span></h1>
            <p>Поиск по инженерным стандартам, процессам, политикам и шаблонам.</p>
          </div>
          <div className={styles.searchBox}>
            <span aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 16 16"><path fill="currentColor" fill-rule="evenodd" d="M11.5 7a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0m-.82 4.74a6 6 0 1 1 1.06-1.06l2.79 2.79a.75.75 0 1 1-1.06 1.06z" clip-rule="evenodd"/></svg></span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Например: тестирование, AI, онбординг…"
              aria-label="Поиск по handbook"
              autoFocus
            />
            {query && <button type="button" onClick={() => setQuery('')} aria-label="Очистить поиск">×</button>}
          </div>
          <div className={styles.resultMeta}>
            {loading ? 'Загружаем индекс…' : error ? 'Поисковый индекс пока недоступен.' : query.trim() ? `Найдено документов: ${results.length}` : `В индексе ${documents.length} документов`}
          </div>
          {error ? (
            <div className={styles.emptyState}>Не удалось загрузить поисковый индекс. Обновите страницу или откройте разделы через меню документации.</div>
          ) : !query.trim() ? (
            <div className={styles.hintState}>Введите название темы, процесса или технологии. Поиск учитывает содержимое всех документов.</div>
          ) : results.length ? (
            <div className={styles.results}>
              {results.map((result) => (
                <Link to={result.route} className={styles.result} key={result.route}>
                  <div className={styles.resultTop}><span>ДОКУМЕНТ</span><span><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 16 16"><path fill="currentColor" fill-rule="evenodd" d="M10 1.5A.75.75 0 0 0 10 3h1.94L6.97 7.97a.75.75 0 0 0 1.06 1.06L13 4.06V6a.75.75 0 0 0 1.5 0V2.25a.75.75 0 0 0-.75-.75zM7.5 3.25a.75.75 0 0 0-.75-.75H4.5a3 3 0 0 0-3 3v6a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3V9.25a.75.75 0 0 0-1.5 0v2.25a1.5 1.5 0 0 1-1.5 1.5h-6A1.5 1.5 0 0 1 3 11.5v-6A1.5 1.5 0 0 1 4.5 4h2.25a.75.75 0 0 0 .75-.75" clip-rule="evenodd"/></svg></span></div>
                  <h2>{result.title}</h2>
                  <p>{makeExcerpt(result.content, query)}</p>
                </Link>
              ))}
            </div>
          ) : !loading ? (
            <div className={styles.emptyState}>По запросу «{query}» ничего не найдено. Попробуйте изменить формулировку.</div>
          ) : null}
        </div>
      </main>
    </Layout>
  );
}
