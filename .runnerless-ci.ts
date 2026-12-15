import { BadgeSize, BadgeSource, badge, scan, workflow } from "runnerless/v1";

// Production title policy, CI badge and LM-CC complexity content scan (ADR 0027;
// ratcheted so a pull request may not raise LM-CC per token). Staging fixture
// checks stay in .runnerless-ci.staging.ts.
const program = workflow()
  .titlePolicy()
  .use(badge("badge", BadgeSize.Medium, BadgeSource.SlowestJob))
  .use(scan("complexity", "llm-cc", true).publishCheck("LM-CC/token"));

export function configure(): void { program.configure(); }
export function run(): void { program.run(); }
