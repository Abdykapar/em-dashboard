import HomeHashTags from '@/components/icons/HomeHashTags';
import LinearSettingsIcon from '@/components/icons/LinearSettingsIcon';
import MenuIcon from '@/components/icons/MenuIcon';
import RowVerticalIcon from '@/components/icons/RowVerticalIcon';

export const usersPageMenu = [
  { name: <RowVerticalIcon />, value: 'row' },
  { name: <LinearSettingsIcon />, value: 'slider' }
];

export const usersPageTabs = [{ name: 'Все', value: 'all' }];

export const objectsPageListTabs = [
  {
    name: <MenuIcon />,
    value: 'row'
  },
  {
    name: <HomeHashTags />,
    value: 'grid'
  }
];

export const objectsPageTabs = [
  { name: 'Алинур 3', value: 'all' },
  { name: 'Эверест', value: 'folders' }
];
