import { createRequire } from "node:module";
import { basename, dirname } from "node:path";
import url from "@rollup/plugin-url";
import type { Plugin, RolldownOptions } from "rolldown";
import { dts } from "rolldown-plugin-dts";
import externals from "rollup-plugin-node-externals";
import { resolveFromExternalDirectory } from "../helpers";
import { isRecord } from "./helpers";

const require = createRequire(import.meta.url);
const PKG = require(resolveFromExternalDirectory("package.json")) as PackageJson;

export type Config = {
	metadata: BuildableExport[];
	data: ConfigItem[];
};

type BuildableExport = {
	bin?: string;
	default?: string;
	import?: string;
	require?: string;
	source?: string;
	types?: string;
};

type ConfigItem = RolldownOptions;

type Options = {
	minification: boolean;
	sourceMaps: boolean;
	standalone: boolean;
};

type PackageJson = {
	name?: string;
	bin?: Record<string, string> | string;
	dependencies?: Record<string, string>;
	exports?: BuildableExport | Record<string, BuildableExport | string>;
	main?: string;
	module?: string;
	peerDependencies?: Record<string, string>;
	source?: string;
	types?: string;
};

const DEFAULT_OPTIONS: Options = {
	minification: false,
	sourceMaps: false,
	standalone: false,
};

export const createConfig = (options: Options = DEFAULT_OPTIONS): Config => {
	const buildableExports = getBuildableExports(options);

	return {
		metadata: buildableExports,
		data: buildableExports.flatMap((buildableExport) => {
			return [
				buildableExport.source &&
					createMainConfig(
						{
							...buildableExport,
							source: buildableExport.source,
						},
						options,
					),
				buildableExport.source &&
					buildableExport.types &&
					createTypesConfig(
						{
							source: buildableExport.source,
							types: buildableExport.types,
						},
						options,
					),
			].filter(Boolean) as Config["data"];
		}),
	};
};

