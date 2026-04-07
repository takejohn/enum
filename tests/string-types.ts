import { assertType, IsExact } from '@std/testing/types';
import {
	CamelCase,
	KebabCase,
	PascalCase,
	ScreamingKebabCase,
	ScreamingSnakeCase,
	SnakeCase,
} from '../src/string-types.ts';

Deno.test('types', async (t) => {
	type TestCases =
		| 'example input string'
		| 'example  input  string'
		| 'ExampleInputString'
		| 'exampleInputString'
		| 'example-input-string'
		| 'example-input-string-'
		| '-example-input-string'
		| 'EXAMPLE-INPUT-STRING'
		| 'example_input_string'
		| 'example__input__string'
		| 'EXAMPLE_INPUT_STRING'
		| 'exampleInput_String'
		| 'example-inputString'
		| 'example-input_string';

	type Test<Actual extends Record<TestCases, string>, Expected extends string> =
		IsExact<Actual, { [Input in keyof Actual]: Expected }>;

	await t.step('PascalCase', () => {
		type Actual = { [Input in TestCases]: PascalCase<Input> };
		assertType<Test<Actual, 'ExampleInputString'>>(true);
		assertType<IsExact<PascalCase<''>, ''>>(true);
	});

	await t.step('camelCase', () => {
		type Actual = { [Input in TestCases]: CamelCase<Input> };
		assertType<Test<Actual, 'exampleInputString'>>(true);
		assertType<IsExact<CamelCase<''>, ''>>(true);
	});

	await t.step('snake_case', () => {
		type Actual = { [Input in TestCases]: SnakeCase<Input> };
		assertType<Test<Actual, 'example_input_string'>>(true);
		assertType<IsExact<SnakeCase<''>, ''>>(true);
	});

	await t.step('SCREAMING_SNAKE_CASE', () => {
		type Actual = { [Input in TestCases]: ScreamingSnakeCase<Input> };
		assertType<Test<Actual, 'EXAMPLE_INPUT_STRING'>>(true);
		assertType<IsExact<ScreamingSnakeCase<''>, ''>>(true);
	});

	await t.step('kebab-case', () => {
		type Actual = { [Input in TestCases]: KebabCase<Input> };
		assertType<Test<Actual, 'example-input-string'>>(true);
		assertType<IsExact<KebabCase<''>, ''>>(true);
	});

	await t.step('SCREAMING-KEBAB-CASE', () => {
		type Actual = { [Input in TestCases]: ScreamingKebabCase<Input> };
		assertType<Test<Actual, 'EXAMPLE-INPUT-STRING'>>(true);
		assertType<IsExact<ScreamingKebabCase<''>, ''>>(true);
	});
});
