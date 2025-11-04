import { AppShell, Burger } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { Outlet, NavLink as ReactRouterNavLink } from 'react-router';
import classes from '@/components/AppLayout.module.css';
import { NavLink } from '@mantine/core';

const AppLayout = () => {
  const [opened, { toggle }] = useDisclosure();

  return (
    <AppShell
      className={classes.cAppLayout}
      padding="md"
      navbar={{
        width: 150,
        breakpoint: 'sm',
        collapsed: { mobile: !opened },
      }}
    >
      <AppShell.Navbar>
        <div style={{ paddingBlock: '1rem' }}>
          <NavLink
            to="/"
            component={ReactRouterNavLink}
            label="Apps Discovery"
            onClick={toggle}
          />
          <NavLink
            to="invenotry"
            component={ReactRouterNavLink}
            label="Apps Inventory"
            onClick={toggle}
          />
          <NavLink
            to="settings"
            component={ReactRouterNavLink}
            label="Settings"
            onClick={toggle}
          />
        </div>
      </AppShell.Navbar>
      <AppShell.Main>
        <Burger opened={opened} onClick={toggle} hiddenFrom="sm" size="sm" />
        <Outlet />
      </AppShell.Main>
    </AppShell>
  );
};

export default AppLayout;
