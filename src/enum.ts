import { Transform, TransformationType } from './string-types.ts';
import { transform } from './strings.ts';

const AUTO_SYMBOL: unique symbol = Symbol('auto');

type VariantDefinition = string | typeof AUTO_SYMBOL;

type EnumDefinition = Readonly<Record<string, VariantDefinition>>;

type Variant<
	D extends VariantDefinition,
	K extends string,
	O extends EnumOptions,
> = D extends typeof AUTO_SYMBOL ? Transform<K, O['renameAll']>
	: D extends string ? D
	: never;

type Enum<D extends EnumDefinition, O extends EnumOptions> = {
	readonly [K in keyof D]: K extends string ? Variant<D[K], K, O> : never;
};

export type EnumOptions = {
	readonly renameAll: TransformationType;
};

function transformVariant<
	D extends VariantDefinition,
	K extends string,
	O extends EnumOptions,
>(
	definition: VariantDefinition,
	key: K,
	options: O,
): Variant<D, K, O> {
	if (definition == AUTO_SYMBOL) {
		return transform(key, options.renameAll) as Variant<D, K, O>;
	} else if (typeof definition == 'string') {
		return definition as Variant<D, K, O>;
	} else {
		throw new TypeError(`Invalid variant with key of ${key}`);
	}
}

export function auto(): typeof AUTO_SYMBOL {
	return AUTO_SYMBOL;
}

export function createEnum<D extends EnumDefinition, O extends EnumOptions>(
	definition: D,
	options: O,
): Enum<D, O> {
	const definitionEntries = Object.entries(definition);
	const entries = definitionEntries.map((
		[key, variant],
	) => [key, transformVariant(variant, key, options)]);
	return Object.freeze(Object.fromEntries(entries)) as Enum<D, O>;
}
