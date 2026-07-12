import { sidebarCategories } from "../../../data/categoryData";
import "./Sidebar.css";

const Sidebar = () => {
  return (
    <aside className="sidebar h-100">
      <ul className="sidebar-list">
        {sidebarCategories.map((cat) => (
          <li key={cat.id} className="sidebar-item d-flex justify-content-between align-items-center">
            <a href="#">{cat.name}</a>
            {cat.hasSubmenu && <i className="bi bi-chevron-right"></i>}
          </li>
        ))}
      </ul>
    </aside>
  );
};

export default Sidebar;