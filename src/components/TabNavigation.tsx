import { Tab, Tabs } from '@mui/material';

export type ActiveTab = 'register' | 'list';

interface TabNavigationProps {
  activeTab: ActiveTab;
  onChange: (tab: ActiveTab) => void;
}

export function TabNavigation({ activeTab, onChange }: TabNavigationProps) {
  return (
    <Tabs value={activeTab} onChange={(_event, value: ActiveTab) => onChange(value)}>
      <Tab label="ブース登録" value="register" />
      <Tab label="ブース一覧" value="list" />
    </Tabs>
  );
}
