import { assertEquals } from '@std/assert';
import {
	toCamelCase,
	toKebabCase,
	toPascalCase,
	toScreamingKebabCase,
	toScreamingSnakeCase,
	toSnakeCase,
} from '../src/strings.ts';

Deno.test('string', async (t) => {
	const testCases = [
		'example input string',
		'example  input  string',
		'ExampleInputString',
		'exampleInputString',
		'example-input-string',
		'example-input-string-',
		'-example-input-string',
		'EXAMPLE-INPUT-STRING',
		'example_input_string',
		'example__input__string',
		'EXAMPLE_INPUT_STRING',
		'exampleInput_String',
		'example-inputString',
		'example-input_string',
	] as const;

	await t.step('toPascalCase', async (t) => {
		for (const testCase of testCases) {
			await t.step(`test case: '${testCase}'`, () => {
				assertEquals(toPascalCase(testCase), 'ExampleInputString');
			});
		}

		await t.step('empty', () => {
			assertEquals(toPascalCase(''), '');
		});
	});

	await t.step('toCamelCase', async (t) => {
		for (const testCase of testCases) {
			await t.step(`test case: '${testCase}'`, () => {
				assertEquals(toCamelCase(testCase), 'exampleInputString');
			});
		}

		await t.step('empty', () => {
			assertEquals(toCamelCase(''), '');
		});
	});

	await t.step('toSnakeCase', async (t) => {
		for (const testCase of testCases) {
			await t.step(`test case: '${testCase}'`, () => {
				assertEquals(toSnakeCase(testCase), 'example_input_string');
			});
		}

		await t.step('empty', () => {
			assertEquals(toSnakeCase(''), '');
		});
	});

	await t.step('toScreamingSnakeCase', async (t) => {
		for (const testCase of testCases) {
			await t.step(`test case: '${testCase}'`, () => {
				assertEquals(toScreamingSnakeCase(testCase), 'EXAMPLE_INPUT_STRING');
			});
		}

		await t.step('empty', () => {
			assertEquals(toScreamingSnakeCase(''), '');
		});
	});

	await t.step('toKebabCase', async (t) => {
		for (const testCase of testCases) {
			await t.step(`test case: '${testCase}'`, () => {
				assertEquals(toKebabCase(testCase), 'example-input-string');
			});
		}

		await t.step('empty', () => {
			assertEquals(toKebabCase(''), '');
		});
	});

	await t.step('toScreamingKebabCase', async (t) => {
		for (const testCase of testCases) {
			await t.step(`test case: '${testCase}'`, () => {
				assertEquals(toScreamingKebabCase(testCase), 'EXAMPLE-INPUT-STRING');
			});
		}

		await t.step('empty', () => {
			assertEquals(toScreamingKebabCase(''), '');
		});
	});
});
