import { assertEquals } from '@std/assert';
import { auto, createEnum } from '../src/enum.ts';

Deno.test('enum', () => {
	const E = createEnum({
		VariantA: auto(),
		VariantB: auto(),
	}, {
		renameAll: 'kebab-case',
	});
	assertEquals(E.VariantA, 'variant-a');
	assertEquals(E.VariantB, 'variant-b');
});
