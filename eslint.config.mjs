import nextVitals from "eslint-config-next/core-web-vitals";

const config = [...nextVitals, { ignores: ["docs/**", "out/**", ".next/**", "build/**"] }];
export default config;
