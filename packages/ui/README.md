# HRMS UI Component Library

This package contains the reusable UI components for the HRMS application, built with Material-UI and React.

## Components

- **Forms**: Input, Select, DatePicker, and form validation utilities.
- **Data Display**: DataTable, DashboardCard, LineChart, and BarChart for data visualization.
- **Calendar**: A calendar component for scheduling and viewing events.
- **Layout**: Sidebar, Topbar, and a main Layout component for application structure.

## Usage

Components from this library can be imported directly into the frontend application. Ensure that the `ThemeProvider` is wrapping the application to provide the necessary theme and context.

```jsx
import { ThemeProvider } from '@hrms/ui';
import { Layout, DashboardCard } from '@hrms/ui/components';

function App() {
  return (
    <ThemeProvider>
      <Layout>
        <DashboardCard title="Welcome!">
          <p>This is the main content area.</p>
        </DashboardCard>
      </Layout>
    </ThemeProvider>
  );
}
```
