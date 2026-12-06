import {
	build
} from 'esbuild';

// - - - - - - - - - - - - - - - - - - - - - - - - - - - -

function bundle (format, outfile)
{
	return build({
		entryPoints : [
			'./src/log2stream.js'
		],
		format,
		outfile,
		bundle : true,
		minify : true,
		platform : 'node',
		target : 'node22'
	});
}

// - - - - - - - - - - - - - - - - - - - - - - - - - - - -

await Promise.all([
	bundle('esm', 'log2stream.js'),
	bundle('cjs', 'log2stream.cjs')
]);
