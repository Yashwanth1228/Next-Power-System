export interface NavSubItem {
  title: string;
  href: string;
  description: string;
  iconName: string;
}

export interface NavItem {
  title: string;
  href: string;
  children?: NavSubItem[];
}
