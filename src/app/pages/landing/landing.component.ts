import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslateDirective } from '@wawjs/ngx-translate';

@Component({
	imports: [TranslateDirective],
	templateUrl: './landing.component.html',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LandingComponent {
	protected readonly highlights = [
		{
			icon: 'sports_volleyball',
			title: 'Official rules',
			text: 'Learn team structure, touches, serving, rotation, scoring, fouls, and referee signals.',
		},
		{
			icon: 'map',
			title: 'Interactive court',
			text: 'Explore attack lines, service zones, net position, front row, and back row areas.',
		},
		{
			icon: 'quiz',
			title: 'Rule quiz',
			text: 'Practice match situations with instant feedback and a restartable score flow.',
		},
	];
}
