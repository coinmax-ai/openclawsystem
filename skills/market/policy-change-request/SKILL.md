# Skill: policy-change-request
- **Domain:** Market
- **Risk Level:** High (Gated)

## Purpose
Propose a change to a Zero Leader's support policy.

## Tools
### request_policy_change
- **API:** `POST /api/gated-actions/request`
- **Input:** `{ "market_case_id": "string", "new_policy": "object", "justification": "string" }`
- **Output:** `{ "status": "pending_approval", "approval_id": "uuid" }`

## Execution Rule
This is a GATED action. If the status is `pending_approval`, you must inform the user that it is waiting for manager sign-off.

## Demo Invocation
"Change the policy for the Vietnam case to Gold level support because they have recruited 50 new members."
