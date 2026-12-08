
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
}

const Sidebar = ({ activeItem, onNavigate }: SidebarProps) => {

  const navigationItems = [
    {
      section: "",
      items: [
        { label: "Dashboard", icon: <HomeRegular /> },
        { label: "Emails", icon: <MailRegular /> },
      ],
    },
    {
      section: "Operations",
      items: [
        { label: "Clients", icon: <PeopleRegular /> },
        { label: "Tasks", icon: <CheckmarkCircleRegular /> },
      ],
    },
    {
      section: "Reports",
      items: [
        { label: "Reports", icon: <DocumentTextRegular /> },
        { label: "Resources", icon: <BookRegular /> },
      ],
    },
  ];

  return (
    <aside className="sidebar">

      <div className="sidebar-navigation">

        {navigationItems.map((section) => (
          <div className="sidebar-section" key={section.section || "main"}>

            {section.section && (
              <h4 className="sidebar-heading"> {section.section} </h4>
            )}

            {section.items.map((item) => (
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
        ))}

      </div>

    </aside>
  );
};

export default Sidebar;
