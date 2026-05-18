import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslateDirective } from '@wawjs/ngx-translate';

interface FeatureCard {
	icon: string;
	title: string;
	text: string;
}

interface TrainingCard {
	value: string;
	label: string;
	detail: string;
}

interface PlayerCard {
	name: string;
	role: string;
	accent: string;
}

interface PricingPlan {
	name: string;
	price: string;
	text: string;
	features: string[];
	highlight?: boolean;
}

interface FaqItem {
	question: string;
	answer: string;
}

@Component({
	imports: [TranslateDirective],
	templateUrl: './landing.component.html',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LandingComponent {
	protected readonly features: FeatureCard[] = [
		{
			icon: 'sports_volleyball',
			title: 'Правила волейболу',
			text: 'Зрозумілі пояснення, позиції, ротації, жести суддів і базові ситуації у грі.',
		},
		{
			icon: 'smart_display',
			title: 'Відеотренування',
			text: 'Короткі практичні заняття для подачі, прийому, блоку, атаки та захисту.',
		},
		{
			icon: 'account_tree',
			title: 'Тактики та стратегії',
			text: 'Схеми гри, ролі на майданчику та командні патерни для різного рівня.',
		},
		{
			icon: 'menu_book',
			title: 'Глосарій термінів',
			text: 'Швидкий словник волейбольних понять з прикладами та контекстом.',
		},
		{
			icon: 'event_available',
			title: 'Плани тренувань',
			text: 'Готові програми на тиждень або місяць з фокусом на конкретні навички.',
		},
		{
			icon: 'psychology',
			title: 'AI тренер',
			text: 'Персональні підказки, аналіз прогресу та рекомендації наступного кроку.',
		},
		{
			icon: 'emoji_events',
			title: 'Відомі гравці',
			text: 'Профілі топових спортсменів, їхні сильні сторони та стиль гри.',
		},
		{
			icon: 'groups',
			title: 'Командні режими',
			text: 'Спільні челенджі, командні цілі та прогрес для тренерів і гравців.',
		},
	];

	protected readonly trainingStats: TrainingCard[] = [
		{ value: '21', label: 'день streak', detail: 'Стабільний темп без перевантаження' },
		{ value: '84%', label: 'техніка', detail: 'Прийом і передача стали точнішими' },
		{ value: '38', label: 'занять', detail: 'Відео, тести й польові вправи' },
	];

	protected readonly benefits = [
		'Координація',
		'Реакція',
		'Витривалість',
		'Сила',
		'Командна робота',
	];

	protected readonly players: PlayerCard[] = [
		{ name: 'Wilfredo León', role: 'Потужна подача та атака', accent: 'Cuba / Poland' },
		{ name: 'Yuji Nishida', role: 'Вибуховий темп і стрибок', accent: 'Japan' },
		{ name: "Earvin N'Gapeth", role: 'Креативність і контроль м’яча', accent: 'France' },
		{ name: 'Poland National Team', role: 'Системна командна гра', accent: 'National Team' },
		{ name: 'Brazil National Team', role: 'Швидкий напад і традиція чемпіонів', accent: 'National Team' },
	];

	protected readonly screens = ['Home', 'Training', 'Rules', 'Profile', 'Glossary'];

	protected readonly testimonials = [
		{
			name: 'Марія, ліберо',
			text: 'VolleyStart допоміг мені нарешті зрозуміти ротацію і тренувати прийом щодня по 15 хвилин.',
		},
		{
			name: 'Олег, тренер U16',
			text: 'Плани тренувань зручно давати команді між заняттями. Видно, хто тримає темп.',
		},
		{
			name: 'Данило, початківець',
			text: 'Тут немає зайвого шуму: відкрив вправу, зробив, побачив прогрес. Дуже мотивує.',
		},
	];

	protected readonly pricing: PricingPlan[] = [
		{
			name: 'Free',
			price: '0 грн',
			text: 'Для старту та базового навчання.',
			features: ['Правила й глосарій', '5 тренувань на тиждень', 'Базова статистика'],
		},
		{
			name: 'Premium',
			price: '149 грн/міс',
			text: 'Для гравців, які хочуть рости швидше.',
			features: ['Повна бібліотека відео', 'AI рекомендації', 'Streak і персональні цілі'],
			highlight: true,
		},
		{
			name: 'Coach Plan',
			price: '499 грн/міс',
			text: 'Для тренерів, секцій і команд.',
			features: ['Командні режими', 'Прогрес гравців', 'Плани для груп'],
		},
	];

	protected readonly faqs: FaqItem[] = [
		{
			question: 'Чи підійде застосунок новачкам?',
			answer: 'Так. Контент починається з базових правил, техніки та коротких тренувань.',
		},
		{
			question: 'Чи можна тренуватися без команди?',
			answer: 'Так. Є індивідуальні вправи для дому, залу й майданчика, а також прогрес-трекінг.',
		},
		{
			question: 'Що робить AI тренер?',
			answer: 'Він аналізує цілі, виконані заняття й підказує наступні вправи для розвитку.',
		},
		{
			question: 'Чи є командний режим?',
			answer: 'Так. Coach Plan додає командні цілі, прогрес гравців і спільні челенджі.',
		},
	];
}
