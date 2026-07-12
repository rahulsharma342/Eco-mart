import "./BrowseCategory.css";

const CategoryCard = ({ category, isActive }) => {
  return (
    <button className={`category-card ${isActive ? "active" : ""}`}>
      <i className={`bi ${category.icon} category-icon`}></i>
      <span className="category-name">{category.name}</span>
    </button>
  );
};

export default CategoryCard;