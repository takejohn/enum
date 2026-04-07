type AsString<X extends unknown> = Extract<X, string>;

type Separator = ' ' | '_' | '-';

type TrimStart<S extends string> = S extends `${Separator}${infer Rest}`
	? TrimStart<Rest>
	: S;

type PopFirstWordBySeparator<Result extends string, Input extends string> =
	Input extends '' ? readonly [Result, '']
		: Input extends `${infer First}${infer Rest}`
			? First extends Separator
				? Result extends '' ? PopFirstWordBySeparator<First, Rest>
				: readonly [Result, Rest]
			: PopFirstWordBySeparator<`${Result}${First}`, Rest>
		: never;

type SplitBySeparator<S extends string> = S extends '' ? readonly []
	: PopFirstWordBySeparator<'', TrimStart<S>> extends
		readonly [infer First, infer Rest]
		? readonly [AsString<First>, ...SplitBySeparator<AsString<Rest>>]
	: never;

type PopFirstWordByCaseOrSeparator<
	Result extends string,
	Input extends string,
> = Input extends '' ? readonly [Result, '']
	: Input extends `${infer First}${infer Rest}`
		? First extends Separator ? readonly [Result, Rest]
		: First extends Uppercase<First>
			? Result extends ''
				? PopFirstWordByCaseOrSeparator<`${Result}${First}`, Rest>
			: readonly [Result, Input]
		: PopFirstWordByCaseOrSeparator<`${Result}${First}`, Rest>
	: never;

type SplitByCaseOrSeparator<S extends string> = S extends '' ? readonly []
	: PopFirstWordByCaseOrSeparator<'', TrimStart<S>> extends
		readonly [infer First, infer Rest]
		? readonly [AsString<First>, ...SplitByCaseOrSeparator<AsString<Rest>>]
	: never;

type Split<S extends string> = S extends Uppercase<S> ? SplitBySeparator<S>
	: SplitByCaseOrSeparator<S>;

type CapitalizeStrict<S extends string> = S extends
	`${infer First}${infer Rest}` ? `${Uppercase<First>}${Lowercase<Rest>}`
	: S;

type PascalCaseFromWords<Parts extends readonly string[]> = Parts extends
	readonly [] ? ''
	: Parts extends readonly [infer First, ...infer Rest]
		? `${CapitalizeStrict<AsString<First>>}${PascalCaseFromWords<
			Extract<Rest, readonly string[]>
		>}`
	: never;

type Join<Parts extends readonly string[], Sep extends Separator> =
	Parts extends readonly [infer First, ...infer Rest]
		? Rest extends readonly [string, ...readonly string[]]
			? `${AsString<First>}${Sep}${Join<Extract<Rest, readonly string[]>, Sep>}`
		: AsString<First>
		: '';

export type PascalCase<S extends string> = PascalCaseFromWords<Split<S>>;

export type CamelCase<S extends string> = Uncapitalize<PascalCase<S>>;

export type SnakeCase<S extends string> = Lowercase<Join<Split<S>, '_'>>;

export type ScreamingSnakeCase<S extends string> = Uppercase<
	Join<Split<S>, '_'>
>;

export type KebabCase<S extends string> = Lowercase<Join<Split<S>, '-'>>;

export type ScreamingKebabCase<S extends string> = Uppercase<
	Join<Split<S>, '-'>
>;

export type TransformationType =
	| 'lowercase'
	| 'UPPERCASE'
	| 'PascalCase'
	| 'camelCase'
	| 'snake_case'
	| 'SCREAMING_SNAKE_CASE'
	| 'kebab-case'
	| 'SCREAMING-KEBAB-CASE';

export type Transform<Input extends string, Style extends TransformationType> =
	Style extends 'lowercase' ? Lowercase<Input>
		: Style extends 'UPPERCASE' ? Uppercase<Input>
		: Style extends 'PascalCase' ? PascalCase<Input>
		: Style extends 'camelCase' ? CamelCase<Input>
		: Style extends 'snake_case' ? SnakeCase<Input>
		: Style extends 'SCREAMING_SNAKE_CASE' ? ScreamingSnakeCase<Input>
		: Style extends 'kebab-case' ? KebabCase<Input>
		: Style extends 'SCREAMING-KEBAB-CASE' ? ScreamingKebabCase<Input>
		: never;
