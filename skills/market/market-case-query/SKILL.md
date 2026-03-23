# Skill: market-case-query
- **Domain:** Market
- **Risk Level:** Low

## Purpose
Retrieve details of a specific market expansion case.

## Tools
### get_market_case_summary
- **API:** `GET /api/market-cases/{case_id}`
- **Input:** `{ "case_id": "string" }`
- **Output:** `{ "id": "uuid", "title": "string", "status": "string", "policy": "object" }`

## Demo Invocation
"Show me the status of the Vietnam Q1 Expansion case."
