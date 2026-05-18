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
			label: 'Basic Rules',
			path: '/#basic-rules',
		},
		{
			label: 'Court Layout',
			path: '/#court-layout',
		},
		{
			label: 'Player Positions',
			path: '/#positions',
		},
		{
			label: 'Quiz',
			path: '/#quiz',
		},
		{
			label: 'Privacy policy',
			path: '/#footer',
		},
	]);
}
