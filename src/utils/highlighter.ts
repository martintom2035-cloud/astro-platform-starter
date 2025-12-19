import { createHighlighter } from 'shiki';

export const highlighterPromise = createHighlighter({
    langs: ['jsx', 'js', 'typescript'],
    themes: ['min-dark']
});
