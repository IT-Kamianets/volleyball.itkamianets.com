import { isPlatformBrowser } from '@angular/common';
import {
	ChangeDetectionStrategy,
	Component,
	PLATFORM_ID,
	computed,
	inject,
	signal,
} from '@angular/core';
import { TranslateDirective } from '@wawjs/ngx-translate';

interface NavItem {
	id: string;
	label: string;
}

interface InfoCard {
	icon: string;
	title: string;
	text: string;
	detail?: string;
}

interface PositionCard {
	icon: string;
	title: string;
	role: string;
	skills: string[];
}

interface CourtZone {
	id: string;
	label: string;
	x: number;
	y: number;
	width: number;
	height: number;
}

interface SignalCard {
	icon: string;
	title: string;
	text: string;
}

interface ComparisonRow {
	label: string;
	indoor: string;
	beach: string;
}

interface QuizQuestion {
	question: string;
	options: string[];
	answer: number;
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
	private readonly _platformId = inject(PLATFORM_ID);
	private readonly _isBrowser = isPlatformBrowser(this._platformId);

	protected readonly activeCourtZone = signal('Net');
	protected readonly activeQuizIndex = signal(0);
	protected readonly selectedAnswer = signal<number | null>(null);
	protected readonly score = signal(this._readStoredScore());
	protected readonly quizFinished = signal(false);

	protected readonly quizProgress = computed(
		() => ((this.activeQuizIndex() + (this.quizFinished() ? 1 : 0)) / this.quiz.length) * 100,
	);
	protected readonly currentQuestion = computed(() => this.quiz[this.activeQuizIndex()]!);

	protected readonly navItems: NavItem[] = [
		{ id: 'basic-rules', label: 'Basic Rules' },
		{ id: 'court-layout', label: 'Court Layout' },
		{ id: 'positions', label: 'Player Positions' },
		{ id: 'scoring', label: 'Scoring System' },
		{ id: 'fouls', label: 'Common Fouls' },
		{ id: 'signals', label: 'Referee Signals' },
		{ id: 'beach', label: 'Beach Volleyball' },
		{ id: 'quiz', label: 'Quiz' },
		{ id: 'faq', label: 'FAQ' },
	];

	protected readonly stats = [
		{ value: '9', label: 'learning modules' },
		{ value: '42', label: 'rule cards' },
		{ value: '14', label: 'languages' },
	];

	protected readonly rules: InfoCard[] = [
		{
			icon: 'groups',
			title: 'Rule 1 — Team Structure',
			text: 'Each team has 6 players on the court, split between front-row and back-row roles.',
			detail: 'Players rotate clockwise after their team wins serve possession from the opponent.',
		},
		{
			icon: 'looks_3',
			title: 'Rule 2 — Maximum Touches',
			text: 'A team can touch the ball a maximum of 3 times before sending it over the net.',
			detail: 'A single player cannot hit the ball twice consecutively, except immediately after a block.',
		},
		{
			icon: 'sports_volleyball',
			title: 'Rule 3 — Serving Rules',
			text: 'The serve starts every rally, and the server must stand behind the end line.',
			detail: 'The ball can touch the net during serve if it still crosses successfully into the opponent court.',
		},
		{
			icon: 'bolt',
			title: 'Rule 4 — Scoring System',
			text: 'Matches are usually best of 5 sets, with standard sets played to 25 points.',
			detail: 'Teams must win by at least 2 points, and the final set is usually played to 15.',
		},
		{
			icon: 'border_clear',
			title: 'Rule 5 — Ball In and Out',
			text: 'The ball is in if it touches any part of the boundary line.',
			detail: 'The ball is out if it lands completely outside the lines or touches external objects.',
		},
		{
			icon: 'front_hand',
			title: 'Rule 6 — Net Rules',
			text: 'Players cannot touch the net during play while making an action on the ball.',
			detail: 'Crossing under the net illegally or interfering with an opponent is a fault.',
		},
		{
			icon: 'sync',
			title: 'Rule 7 — Rotation Rules',
			text: 'Teams rotate clockwise every time they win the serve from opponents.',
			detail: 'Rotation determines serving order and legal front-row or back-row positions.',
		},
		{
			icon: 'pan_tool_alt',
			title: 'Rule 8 — Illegal Hits',
			text: 'Carrying, throwing, and double touches are faults when the ball is not played cleanly.',
			detail: 'Back-row players cannot attack above the net from the front zone.',
		},
	];

