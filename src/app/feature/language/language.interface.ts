import type { Language } from '@wawjs/ngx-translate';

export interface AppLanguage extends Language {
	nativeName: string;
	flagSrc: string;
	htmlLang: string;
	population: number;
}

