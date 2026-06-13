import del from "rollup-plugin-delete";
import typescript from "rollup-plugin-typescript2";
export default {
  input: "src/index.ts",
  output: [
    {
      file: "lib/index.cjs",
      format: "cjs",
    },
    {
      file: "lib/index.esm",
      format: "esm",
    },
  ],
  plugins: [
    del({ targets: ["lib/**"] }),
    typescript({ useTsconfigDeclarationDir: true }),
  ],
};
