import {
  HomeRegular,
  MailRegular,
  PeopleRegular,
  CheckmarkCircleRegular,
  DocumentTextRegular,
  BookRegular,
} from "@fluentui/react-icons";

interface SidebarProps {
  activeItem: string;
  onNavigate: (item: string) => void;
  role: string;
}

const Sidebar = ({ activeItem, onNavigate, role }: SidebarProps) => {

  const isAdmin = role === "Admin";

  const navigationItems = [
    {
      section: "",
      items: [
        { label: "Dashboard", icon: <HomeRegular />, allowed: true },
        { label: "Emails", icon: <MailRegular />, allowed: true },
      ],
    },
    {
      section: "Operations",
      items: [
        { label: "Clients", icon: <PeopleRegular />, allowed: isAdmin },
        { label: "Tasks", icon: <CheckmarkCircleRegular />, allowed: isAdmin },
      ],
    },
    {
      section: "Reports",
      items: [
        { label: "Reports", icon: <DocumentTextRegular />, allowed: isAdmin },
        { label: "Resources", icon: <BookRegular />, allowed: isAdmin },
      ],
    },
  ];

  return (
    <aside className="sidebar">

      <div className="sidebar-navigation">

        {navigationItems.map((section) => {

          const visibleItems = section.items.filter(
            (item) => item.allowed
          );

          if (visibleItems.length === 0) return null;

          return (
            <div className="sidebar-section" key={section.section || "main"}>

              {section.section && (
                <h4 className="sidebar-heading">
                  {section.section}
                </h4>
              )}

              {visibleItems.map((item) => (
                <button
                  key={item.label}
                  className={`sidebar-item ${
                    activeItem === item.label ? "active" : ""
                  }`}
                  onClick={() => onNavigate(item.label)}
                >
                  <span className="sidebar-icon">{item.icon}</span>
                  <span>{item.label}</span>
                </button>
              ))}

            </div>
          );
        })}

      </div>

    </aside>
  );
};

export default Sidebar;
