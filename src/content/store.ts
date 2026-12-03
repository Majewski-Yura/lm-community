import defaults from './content.json';
import { withBase } from '../lib/base';
import { typographDeep } from '../lib/typograph';

/** Запись блога: итоги мероприятий, отчёты за месяц, новости сообщества. */
export interface BlogPost {
  /** Адрес записи: /blog/<slug>. Латиница, цифры и дефисы. */
  slug: string;
  title: string;
  /** Дата в формате ГГГГ-ММ-ДД. */
  date: string;
  cover: string;
  excerpt: string;
  /** Текст записи: абзацы через пустую строку, «## Подзаголовок», фото — строкой ![подпись](/uploads/…). */
  body: string;
  /** Черновик не показывается на сайте. */
  published: boolean;
}

type Defaults = typeof defaults;

type SiteContent = Omit<Defaults, 'blog'> & { blog: Omit<Defaults['blog'], 'posts'> & { posts: BlogPost[] } };

/** Содержимое сайта с неразрывными пробелами в текстах. */
export const C: SiteContent = typographDeep(defaults);

/** Путь к картинке с учётом подпапки сайта. */
export const img = (path?: string): string | undefined => (path ? withBase(path) : undefined);