	protected readonly courtZones: CourtZone[] = [
		{ id: 'Service Zone', label: 'Service Zone', x: 4, y: 4, width: 92, height: 12 },
		{ id: 'Back Row', label: 'Back Row', x: 4, y: 16, width: 92, height: 30 },
		{ id: 'Attack Line', label: 'Attack Line', x: 4, y: 46, width: 92, height: 4 },
		{ id: 'Front Row', label: 'Front Row', x: 4, y: 50, width: 92, height: 18 },
		{ id: 'Net', label: 'Net', x: 4, y: 68, width: 92, height: 5 },
		{ id: 'Opponent Court', label: 'Opponent Court', x: 4, y: 73, width: 92, height: 23 },
	];

	protected readonly positions: PositionCard[] = [
		{
			icon: 'hub',
			title: 'Setter',
			role: 'Runs the offense and delivers accurate sets to attackers.',
			skills: ['Decision making', 'Hands', 'Tempo control'],
		},
		{
			icon: 'security',
			title: 'Libero',
			role: 'Defensive specialist focused on receive, digs, and court coverage.',
			skills: ['Passing', 'Reading hitters', 'Fast recovery'],
		},
		{
			icon: 'north_east',
			title: 'Outside Hitter',
			role: 'Primary attacker who also passes and defends in rotations.',
			skills: ['Approach', 'Serve receive', 'Tooling the block'],
		},
		{
			icon: 'rocket_launch',
			title: 'Opposite Hitter',
			role: 'Right-side attacker who balances scoring and blocking.',
			skills: ['Power attack', 'Blocking', 'Back-row offense'],
		},
		{
			icon: 'vertical_align_top',
			title: 'Middle Blocker',
			role: 'Controls the net with fast attacks and coordinated blocks.',
			skills: ['Timing', 'Lateral speed', 'Quick hits'],
		},
		{
			icon: 'shield',
			title: 'Defensive Specialist',
			role: 'Improves back-row stability and substitutes for defensive rotations.',
			skills: ['Serve receive', 'Digs', 'Communication'],
		},
	];

	protected readonly fouls: InfoCard[] = [
		{ icon: 'warning', title: 'Double Touch', text: 'One player contacts the ball twice in a row.' },
		{ icon: 'back_hand', title: 'Carry', text: 'The ball rests too long on the hands or arms.' },
		{ icon: 'fence', title: 'Net Violation', text: 'A player contacts the net during the action.' },
		{ icon: 'cached', title: 'Rotation Fault', text: 'Players are not in legal rotational order at serve.' },
		{ icon: 'footprint', title: 'Foot Fault', text: 'The server steps on or over the end line while serving.' },
		{ icon: 'arrow_upward', title: 'Back Row Attack Fault', text: 'A back-row player attacks illegally from in front of the attack line.' },
	];

	protected readonly signals: SignalCard[] = [
		{ icon: 'pan_tool', title: 'Point Awarded', text: 'Referee points toward the team that wins the rally.' },
		{ icon: 'sync_alt', title: 'Substitution', text: 'Circular forearm motion indicates a player substitution.' },
		{ icon: 'sports_handball', title: 'Four Hits', text: 'Four raised fingers show a team exceeded three contacts.' },
		{ icon: 'front_hand', title: 'Net Fault', text: 'The official signals contact with the net.' },
		{ icon: 'line_axis', title: 'Ball In', text: 'Arm points down toward the court after the ball lands in.' },
		{ icon: 'open_in_full', title: 'Ball Out', text: 'Forearms raised vertically indicate the ball landed out.' },
	];

