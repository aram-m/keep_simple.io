import styles from './MillersLaw.module.scss';

const allLinks = [
  'Profile','Password','Email','Notifications',
  'API Keys','Webhooks','OAuth Apps','Integrations',
  'Billing','Invoices','Usage','Upgrade Plan',
  'Team Members','Roles','Audit Log','SSO',
];

const grouped = [
  { section: 'Account', items: ['Profile','Password','Email','Notifications'] },
  { section: 'Developer', items: ['API Keys','Webhooks','OAuth Apps','Integrations'] },
  { section: 'Billing', items: ['Billing','Invoices','Usage','Upgrade Plan'] },
  { section: 'Organization', items: ['Team Members','Roles','Audit Log','SSO'] },
];

export function Before() {
  return (
    <div className={styles.container}>
      <div className={styles.sidebar}>
        <div className={styles.sidebarTitle}>Settings</div>
        <ul className={styles.flatList}>
          {allLinks.map(link => (
            <li key={link} className={styles.flatItem}>{link}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <div className={styles.sidebar}>
        <div className={styles.sidebarTitle}>Settings</div>
        {grouped.map(({ section, items }) => (
          <div key={section} className={styles.group}>
            <div className={styles.groupLabel}>{section}</div>
            <ul className={styles.groupList}>
              {items.map(item => (
                <li key={item} className={styles.groupItem}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