const getBuildableExports = ({ standalone }: Options): BuildableExport[] => {
	if (standalone) {
		/** Entry-point resolution invariants for standalone target (mostly binaries). */
		if (!PKG.source || !PKG.bin || !PKG.name) {
			throw new Error(
				"Invalid package entry points contract. Standalone compilation is enabled but required fields are missing. Make sure to set `name`, `source`, and `bin` fields.",
			);
		}

		const { bin } = PKG;
		const { name } = PKG;
		const { source } = PKG;

		if (isRecord(bin)) {
			return Object.entries(bin).map((data) => {
				return {
					bin: data[0],
					require: data[1],
					source,
				};
			});
		}

		return [
			{
				// For scoped packages and if the `bin` is defined with a string value, the [scope name is discarded](the scope name is discarded when creating a binary) when creating a binary.
				bin: name.replace(/^(@.*?\/)/u, ""),
				require: bin,
				source,
			},
		];
	}

	/**
	 * Entry-point resolution invariants for non-standalone target (mostly libraries): Following the
	 * [package entry-point
	 * specification](https://nodejs.org/api/packages.html#package-entry-points), whenever an export
	 * object is defined, it take precedence over other classical entry-point fields (such as main,
	 * module, and types defined at the root package.json level).
	 */
	if (PKG.main || PKG.module || PKG.types || !PKG.exports) {
		throw new Error(
			"Invalid package entry points contract. Use the recommended [`exports` field](https://nodejs.org/api/packages.html#package-entry-points) instead and, for TypeScript-based projects, update the `tsconfig.json` file to resolve it properly (`moduleResolution` must be set to `Bundler` (or `NodeNext`)).",
		);
	}

	const buildableExportFields = ["default", "import", "require", "types"];
	let singleExport: BuildableExport | undefined = undefined;

	const output = Object.entries(PKG.exports)
		.map(([field, value]) => {
			if (isRecord(value)) {
				return [field, value] as const;
			}

			if (["source", ...buildableExportFields].includes(field)) {
				if (!singleExport) {
					singleExport = { [field as keyof BuildableExport]: value };

					return [".", singleExport] as const;
				}

				singleExport[field as keyof BuildableExport] = value;
			}

			return undefined;
		})
		.reduce<BuildableExport[]>((buildableExports, currentExport) => {
			if (!currentExport) {
				return buildableExports;
			}

			const [exportField, exportValue] = currentExport;
			const conditionalExportFields = Object.keys(exportValue);

			if (!conditionalExportFields.includes("source")) {
				return buildableExports;
			}

			const hasAtLeastOneRequiredField = buildableExportFields.some((entryPointField) => {
				return conditionalExportFields.includes(entryPointField);
			});

			if (hasAtLeastOneRequiredField) {
				buildableExports.push(exportValue);

				return buildableExports;
			}

			throw new Error(
				`A \`source\` field is defined without an output defined for the \`${exportField}\` export. Make sure to define at least one conditional entry point (including ${buildableExportFields
					.map((field) => {
						return `\`${field}\``;
					})
					.join(", ")})`,
			);
		}, []);

	if (output.length === 0) {
		throw new Error(
			"No `source` field is set for the targeted package. If a build step is necessary, make sure to configure at least one `source` field in the package `exports` contract. If not, do not execute quickbundle on this package.",
		);
	}

	return output;
};

const getFileOutput = (filePath: string) => {
	return {
		dir: dirname(filePath),
		entryFileNames: basename(filePath),
	};
};

const TS_UNSTABLE_API_MESSAGE = "does not yet have a stable API";
const DTS_EMIT_TYPES_MESSAGE = "Emit types with";

/**
 * Check whether a plugin log carries the given message.
 *
 * @param args - The logged arguments.
 * @param message - The message to look for in the first argument.
 * @returns Whether the first argument contains the message.
 */
const hasMessage = (args: unknown[], message: string): boolean => {
	const [firstArg] = args;

	return typeof firstArg === "string" && firstArg.includes(message);
};

const getPlugins = (options: Options) => {
	const output = [url() as Plugin];

	if (!options.standalone) {
		output.push(
			externals({
				builtins: true,
				deps: true,
				/**
				 * As they're not installed consumer side, `devDependencies` are declared as
				 * internal dependencies (via the `false` value) and bundled into the dist if and
				 * only if imported and not listed as `peerDependencies` (otherwise, they're
				 * considered external).
				 */
				devDeps: false,
				optDeps: true,
				peerDeps: true,
			}) as Plugin,
		);
	}

	return output;
};

/**
 * Get the platform-dependent resolution options.
 *
 * Under the default `"browser"` platform, rolldown replaces `process.env.NODE_ENV` with
 * `"development"`, whatever the build environment: development-only code (e.g. `if
 * (process.env.NODE_ENV !== "production") { ... }`) would then ship in every consumer production
 * bundle, without any way to remove it.
 *
 * - Libraries target the `"neutral"` platform: Node-only globals (such as `process.env.NODE_ENV`) are
 *   left untouched so that the consumer bundler replaces them and removes dead code, and `exports`
 *   resolve to their `default` condition instead of a `browser` or `node` one, leaving the target
 *   environment to the consumer. The `"neutral"` platform has no main fields: bundled dependencies
 *   without `exports` are resolved from their ESM `module` field first, then from their `main` one
 *   (CommonJS modules are wrapped and can't be tree-shaken).
 * - Standalone targets (mostly binaries) run on Node.js: the `"node"` platform resolves their bundled
 *   dependencies to their Node.js entry points. Its default main fields (`main` first) are kept:
 *   dependencies without `exports` resolve to the entry tested on Node.js, since a `module` one may
 *   target bundlers for the browser.
 *
 * @param options - The bundler options.
 * @param options.standalone - Whether the target is standalone (e.g. a binary).
 * @returns The resolution options.
 */
const getResolutionConfig = ({
	standalone,
}: Options): Required<Pick<ConfigItem, "platform" | "resolve">> => {
	if (standalone) {
		return { platform: "node", resolve: {} };
	}

	return {
		platform: "neutral",
		resolve: {
			mainFields: ["module", "main"],
		},
	};
};

const createMainConfig = (
	entryPoints: Partial<Pick<BuildableExport, "default" | "import" | "require">> &
		Required<Pick<BuildableExport, "source">>,
	options: Options,
): ConfigItem => {
	if (entryPoints.import && entryPoints.default && entryPoints.import !== entryPoints.default) {
		throw new Error(
			"Both `import` and `default` export fields have been defined but with different values. To preserve proper `default` field resolution on the consumer side (i.e. to target ESM format), make sure to provide the same file path for both fields.",
		);
	}

	const { minification, sourceMaps } = options;
	const cjsInput = entryPoints.require;
	const esmInput = entryPoints.import ?? entryPoints.default;

	const commonOutputConfig = {
		minify: minification,
		sourcemap: sourceMaps,
	};

	const output = [
		cjsInput && {
			...commonOutputConfig,
			...getFileOutput(cjsInput),
			codeSplitting: options.standalone,
			format: "cjs",
		},
		esmInput && {
			...commonOutputConfig,
			...getFileOutput(esmInput),
			format: "es",
		},
	].filter(Boolean) as NonNullable<ConfigItem["output"]>;

	const { platform, resolve } = getResolutionConfig(options);

	return {
		input: entryPoints.source,
		output,
		platform,
		plugins: getPlugins(options),
		resolve,
	};
};

const createTypesConfig = (
	entryPoints: Required<Pick<BuildableExport, "source" | "types">>,
	options: Options,
): ConfigItem => {
	const { dir, entryFileNames } = getFileOutput(entryPoints.types);

	return {
		input: entryPoints.source,
		output: {
			dir,
			entryFileNames({ name }) {
				return name.endsWith(".d") ? entryFileNames : "";
			},
		},
		plugins: [
			...getPlugins(options),
			dts({
				emitDtsOnly: true,
				/**
				 * Forward `rolldown-plugin-dts` logs to the console, except the TypeScript 7
				 * experimental warning and the `Emit types with ...` message. The former is noise
				 * on every build, and the latter is redundant with the `Bundle assets` task label,
				 * which already surfaces the compiler version.
				 */
				logger: {
					error: console.error,
					info(...args: unknown[]) {
						if (hasMessage(args, DTS_EMIT_TYPES_MESSAGE)) {
							return;
						}

						console.info(...args);
					},
					warn(...args: unknown[]) {
						if (hasMessage(args, TS_UNSTABLE_API_MESSAGE)) {
							return;
						}

						console.warn(...args);
					},
				},
			}),
		],
	};
};
