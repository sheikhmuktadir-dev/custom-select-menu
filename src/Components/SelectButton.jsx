import Style from "./dropdown.module.css";
import { FaChevronDown } from "react-icons/fa";
import { FaChevronUp } from "react-icons/fa";

export default function SelectButton({
  dropDownOpen,
  setDropdownOpen,
  selectedDropdownData,
  defaultPlaceholder,
  defaultCheckValue,
}) {
  function dropdownClicked(value) {
    setDropdownOpen((prevValue) => (prevValue === value ? null : value));
  }
  return (
    <div
      className={`${Style.customSelectMenuButton} ${
        dropDownOpen === defaultCheckValue && Style.customSelectMenuButtonActive
      }`}
      onClick={() => dropdownClicked(defaultCheckValue)}
    >
      <span>{selectedDropdownData || defaultPlaceholder}</span>
      <span>
        {dropDownOpen === defaultCheckValue ? (
          <FaChevronUp />
        ) : (
          <FaChevronDown />
        )}
      </span>
    </div>
  );
}
