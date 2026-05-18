import { Routes } from '@angular/router';

export const routes: Routes = [
	{
		path: '',
		data: {
			meta: {
				title: 'Volleyball Rules Made Simple',
				titleSuffix: ' | VolleyStart',
				description:
					'Learn volleyball rules, scoring, player positions, court layout, referee signals, common fouls, beach volleyball rules, and quiz practice with VolleyStart.',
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
