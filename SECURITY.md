# Security Policy

## Supported status

Bloom Creatives is currently under active development. Security fixes are handled on a best-effort basis while the project is being built.

## Reporting a vulnerability

Please do not disclose suspected vulnerabilities, credentials, personal data or exploitable details in a public issue.

Use GitHub's private vulnerability reporting feature for this repository if it is enabled. Otherwise, contact the repository owner through:

https://github.com/ig-chenitha

Include:

- A concise description of the issue
- The affected page, component or dependency
- Reproduction steps, if safe to provide
- Potential impact
- A suggested fix, if known

Please allow reasonable time for investigation before publicly disclosing a vulnerability.

## Secret handling

- Never commit `.env.local`, service-role keys, passwords or access tokens.
- Keep Supabase service-role credentials on trusted server-side environments only.
- Rotate any credential that has been exposed.
- Use least-privilege access for integrations.
