<script setup lang="ts">
import type { Widget } from "~/types/assistant"

defineProps<{
  widgets: Widget[]
}>()
</script>

<template>
  <section class="assistant-card">
    <header class="assistant-card__header">
      <h2>Widgets</h2>
    </header>

    <div v-if="!widgets.length" class="assistant-muted">No widgets yet.</div>

    <div v-else class="assistant-widgets">
      <article v-for="(widget, index) in widgets" :key="`${widget.type}-${index}`" class="assistant-widget">
        <h3>{{ widget.title }}</h3>

        <div v-if="widget.type === 'kpi_tiles'" class="assistant-kpis">
          <div v-for="item in widget.items" :key="item.label" class="assistant-kpi">
            <div class="assistant-kpi__label">{{ item.label }}</div>
            <div class="assistant-kpi__value">{{ item.value }}</div>
            <div v-if="item.delta" class="assistant-kpi__delta">{{ item.delta }}</div>
          </div>
        </div>

        <div v-else-if="widget.type === 'line_chart'" class="assistant-line">
          <div class="assistant-line__labels">
            Labels: {{ widget.labels.join(", ") }}
          </div>
          <ul>
            <li v-for="series in widget.series" :key="series.name">
              {{ series.name }} → {{ series.points.join(", ") }}
            </li>
          </ul>
        </div>

        <div v-else-if="widget.type === 'table'" class="assistant-table">
          <table>
            <thead>
              <tr>
                <th v-for="column in widget.columns" :key="column">{{ column }}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(row, rowIndex) in widget.rows" :key="rowIndex">
                <td v-for="(cell, cellIndex) in row" :key="cellIndex">{{ cell }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped>
.assistant-card {
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 16px;
  background: #fff;
}
.assistant-card__header {
  margin-bottom: 12px;
}
.assistant-widgets {
  display: grid;
  gap: 12px;
}
.assistant-widget {
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 12px;
  background: #f8fafc;
}
.assistant-kpis {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 10px;
}
.assistant-kpi {
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  padding: 8px;
  background: #fff;
}
.assistant-kpi__label {
  font-size: 12px;
  color: #64748b;
}
.assistant-kpi__value {
  font-size: 18px;
  font-weight: 600;
}
.assistant-kpi__delta {
  font-size: 12px;
  color: #16a34a;
}
.assistant-line ul {
  margin: 8px 0 0;
  padding-left: 16px;
}
.assistant-table table {
  width: 100%;
  border-collapse: collapse;
}
.assistant-table th,
.assistant-table td {
  border: 1px solid #e2e8f0;
  padding: 6px 8px;
  text-align: left;
}
.assistant-muted {
  color: #94a3b8;
}
</style>
