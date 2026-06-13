# **App Name**: ShadowOps Sentinel

## Core Features:

- Intelligence Discovery Engine: Utilizes AI as a reasoning tool to analyze multi-source logs and identify invisible manual workarounds and recurring friction patterns across the enterprise.
- Policy Drift Analyzer: An AI-powered comparison tool that cross-references internal SOPs with real-world communication to highlight areas where actual practice has deviated from formal policy.
- Shadow Work Heatmaps: A dynamic dashboard visualization of workflow friction scores using Recharts and Framer Motion for high-impact visual monitoring.
- Exception Record Management: Robust Firestore architecture for categorizing and storing detected operational anomalies with historical context and departmental tagging.
- Actionable Resolution Center: An interface for managers to review AI recommendations and trigger automated tasks or human-in-the-loop approvals.
- Operational Audit Vault: Immutable ledger tracking every AI suggestion, user approval, and intervention history stored securely within the database.
- Interactive Exception Graph: A complex node-based UI visualization that maps relationships between teams, documents, and recurring failure points to show the ripple effect of friction.
- Context-Aware Action Panels: Sliding side-drawers that provide contextual metadata and recommended next steps without losing focus on the main data table or graph.
- Sentinel Command Palette: A global keyboard-accessible UI component for rapid natural language search and direct command execution across all enterprise modules.

## Style Guidelines:

- Primary Brand Color: Cyber Indigo (#3E63DD) for primary actions and brand identity.
- Success State: Emerald Green (#10B981) for resolved exceptions and compliant workflows.
- Critical Alert State: Vivid Red (#EF4444) for high-risk policy drift and urgent escalations.
- Warning State: Safety Orange (#F59E0B) for pending reviews and moderate friction scores.
- Information State: Azure Blue (#3B82F6) for secondary metadata and system notifications.
- Compliance Category: Soft Pink (#EC4899) used for tagging HR and compliance-specific overrides.
- Deep Base: True Black (#000000) for high-contrast text and deep UI shadowing in dark mode.
- Headline font: 'Space Grotesk' (sans-serif) for a modern, geometric tech feel. Body text: 'Inter' (sans-serif) for neutral, highly legible documentation.
- Solid, geometric line icons with consistent weights; indicators use status-aware colors to denote severity.
- An enterprise-grade Command Center layout featuring a collapsed-state sidebar and multi-paned dashboard views.
- Micro-interactions via Framer Motion for drill-down cards and dashboard widget entrances to provide immediate visual feedback.