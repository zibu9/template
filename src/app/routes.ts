import { Navigate, createBrowserRouter } from "react-router";
import { createElement } from "react";
import { RootLayout } from "./layouts/root-layout";
import { Dashboard } from "./pages/dashboard";
import { AgentsList } from "./pages/agents-list";
import { AgentDetail } from "./pages/agent-detail";
import { LeaveRequest } from "./pages/leave-request";
import { MissionWorkflow } from "./pages/mission-workflow";
import { ModulePage } from "./pages/module-page";

/**
 * HR Management System Routes
 * 
 * Main Routes:
 * - / : Dashboard with KPIs and activity overview
 * - /agents : Agents list with filters and table
 * - /agents/:id : Agent detail page with tabs (Profile, Contracts, Leave, Missions, Documents, Audit)
 * - /leave-requests/:id : Leave request workflow with stepper and approval actions
 * - /missions/:id : Mission workflow with financial summary and document upload
 */

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: Dashboard },
      { path: "hr-reference", element: createElement(ModulePage, { moduleKey: "hr-reference" }) },
      { path: "agents", Component: AgentsList },
      { path: "agents/:id", Component: AgentDetail },
      { path: "interns", element: createElement(ModulePage, { moduleKey: "interns" }) },
      { path: "contracts", element: createElement(ModulePage, { moduleKey: "contracts" }) },
      { path: "org-chart", element: createElement(ModulePage, { moduleKey: "org-chart" }) },
      { path: "workflows", element: createElement(ModulePage, { moduleKey: "workflows" }) },
      { path: "tasks", element: createElement(ModulePage, { moduleKey: "tasks" }) },
      { path: "leave-requests/:id", Component: LeaveRequest },
      { path: "sick-leave", element: createElement(ModulePage, { moduleKey: "sick-leave" }) },
      { path: "missions/:id", Component: MissionWorkflow },
      { path: "payroll", element: createElement(ModulePage, { moduleKey: "payroll" }) },
      { path: "reviews", element: createElement(ModulePage, { moduleKey: "reviews" }) },
      { path: "documents", element: createElement(ModulePage, { moduleKey: "documents" }) },
      { path: "settings", element: createElement(ModulePage, { moduleKey: "settings" }) },
      { path: "reports", element: createElement(ModulePage, { moduleKey: "reports" }) },
      { path: "*", element: createElement(Navigate, { to: "/", replace: true }) },
    ],
  },
]);
