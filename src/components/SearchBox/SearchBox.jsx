import css from "./SearchBox.module.css";

const SearchBox = ({ value, onChange }) => (
  <label className={css.search}>
    Find contacts by name
    <input
      type="text"
      value={value}
      onChange={e => onChange(e.target.value)}
    />
  </label>
);

export default SearchBox;
