import type {AppLocale} from './languages';
import {DEFAULT_LOCALE} from './languages';
import type {MessageTree} from './messages/en';
import {messagesEn} from './messages/en';
import {messagesHi} from './messages/hi';

const catalogs: Record<AppLocale, MessageTree> = {
  en: messagesEn,
  hi: messagesHi,
};

const warned = new Set<string>();

function resolvePath(tree: MessageTree, key: string): string | undefined {
  const parts = key.split('.');
  let node: unknown = tree;
  for (const part of parts) {
    if (node == null || typeof node !== 'object') return undefined;
    node = (node as Record<string, unknown>)[part];
  }
  return typeof node === 'string' ? node : undefined;
}

export function translate(
  locale: AppLocale,
  key: string,
  vars?: Record<string, string | number>,
): string {
  let text =
    resolvePath(catalogs[locale], key) ??
    (locale !== DEFAULT_LOCALE ? resolvePath(catalogs[DEFAULT_LOCALE], key) : undefined);

  if (text === undefined) {
    if (import.meta.env.DEV && !warned.has(key)) {
      warned.add(key);
      console.warn(`[i18n] Missing translation key: ${key} (locale: ${locale})`);
    }
    return key;
  }

  if (vars) {
    for (const [k, v] of Object.entries(vars)) {
      text = text.replaceAll(`{{${k}}}`, String(v));
    }
  }
  return text;
}