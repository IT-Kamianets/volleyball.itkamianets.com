import { Routes } from '@angular/router';

export const routes: Routes = [
	{
		path: '',
		data: {
			meta: {
				title: 'VolleyStart Volleyball Learning App',
				titleSuffix: ' | VolleyStart',
				description:
					'VolleyStart helps players learn volleyball rules, scoring, positions, court fundamentals, tutorials, and quiz practice in a modern sports learning experience.',
			},
		},
		loadComponent: () =>
			import('./pages/landing/landing.component').then((m) => m.LandingComponent),
	},
	{
		path: 'rules',
		data: {
			meta: {
				title: 'Volleyball Rules Made Simple',
				titleSuffix: ' | VolleyStart',
				description:
					'Learn volleyball rules, scoring, player positions, court layout, referee signals, common fouls, beach volleyball rules, and quiz practice with VolleyStart.',
			},
		},
		loadComponent: () => import('./pages/rules/rules.component').then((m) => m.RulesComponent),
	},
	{
		path: '**',
		redirectTo: '',
	},
];
