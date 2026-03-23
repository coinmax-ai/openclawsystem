# Skill: work-order-create
- **Domain:** Work Orders
- **Risk Level:** Medium

## Purpose
Create a new internal work order linked to a market case.

## Tools
### create_work_order
- **API:** `POST /api/work-orders`
- **Input:** `{ "market_case_id": "string", "title": "string", "description": "string", "priority": 1-5 }`
- **Output:** `{ "id": "uuid", "status": "draft", "title": "string" }`

## Demo Invocation
"Create a high-priority work order for 'Technical Setup' for the Vietnam case."
