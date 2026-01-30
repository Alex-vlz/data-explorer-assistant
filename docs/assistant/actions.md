# Assistant Action Catalog

The LLM planner is restricted to the action list below. Each action maps to a microservice method and returns a typed data payload consumed by the renderer.

| Action | Description | Microservice method |
| --- | --- | --- |
| `global.kpis_main` | Main KPI tiles for the current filters. | `getMainsKpi` |
| `global.evolution_weekly` | Weekly evolution time series. | `getEvolutionWeekly` |
| `global.kpi_by_channel` | KPIs split by channel. | `getKpiByChannel` |
| `global.table_brand` | KPI table grouped by brand. | `getTableByBrand` |
| `global.table_category` | KPI table grouped by category. | `getTableByCategory` |
| `filters.search_brand` | Search brands by query text. | `searchBrand` |
| `filters.search_category` | Search categories by query text. | `searchCategory` |

## Notes
- The LLM is not allowed to output SQL or ad-hoc queries.
- New actions must be added to `server/assistant/actions.ts`, `server/assistant/schemas.ts`, and the renderer.
