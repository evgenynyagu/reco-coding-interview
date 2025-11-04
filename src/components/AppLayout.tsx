import { AppShell } from '@mantine/core';
import { Outlet, NavLink as ReactRouterNavLink } from 'react-router';
import classes from '@/components/AppLayout.module.css';
import { NavLink } from '@mantine/core';

const AppLayout = () => {
  return (
    <AppShell
      className={classes.cAppLayout}
      padding="md"
      navbar={{
        width: 150,
        breakpoint: 'sm',
      }}
    >
      <AppShell.Navbar>
        <NavLink to="/" component={ReactRouterNavLink} label="Apps Discovery" />
        <NavLink
          to="invenotry"
          component={ReactRouterNavLink}
          label="Apps Inventory"
        />
        <NavLink
          to="settings"
          component={ReactRouterNavLink}
          label="Settings"
        />
      </AppShell.Navbar>
      <AppShell.Main>
        <Outlet />
      </AppShell.Main>
    </AppShell>
  );
};

export default AppLayout;
