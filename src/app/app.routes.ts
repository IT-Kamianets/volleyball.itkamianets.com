import { Routes } from '@angular/router';

export const routes: Routes = [
	{
		path: '',
		data: {
			meta: {
				title: 'VolleyStart — навчайся волейболу легко та сучасно',
				titleSuffix: '',
				description:
					'VolleyStart об’єднує правила волейболу, відеотренування, тактики, AI тренера, прогрес, streak system і командні режими в одному мобільному застосунку.',
			},
		},
		loadComponent: () =>
			import('./pages/landing/landing.component').then((m) => m.LandingComponent),
	},
	{
		path: '**',
		redirectTo: '',
	},
];