	protected readonly comparison: ComparisonRow[] = [
		{ label: 'Team Size', indoor: 'Six players per side', beach: 'Two players per side' },
		{ label: 'Court Dimensions', indoor: '18 x 9 meters', beach: '16 x 8 meters' },
		{ label: 'Rotation', indoor: 'Strict rotational order', beach: 'No fixed rotation positions' },
		{ label: 'Match Format', indoor: 'Best of five sets', beach: 'Best of three sets' },
		{ label: 'Ball Handling', indoor: 'Cleaner overhead contacts allowed', beach: 'Stricter hand-setting standards' },
	];

	protected readonly quiz: QuizQuestion[] = [
		{
			question: 'How many team contacts are allowed before sending the ball over?',
			options: ['Two', 'Three', 'Four', 'Unlimited'],
			answer: 1,
		},
		{
			question: 'What happens when the ball touches a boundary line?',
			options: ['It is in', 'It is out', 'Replay the rally', 'Only the captain decides'],
			answer: 0,
		},
		{
			question: 'Which player usually wears a contrasting jersey?',
			options: ['Setter', 'Libero', 'Opposite', 'Middle Blocker'],
			answer: 1,
		},
		{
			question: 'What score usually wins a non-deciding indoor set?',
			options: ['15', '21', '25', '30'],
			answer: 2,
		},
	];

	protected readonly faqs: FaqItem[] = [
		{
			question: 'How many players are on a volleyball team?',
			answer: 'Indoor volleyball uses six players on court per team. Beach volleyball uses two players per team.',
		},
		{
			question: 'Can the libero serve?',
			answer: 'In many competitions the libero may serve in one rotation, but local rules and competition rules can vary.',
		},
		{
			question: 'What happens if the ball hits the line?',
			answer: 'The ball is in when it touches any part of a boundary line.',
		},
		{
			question: 'How many sets are played?',
			answer: 'Indoor matches are commonly best of five sets. Beach matches are commonly best of three sets.',
		},
		{
			question: 'How long does a volleyball match last?',
			answer: 'Match length varies, but many indoor matches last from 60 to 120 minutes depending on rallies and number of sets.',
		},
	];

	protected selectCourtZone(zone: string) {
		this.activeCourtZone.set(zone);
	}

	protected answerQuiz(index: number) {
		if (this.selectedAnswer() !== null || this.quizFinished()) {
			return;
		}

		this.selectedAnswer.set(index);

		if (index === this.currentQuestion().answer) {
			this.score.update((score) => score + 1);
			this._storeScore(this.score());
		}
	}

	protected nextQuestion() {
		if (this.activeQuizIndex() >= this.quiz.length - 1) {
			this.quizFinished.set(true);
			return;
		}

		this.activeQuizIndex.update((index) => index + 1);
		this.selectedAnswer.set(null);
	}

	protected restartQuiz() {
		this.activeQuizIndex.set(0);
		this.selectedAnswer.set(null);
		this.score.set(0);
		this.quizFinished.set(false);
		this._storeScore(0);
	}

	protected optionState(index: number) {
		const selected = this.selectedAnswer();
		const answer = this.currentQuestion().answer;

		if (selected === null) {
			return '';
		}

		if (index === answer) {
			return 'is-correct';
		}

		return selected === index ? 'is-wrong' : '';
	}

	private _readStoredScore() {
		if (!this._isBrowser) {
			return 0;
		}

		const stored = localStorage.getItem('volleystart-rules-score');
		return stored ? Number(stored) || 0 : 0;
	}

	private _storeScore(score: number) {
		if (this._isBrowser) {
			localStorage.setItem('volleystart-rules-score', String(score));
		}
	}
}
