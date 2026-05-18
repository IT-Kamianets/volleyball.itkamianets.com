import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslateDirective } from '@wawjs/ngx-translate';
import { CompanyService } from '../../feature/company/company.service';

interface FooterPageLink {
	label: string;
	path: string;
}

@Component({
	selector: 'app-footer',
	imports: [RouterLink, TranslateDirective],
	templateUrl: './footer.component.html',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FooterComponent {
	private readonly _companyService = inject(CompanyService);

	protected readonly company = this._companyService.company;
	protected readonly currentYear = new Date().getFullYear();
	protected readonly pageLinks = computed<FooterPageLink[]>(() => [
		{
			label: 'Home',
			path: '/',
		},
		{
			label: 'Rules',
			path: '/rules',
		},
		{
			label: 'Basic Rules',
			path: '/rules#basic-rules',
		},
		{
			label: 'Court Layout',
			path: '/rules#court-layout',
		},
		{
			label: 'Player Positions',
			path: '/rules#positions',
		},
		{
			label: 'Quiz',
			path: '/rules#quiz',
		},
		{
			label: 'Privacy policy',
			path: '/#footer',
		},
	]);
}
