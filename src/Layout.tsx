import type { ReactNode } from "react";
import { Layout as RALayout, CheckForApplicationUpdate, Notification } from "react-admin";
import { MyMenu } from './menu';

export const Layout = ({ children }: { children: ReactNode }) => (
  <RALayout
    menu={MyMenu}
    sx={{
      '& .RaLayout-content': {
        backgroundColor: '#ffffffff', // professional light gray
      },
    }}
  >
    {children}
    <CheckForApplicationUpdate />
    <Notification/>

  </RALayout>
);
