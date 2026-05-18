/** @type {import('@babel/core').TransformOptions} */
module.exports = {
  presets: [
    [
      '@babel/preset-env',
      {
        bugfixes: true,
        modules: false,
        // 读取 package.json browserslist；仅语法降级，不注入 core-js
      },
    ],
  ],
}
