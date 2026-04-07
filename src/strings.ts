import {
	CamelCase,
	KebabCase,
	PascalCase,
	ScreamingKebabCase,
	ScreamingSnakeCase,
	SnakeCase,
	Transform,
	TransformationType,
} from './string-types.ts';

function isSeparator(input: string): boolean {
	return input == ' ' || input == '_' || input == '-';
}

function splitBySeparator(input: string): string[] {
	const result = [];
	let part = '';
	for (const c of input) {
		if (isSeparator(c)) {
			if (part != '') {
				result.push(part);
			}
			part = '';
		} else {
			part += c;
		}
	}
	if (part != '') {
		result.push(part);
	}
	return result;
}

function splitByCaseOrSeparator(input: string): string[] {
	const result = [];
	let part = '';
	for (const c of input) {
		if (isSeparator(c)) {
			if (part != '') {
				result.push(part);
			}
			part = '';
		} else if (c == c.toUpperCase()) {
			if (part != '') {
				result.push(part);
			}
			part = c;
		} else {
			part += c;
		}
	}
	if (part != '') {
		result.push(part);
	}
	return result;
}

function split(input: string): string[] {
	if (input == input.toUpperCase()) {
		return splitBySeparator(input);
	} else {
		return splitByCaseOrSeparator(input);
	}
}

export function toPascalCase<S extends string>(input: S): PascalCase<S> {
	return split(input).map((part) => {
		if (part == '') {
			return '';
		} else {
			return part.charAt(0).toUpperCase() + part.slice(1).toLowerCase();
		}
	}).join('') as PascalCase<S>;
}

export function toCamelCase<S extends string>(input: S): CamelCase<S> {
	const pascalCase: string = toPascalCase(input);
	if (pascalCase == '') {
		return '' as CamelCase<S>;
	} else {
		return pascalCase.charAt(0).toLowerCase() +
			pascalCase.slice(1) as CamelCase<S>;
	}
}

export function toSnakeCase<S extends string>(input: S): SnakeCase<S> {
	return split(input).map((part) => part.toLowerCase()).join('_') as SnakeCase<
		S
	>;
}

export function toScreamingSnakeCase<S extends string>(
	input: S,
): ScreamingSnakeCase<S> {
	return split(input).map((part) => part.toUpperCase()).join(
		'_',
	) as ScreamingSnakeCase<S>;
}

export function toKebabCase<S extends string>(input: S): KebabCase<S> {
	return split(input).map((part) => part.toLowerCase()).join('-') as KebabCase<
		S
	>;
}

export function toScreamingKebabCase<S extends string>(
	input: S,
): ScreamingKebabCase<S> {
	return split(input).map((part) => part.toUpperCase()).join(
		'-',
	) as ScreamingKebabCase<S>;
}

export function transform<
	Input extends string,
	Type extends TransformationType,
>(input: Input, style: Type): Transform<Input, Type> {
	switch (style) {
		case 'lowercase':
			return input.toLowerCase() as Transform<Input, Type>;
		case 'UPPERCASE':
			return input.toUpperCase() as Transform<Input, Type>;
		case 'PascalCase':
			return toPascalCase(input) as Transform<Input, Type>;
		case 'camelCase':
			return toCamelCase(input) as Transform<Input, Type>;
		case 'snake_case':
			return toSnakeCase(input) as Transform<Input, Type>;
		case 'SCREAMING_SNAKE_CASE':
			return toScreamingSnakeCase(input) as Transform<Input, Type>;
		case 'kebab-case':
			return toKebabCase(input) as Transform<Input, Type>;
		case 'SCREAMING-KEBAB-CASE':
			return toScreamingKebabCase(input) as Transform<Input, Type>;
		default:
			throw new TypeError(`Unknown transformation type: '${style}'`);
	}
}
