import { NavLink, useLocation } from 'react-router-dom'
import styles from './Sidebar.module.css'
import { useState } from 'react'
import { sections } from './sidebarItems'
import { GoChevronDown, GoChevronRight } from 'react-icons/go'
import { isMobile } from '../../services/LayoutService'
import { useAppStore } from '../../stores/useAppStore'

export const Sidebar = () => {
  const { pathname } = useLocation()
  const [openGroups, setOpenGroups] = useState<
    Record<string, boolean>
  >({});

  const closeSidebar = useAppStore(state => state.closeSidebar)

  const handleNavigate = () => {
    if (isMobile()) {
      closeSidebar();
    }
  };
  return (
    <>
      <header className={styles.header}>
        <h1 className={styles.title}>PUL<span>SO •</span></h1>
      </header>
      <nav className={styles.navigation}>
        {sections.map((section) => (
          <div
            key={section.id}
            className={styles.navigationSection}
          >
            <p className={styles.title}>{section.title}</p>

            <ul className={styles.menuList}>
              {section.items.map((item) => {
                const Icon = item.icon;

                if (item.children) {
                  const childActive = item.children.some(
                    (child) => child.to === pathname,
                  );

                  // Abierto inicialmente si contiene la ruta actual.
                  const isOpen = openGroups[item.id] ?? childActive;
                  const submenuId = `submenu-${item.id}`;

                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        className={[
                          styles.link,
                          styles.groupButton,
                          childActive ? styles.active : '',
                        ].join(' ')}
                        aria-expanded={isOpen}
                        aria-controls={submenuId}
                        onClick={() => {
                          setOpenGroups((previous) => ({
                            ...previous,
                            [item.id]: !isOpen,
                          }));
                        }}
                      >
                        <Icon className={styles.icon} />
                        <span>{item.label}</span>
                        <GoChevronRight className={`${styles.chevron} ${isOpen ? styles.chevronOpen : ''}`} />
                      </button>

                      <div
                        id={submenuId}
                        className={`${styles.submenuAccordion} ${isOpen ? styles.submenuOpen : ''
                          }`}
                        inert={!isOpen}
                      >
                        <div className={styles.submenuClip}>
                          <ul className={styles.submenu}>
                            {item.children.map((child) => (
                              <li key={child.to}>
                                <NavLink
                                  to={child.to}
                                  onClick={handleNavigate}
                                  end
                                  className={({ isActive }) =>
                                    `${styles.subLink} ${isActive ? styles.subActive : ''
                                    }`
                                  }
                                >
                                  {child.label}
                                </NavLink>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </li>
                  );
                }

                return (
                  <li key={item.id}>
                    <NavLink
                      to={item.to}
                      onClick={handleNavigate}
                      end
                      className={({ isActive }) =>
                        `${styles.link} ${isActive ? styles.active : ''
                        }`
                      }
                    >
                      <Icon className={styles.icon} />
                      <span>{item.label}</span>
                    </NavLink>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
    </>
  )
}
